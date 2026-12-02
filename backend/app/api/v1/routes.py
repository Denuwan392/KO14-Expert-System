import os
import secrets
from collections.abc import Iterator
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Security
from fastapi.responses import PlainTextResponse
from fastapi.security import APIKeyHeader

from app.database.runtime import transaction
from app.domain.catalog import rules, technical_rules
from app.domain.compiler import compile_rule
from app.inference.engine import ClipsEngine
from app.repositories.store import Missing
from app.schemas.contracts import (
    Acquisition,
    Answers,
    Candidate,
    Case,
    Consultation,
    Decision,
    ErrorResponse,
    Finding,
    Info,
    ProfileQuery,
    Record,
    Result,
    Rule,
    Source,
    SourceProposal,
    SourceReview,
    Step,
    Version,
)
from app.services.workflows import Workflows

router = APIRouter(
    prefix="/api/v1",
    responses={n: {"model": ErrorResponse} for n in (403, 404, 409, 422, 503)},
)
token = APIKeyHeader(name="X-Admin-Key", auto_error=False)


def admin(key: Annotated[str | None, Security(token)]) -> None:
    configured = os.getenv("KO14_ADMIN_KEY", "")
    if (
        not configured
        or not key
        or not secrets.compare_digest(configured.encode(), key.encode())
    ):
        raise HTTPException(403, "A configured local administrator key is required")


def service(request: Request) -> Iterator[Workflows]:
    with transaction(write=request.method != "GET") as store:
        yield Workflows(store, ClipsEngine())


Svc = Annotated[Workflows, Depends(service)]
Offset = Annotated[int, Query(ge=0)]
Limit = Annotated[int, Query(ge=1, le=200)]


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/system/info")
def info(s: Svc) -> Info:
    return Info(
        name="KO14 — Indigenous Engineering Intelligence",
        version=s.current().id,
        engine="CLIPS / CLIPSPy",
    )


@router.post("/consultations", status_code=201)
def consult(case: Case, s: Svc) -> Consultation:
    return s.consult(case)


@router.get("/consultations/{id}")
def consultation(id: str, s: Svc) -> Consultation:
    return s.store.get("consultation", id, Consultation)


@router.post("/consultations/{id}/answers")
def answer(id: str, payload: Answers, s: Svc) -> Consultation:
    return s.answer(id, payload)


@router.get("/consultations/{id}/questions")
def questions(id: str, s: Svc) -> list[Finding]:
    return consultation(id, s).result.questions


@router.get("/consultations/{id}/result")
def result(id: str, s: Svc) -> Result:
    return consultation(id, s).result


@router.get("/consultations/{id}/trace")
def trace(id: str, s: Svc) -> list[Step]:
    return consultation(id, s).result.trace


@router.get("/knowledge/versions")
def versions(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Version]:
    return s.store.list("version", Version, offset, limit)


@router.post("/knowledge/versions/{id}/rollback", dependencies=[Depends(admin)])
def rollback(id: int, payload: Decision, s: Svc) -> Version:
    return s.rollback(id, payload.reason)


def extension_rules(active: Version) -> dict[str, Rule]:
    return {
        "EXT-" + k: Rule(
            id="EXT-" + k,
            category="approved",
            path=f"/api/v1/knowledge/versions/{active.id}/rules/EXT-{k}.clp",
            conditions=[
                f"tool={c.tool}",
                f"scope={c.scope}",
                *([f"technical_task={c.technical_task}"] if c.technical_task else []),
                *(
                    f"{key}={value}"
                    for key, value in sorted(c.technical_conditions.items())
                ),
                *(f"{a}={b}" for a, b in sorted(c.conditions.items())),
                *(f"unless {a}={b}" for a, b in sorted(c.unless.items())),
            ],
            conclusion=str(c.conclusion),
            source_id=str(c.source_id),
            explanation=c.statement,
            code=compile_rule(k, c),
        )
        for k, c in active.entries.items()
    }


