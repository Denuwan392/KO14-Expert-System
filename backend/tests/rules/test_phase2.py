import pytest

from app.inference.engine import ClipsEngine
from app.schemas.contracts import Case, ProfileQuery
from tests.fixtures.phase2 import TERMS


@pytest.mark.parametrize(("term", "code"), TERMS.items())
def test_documented_profiles(term, code, version):
    r = ClipsEngine().classify(ProfileQuery(term=term.upper()), version)
    f = next(
        f
        for f in r.hypotheses + r.classifications + r.recommendations
        if f.code == code
    )
    assert f.source.startswith("SL-")
    assert any("(passage " in p for p in f.premises)
    assert f.fact_id in next(t for t in r.trace if t.fired == f.rule).produced
    assert all(not t.fired.startswith("DIA-") for t in r.trace)


def test_historical_differentiation(version):
    e = ClipsEngine()
    for crop, size, expected in [
        ("unknown", "unknown", False),
        ("kurakkan", "other", False),
        ("kurakkan", "smaller", True),
    ]:
        r = e.classify(ProfileQuery(term="de-keti", crop=crop, size=size), version)
        assert any(h.code == "kurakkan_form" for h in r.hypotheses) == expected
        if expected:
            steps = [t.fired for t in r.trace]
            assert steps.index("HIS-SICKLE") < steps.index("HIS-KURAKKAN-FORM")
        if crop == "unknown":
            assert {q.code for q in r.questions} == {"size", "crop"}
    assert not e.classify(
        ProfileQuery(term="unattested", crop="kurakkan", size="smaller"), version
    ).hypotheses


def test_mammoty_prior_profile(version):
    e = ClipsEngine()
    for prior, state in [
        ("unknown", "possible"),
        ("yes", "contradicted"),
        ("no", "supported"),
    ]:
        r = e.consult(
            Case.model_validate(
                {
                    "tool": "mammoty",
                    "observations": {
                        "handle_curve": "yes",
                        "prior_profile_same": prior,
                    },
                }
            ),
            version,
        )
        assert (
            next(f for f in r.hypotheses if f.code == "changed_handle_profile").state
            == state
        )
        if prior == "unknown":
            assert any(q.code == "prior_profile_same" for q in r.questions)
        else:
            assert any(
                f.code == "changed_handle_profile" and f.state == state
                for f in r.explanations
            )
    assert not any(
        f.code == "changed_handle_profile"
        for f in e.consult(
            Case(tool="hoe", observations={"handle_curve": "yes"}), version
        ).hypotheses
    )


def test_relationships(candidate, version):
    e = ClipsEngine()
    version.entries["a" * 32] = candidate
    for patch, expected, blocking in [
        (
            {"conditions": dict(reversed(list(candidate.conditions.items())))},
            "duplicate",
            True,
        ),
        (
            {"conditions": {"wear": "yes"}, "unless": {"history_known": "yes"}},
            "equivalent",
            True,
        ),
        ({"conclusion": "request_history"}, "compatible", False),
        ({"conditions": {"wear": "yes"}}, "subsumption", False),
        ({"conditions": {"wear": "yes", "crack": "yes"}}, "overlap", False),
    ]:
        r = e.acquire(candidate.model_copy(update=patch), version)
        assert expected in {
            f.code for f in (r.findings if blocking else r.explanations)
        }
        assert bool(r.findings) == blocking
    r = e.acquire(candidate.model_copy(update={"conditions": {"wear": "no"}}), version)
    assert not any(f.rule.startswith("VAL-") for f in r.explanations + r.findings)
