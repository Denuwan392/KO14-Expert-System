import json

import pytest

from app.core.config import SHELL
from app.schemas.contracts import Version
from app.services.technical import InvestigationInput, TechnicalEngine, task_catalog


def test_native_technical_coverage():
    seen = set()
    v = Version(id=1, parent=None, entries={}, reason="Synthetic task tests")
    for task, item in task_catalog()["tasks"].items():
        for value in ["yes", "no", "unknown", "conflicting"]:
            r = TechnicalEngine().consult(
                InvestigationInput(
                    task=task, observations=dict.fromkeys(item["fields"], value)
                ),
                v,
            )
            seen.update(t.fired for t in r.trace)
            assert all(t.fired == t.agenda[0] for t in r.trace)
            assert all(
                f.rule in seen
                for f in r.hypotheses
                + r.questions
                + r.recommendations
                + r.classifications
            )
    for term in ["yakede", "yamanno", "pana povanawa", "thalimana"]:
        seen.update(
            t.fired
            for t in TechnicalEngine()
            .consult(InvestigationInput(task="indigenous", term=term), v)
            .trace
        )
    expected = {
        r["id"] for r in json.loads((SHELL / "technical/catalog.json").read_text())
    }
    for task, obs in [
        ("failure", {"crack": "yes", "process_records": "no"}),
        ("thermal", {"hardness": "yes", "toughness": "no"}),
    ]:
        seen.update(
            t.fired
            for t in TechnicalEngine()
            .consult(InvestigationInput(task=task, observations=obs), v)
            .trace
        )
    measurement = {
        "parameter": "hardness",
        "method": "Rockwell",
        "unit": "HRC",
        "value": 30,
        "uncertainty": 1,
        "report_id": "Synthetic R1",
        "conditions": "same",
    }
    for lower, upper, same in [
        (20, 40, True),
        (40, 50, True),
        (30, 40, True),
        (20, 40, False),
    ]:
        requirement = dict(
            measurement,
            lower=lower,
            upper=upper,
            specification_id="Synthetic requirement",
        )
        if not same:
            requirement["conditions"] = "other"
        seen.update(
            t.fired
            for t in TechnicalEngine()
            .consult(
                InvestigationInput(
                    task="quality", measurement=measurement, requirement=requirement
                ),
                v,
            )
            .trace
        )
    for task, obs in [
        (
            "materials",
            {
                "surface_hardness_required": "yes",
                "core_toughness_required": "yes",
                "composition": "no",
            },
        ),
        (
            "thermal",
            {
                "martensite_reported": "yes",
                "tempering_recorded": "yes",
                "alloy_identity_known": "no",
            },
        ),
    ]:
        seen.update(
            t.fired
            for t in TechnicalEngine()
            .consult(
                InvestigationInput.model_validate({"task": task, "observations": obs}),
                v,
            )
            .trace
        )
    tensile = {
        "parameter": "tensile_strength",
        "method": "tensile",
        "unit": "MPa",
        "value": 400,
        "uncertainty": 5,
        "report_id": "Synthetic tensile",
        "conditions": "engineering stress",
    }
    seen.update(
        t.fired
        for t in TechnicalEngine()
        .consult(
            InvestigationInput.model_validate(
                {"task": "testing", "measurement": tensile}
            ),
            v,
        )
        .trace
    )
    for flake, spheroid in [
        ("yes", "no"),
        ("no", "yes"),
        ("yes", "yes"),
        ("unknown", "unknown"),
    ]:
        obs = {
            "cast_iron_documented": "yes",
            "composition": "yes",
            "provenance": "yes",
            "graphite_flakes_reported": flake,
            "graphite_spheroids_reported": spheroid,
        }
        seen.update(
            t.fired
            for t in TechnicalEngine()
            .consult(
                InvestigationInput.model_validate(
                    {"task": "materials", "observations": obs}
                ),
                v,
            )
            .trace
        )
    for obs in [
        {"corrosion": "yes", "abrasion": "no"},
        {"corrosion": "no", "abrasion": "yes"},
    ]:
        seen.update(
            t.fired
            for t in TechnicalEngine()
            .consult(InvestigationInput(task="surface", observations=obs), v)
            .trace
        )
    assert seen == expected


