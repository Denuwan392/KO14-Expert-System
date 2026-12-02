"""Per-run CLIPS environment. Capture the first activation, then verify one firing."""

import json
from typing import Any, Protocol, get_args

import clips

from app.core.config import SHELL
from app.domain.catalog import rules
from app.domain.compiler import compile_rule
from app.schemas.contracts import Candidate, Case, Finding, Key, Result, Step, Version


class InferenceFailure(RuntimeError):
    pass


class Inference(Protocol):
    def consult(self, case: Case, version: Version) -> Result: ...
    def acquire(self, c: Candidate, version: Version) -> Result: ...


def signature(c: Candidate) -> str:
    required = dict(c.conditions)
    required.update(
        {key: "no" if value == "yes" else "yes" for key, value in c.unless.items()}
    )
    return ",".join(f"{key}={value}" for key, value in sorted(required.items()))


class ClipsEngine:
    def __init__(self, limit: int = 128):
        self.limit = limit

    def environment(self, version: Version) -> Any:
        env = clips.Environment()
        env.strategy = clips.Strategy.BREADTH
        for path in json.loads((SHELL / "manifest.json").read_text(encoding="utf-8"))[
            "load_order"
        ]:
            env.load(str(SHELL / path))
        for identifier, candidate in sorted(version.entries.items()):
            env.build(compile_rule(identifier, candidate))
        env.reset()
        return env

    def consult(self, case: Case, version: Version) -> Result:
        env = self.environment(version)
        env.find_template("consultation").assert_fact(
            tool=case.tool, scope=case.scope, activity=case.intended_use
        )
        for key in get_args(Key):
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
        return self.evaluate(env, version)

    def acquire(self, c: Candidate, version: Version) -> Result:
        env = self.environment(version)

        def insert(kind: str, item: Candidate) -> None:
            env.find_template(kind).assert_fact(
                tool=item.tool or "",
                scope=item.scope,
                signature=signature(item),
                action=item.conclusion or "",
            )

        insert("knowledge-candidate", c)
        for existing in version.entries.values():
            insert("known-rule", existing)
        field = env.find_template("field")
        for key, value in c.model_dump().items():
            if not value:
                field.assert_fact(key=key, value="missing")
        if c.terminology:
            field.assert_fact(key="descriptor", value=c.terminology.casefold())
        field.assert_fact(key="statement", value=c.statement.casefold())
        field.assert_fact(key="confidence-claim", value=c.confidence)
        if c.source_id:
            field.assert_fact(key="citation", value=c.source_id)
        result = self.evaluate(env, version)
        result.limitations = "Structured and lexical checks only. A reviewer must inspect the cited evidence and applicability."
        return result

    def evaluate(self, env: Any, version: Version) -> Result:
        trace: list[Step] = []
        while agenda := list(env.activations()):
            if len(trace) >= self.limit:
                raise InferenceFailure("CLIPS firing limit reached")
            step = Step(
                agenda=[a.name for a in agenda],
                fired=agenda[0].name,
                activation=str(agenda[0]),
                conflict_set=[str(a) for a in agenda],
            )
            if env.run(1) != 1:
                raise InferenceFailure("CLIPS could not fire the selected activation")
            trace.append(step)
        origins = {r.id: r.source_id for r in rules().values()}
        origins.update(
            {"EXT-" + k: v.source_id or "" for k, v in version.entries.items()}
        )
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
                "explanation-event",
            ):
                data = dict(fact)
                output.setdefault(kind, []).append(
                    Finding(**data, source=origins[data["rule"]])
                )
        hypotheses = {f.code: f for f in output.get("hypothesis", [])}
        explanations = output.get("explanation-event", [])
        for kind in ("supporting-evidence", "contradicting-evidence"):
            for evidence in output.get(kind, []):
                hypotheses[evidence.code] = evidence
                explanations.append(evidence)
        return Result(
            hypotheses=list(hypotheses.values()),
            questions=sorted(
                output.get("question", []), key=lambda f: (-f.priority, f.code)
            ),
            recommendations=output.get("recommendation", []),
            findings=output.get("validation-finding", []),
            explanations=explanations,
            trace=trace,
        )
