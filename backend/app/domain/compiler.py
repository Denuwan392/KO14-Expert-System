"""One constrained evidence-request grammar. Prose never enters executable code."""

import re

from app.schemas.contracts import Candidate

ACTIONS = {
    "request_history": "Request a dated account of previous use and repairs.",
    "request_inspection": "Request an independent inspection of the reported condition.",
    "request_material_record": "Request specimen-linked material documentation.",
}


def compile_rule(identifier: str, candidate: Candidate) -> str:
    c = Candidate.model_validate(candidate.model_dump())
    if (
        not re.fullmatch(r"[a-f0-9]{32}", identifier)
        or not c.task
        or not c.conditions
        or not c.conclusion
    ):
        raise ValueError("Incomplete supported evidence-request production")
    predicates = dict(c.conditions)
    predicates.update({k: "no" if v == "yes" else "yes" for k, v in c.unless.items()})
    lhs = [f'(investigation (task "{c.task}") (scope "{c.scope}"))']
    lhs += [
        f'(technical-input (key "{k}") (value "{v}"))'
        for k, v in sorted(predicates.items())
    ]
    evidence = " ".join(f'"{k}={v}"' for k, v in sorted(predicates.items()))
    return (
        f"; Purpose: reviewed evidence request.\n; Conditions: explicit task, scope and evidence below.\n"
        "; Consequence: request further evidence.\n; Source: approved canonical candidate in the knowledge version.\n"
        "; Scope: no certification or process instructions.\n"
        f"(defrule EXT-{identifier}\n (declare (salience 15))\n "
        + "\n ".join(lhs)
        + f'\n =>\n (assert (recommendation (code "{c.conclusion}") (rule "EXT-{identifier}") (text "{ACTIONS[c.conclusion]}") (evidence {evidence}) (priority 15))))'
    )
