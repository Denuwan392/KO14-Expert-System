"""Task-specific evidence interpretation using native CLIPS productions."""

import json
from typing import Literal
from uuid import uuid4

import clips
from pydantic import Field, model_validator

from app.core.config import KB, SHELL
from app.domain.compiler import compile_rule
from app.inference.engine import ClipsEngine
from app.schemas.contracts import Contract, Result, Version

ROOT = SHELL / "technical"
Task = Literal[
    "materials", "indigenous", "thermal", "testing", "quality", "surface", "failure"
]
Answer = Literal["yes", "no", "unknown", "conflicting"]


def task_catalog():
    catalog = json.loads((ROOT / "tasks.json").read_text(encoding="utf-8"))
    groups = {
        "thermal": "heat_treatment",
        "quality": "testing",
        "failure": "failure_analysis",
    }
    examples = {
        "materials": {"documentation": "no", "provenance": "no"},
        "indigenous": {"oil_claim": "yes", "published_source": "no"},
        "thermal": {"hardness": "yes", "toughness": "no"},
        "testing": {"hardness": "yes", "same_scale": "no"},
        "quality": {"specification": "no"},
        "surface": {"corrosion": "yes", "abrasion": "yes"},
        "failure": {"crack": "yes", "process_records": "no"},
    }
    for key, item in catalog["tasks"].items():
        path = KB / groups.get(key, key) / "records.json"
        item["records"] = json.loads(path.read_text()) if path.exists() else []
        item["example"] = {"task": key, "observations": examples[key]}
    return catalog


class Measurement(Contract):
    parameter: Literal[
        "hardness", "tensile_strength", "impact_energy", "Ra", "Rq", "carbon"
    ]
    method: Literal[
        "Rockwell",
        "Vickers",
        "Brinell",
        "tensile",
        "impact",
        "profilometry",
        "chemical",
    ]
    unit: Literal["HRC", "HRBW", "HV", "HBW", "MPa", "J", "um", "mass_percent"]
    value: float = Field(allow_inf_nan=False)
    uncertainty: float = Field(ge=0, allow_inf_nan=False)
    report_id: str = Field(min_length=1, max_length=120)
    conditions: str = Field(min_length=1, max_length=120)

    @model_validator(mode="after")
    def coherent(self):
        allowed = {
            "hardness": {
                "Rockwell": {"HRC", "HRBW"},
                "Vickers": {"HV"},
                "Brinell": {"HBW"},
            },
            "tensile_strength": {"tensile": {"MPa"}},
            "impact_energy": {"impact": {"J"}},
            "Ra": {"profilometry": {"um"}},
            "Rq": {"profilometry": {"um"}},
            "carbon": {"chemical": {"mass_percent"}},
        }
        if self.unit not in allowed[self.parameter].get(self.method, set()):
            raise ValueError("Parameter, test method and unit are incompatible")
        return self


class Requirement(Measurement):
    lower: float = Field(allow_inf_nan=False)
    upper: float = Field(allow_inf_nan=False)
    specification_id: str = Field(min_length=1, max_length=120)

    @model_validator(mode="after")
    def ordered(self):
        if self.lower > self.upper:
            raise ValueError("Requirement bounds must be ordered")
        return self


class InvestigationInput(Contract):
    scope: Literal["normal", "synthetic-demo"] = "normal"
    term: Literal["unknown", "yakede", "yamanno", "pana povanawa", "thalimana"] = (
        "unknown"
    )
    measurement: Measurement | None = None
    requirement: Requirement | None = None
    task: Task
    observations: dict[str, Answer] = Field(default_factory=dict, max_length=12)
    component: Literal["agricultural", "industrial", "historical"] = "industrial"

    @model_validator(mode="after")
    def known_fields(self):
        permitted = set(task_catalog()["tasks"][self.task]["fields"])
        if self.observations.keys() - permitted:
            raise ValueError("Observation is outside the selected task vocabulary")
        return self


class Investigation(Contract):
    id: str
    version: int
    release: Literal["technical-1", "technical-2"] = "technical-2"
    request: InvestigationInput
    result: Result


