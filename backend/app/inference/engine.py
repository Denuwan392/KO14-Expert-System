"""One isolated native CLIPS environment per consultation or acquisition."""

import json
import re
from pathlib import Path
from typing import Any, Protocol

import clips

from app.core.config import KB, SHELL
from app.domain.catalog import base_digest, records, rules, task_catalog
from app.schemas.contracts import (
    Candidate,
    ConsultationInput,
    Finding,
    Result,
    Step,
    Version,
)


class InferenceFailure(RuntimeError):
    pass


class Inference(Protocol):
    def consult(self, case: ConsultationInput, version: Version) -> Result: ...
    def acquire(self, candidate: Candidate, version: Version) -> Result: ...


def predicates(c: Candidate) -> dict[str, str]:
    return {
        **c.conditions,
        **{k: "no" if v == "yes" else "yes" for k, v in c.unless.items()},
    }


def predicate_extent(candidate: Candidate, active: Candidate) -> str | None:
    if (
        (candidate.task, candidate.scope) != (active.task, active.scope)
        or not candidate.conditions
        or not candidate.conclusion
    ):
        return None
    left, right = predicates(candidate), predicates(active)
    if any(left[k] != right[k] for k in left.keys() & right.keys()):
        return None
    if left == right:
        return "equal"
    if left.items() < right.items():
        return "broader"
    if right.items() < left.items():
        return "narrower"
    return "intersection"