@pytest.mark.parametrize(
    "task,observations,code",
    [
        ("materials", {"documentation": "no"}, "identity_unresolved"),
        (
            "materials",
            {"composition": "yes", "provenance": "yes"},
            "composition_evidence",
        ),
        ("thermal", {"hardness": "yes", "toughness": "no"}, "toughness_unmeasured"),
        ("testing", {"same_scale": "no"}, "incompatible_comparison"),
        ("quality", {"specification": "no"}, "acceptance_unresolved"),
        ("indigenous", {"oil_claim": "yes"}, "oil_research_question"),
        ("surface", {"corrosion": "yes", "abrasion": "yes"}, "surface_differentiation"),
        ("failure", {"crack": "yes", "process_records": "no"}, "cause_unresolved"),
    ],
)
def test_synthetic_technical_scenarios(client, task, observations, code):
    r = client.post(
        "/api/v1/technical/consultations",
        json={"task": task, "observations": observations},
    )
    assert r.status_code == 201, r.text
    row = r.json()
    assert code in {
        f["code"]
        for f in row["result"]["hypotheses"] + row["result"]["recommendations"]
    }
    assert not any("certified" in f["text"] for f in row["result"]["hypotheses"])
    response = client.post(
        f"/api/v1/technical/consultations/{row['id']}/answers",
        json={
            "task": task,
            "observations": dict.fromkeys(
                task_catalog()["tasks"][task]["fields"], "unknown"
            ),
        },
    )
    assert response.status_code == 200
    assert not response.json()["result"]["questions"]
    assert response.json()["result"]["deferred_questions"]
    assert response.json()["version"] == row["version"]


def test_technical_scope_validation(client):
    for payload in [
        {"task": "weapon"},
        {"task": "materials", "observations": {"arbitrary": "yes"}},
    ]:
        assert (
            client.post("/api/v1/technical/consultations", json=payload).status_code
            == 422
        )


def test_interval_and_units(client):
    measurement = {
        "parameter": "hardness",
        "method": "Rockwell",
        "unit": "HRC",
        "value": 30,
        "uncertainty": 1,
        "report_id": "Synthetic R1",
        "conditions": "Synthetic identical conditions",
    }

    def invoke(m, lo, hi):
        body = {
            "task": "quality",
            "observations": {},
            "measurement": m,
            "requirement": dict(
                m, lower=lo, upper=hi, specification_id="Synthetic requirement"
            ),
        }
        return client.post("/api/v1/technical/consultations", json=body)

    for lo, hi, code in [(20, 40, "within"), (40, 50, "outside"), (30, 40, "overlap")]:
        response = invoke(measurement, lo, hi)
        assert response.status_code == 201, response.text
        assert code in {f["code"] for f in response.json()["result"]["classifications"]}
    assert invoke(dict(measurement, unit="MPa"), 20, 40).status_code == 422


def test_acquisition_modules(version, candidate):
    from app.inference.engine import ClipsEngine

    seen = set()
    for module in [
        "materials",
        "indigenous",
        "thermal",
        "testing",
        "surface",
        "failure",
    ]:
        result = ClipsEngine().acquire(
            candidate.model_copy(update={"domain_module": module}), version
        )
        assert result.findings
        seen.update(t.fired for t in result.trace)
    result = ClipsEngine().acquire(
        candidate.model_copy(
            update={
                "domain_module": "testing",
                "statement": "Superior and uniquely Sri Lankan claim",
                "technical_evidence": {
                    "method": "Rockwell",
                    "unit": "MPa",
                    "period": "historical",
                },
            }
        ),
        version,
    )
    seen.update(t.fired for t in result.trace)
    assert {
        "val-tech-method-unit",
        "val-tech-historical-scope",
        "val-tech-origin-claim",
    } <= {f.code for f in result.findings}
    rules = json.loads((SHELL / "technical/acquisition.json").read_text())
    assert {r["id"] for r in rules} <= seen


