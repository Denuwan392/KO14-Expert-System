import os
import secrets
from collections.abc import Iterator
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Security
from fastapi.security import APIKeyHeader

from app.database.runtime import transaction
from app.domain.catalog import records, rules, task_catalog
from app.inference.engine import ClipsEngine
from app.repositories.store import Missing
from app.schemas.contracts import (
    Acquisition,
    Candidate,
    Consultation,
    ConsultationInput,
    Decision,
    ErrorResponse,
    Info,
    Record,
    Rule,
    Source,
    SourceProposal,
    SourceReview,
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
def consult(case: ConsultationInput, s: Svc) -> Consultation:
    return s.consult(case)


@router.get("/consultations/{id}")
def consultation(id: str, s: Svc) -> Consultation:
    return s.store.get("consultation", id, Consultation)


@router.post("/consultations/{id}/answers")
def answer(id: str, payload: ConsultationInput, s: Svc) -> Consultation:
    return s.answer(id, payload)


@router.get("/knowledge/versions")
def versions(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Version]:
    return s.store.list("version", Version, offset, limit)


@router.post("/knowledge/versions/{id}/rollback", dependencies=[Depends(admin)])
def rollback(id: int, payload: Decision, s: Svc) -> Version:
    return s.rollback(id, payload.reason)


@router.get("/knowledge")
def knowledge(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Record]:
    # Seed records have a bounded size; extensions are stored in the version snapshot.
    items = list(records().values())
    return sorted(items, key=lambda r: r.id)[offset : offset + limit]


@router.get("/knowledge/{id}")
def record(id: str, s: Svc) -> Record:
    return s.store.get("knowledge", id, Record)


@router.get("/rules")
def catalog(s: Svc, offset: Offset = 0, limit: Limit = 50) -> list[Rule]:
    return list(rules(s.current()).values())[offset : offset + limit]


@router.get("/rules/{id}")
def rule(
    id: str,
    s: Svc,
    version: int | None = None,
    consultation_id: str | None = None,
    fact_id: int | None = None,
) -> Rule:
    context = consultation(consultation_id, s) if consultation_id else None
    number = context.version if context else version
    active = s.version(number) if number is not None else s.current()
    item = rules(active).get(id)
    if not item:
        raise Missing("Unknown active rule identifier")
    if context:
        item.firings = [
            step
            for step in context.result.trace
            if step.fired == id and (fact_id is None or fact_id in step.produced)
        ]
        item.native_premises = [
            fact
            for step in item.firings
            for fact in step.working_memory
            if any(fact.startswith(f"f-{n} ") for n in step.basis)
        ]
        item.produced_facts = [
            fact
            for step in item.firings
            for fact in context.result.working_memory
            if any(fact.startswith(f"f-{n} ") for n in step.produced)
        ]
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


@router.post("/review/candidates/{id}/approve", dependencies=[Depends(admin)])
def approve(id: str, payload: Decision, s: Svc) -> Acquisition:
    return s.review(id, True, payload.reason)


@router.post("/review/candidates/{id}/reject", dependencies=[Depends(admin)])
def reject(id: str, payload: Decision, s: Svc) -> Acquisition:
    return s.review(id, False, payload.reason)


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


@router.get("/tasks")
def tasks() -> dict:
    return task_catalog()


@router.get("/examples")
def examples(s: Svc) -> list[dict]:
    examples = []
    for item in task_catalog()["tasks"].values():
        payload = ConsultationInput.model_validate(item["example"])
        result = s.inference.consult(payload, s.current())
        findings = result.hypotheses + result.classifications + result.recommendations
        examples.append(
            {
                "title": item["title"],
                "input": payload.model_dump(),
                "findings": [f.text for f in findings],
                "rules": [t.fired for t in result.trace],
                "sources": sorted({f.source for f in findings}),
                "alternatives": [f.code for f in result.hypotheses],
                "criteria": "Match the qualitative findings and native firings; no fitness certification.",
            }
        )
    return examples
