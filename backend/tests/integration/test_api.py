BASE = "/api/v1"
ADMIN = {"X-Admin-Key": "test-reviewer"}


def test_approval_cycle(client, candidate):
    def post(path, **kw):
        r = client.post(BASE + path, **kw)
        assert r.is_success, r.text
        return r.json()

    case = {
        "task": candidate.task,
        "scope": candidate.scope,
        "observations": candidate.conditions,
    }
    old = post("/consultations", json=case)
    row = post(
        "/acquisitions",
        json={"statement": "Synthetic initial report", "scope": "synthetic-demo"},
    )
    aid = row["id"]
    assert row["result"]["findings"]
    assert client.post(BASE + f"/acquisitions/{aid}/submit").status_code == 409
    post(f"/acquisitions/{aid}/answers", json=candidate.model_dump())
    post(f"/acquisitions/{aid}/submit")
    review = f"/review/candidates/{aid}/approve"
    assert client.post(BASE + review, json={"reason": "demo"}).status_code == 403
    post(review, headers=ADMIN, json={"reason": "Synthetic exercise reviewed"})
    rule = "EXT-" + aid
    active = post("/consultations", json=case)
    assert rule in {s["fired"] for s in active["result"]["trace"]}
    assert rule not in {
        s["fired"]
        for s in post("/consultations", json={**case, "scope": "normal"})["result"][
            "trace"
        ]
    }
    from pathlib import Path

    inspection = client.get(BASE + "/rules/" + rule).json()
    file = Path(inspection["path"])
    assert file.exists()
    assert (
        "\n".join(
            file.read_text().splitlines()[
                inspection["start_line"] - 1 : inspection["end_line"]
            ]
        )
        == inspection["code"]
    )
    assert "(defrule " + rule in client.get(BASE + "/rules/" + rule).json()["code"]
    assert client.get(BASE + "/rules/" + rule).json()["source_id"] == "DEMO-001"
    assert (
        client.post(BASE + review, headers=ADMIN, json={"reason": "twice"}).status_code
        == 409
    )
    post("/knowledge/versions/1/rollback", headers=ADMIN, json={"reason": "restore"})
    assert rule not in {
        s["fired"] for s in post("/consultations", json=case)["result"]["trace"]
    }
    assert rule in {
        s["fired"]
        for s in post(f"/consultations/{active['id']}/answers", json=case)["result"][
            "trace"
        ]
    }
    assert old["version"] == 1


def test_reject(client, candidate):
    aid = client.post(BASE + "/acquisitions", json=candidate.model_dump()).json()["id"]
    client.post(BASE + f"/acquisitions/{aid}/submit").raise_for_status()
    r = client.post(
        BASE + f"/review/candidates/{aid}/reject",
        headers=ADMIN,
        json={"reason": "Evidence insufficient"},
    )
    assert r.json()["status"] == "rejected"
    assert client.get(BASE + "/system/info").json()["version"] == 1


def test_routes(client):
    assert (
        client.post(BASE + "/consultations", json={"tool": "unsupported"}).status_code
        == 422
    )
    assert client.get(BASE + "/consultations/missing").status_code == 404
    for path in [
        "health",
        "system/info",
        "rules",
        "knowledge",
        "sources",
        "knowledge/versions",
    ]:
        assert client.get(BASE + "/" + path).status_code == 200
    case = client.post(BASE + "/consultations", json={"task": "surface"}).json()
    saved = client.get(BASE + f"/consultations/{case['id']}").json()
    assert {"questions", "hypotheses", "trace", "working_memory"} <= saved[
        "result"
    ].keys()
    for path in ["questions", "result", "trace"]:
        assert (
            client.get(BASE + f"/consultations/{case['id']}/{path}").status_code == 404
        )


def test_review_exceptions_and_archived_code(client, candidate):
    payload = candidate.model_dump()
    payload["unless"] = {"same_scale": "yes"}
    aid = client.post(BASE + "/acquisitions", json=payload).json()["id"]
    client.post(BASE + f"/acquisitions/{aid}/submit").raise_for_status()
    client.post(
        BASE + f"/review/candidates/{aid}/approve",
        headers=ADMIN,
        json={"reason": "Synthetic exception checked"},
    ).raise_for_status()
    url = BASE + "/rules/EXT-" + aid + "?version=2"
    code = client.get(url).json()["code"]
    assert '(key "same_scale") (value "no")' in code
    for value, expected in [("no", True), ("unknown", False), ("yes", False)]:
        data = {
            "task": "testing",
            "scope": "synthetic-demo",
            "observations": {**candidate.conditions, "same_scale": value},
        }
        found = client.post(BASE + "/consultations", json=data).json()["result"][
            "recommendations"
        ]
        assert any(f["rule"] == "EXT-" + aid for f in found) is expected
    client.post(
        BASE + "/knowledge/versions/1/rollback",
        headers=ADMIN,
        json={"reason": "restore"},
    ).raise_for_status()
    assert client.get(url).json()["code"] == code


def test_stale_review_is_atomic(client, candidate):
    pending = []
    for _ in range(2):
        aid = client.post(BASE + "/acquisitions", json=candidate.model_dump()).json()[
            "id"
        ]
        client.post(BASE + f"/acquisitions/{aid}/submit").raise_for_status()
        pending.append(aid)
    for aid, status in zip(pending, [200, 409], strict=True):
        response = client.post(
            BASE + f"/review/candidates/{aid}/approve",
            headers=ADMIN,
            json={"reason": "demo"},
        )
        assert response.status_code == status
    assert len(client.get(BASE + "/knowledge/versions").json()) == 2
    assert (
        client.get(BASE + "/review/candidates", headers=ADMIN).json()[0]["status"]
        == "submitted"
    )


def test_offline_contract_and_assets(client):
    import json

    from app.core.config import ROOT

    assert client.get("/openapi.json").json() == json.loads(
        (ROOT.parent / "docs/openapi.json").read_text(encoding="utf-8")
    )
    assert "/assets/swagger/swagger-ui-bundle.js" in client.get("/docs").text
    for name in ["swagger-ui-bundle.js", "swagger-ui.css"]:
        assert client.get("/assets/swagger/" + name).status_code == 200
