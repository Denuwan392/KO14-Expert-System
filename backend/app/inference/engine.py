"""Per-run CLIPS environment. Capture the first activation, then verify one firing."""

import json
import re
from typing import Any, Protocol, get_args

import clips

from app.core.config import KB, SHELL
from app.domain.catalog import records, rules
from app.domain.compiler import compile_rule
from app.schemas.contracts import (
    Candidate,
    Case,
    Finding,
    Key,
    ProfileQuery,
    Result,
    Step,
    Version,
)


class InferenceFailure(RuntimeError):
    pass


class Inference(Protocol):
    def consult(
        self, case: Case, version: Version, deferred: tuple[Key, ...] = ()
    ) -> Result: ...
    def acquire(self, c: Candidate, version: Version) -> Result: ...


def predicates(c: Candidate) -> dict[str, str]:
    required: dict[str, str] = {
        k: v for k, v in (c.technical_conditions or c.conditions).items()
    }
    required.update(
        {key: "no" if value == "yes" else "yes" for key, value in c.unless.items()}
    )
    return required


def predicate_extent(candidate: Candidate, active: Candidate) -> str | None:
    if (
        (candidate.tool, candidate.scope, candidate.technical_task)
        != (active.tool, active.scope, active.technical_task)
        or not (candidate.conditions or candidate.technical_conditions)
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

    def environment(
        self,
        version: Version,
        legacy: bool = False,
        technical_acquisition: bool = False,
    ) -> Any:
        env = clips.Environment()
        env.strategy = clips.Strategy.BREADTH
        paths = json.loads((SHELL / "manifest.json").read_text(encoding="utf-8"))[
            "load_order"
        ]
        for path in ["releases/phase1.clp"] if legacy else paths:
            env.load(str(SHELL / path))
        for identifier, candidate in sorted(version.entries.items()):
            if not candidate.technical_conditions:
                env.build(compile_rule(identifier, candidate))
        if technical_acquisition:
            env.load(str(SHELL / "technical/acquisition.clp"))
        env.reset()
        if not legacy:
            uses = json.loads(
                (KB / "reasoning/source_uses.json").read_text(encoding="utf-8")
            )
            uses.update(
                {
                    key: [grant.use]
                    for key, grant in version.grants.items()
                    if grant.status == "approved"
                }
            )
            for key, permissions in uses.items():
                if set(permissions) & {
                    "scientific_principle",
                    "operational_engineering_guidance",
                }:
                    env.find_template("eligible-source").assert_fact(
                        id=key, scope="normal"
                    )
                if "synthetic_demonstration" in permissions:
                    env.find_template("eligible-source").assert_fact(
                        id=key, scope="synthetic-demo"
                    )
            self.load_passages(env)
        return env

    def load_passages(self, env: Any) -> None:
        passage = env.find_template("passage")
        for record_id in sorted({r.record_id for r in rules().values() if r.record_id}):
            passage.assert_fact(id=record_id, statement=records()[record_id].conclusion)

    def consult(
        self, case: Case, version: Version, deferred: tuple[Key, ...] = ()
    ) -> Result:
        env = self.environment(version, legacy=version.release == 1)
        env.find_template("consultation").assert_fact(
            tool=case.tool, scope=case.scope, activity=case.intended_use
        )
        for key in get_args(Key):
            if version.release == 1 and key in {
                "handle_curve",
                "prior_profile_same",
                "blade_affected",
                "same_tool_reference",
            }:
                continue
            value = case.observations.get(key, "unknown")
            if (
                key == "use_known"
                and key not in case.observations
                and case.intended_use != "unknown"
            ):
                value = "yes"
            if value == "unknown":
                env.find_template("unknown").assert_fact(key=key)
            else:
                env.find_template("observation").assert_fact(key=key, value=value)
        result = self.evaluate(env, version)
        for question in result.questions.copy():
            if question.code in deferred:
                result.questions.remove(question)
                result.deferred_questions.append(question)
        result.question_status = (
            "open"
            if result.questions
            else "deferred"
            if result.deferred_questions
            else "complete"
        )
        return result

    def classify(self, query: ProfileQuery, version: Version) -> Result:
        env = self.environment(version)
        env.find_template("profile-query").assert_fact(
            term=query.term.casefold(), crop=query.crop, size=query.size
        )
        result = self.evaluate(env, version)
        result.limitations = "Historical vocabulary and catalogue comparison only. Specimen identity, present function and material require independent evidence."
        return result

    def acquire(self, c: Candidate, version: Version) -> Result:
        env = self.environment(
            version, technical_acquisition=c.domain_module != "legacy"
        )

        env.find_template("knowledge-candidate").assert_fact(
            tool=c.tool or "", scope=c.scope, signature="", action=c.conclusion or ""
        )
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
        additional_sources = {}
        if c.domain_module != "legacy":
            catalog = json.loads((SHELL / "technical/acquisition.json").read_text())
            for field_name in (
                "material_identity",
                "property",
                "method",
                "unit",
                "specification",
                "period",
                "locality",
                "claim_evidence",
            ):
                if not c.technical_evidence.get(field_name):
                    env.find_template("field").assert_fact(
                        key="technical-" + field_name, value="missing"
                    )
            env.find_template("field").assert_fact(
                key="domain-module", value=c.domain_module
            )
            for field_name, value in c.technical_evidence.items():
                env.find_template("field").assert_fact(
                    key="technical-" + field_name, value=value.strip().casefold()
                )
            additional_sources = {r["id"]: r["source_id"] for r in catalog}
        field = env.find_template("field")
        for key, value in c.model_dump().items():
            if c.technical_conditions and key in {"tool", "conditions"}:
                continue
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
        if c.category == "classification" and c.conclusion:
            expected = "yes" if c.conclusion == "identity_documented" else "no"
            if c.conditions.get("material_known") != expected:
                field.assert_fact(key="identity_basis", value="present")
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
        result = self.evaluate(env, version, additional_sources)
        result.limitations = "Structured and lexical checks only. A reviewer must inspect the cited evidence and applicability."
        return result

    def evaluate(
        self, env: Any, version: Version, rule_sources: dict[str, str] | None = None
    ) -> Result:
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
            "visible_discontinuity": "observable_symptom",
            "surface_deterioration": "observable_symptom",
            "plastic_behaviour": "possible_mechanism",
            "elastic_response": "physical_behaviour",
            "permanent_set": "physical_behaviour",
            "preexisting_damage": "contributing_condition",
            "iron_corrosion": "possible_mechanism",
        }
        origins.update(rule_sources or {})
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
                if data["code"] == "tool_context" or data["rule"].startswith("HIS-"):
                    layer = (
                        "documented_classification"
                        if kind == "hypothesis" or data["code"] == "tool_context"
                        else layer
                    )
                if data["code"] in {"limited_assessment", "comparison_limit"}:
                    layer = "qualified_assessment"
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
