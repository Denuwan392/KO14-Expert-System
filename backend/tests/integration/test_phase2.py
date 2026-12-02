import pytest

from app.domain.compiler import compile_rule
from app.schemas.contracts import Candidate
from tests.fixtures.phase2 import source_payload

BASE = "/api/v1"
ADMIN = {"X-Admin-Key": "test-reviewer"}


def post(client, path, payload=None, admin=False):
    r = client.post(BASE + path, json=payload, headers=ADMIN if admin else {})
    r.raise_for_status()
    return r.json()


@pytest.mark.parametrize(
    "use,allowed",
    [
        ("historical_description", False),
        ("indigenous_terminology", False),
        ("contemporary_documented_practice", False),
        ("scientific_principle", True),
        ("operational_engineering_guidance", True),
        ("methodological_knowledge", False),
        ("synthetic_demonstration", False),
    ],
)
def test_source_review_scope(client, candidate, use, allowed):
    payload = source_payload(use)
    assert client.post(BASE + "/review/sources", json=payload).status_code == 403
    post(client, "/review/sources", payload, True)
    draft = candidate.model_dump() | {
        "scope": "normal",
        "source_id": "REF-FIXTURE",
        "section": "Fixture section 2",
    }

    def missing_source():
        acq = post(client, "/acquisitions", draft)
        return "source" in [f["code"] for f in acq["result"]["findings"]]

    assert missing_source()
    post(
        client,
        "/review/sources/REF-FIXTURE/approve",
        {"reason": "Synthetic test only"},
        True,
    )
    assert missing_source() != allowed
    assert client.get(BASE + "/sources/REF-FIXTURE").status_code == 200
    post(client, "/knowledge/versions/1/rollback", {"reason": "test"}, True)
    assert missing_source()


def test_classification_compiler_and_pin(client, candidate):
    draft = candidate.model_dump() | {
        "category": "classification",
        "conclusion": "identity_documented",
        "conditions": {"material_known": "yes"},
    }
    old = post(
        client,
        "/consultations",
        {
            "tool": "mammoty",
            "scope": "synthetic-demo",
            "observations": draft["conditions"],
        },
    )
    a = post(client, "/acquisitions", draft)["id"]
    post(client, f"/acquisitions/{a}/submit")
    post(
        client,
        f"/review/candidates/{a}/approve",
        {"reason": "Synthetic classification test"},
        True,
    )

    def classes(observations, scope="synthetic-demo"):
        return post(
            client,
            "/consultations",
            {"tool": "mammoty", "scope": scope, "observations": observations},
        )["result"]["classifications"]

    assert classes(draft["conditions"])[0]["rule"] == "EXT-" + a
    assert not classes({"material_known": "unknown"})
    assert not classes(draft["conditions"], "normal")
    assert not post(
        client, "/consultations/" + old["id"] + "/answers", {"observations": {}}
    )["result"]["classifications"]
    wrong = draft | {"conditions": {"wear": "yes"}}
    assert "identity_basis" in {
        f["code"] for f in post(client, "/acquisitions", wrong)["result"]["findings"]
    }
    with pytest.raises(ValueError):
        compile_rule(a, Candidate(**wrong))
    post(client, "/knowledge/versions/1/rollback", {"reason": "restore"}, True)
    assert not classes(draft["conditions"])


def test_defer_revise_and_explain(client):
    row = post(
        client,
        "/consultations",
        {
            "tool": "mammoty",
            "observations": {"crack": "yes", "handle_curve": "yes", "wear": "yes"},
        },
    )
    assert row["result"]["questions"][0]["code"] == "blade_affected"

    def answer(obs):
        return post(
            client, "/consultations/" + row["id"] + "/answers", {"observations": obs}
        )["result"]

    for _ in range(2):
        r = answer({"blade_affected": "unknown"})
        assert "blade_affected" not in {f["code"] for f in r["questions"]}
        assert "blade_affected" in {f["code"] for f in r["deferred_questions"]}
    r = answer({"crack": "no", "prior_profile_same": "yes"})
    assert not r["deferred_questions"]
    assert not any(f["code"] == "review_crack" for f in r["recommendations"])
    assert any(
        f["code"] == "changed_handle_profile" and f["state"] == "contradicted"
        for f in r["explanations"]
    )
    assert r["version"] == row["version"]
    r = answer({q["code"]: "unknown" for q in r["questions"]})
    assert not r["questions"] and r["question_status"] == "deferred"
    r = post(
        client,
        "/classifications",
        {"term": "de-keti", "crop": "kurakkan", "size": "smaller"},
    )
    assert any(h["code"] == "kurakkan_form" for h in r["hypotheses"])


def test_reject_source(client):
    post(client, "/review/sources", source_payload(), True)
    row = post(
        client,
        "/review/sources/REF-FIXTURE/reject",
        {"reason": "No verified support"},
        True,
    )
    assert row["status"] == "rejected"
    assert client.get(BASE + "/system/info").json()["version"] == 1
