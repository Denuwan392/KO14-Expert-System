"""Restricted production grammar. Text payloads never enter generated code."""

import re

from app.schemas.contracts import Candidate

ACTIONS = {
    "request_history": "Request a dated account of previous use and repairs.",
    "request_inspection": "Request an independent inspection of the reported condition.",
    "request_material_record": "Request documentation identifying the implement material.",
}


def compile_rule(identifier: str, candidate: Candidate) -> str:
    c = Candidate.model_validate(candidate.model_dump())
    if (
        not re.fullmatch(r"[a-f0-9]{32}", identifier)
        or not c.tool
        or not c.conditions
        or not c.conclusion
    ):
        raise ValueError("Incomplete production")
    rule = f"EXT-{identifier}"
    lhs = [f'(consultation (tool "{c.tool}") (scope "{c.scope}"))']
    evidence = []
    for key, value in sorted(c.conditions.items()):
        lhs.append(f'(observation (key "{key}") (value "{value}"))')
        evidence.append(f'"{key}={value}"')
    for key, value in sorted(c.unless.items()):
        # Require explicit evidence against the exception. Unknown cannot authorize activation.
        opposite = "no" if value == "yes" else "yes"
        lhs.append(f'(observation (key "{key}") (value "{opposite}"))')
        evidence.append(f'"{key}={opposite}"')
    return (
        "; Purpose: request further evidence.\n"
        "; Conditions: named tool, scope and explicit predicates below.\n"
        "; Consequence: append a recommendation.\n"
        f"; Source: canonical approved candidate {identifier}.\n"
        "; Scope: preliminary assessment only.\n"
        f"(defrule {rule}\n  (declare (salience 15))\n  "
        + "\n  ".join(lhs)
        + f'\n  =>\n  (assert (recommendation (code "{c.conclusion}") (text "{ACTIONS[c.conclusion]}") '
        + f'(rule "{rule}") (evidence {" ".join(evidence)}))))'
    )