def extensions(s: Svc) -> list[Record]:
    active = s.current()
    return [
        Record(
            id="EXT-" + k,
            category="approved",
            domain=c.technical_task or str(c.tool),
            conditions=[
                f"tool={c.tool}",
                f"scope={c.scope}",
                *([f"technical_task={c.technical_task}"] if c.technical_task else []),
                *(
                    f"{key}={value}"
                    for key, value in sorted(c.technical_conditions.items())
                ),
                *(f"{a}={b}" for a, b in sorted(c.conditions.items())),
                *(f"unless {a}={b}" for a, b in sorted(c.unless.items())),
            ],
            conclusion=str(c.conclusion),
            alternatives=[str(c.alternatives)],
            constraints=[c.scope, str(c.tool)],
            exceptions=[str(c.exceptions)],
            source_id=str(c.source_id),
            section=str(c.section),
            evidence=c.statement,
            knowledge_type=f"reviewed {c.category}",
            evidence_status="synthetic-demo"
            if c.scope == "synthetic-demo"
            else "inferred",
            review_status="approved",
            version=active.id,
            explanation=str(c.differentiation),
            rule_id="EXT-" + k,
            path=f"/api/v1/rules/EXT-{k}",
        )
        for k, c in active.entries.items()
    ]


@router.get("/knowledge")
def knowledge(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Record]:
    # Seed records have a bounded size; extensions are stored in the version snapshot.
    items = s.store.list("knowledge", Record, 0, 1000) + extensions(s)
    return sorted(items, key=lambda r: r.id)[offset : offset + limit]


@router.get("/knowledge/{id}")
def record(id: str, s: Svc) -> Record:
    for item in extensions(s):
        if item.id == id:
            return item
    return s.store.get("knowledge", id, Record)


@router.get("/rules")
def catalog(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Rule]:
    return list((rules() | technical_rules() | extension_rules(s.current())).values())[
        offset : offset + limit
    ]


@router.get("/rules/{id}")
def rule(id: str, s: Svc, version: int | None = None) -> Rule:
    active = s.version(version) if version is not None else s.current()
    item = (rules(active.release) | technical_rules() | extension_rules(active)).get(id)
    if not item:
        raise Missing("Unknown rule identifier")
    return item


@router.get("/sources")
def registry(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Source]:
    return s.store.list("source", Source, offset, limit)


@router.get("/sources/{id}")
def source(id: str, s: Svc) -> Source:
    return s.store.get("source", id, Source)


@router.post("/acquisitions", status_code=201)
def start(payload: Candidate, s: Svc) -> Acquisition:
    return s.acquire(payload)


@router.get("/acquisitions/{id}")
def acquisition(id: str, s: Svc) -> Acquisition:
    return s.store.get("acquisition", id, Acquisition)


@router.post("/acquisitions/{id}/answers")
def clarify(id: str, payload: Candidate, s: Svc) -> Acquisition:
    """Replace the draft with a complete, edited interpretation."""
    return s.acquire(payload, id)


@router.get("/acquisitions/{id}/questions")
def gaps(id: str, s: Svc) -> list[Finding]:
    return acquisition(id, s).result.findings


@router.get("/acquisitions/{id}/candidate")
def candidate(id: str, s: Svc) -> Candidate:
    return acquisition(id, s).candidate


@router.post("/acquisitions/{id}/submit")
def submit(id: str, s: Svc) -> Acquisition:
    return s.submit(id)


@router.get("/review/candidates", dependencies=[Depends(admin)])
def queue(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Acquisition]:
    from sqlalchemy import select

    from app.models.entities import Document

    query = (
        select(Document)
        .where(
            Document.kind == "acquisition",
            Document.payload["status"].as_string() == "submitted",
        )
        .order_by(Document.key)
        .offset(offset)
        .limit(limit)
    )
    return [Acquisition.model_validate(r.payload) for r in s.store.db.scalars(query)]


@router.get("/review/candidates/{id}", dependencies=[Depends(admin)])
def review_detail(id: str, s: Svc) -> Acquisition:
    return acquisition(id, s)


@router.post("/review/candidates/{id}/approve", dependencies=[Depends(admin)])
def approve(id: str, payload: Decision, s: Svc) -> Acquisition:
    return s.review(id, True, payload.reason)