class ClipsEngine:
    def __init__(self, limit: int = 128):
        self.limit = limit

    def environment(self, version: Version) -> Any:
        if version.base_digest != base_digest():
            raise InferenceFailure(
                "Knowledge code changed. Restore the matching Git revision or explicitly initialize a reviewed base; saved results remain readable."
            )
        env = clips.Environment()
        env.strategy = clips.Strategy.BREADTH
        for path in json.loads((SHELL / "manifest.json").read_text())["load_order"]:
            env.load(str(SHELL / path))
        catalog = rules(version)
        for key, rule in catalog.items():
            if key.startswith("EXT-"):
                env.load(
                    str(
                        Path(rule.path)
                        if Path(rule.path).is_absolute()
                        else SHELL.parent / rule.path.removeprefix("backend/")
                    )
                )
        env.reset()
        for rule in catalog.values():
            env.find_template("rule-provenance").assert_fact(
                rule=rule.id, source=rule.source_id
            )
        referenced = {
            identifier
            for rule in catalog.values()
            for identifier in re.findall(r'\(passage \(id "([^"]+)"', rule.code)
        }
        for identifier in sorted(referenced):
            record = records()[identifier]
            env.find_template("passage").assert_fact(
                id=record.id, statement=record.conclusion
            )
        uses = json.loads((KB / "reasoning/source_uses.json").read_text())
        uses.update(
            {k: [v.use] for k, v in version.grants.items() if v.status == "approved"}
        )
        for key, permissions in uses.items():
            for scope, eligible in [
                (
                    "normal",
                    bool(
                        set(permissions)
                        & {"scientific_principle", "operational_engineering_guidance"}
                    ),
                ),
                ("synthetic-demo", "synthetic_demonstration" in permissions),
            ]:
                if eligible:
                    env.find_template("eligible-source").assert_fact(
                        id=key, scope=scope
                    )
        return env

    def consult(self, case: ConsultationInput, version: Version) -> Result:
        env = self.environment(version)
        env.find_template("investigation").assert_fact(task=case.task, scope=case.scope)
        if case.task == "indigenous":
            env.find_template("technical-term").assert_fact(value=case.term.casefold())
            env.find_template("profile-query").assert_fact(
                term=case.term.casefold(),
                crop=case.crop or "unknown",
                size=case.size or "unknown",
            )
        fields = task_catalog()["tasks"][case.task]["fields"]
        for key in fields:
            env.find_template("technical-input").assert_fact(
                key=key, value=case.observations.get(key, "unknown")
            )
        if case.measurement:
            env.find_template("test-report").assert_fact(
                parameter=case.measurement.parameter
            )
        if case.measurement and case.requirement:
            m, q = case.measurement, case.requirement
            env.find_template("comparison").assert_fact(
                comparable="yes"
                if (m.parameter, m.method, m.unit, m.conditions)
                == (q.parameter, q.method, q.unit, q.conditions)
                else "no",
                low=m.value - m.uncertainty,
                high=m.value + m.uncertainty,
                minimum=q.lower,
                maximum=q.upper,
            )
        result = self.evaluate(env, version)
        for question in result.questions.copy():
            if case.observations.get(question.code) == "unknown" or (
                question.code in {"crop", "size"}
                and getattr(case, question.code) == "unknown"
            ):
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
        result.evidence_status = {
            "pending": [q.code for q in result.questions],
            "deferred": [q.code for q in result.deferred_questions],
            "unavailable": [k for k, v in case.observations.items() if v == "unknown"],
            "conflicting": [
                k for k, v in case.observations.items() if v == "conflicting"
            ],
            "resolved_reports": [
                k for k, v in case.observations.items() if v in {"yes", "no"}
            ],
            "not_currently_selected": sorted(
                set(fields) - set(case.observations) - selected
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
            if any(r.rule == "STR-INSUFFICIENT-OUTCOME" for r in result.recommendations)
            else "The selected evidence queue has ended. Possible causes and applicability still require independent review."
        )
        result.limitations = "Interpretation of reported evidence only. No grade certification, process schedule or fitness-for-use decision. Historical terminology does not establish contemporary practice."
        return result

    def acquire(self, c: Candidate, version: Version) -> Result:
        env = self.environment(version)
        env.find_template("knowledge-candidate").assert_fact(scope=c.scope)
        for key, active in version.entries.items():
            extent = predicate_extent(c, active)
            if extent:
                env.find_template("relationship").assert_fact(
                    extent=extent,
                    spelling="same"
                    if c.conditions == active.conditions and c.unless == active.unless
                    else "different",
                    proposed=c.conclusion,
                    existing=active.conclusion,
                    other="EXT-" + key,
                )
        for name in (
            "material_identity",
            "property",
            "method",
            "unit",
            "specification",
            "period",
            "locality",
            "claim_evidence",
        ):
            env.find_template("field").assert_fact(
                key="technical-" + name,
                value=c.evidence.get(name, "missing").strip().casefold(),
            )
        env.find_template("field").assert_fact(
            key="domain-module",
            value="testing" if c.task == "quality" else c.task or "unselected",
        )
        field = env.find_template("field")
        for key, value in c.model_dump().items():
            if not value:
                field.assert_fact(key=key, value="missing")
        if (
            c.alternatives
            and c.differentiation
            and " ".join(c.alternatives.casefold().split())
            == " ".join(c.differentiation.casefold().split())
        ):
            field.assert_fact(key="same_differentiator", value="present")
        if any(
            t in c.statement.casefold()
            for t in ("caused by", "always causes", "proves that")
        ):
            field.assert_fact(key="causal_wording", value="present")
        if (
            c.exceptions
            and c.exceptions.casefold().startswith(("except when", "unless "))
            and not c.unless
        ):
            field.assert_fact(key="narrative_exception", value="present")
        if c.terminology:
            field.assert_fact(key="descriptor", value=c.terminology.casefold())
        field.assert_fact(key="statement", value=c.statement.casefold())
        field.assert_fact(key="confidence-claim", value=c.confidence)
        grant = version.grants.get(c.source_id or "")
        if (
            grant
            and c.section
            and grant.source.section.strip().casefold() != c.section.strip().casefold()
        ):
            field.assert_fact(key="passage_mismatch", value="present")
        if c.source_id:
            field.assert_fact(key="citation", value=c.source_id)
        result = self.evaluate(env, version)
        result.limitations = "Structured and lexical checks only. A reviewer must inspect the cited evidence and applicability."
        return result

    def evaluate(self, env: Any, version: Version) -> Result:
        trace: list[Step] = []
        fact_text = {f.index: str(f) for f in env.facts()}
        premises: dict[int, list[str]] = {}
        while agenda := list(env.activations()):
            if len(trace) >= self.limit:
                raise InferenceFailure("CLIPS firing limit reached")
            step = Step(
                working_memory=[f"f-{f.index} {f}" for f in env.facts()],
                agenda=[a.name for a in agenda],
                fired=agenda[0].name,
                activation=str(agenda[0]),
                conflict_set=[str(a) for a in agenda],
            )
            step.basis = [int(n) for n in re.findall(r"\bf-(\d+)", step.activation)]
            if env.run(1) != 1:
                raise InferenceFailure("CLIPS could not fire the selected activation")
            for native in env.facts():
                if native.index not in fact_text:
                    fact_text[native.index] = str(native)
                    step.produced.append(native.index)
                    premises[native.index] = [
                        fact_text[n] for n in step.basis if n in fact_text
                    ]
            trace.append(step)
        origins = {r.id: r.source_id for r in rules().values()}
        origins.update(
            {"EXT-" + k: v.source_id or "" for k, v in version.entries.items()}
        )
        hypothesis_layers = {
            "crack_symptom": "observable_symptom",
            "deformation_symptom": "observable_symptom",
            "plastic_behaviour": "possible_mechanism",
            "elastic_response": "physical_behaviour",
            "permanent_set": "physical_behaviour",
            "iron_corrosion": "possible_mechanism",
        }
        output: dict[str, list[Finding]] = {}
        for fact in env.facts():
            kind = fact.template.name
            if kind in (
                "hypothesis",
                "supporting-evidence",
                "contradicting-evidence",
                "question",
                "recommendation",
                "validation-finding",
                "classification-result",
                "explanation-event",
            ):
                data = dict(fact)
                layer = {
                    "question": "evidence_requirement",
                    "recommendation": "inspection_requirement",
                    "classification-result": "functional_classification",
                    "hypothesis": hypothesis_layers.get(
                        data["code"], "alternative_explanation"
                    ),
                }.get(kind, kind.replace("-", "_"))
                if kind == "hypothesis" and data["rule"].startswith("HIS-"):
                    layer = "documented_classification"
                output.setdefault(kind, []).append(
                    Finding(
                        **data,
                        source=origins[data["rule"]],
                        layer=layer,
                        fact_id=fact.index,
                        premises=premises.get(fact.index, []),
                    )
                )
        hypotheses = {f.code: f for f in output.get("hypothesis", [])}
        explanations = output.get("explanation-event", [])
        for kind in ("supporting-evidence", "contradicting-evidence"):
            for evidence in output.get(kind, []):
                hypotheses[evidence.code] = evidence
                explanations.append(evidence)
        explanations.extend(
            f
            for kind in ("question", "recommendation", "classification-result")
            for f in output.get(kind, [])
        )
        return Result(
            working_memory=[f"f-{f.index} {f}" for f in env.facts()],
            version=version.id,
            classifications=output.get("classification-result", []),
            question_status="open" if output.get("question") else "complete",
            hypotheses=list(hypotheses.values()),
            questions=sorted(
                output.get("question", []), key=lambda f: (-f.priority, f.code)
            ),
            recommendations=output.get("recommendation", []),
            findings=output.get("validation-finding", []),
            explanations=explanations,
            trace=trace,
        )
