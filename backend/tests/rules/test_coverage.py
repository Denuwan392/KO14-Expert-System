import pytest

from app.core.config import ROOT
from app.domain.catalog import base_digest, records, rules
from app.inference.engine import ClipsEngine, InferenceFailure
from app.schemas.contracts import Candidate, ConsultationInput, SourceReview
from tests.fixtures.sources import source_payload
from tests.integration.test_consultations import consultation_firings


def test_every_production_fires(version, candidate):
    seen = consultation_firings()
    engine = ClipsEngine()
    cases = [
        Candidate(
            statement="Synthetic 100% guaranteed",
            confidence="unsupported",
            terminology="weak",
            source_id="missing",
        ),
        candidate,
    ]
    for patch in [
        {"alternatives": "same description", "differentiation": "same description"},
        {"statement": "The defect is caused by an unverified process"},
        {"exceptions": "unless a crack is present"},
        {
            "evidence": {"method": "Rockwell", "unit": "MPa", "period": "historical"},
            "statement": "Superior and uniquely Sri Lankan",
        },
    ]:
        cases.append(candidate.model_copy(update=patch))
    for case in cases:
        seen.update(s.fired for s in engine.acquire(case, version).trace)
    for task in ["materials", "indigenous", "thermal", "testing", "surface", "failure"]:
        seen.update(
            s.fired
            for s in engine.acquire(
                Candidate(statement="Synthetic incomplete", task=task), version
            ).trace
        )
    version.entries["a" * 32] = candidate
    for patch in [
        {},
        {"conditions": {"hardness": "yes"}, "unless": {"provenance": "yes"}},
        {"conclusion": "request_history"},
        {"conditions": {"hardness": "yes"}},
        {"conditions": {"hardness": "yes", "same_scale": "yes"}},
    ]:
        seen.update(
            s.fired
            for s in engine.acquire(candidate.model_copy(update=patch), version).trace
        )
    version.grants["REF-FIXTURE"] = SourceReview(
        **source_payload("synthetic_demonstration"), status="approved"
    )
    seen.update(
        s.fired
        for s in engine.acquire(
            candidate.model_copy(
                update={"source_id": "REF-FIXTURE", "section": "Different passage"}
            ),
            version,
        ).trace
    )
    assert seen == set(rules()), f"Unobserved productions: {set(rules()) - seen}"


def test_catalog_matches_native_and_actual_lines(version):
    env = ClipsEngine().environment(version)
    assert {r.name for r in env.rules()} == set(rules())
    for r in rules().values():
        path = ROOT.parent / r.path
        assert (
            "\n".join(path.read_text().splitlines()[r.start_line - 1 : r.end_line])
            == r.code
        )
        assert r.code.startswith("(defrule " + r.id)
        assert env.find_rule(r.id).name == r.id
    assert len(records()) == 31
    assert not any(r.rule_id for r in records().values())


def test_limit_isolation_and_qualitative_deformation(version):
    c = ConsultationInput(
        task="failure", observations={"deformation": "yes", "persistent": "yes"}
    )
    with pytest.raises(InferenceFailure, match="limit"):
        ClipsEngine(limit=1).consult(c, version)
    result = ClipsEngine().consult(c, version)
    assert (
        next(h for h in result.hypotheses if h.code == "permanent_set").state
        == "supported"
    )
    assert (
        next(h for h in result.hypotheses if h.code == "elastic_response").state
        == "contradicted"
    )
    fresh = ClipsEngine().consult(ConsultationInput(task="failure"), version)
    assert not any(h.code == "permanent_set" for h in fresh.hypotheses)
    version.base_digest = "changed"
    with pytest.raises(InferenceFailure, match="changed"):
        ClipsEngine().consult(c, version)
    from app.repositories.store import Conflict

    with pytest.raises(Conflict, match="matching Git"):
        rules(version)
    assert base_digest() != "changed"


def test_historical_knowledge_is_integrated(version):
    r = ClipsEngine().consult(
        ConsultationInput(
            task="indigenous", term="de-keti", crop="kurakkan", size="smaller"
        ),
        version,
    )
    assert any(h.code == "kurakkan_form" for h in r.hypotheses)
    fired = [s.fired for s in r.trace]
    assert fired.index("HIS-SICKLE") < fired.index("HIS-KURAKKAN-FORM")
    assert any("(passage " in p for h in r.hypotheses for p in h.premises)