def test_cast_iron_cover_and_differentiate(version):
    engine = TechnicalEngine()
    empty = engine.consult(InvestigationInput(task="materials"), version)
    assert not any(q.code == "graphite_flakes_reported" for q in empty.questions)
    evidence = {
        "cast_iron_documented": "yes",
        "composition": "yes",
        "provenance": "yes",
    }
    partial = engine.consult(
        InvestigationInput(task="materials", observations=evidence), version
    )
    assert {"graphite_flakes_reported", "graphite_spheroids_reported"} <= {
        q.code for q in partial.questions
    }
    result = engine.consult(
        InvestigationInput(
            task="materials",
            observations={
                **evidence,
                "graphite_flakes_reported": "yes",
                "graphite_spheroids_reported": "no",
            },
        ),
        version,
    )
    assert any(h.code == "grey_iron_candidate" for h in result.hypotheses)
    fired = [t.fired for t in result.trace]
    assert (
        fired.index("MAT-CAST-IRON-CONTEXT")
        < fired.index("MAT-GREY_IRON_CANDIDATE")
        < fired.index("MAT-FLAKE-TOUGHNESS")
    )
    assert all(h.state == "possible" for h in result.hypotheses)


def test_thermal_multistep(version):
    result = TechnicalEngine().consult(
        InvestigationInput(
            task="thermal",
            observations={
                "martensite_reported": "yes",
                "tempering_recorded": "yes",
                "alloy_identity_known": "no",
            },
        ),
        version,
    )
    fired = [t.fired for t in result.trace]
    assert (
        fired.index("HT-MARTENSITIC-CONTEXT")
        < fired.index("HT-TEMPERING-EFFECTS")
        < fired.index("HT-ALLOY-EVIDENCE")
    )
    assert (
        next(f for f in result.recommendations if f.rule == "HT-ALLOY-EVIDENCE").source
        == "SCI-006"
    )


def test_technical_session_scope_and_version(client):
    row = client.post(
        "/api/v1/technical/consultations", json={"task": "materials"}
    ).json()
    assert client.get("/api/v1/technical/consultations/" + row["id"]).json() == row
    response = client.post(
        "/api/v1/technical/consultations/" + row["id"] + "/answers",
        json={"task": "failure"},
    )
    assert response.status_code == 409
    assert client.get("/api/v1/technical/consultations/" + row["id"]).json() == row


def test_reviewed_technical_extension_is_pinned_and_rollbackable(client, candidate):
    payload = candidate.model_dump() | {
        "domain_module": "testing",
        "technical_task": "testing",
        "technical_conditions": {"hardness": "yes"},
        "conditions": {},
        "tool": None,
        "technical_evidence": {
            "method": "Rockwell",
            "unit": "HRC",
            "specification": "Synthetic example only",
            "claim_evidence": "Synthetic demo statement",
        },
    }
    a = client.post("/api/v1/acquisitions", json=payload)
    assert a.status_code == 201, a.text
    assert not a.json()["result"]["findings"], a.text
    identifier = a.json()["id"]
    old = client.post(
        "/api/v1/technical/consultations",
        json={
            "task": "testing",
            "scope": "synthetic-demo",
            "observations": {"hardness": "yes"},
        },
    ).json()
    client.post(f"/api/v1/acquisitions/{identifier}/submit").raise_for_status()
    approval = client.post(
        f"/api/v1/review/candidates/{identifier}/approve",
        json={"reason": "Synthetic technical compiler test"},
        headers={"X-Admin-Key": "test-reviewer"},
    )
    assert approval.status_code == 200, approval.text
    new = client.post(
        "/api/v1/technical/consultations",
        json={
            "task": "testing",
            "scope": "synthetic-demo",
            "observations": {"hardness": "yes"},
        },
    ).json()
    assert "EXT-" + identifier in {step["fired"] for step in new["result"]["trace"]}
    pinned = client.post(
        "/api/v1/technical/consultations/" + old["id"] + "/answers", json=old["request"]
    ).json()
    assert "EXT-" + identifier not in {
        step["fired"] for step in pinned["result"]["trace"]
    }
    normal = client.post(
        "/api/v1/technical/consultations",
        json={"task": "testing", "observations": {"hardness": "yes"}},
    ).json()
    assert "EXT-" + identifier not in {
        step["fired"] for step in normal["result"]["trace"]
    }
    client.post(
        "/api/v1/knowledge/versions/1/rollback",
        json={"reason": "Restore test baseline"},
        headers={"X-Admin-Key": "test-reviewer"},
    ).raise_for_status()
    restored = client.post(
        "/api/v1/technical/consultations", json=new["request"]
    ).json()
    assert "EXT-" + identifier not in {
        step["fired"] for step in restored["result"]["trace"]
    }


