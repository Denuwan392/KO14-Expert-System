import pytest
from pydantic import ValidationError

from app.domain.compiler import compile_rule
from app.schemas.contracts import Candidate, Case


def test_inert_text(candidate):
    candidate.statement = '") (run) (exit)'
    assert candidate.statement not in compile_rule("b" * 32, candidate)
    with pytest.raises(ValueError):
        compile_rule("x) (exit)", candidate)


def test_unsupported_input():
    with pytest.raises(ValidationError):
        Case.model_validate({"tool": "sword"})
    with pytest.raises(ValidationError):
        Candidate.model_validate({"statement": "demo", "conditions": {"(run)": "yes"}})


def test_knowledge_schema_and_unique_ids():
    import json

    from app.core.config import KB
    from app.schemas.contracts import Record

    rows = [
        Record.model_validate(row)
        for path in KB.glob("*/records.json")
        for row in json.loads(path.read_text(encoding="utf-8"))
    ]
    assert len(rows) == len({r.id for r in rows})
    with pytest.raises(ValidationError):
        Record.model_validate(
            {**rows[0].model_dump(), "evidence_status": "practitioner-validated"}
        )