@router.post("/review/candidates/{id}/reject", dependencies=[Depends(admin)])
def reject(id: str, payload: Decision, s: Svc) -> Acquisition:
    return s.review(id, False, payload.reason)


@router.get(
    "/knowledge/versions/{version}/rules/{id}.clp", response_class=PlainTextResponse
)
def production(version: int, id: str, s: Svc) -> str:
    """Download reproducible CLIPS source for a versioned approved production."""
    return rule(id, s, version).code


@router.post("/classifications")
def classify(payload: ProfileQuery, s: Svc) -> Result:
    """Interpret a historical catalogue description using source-specific vocabulary."""
    return ClipsEngine().classify(payload, s.current())


@router.post("/review/sources", dependencies=[Depends(admin)], status_code=201)
def register_source(payload: SourceProposal, s: Svc) -> SourceReview:
    return s.register_source(payload)


@router.get("/review/sources/{id}", dependencies=[Depends(admin)])
def source_review(id: str, s: Svc) -> SourceReview:
    return s.store.get("source-review", id, SourceReview)


@router.post("/review/sources/{id}/approve", dependencies=[Depends(admin)])
def approve_source(id: str, payload: Decision, s: Svc) -> SourceReview:
    return s.review_source(id, True, payload.reason)


@router.post("/review/sources/{id}/reject", dependencies=[Depends(admin)])
def reject_source(id: str, payload: Decision, s: Svc) -> SourceReview:
    return s.review_source(id, False, payload.reason)


from app.services.technical import (
    Investigation,
    InvestigationInput,
    TechnicalEngine,
    create_investigation,
    task_catalog,
)


@router.get("/technical/tasks")
def technical_tasks() -> dict:
    return task_catalog()


@router.post("/technical/consultations", status_code=201)
def technical_start(payload: InvestigationInput, s: Svc) -> Investigation:
    return create_investigation(payload, s)


@router.get("/technical/consultations/{id}")
def technical_read(id: str, s: Svc) -> Investigation:
    return s.store.get("investigation", id, Investigation)


@router.post("/technical/consultations/{id}/answers")
def technical_answer(id: str, payload: InvestigationInput, s: Svc) -> Investigation:
    row = s.store.get("investigation", id, Investigation)
    if (payload.task, payload.component, payload.scope) != (
        row.request.task,
        row.request.component,
        row.request.scope,
    ):
        from app.repositories.store import Conflict

        raise Conflict("Task and component scope are fixed for an investigation")
    row.request = payload
    row.result = TechnicalEngine().consult(payload, s.version(row.version), row.release)
    s.store.put("investigation", id, row)
    return row


@router.get("/technical/rules")
def technical_rule_list(
    release: Literal["technical-1", "technical-2"] = "technical-2",
) -> list[dict]:
    import json

    from app.core.config import SHELL

    root = SHELL / "releases" / release
    rows = json.loads((root / "catalog.json").read_text()) + json.loads(
        (root / "acquisition.json").read_text()
    )
    return [
        {
            **row,
            "path": f"expert_system/releases/{release}/"
            + row["path"].rsplit("/", 1)[-1],
        }
        for row in rows
    ]


@router.get("/technical/examples")
def technical_examples(s: Svc) -> list[dict]:
    """Synthetic inputs and expectations evaluated by the released native rules."""
    examples = []
    for item in task_catalog()["tasks"].values():
        payload = InvestigationInput.model_validate(
            {**item["example"], "scope": "synthetic-demo"}
        )
        result = TechnicalEngine().consult(payload, s.current())
        findings = result.hypotheses + result.classifications + result.recommendations
        examples.append(
            {
                "title": item["title"],
                "input": payload.model_dump(),
                "findings": [f.text for f in findings],
                "rules": [t.fired for t in result.trace],
                "sources": sorted({f.source for f in findings}),
                "alternatives": [f.code for f in result.hypotheses],
                "criteria": "Match these qualitative findings and native firings. No fitness certification.",
            }
        )
    return examples
