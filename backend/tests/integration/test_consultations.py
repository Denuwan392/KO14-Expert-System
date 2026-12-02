import pytest

from app.domain.catalog import rules, task_catalog
from app.inference.engine import ClipsEngine
from app.schemas.contracts import ConsultationInput, Version


def consultation_firings():
    seen = set()
    v = Version(id=1, parent=None, entries={}, reason="Synthetic task tests")
    for task, item in task_catalog()["tasks"].items():
        for value in ["yes", "no", "unknown", "conflicting"]:
            r = ClipsEngine().consult(
                ConsultationInput(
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
            for t in ClipsEngine()
            .consult(ConsultationInput(task="indigenous", term=term), v)
            .trace
        )
    expected = {
        r.id
        for r in rules().values()
        if r.path.rsplit("/", 1)[-1] not in {"acquisition.clp", "validation.clp"}
    } | {"VAL-TECHNICAL-CONFLICT"}
    for term in [
        "udalu",
        "de-keti",
        "gal-torapanaya",
        "lokuru",
        "yapas",
        "yabora",
        "siyadoris collection",
        "udalu gaanawa",
    ]:
        seen.update(
            t.fired
            for t in ClipsEngine()
            .consult(ConsultationInput(task="indigenous", term=term), v)
            .trace
        )
    seen.update(
        t.fired
        for t in ClipsEngine()
        .consult(
            ConsultationInput(
                task="indigenous", term="de-keti", crop="kurakkan", size="smaller"
            ),
            v,
        )
        .trace
    )
    for task, obs in [
        ("materials", {"file_skates": "yes", "composition": "no"}),
        ("failure", {"crack": "yes", "process_records": "no"}),
        ("failure", {"deformation": "yes", "persistent": "no"}),
        ("thermal", {"hardness": "yes", "toughness": "no"}),
    ]:
        seen.update(
            t.fired
            for t in ClipsEngine()
            .consult(ConsultationInput(task=task, observations=obs), v)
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
            for t in ClipsEngine()
            .consult(
                ConsultationInput(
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
            for t in ClipsEngine()
            .consult(
                ConsultationInput.model_validate({"task": task, "observations": obs}),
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
        for t in ClipsEngine()
        .consult(
            ConsultationInput.model_validate(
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
            for t in ClipsEngine()
            .consult(
                ConsultationInput.model_validate(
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
            for t in ClipsEngine()
            .consult(ConsultationInput(task="surface", observations=obs), v)
            .trace
        )
    assert seen == expected
    return seen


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
        "/api/v1/consultations",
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
        f"/api/v1/consultations/{row['id']}/answers",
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
        assert client.post("/api/v1/consultations", json=payload).status_code == 422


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
        return client.post("/api/v1/consultations", json=body)

    for lo, hi, code in [(20, 40, "within"), (40, 50, "outside"), (30, 40, "overlap")]:
        response = invoke(measurement, lo, hi)
        assert response.status_code == 201, response.text
        assert code in {f["code"] for f in response.json()["result"]["classifications"]}
    assert invoke(dict(measurement, unit="MPa"), 20, 40).status_code == 422


def test_acquisition_modules(version, candidate):
    for task in ["materials", "indigenous", "thermal", "testing", "surface", "failure"]:
        result = ClipsEngine().acquire(
            candidate.model_copy(
                update={"task": task, "conditions": {}, "evidence": {}}
            ),
            version,
        )
        assert any(f.rule == "ACQ-REQUIRED-FIELD" for f in result.findings)
    result = ClipsEngine().acquire(
        candidate.model_copy(
            update={
                "statement": "Superior and uniquely Sri Lankan claim",
                "evidence": {
                    "method": "Rockwell",
                    "unit": "MPa",
                    "period": "historical",
                },
            }
        ),
        version,
    )
    assert {
        "val-tech-method-unit",
        "val-tech-historical-scope",
        "val-tech-origin-claim",
    } <= {f.code for f in result.findings}


def test_cast_iron_cover_and_differentiate(version):
    engine = ClipsEngine()
    empty = engine.consult(ConsultationInput(task="materials"), version)
    assert not any(q.code == "graphite_flakes_reported" for q in empty.questions)
    evidence = {
        "cast_iron_documented": "yes",
        "composition": "yes",
        "provenance": "yes",
    }
    partial = engine.consult(
        ConsultationInput(task="materials", observations=evidence), version
    )
    assert {"graphite_flakes_reported", "graphite_spheroids_reported"} <= {
        q.code for q in partial.questions
    }
    result = engine.consult(
        ConsultationInput(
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
    result = ClipsEngine().consult(
        ConsultationInput(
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


def test_session_scope_revision_and_repeated_unknown(client):
    row = client.post("/api/v1/consultations", json={"task": "materials"}).json()
    assert client.get("/api/v1/consultations/" + row["id"]).json() == row
    response = client.post(
        "/api/v1/consultations/" + row["id"] + "/answers",
        json={"task": "failure"},
    )
    assert response.status_code == 409
    assert client.get("/api/v1/consultations/" + row["id"]).json() == row

    for _ in range(2):
        unknown = client.post(
            f"/api/v1/consultations/{row['id']}/answers",
            json={"task": "materials", "observations": {"documentation": "unknown"}},
        ).json()
        assert not unknown["result"]["questions"]
        assert unknown["result"]["evidence_status"]["unavailable"] == ["documentation"]
    revised = client.post(
        f"/api/v1/consultations/{row['id']}/answers",
        json={"task": "materials", "observations": {"documentation": "yes"}},
    ).json()
    assert (
        revised["result"]["questions"] and not revised["result"]["deferred_questions"]
    )


def test_reviewed_technical_extension_is_pinned_and_rollbackable(client, candidate):
    payload = candidate.model_dump() | {"conditions": {"hardness": "yes"}}
    a = client.post("/api/v1/acquisitions", json=payload)
    assert a.status_code == 201, a.text
    assert not a.json()["result"]["findings"], a.text
    identifier = a.json()["id"]
    old = client.post(
        "/api/v1/consultations",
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
        "/api/v1/consultations",
        json={
            "task": "testing",
            "scope": "synthetic-demo",
            "observations": {"hardness": "yes"},
        },
    ).json()
    assert "EXT-" + identifier in {step["fired"] for step in new["result"]["trace"]}
    pinned = client.post(
        "/api/v1/consultations/" + old["id"] + "/answers", json=old["request"]
    ).json()
    assert "EXT-" + identifier not in {
        step["fired"] for step in pinned["result"]["trace"]
    }
    normal = client.post(
        "/api/v1/consultations",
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
    restored = client.post("/api/v1/consultations", json=new["request"]).json()
    assert "EXT-" + identifier not in {
        step["fired"] for step in restored["result"]["trace"]
    }


def test_adaptive_paths_revision_and_deferral(version):
    engine = ClipsEngine()
    empty = engine.consult(ConsultationInput(task="materials"), version)
    documented = engine.consult(
        ConsultationInput(task="materials", observations={"documentation": "yes"}),
        version,
    )
    assert {q.code for q in empty.questions} == {"documentation"}
    assert {"composition", "cast_iron_documented"} <= {
        q.code for q in documented.questions
    }
    incomplete = engine.consult(
        ConsultationInput(task="surface", observations={"corrosion": "yes"}), version
    )
    assert {"corrosion_possible", "abrasion_possible"} <= {
        h.code for h in incomplete.hypotheses
    }
    revised = engine.consult(
        ConsultationInput(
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
        ConsultationInput(task="materials", observations={"documentation": "unknown"}),
        version,
    )
    assert not unknown.questions and unknown.deferred_questions
    assert unknown.recommendations
    for f in revised.hypotheses + revised.recommendations:
        assert f.rule in {s.fired for s in revised.trace}


def test_irrelevant_evidence_and_unverified_claim_cannot_publish(client, candidate):
    response = client.post(
        "/api/v1/consultations",
        json={"task": "materials", "observations": {"corrosion": "yes"}},
    )
    assert response.status_code == 422
    row = client.post(
        "/api/v1/acquisitions",
        json={
            **candidate.model_dump(),
            "task": "indigenous",
            "conditions": {},
            "statement": "Uniquely Sri Lankan superior treatment",
        },
    ).json()
    assert row["status"] == "draft" and row["result"]["findings"]
    assert (
        client.post("/api/v1/acquisitions/" + row["id"] + "/submit").status_code == 409
    )


def test_native_memory_corresponds_to_trace(version):
    result = ClipsEngine().consult(
        ConsultationInput(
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