def test_adaptive_paths_revision_and_deferral(version):
    engine = TechnicalEngine()
    empty = engine.consult(InvestigationInput(task="materials"), version)
    documented = engine.consult(
        InvestigationInput(task="materials", observations={"documentation": "yes"}),
        version,
    )
    assert {q.code for q in empty.questions} == {"documentation"}
    assert {"composition", "cast_iron_documented"} <= {
        q.code for q in documented.questions
    }
    incomplete = engine.consult(
        InvestigationInput(task="surface", observations={"corrosion": "yes"}), version
    )
    assert {"corrosion_possible", "abrasion_possible"} <= {
        h.code for h in incomplete.hypotheses
    }
    revised = engine.consult(
        InvestigationInput(
            task="surface", observations={"corrosion": "yes", "abrasion": "no"}
        ),
        version,
    )
    assert (
        next(h for h in revised.hypotheses if h.code == "abrasion_possible").state
        == "contradicted"
    )
    assert not any(f.code == "surface_differentiation" for f in revised.recommendations)
    unknown = engine.consult(
        InvestigationInput(task="materials", observations={"documentation": "unknown"}),
        version,
    )
    assert not unknown.questions and unknown.deferred_questions
    assert unknown.recommendations
    for f in revised.hypotheses + revised.recommendations:
        assert f.rule in {s.fired for s in revised.trace}
    archived = engine.consult(
        InvestigationInput(task="materials"), version, "technical-1"
    )
    assert len(archived.questions) > len(empty.questions)


def test_irrelevant_evidence_and_unverified_claim_cannot_publish(client, candidate):
    response = client.post(
        "/api/v1/technical/consultations",
        json={"task": "materials", "observations": {"corrosion": "yes"}},
    )
    assert response.status_code == 422
    row = client.post(
        "/api/v1/acquisitions",
        json={
            **candidate.model_dump(),
            "domain_module": "indigenous",
            "statement": "Uniquely Sri Lankan superior treatment",
        },
    ).json()
    assert row["status"] == "draft" and row["result"]["findings"]
    assert (
        client.post("/api/v1/acquisitions/" + row["id"] + "/submit").status_code == 409
    )


def test_native_memory_corresponds_to_trace(version):
    result = TechnicalEngine().consult(
        InvestigationInput(
            task="surface", observations={"corrosion": "yes", "abrasion": "no"}
        ),
        version,
    )
    ids = {
        int(row.split(" ", 1)[0].removeprefix("f-")) for row in result.working_memory
    }
    for step in result.trace:
        before = {
            int(row.split(" ", 1)[0].removeprefix("f-")) for row in step.working_memory
        }
        assert set(step.basis) <= before
        assert set(step.produced) <= ids
        assert not set(step.produced) & before


def test_archived_technical_http_replay(client, version):
    from app.database.runtime import transaction
    from app.services.technical import Investigation

    payload = InvestigationInput(task="materials")
    old = Investigation(
        id="archived-technical-session",
        version=version.id,
        release="technical-1",
        request=payload,
        result=TechnicalEngine().consult(payload, version, "technical-1"),
    )
    with transaction() as store:
        store.put("investigation", old.id, old)
    response = client.post(
        f"/api/v1/technical/consultations/{old.id}/answers", json=payload.model_dump()
    )
    assert response.status_code == 200
    replay = response.json()
    assert replay["release"] == "technical-1" and replay["version"] == old.version
    assert replay["result"]["trace"] == [s.model_dump() for s in old.result.trace]
    current = client.post(
        "/api/v1/technical/consultations", json=payload.model_dump()
    ).json()
    assert current["release"] == "technical-2"
    assert len(current["result"]["questions"]) < len(replay["result"]["questions"])
    for _ in range(2):
        current = client.post(
            f"/api/v1/technical/consultations/{current['id']}/answers",
            json={"task": "materials", "observations": {"documentation": "unknown"}},
        ).json()
        assert not current["result"]["questions"]
        assert current["result"]["evidence_status"]["unavailable"] == ["documentation"]
