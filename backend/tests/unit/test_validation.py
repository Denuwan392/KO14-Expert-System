import pytest
from pydantic import ValidationError

from app.domain.compiler import compile_rule
from app.schemas.contracts import Candidate, ConsultationInput


def test_inert_text(candidate):
    candidate.statement = '") (run) (exit)'
    assert candidate.statement not in compile_rule("b" * 32, candidate)
    with pytest.raises(ValueError):
        compile_rule("x) (exit)", candidate)


def test_unsupported_input():
    with pytest.raises(ValidationError):
        ConsultationInput.model_validate({"task": "sword"})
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


@pytest.mark.parametrize(
    "field",
    [
        "task",
        "conditions",
        "conclusion",
        "source_id",
        "section",
        "terminology",
        "alternatives",
        "differentiation",
        "exceptions",
        "confirmed",
    ],
)
def test_each_required_field_is_checked_by_clips(candidate, version, field):
    from app.inference.engine import ClipsEngine

    patch = {
        field: {} if field == "conditions" else False if field == "confirmed" else None
    }
    if field == "task":
        patch["conditions"] = {}
    result = ClipsEngine().acquire(candidate.model_copy(update=patch), version)
    assert any(
        f.rule == "ACQ-REQUIRED-FIELD" and f.code == field for f in result.findings
    )


def test_module_requirements_and_normalized_relationships(candidate, version):
    from app.inference.engine import ClipsEngine

    engine = ClipsEngine()
    required = {
        "materials": {"material_identity", "claim_evidence"},
        "indigenous": {"period", "locality", "claim_evidence"},
        "thermal": {"material_identity", "property", "claim_evidence"},
        "testing": {"method", "unit", "specification", "claim_evidence"},
        "surface": {"method", "unit", "specification"},
        "failure": {"material_identity", "claim_evidence"},
    }
    assert not engine.acquire(candidate, version).findings
    for task, fields in required.items():
        result = engine.acquire(
            Candidate(statement="Synthetic missing evidence", task=task), version
        )
        assert fields <= {f.code for f in result.findings}
    version.entries["a" * 32] = candidate
    for patch, expected, blocking in [
        (
            {"conditions": dict(reversed(list(candidate.conditions.items())))},
            "duplicate",
            True,
        ),
        (
            {"conditions": {"hardness": "yes"}, "unless": {"provenance": "yes"}},
            "equivalent",
            True,
        ),
        ({"conclusion": "request_history"}, "compatible", False),
        ({"conditions": {"hardness": "yes"}}, "subsumption", False),
        ({"conditions": {"hardness": "yes", "same_scale": "yes"}}, "overlap", False),
    ]:
        result = engine.acquire(candidate.model_copy(update=patch), version)
        assert expected in {f.code for f in result.findings + result.explanations}
        assert bool(result.findings) == blocking


def test_relative_approved_rule_path_is_real(candidate, version, tmp_path, monkeypatch):
    from app.domain.catalog import rules
    from app.inference.engine import ClipsEngine

    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv("KO14_RULE_OUTPUT", "approved")
    version.entries["b" * 32] = candidate
    rule = rules(version)["EXT-" + "b" * 32]
    from pathlib import Path

    path = Path(rule.path)
    assert path.is_absolute() and path.exists()
    assert (
        "\n".join(path.read_text().splitlines()[rule.start_line - 1 : rule.end_line])
        == rule.code
    )
    assert ClipsEngine().environment(version).find_rule(rule.id).name == rule.id