class TechnicalEngine:
    def consult(
        self,
        payload: InvestigationInput,
        version: Version,
        release: str = "technical-2",
    ) -> Result:
        if release not in {"technical-1", "technical-2"}:
            raise ValueError("Unknown technical release")
        release_root = SHELL / "releases" / release
        env = clips.Environment()
        env.strategy = clips.Strategy.BREADTH
        env.load(str(release_root / "domain.clp"))
        env.load(str(release_root / "templates.clp"))
        catalog = json.loads((release_root / "catalog.json").read_text())
        for path in sorted({row["path"] for row in catalog}):
            env.load(str(release_root / path.rsplit("/", 1)[-1]))
        for identifier, candidate in version.entries.items():
            if candidate.technical_conditions:
                env.build(compile_rule(identifier, candidate))
        env.reset()
        env.find_template("investigation").assert_fact(
            task=payload.task, scope=payload.scope
        )
        env.find_template("technical-term").assert_fact(value=payload.term)
        for key in json.loads((release_root / "tasks.json").read_text())["tasks"][
            payload.task
        ]["fields"]:
            env.find_template("technical-input").assert_fact(
                key=key, value=payload.observations.get(key, "unknown")
            )
        if payload.measurement:
            env.find_template("test-report").assert_fact(
                parameter=payload.measurement.parameter
            )
        if payload.measurement and payload.requirement:
            m, q = payload.measurement, payload.requirement
            comparable = (m.parameter, m.method, m.unit, m.conditions) == (
                q.parameter,
                q.method,
                q.unit,
                q.conditions,
            )
            env.find_template("comparison").assert_fact(
                comparable="yes" if comparable else "no",
                low=m.value - m.uncertainty,
                high=m.value + m.uncertainty,
                minimum=q.lower,
                maximum=q.upper,
            )
        result = ClipsEngine().evaluate(
            env, version, {r["id"]: r["source_id"] for r in catalog}
        )
        result.limitations = "Interpretation of reported evidence only. No grade certification, process schedule or fitness-for-use decision. Supplied records require human verification."
        # Explicit unknown answers remain unresolved, but are deferred rather than repeated.
        for question in result.questions.copy():
            if payload.observations.get(question.code) == "unknown":
                result.questions.remove(question)
                result.deferred_questions.append(question)
        result.question_status = (
            "open"
            if result.questions
            else "deferred"
            if result.deferred_questions
            else "complete"
        )
        selected = {q.code for q in result.questions + result.deferred_questions}
        fields = set(
            json.loads((release_root / "tasks.json").read_text())["tasks"][
                payload.task
            ]["fields"]
        )
        result.evidence_status = {
            "pending": [q.code for q in result.questions],
            "deferred": [q.code for q in result.deferred_questions],
            "unavailable": [
                k for k, v in payload.observations.items() if v == "unknown"
            ],
            "conflicting": [
                k for k, v in payload.observations.items() if v == "conflicting"
            ],
            "resolved_reports": [
                k for k, v in payload.observations.items() if v in {"yes", "no"}
            ],
            "not_currently_selected": sorted(
                fields - set(payload.observations) - selected
            ),
            "unresolved_interpretations": [
                h.code for h in result.hypotheses if h.state == "possible"
            ],
        }
        result.stopping_reason = (
            "Selected evidence is still available to ask."
            if result.questions
            else "Further independent evidence is needed; deferred reports remain unresolved."
            if result.deferred_questions
            else "The available evidence is insufficient for a substantive interpretation; the technical question remains unresolved."
            if any(f.rule == "STR-INSUFFICIENT-OUTCOME" for f in result.recommendations)
            else (
                "No further differentiating question is supported for this goal. Remaining interpretations require independent evidence."
                if any(h.state == "possible" for h in result.hypotheses)
                else "The current goal is addressed within the supplied evidence and knowledge limits."
            )
        )
        return result


def create_investigation(payload: InvestigationInput, service) -> Investigation:
    version = service.current()
    row = Investigation(
        id=uuid4().hex,
        version=version.id,
        request=payload,
        result=TechnicalEngine().consult(payload, version),
    )
    service.store.put("investigation", row.id, row)
    return row
