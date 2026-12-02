import pytest

from tests.fixtures.sources import source_payload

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
