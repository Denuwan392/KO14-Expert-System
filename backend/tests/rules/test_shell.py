import pytest

from app.domain.catalog import records, rules, sources
from app.inference.engine import ClipsEngine, InferenceFailure
from app.schemas.contracts import Candidate, Case


def test_catalog_matches_shell(version):
    env = ClipsEngine().environment(version)
    assert set(rules()) == {r.name for r in env.rules()}
    assert all(r.source_id in sources() for r in records().values())


def test_agenda_and_trace(version):
    result = ClipsEngine().consult(
        Case(tool="hoe", observations={"deformation": "yes", "crack": "yes"}), version
    )
    assert result.trace[0].fired == "DIA-REVIEW-CRACK"
    assert len(result.trace[0].agenda) > 1
    assert all(t.fired == t.agenda[0] for t in result.trace)
    assert "EXP-EVIDENCE-001" not in result.trace[0].agenda
    assert any(
        f.code == "hypothesis_basis" and "deformation=yes" in f.evidence
        for f in result.explanations
    )


def test_limit(version):
    with pytest.raises(InferenceFailure):
        ClipsEngine(1).consult(Case(tool="hoe"), version)


def test_isolation(version):
    e = ClipsEngine()
    e.consult(Case(tool="hoe", observations={"wear": "yes"}), version)
    assert not e.consult(Case(tool="hoe"), version).hypotheses


def test_meta_rules(version):
    r = ClipsEngine().acquire(
        Candidate(
            statement="It is weak.", terminology="weak", confidence="unsupported"
        ),
        version,
    )
    assert {
        "conditions",
        "source_id",
        "confidence",
        "terminology",
        "alternatives",
        "differentiation",
        "exceptions",
        "confirmed",
    } <= {f.code for f in r.findings}


def test_overlap(version, candidate):
    version.entries["a" * 32] = candidate
    assert "duplicate" in {
        f.code for f in ClipsEngine().acquire(candidate, version).findings
    }
    candidate = candidate.model_copy(update={"conclusion": "request_history"})
    result = ClipsEngine().acquire(candidate, version)
    assert "compatible" in {f.code for f in result.explanations}
    assert "contradiction" not in {f.code for f in result.findings}


def test_native_catalog_exports(version):
    env = ClipsEngine().environment(version)
    for row in rules().values():
        # Every individually exported production must be a complete, loadable construct.
        env.build(row.code)
    assert set(rules()) == {r.name for r in env.rules()}
