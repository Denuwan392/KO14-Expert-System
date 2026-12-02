from uuid import uuid4

from sqlalchemy import select

from app.inference.engine import Inference
from app.models.entities import Document
from app.repositories.store import Conflict, Store
from app.schemas.contracts import (
    Acquisition,
    Candidate,
    Consultation,
    ConsultationInput,
    SourceProposal,
    SourceReview,
    Version,
)


class Workflows:
    def __init__(self, store: Store, inference: Inference):
        self.store = store
        self.inference = inference

    def current(self) -> Version:
        key = self.store.db.scalar(
            select(Document.key)
            .where(Document.kind == "version")
            .order_by(Document.key.desc())
            .limit(1)
        )
        return self.store.get("version", str(key), Version)

    def version(self, number: int) -> Version:
        return self.store.get("version", f"{number:08}", Version)

    def consult(self, case: ConsultationInput) -> Consultation:
        version = self.current()
        row = Consultation(
            id=uuid4().hex,
            version=version.id,
            request=case,
            result=self.inference.consult(case, version),
        )
        self.store.put("consultation", row.id, row)
        return row

    def answer(self, identifier: str, payload: ConsultationInput) -> Consultation:
        row = self.store.get("consultation", identifier, Consultation)
        if (row.request.task, row.request.component, row.request.scope) != (
            payload.task,
            payload.component,
            payload.scope,
        ):
            raise Conflict("Task, component and scope are fixed for a consultation")
        row.request = payload
        row.result = self.inference.consult(payload, self.version(row.version))
        self.store.put("consultation", identifier, row)
        return row

    def acquire(self, c: Candidate, identifier: str | None = None) -> Acquisition:
        if identifier:
            row = self.store.get("acquisition", identifier, Acquisition)
            if row.status != "draft":
                raise Conflict("Only a draft can be edited")
            if row.candidate.scope != c.scope:
                raise Conflict("Evidence scope is fixed at creation")
            row.history.append(row.candidate)
            row.candidate = c
            row.result = self.inference.acquire(c, self.current())
        else:
            row = Acquisition(
                id=uuid4().hex,
                candidate=c,
                status="draft",
                history=[],
                result=self.inference.acquire(c, self.current()),
            )
        self.store.put("acquisition", row.id, row)
        return row

    def submit(self, identifier: str) -> Acquisition:
        row = self.store.get("acquisition", identifier, Acquisition)
        if row.status != "draft":
            raise Conflict("Candidate must be a draft")
        row.result = self.inference.acquire(row.candidate, self.current())
        if row.result.findings:
            raise Conflict("Resolve elicitation findings before submission")
        row.status = "submitted"
        self.store.put("acquisition", row.id, row)
        return row

    def review(self, identifier: str, approve: bool, reason: str) -> Acquisition:
        row = self.store.get("acquisition", identifier, Acquisition)
        if row.status != "submitted":
            raise Conflict("Candidate must be submitted for review")
        if approve:
            current = self.current()
            candidate = row.candidate
            if self.inference.acquire(candidate, current).findings:
                raise Conflict("Candidate conflicts with the active knowledge")
            new = Version(
                id=current.id + 1,
                parent=current.id,
                grants=current.grants,
                entries={**current.entries, row.id: candidate},
                reason=reason,
            )
            self.regression(row.id, candidate, current, new)
            self.store.put("version", f"{new.id:08}", new)
        row.status = "approved" if approve else "rejected"
        row.decision = reason
        self.store.put("acquisition", row.id, row)
        return row

    def regression(
        self, identifier: str, c: Candidate, old: Version, new: Version
    ) -> None:
        case = ConsultationInput.model_validate(
            {
                "task": c.task,
                "scope": c.scope,
                "observations": {
                    **c.conditions,
                    **{k: "no" if v == "yes" else "yes" for k, v in c.unless.items()},
                },
            }
        )
        rule = "EXT-" + identifier
        before = self.inference.consult(case, old)
        after = self.inference.consult(case, new)
        if not any(f.rule == rule for f in after.recommendations) or [
            (h.code, h.state) for h in before.hypotheses
        ] != [(h.code, h.state) for h in after.hypotheses]:
            raise Conflict("Activation regression failed")
        for key in c.conditions:
            missing = case.model_copy(deep=True)
            missing.observations.pop(key)
            if any(
                f.rule == rule
                for f in self.inference.consult(missing, new).recommendations
            ):
                raise Conflict("Missing-evidence regression failed")
        for key, value in c.unless.items():
            excepted = case.model_copy(deep=True)
            excepted.observations[key] = value
            if any(
                f.rule == rule
                for f in self.inference.consult(excepted, new).recommendations
            ):
                raise Conflict("Exception regression failed")
        case.scope = "normal" if c.scope == "synthetic-demo" else "synthetic-demo"
        if any(
            f.rule == rule for f in self.inference.consult(case, new).recommendations
        ):
            raise Conflict("Scope regression failed")

    def register_source(self, proposal: SourceProposal) -> SourceReview:
        key = proposal.source.id
        if self.store.db.get(Document, ("source-review", key)):
            raise Conflict("This source identifier has already been registered")
        review = SourceReview(**proposal.model_dump())
        self.store.put("source-review", key, review)
        return review

    def review_source(self, key: str, approve: bool, reason: str) -> SourceReview:
        review = self.store.get("source-review", key, SourceReview)
        if review.status != "pending":
            raise Conflict("Source has already been reviewed")
        review.status = "approved" if approve else "rejected"
        review.reason = reason
        if approve:
            head = self.current()
            new = Version(
                id=head.id + 1,
                parent=head.id,
                entries=head.entries,
                grants={**head.grants, key: review},
                reason=reason,
            )
            self.store.put("version", f"{new.id:08}", new)
            self.store.put("source", key, review.source)
        self.store.put("source-review", key, review)
        return review

    def rollback(self, number: int, reason: str) -> Version:
        current = self.current()
        target = self.version(number)
        new = Version(
            id=current.id + 1,
            parent=current.id,
            grants=target.grants,
            base_digest=target.base_digest,
            entries=target.entries,
            reason=f"Restored {number}. {reason}",
        )
        self.store.put("version", f"{new.id:08}", new)
        return new
