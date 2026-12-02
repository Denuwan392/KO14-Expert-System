"""Restricted production grammar. Text payloads never enter generated code."""

import re

from app.schemas.contracts import Candidate

ACTIONS = {
    "identity_documented": "A material identity record is reported as available.",
    "identity_unresolved": "The reported material identity lacks documentation.",
    "request_history": "Request a dated account of previous use and repairs.",
    "request_inspection": "Request an independent inspection of the reported condition.",
    "request_material_record": "Request documentation identifying the implement material.",
}


def compile_rule(identifier: str, candidate: Candidate) -> str:
    c = Candidate.model_validate(candidate.model_dump())
    if c.technical_conditions:
        if not re.fullmatch(r"[a-f0-9]{32}", identifier) or c.conclusion not in {
            "request_history",
            "request_inspection",
            "request_material_record",
        }:
            raise ValueError("Unsupported technical evidence request")
        lhs = [f'(investigation (task "{c.technical_task}") (scope "{c.scope}"))']
        lhs.extend(
            f'(technical-input (key "{key}") (value "{value}"))'
            for key, value in sorted(c.technical_conditions.items())
        )
        return (
            f"; Purpose: request further technical evidence.\n"
            "; Conditions: reviewed task, scope and finite predicates below.\n"
            "; Consequence: evidence-request recommendation.\n"
            "; Source: approved candidate source and review in the pinned version snapshot.\n"
            "; Scope: existing evidence for ordinary components.\n"
            f"(defrule EXT-{identifier}\n (declare (salience 15))\n "
            + "\n ".join(lhs)
            + f'\n => (assert (recommendation (code "{c.conclusion}") (rule "EXT-{identifier}") (text "{ACTIONS[c.conclusion]}") (priority 15))))'
        )
    if (
        not re.fullmatch(r"[a-f0-9]{32}", identifier)
        or not c.tool
        or not c.conditions
        or not c.conclusion
    ):
        raise ValueError("Incomplete production")
    if c.category == "classification":
        expected = "yes" if c.conclusion == "identity_documented" else "no"
        if c.conditions.get("material_known") != expected:
            raise ValueError(
                "Identity classification requires the matching material-record observation"
            )
    target = (
        "classification-result" if c.category == "classification" else "recommendation"
    )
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
        f"; Purpose: reviewed {c.category}.\n"
        "; Conditions: named tool, scope and explicit predicates below.\n"
        f"; Consequence: emit {target}.\n"
        f"; Source: canonical approved candidate {identifier}.\n"
        "; Scope: preliminary assessment only.\n"
        f"(defrule {rule}\n  (declare (salience 15))\n  "
        + "\n  ".join(lhs)
        + f'\n  =>\n  (assert ({target} (code "{c.conclusion}") (text "{ACTIONS[c.conclusion]}") '
        + f'(rule "{rule}") (evidence {" ".join(evidence)}))))'
    )
