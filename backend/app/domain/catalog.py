import json
import re
from functools import lru_cache

from app.core.config import KB, SHELL
from app.schemas.contracts import Record, Rule, Source


@lru_cache
def sources() -> dict[str, Source]:
    return {
        row["id"]: Source(**row)
        for row in json.loads((KB / "sources.json").read_text(encoding="utf-8"))
    }


@lru_cache
def rules(release: int = 2) -> dict[str, Rule]:
    catalog = {}
    metadata = (
        KB / "reasoning/catalog.json"
        if release == 2
        else SHELL / "releases/phase1-catalog.json"
    )
    for row in json.loads(metadata.read_text(encoding="utf-8")):
        if release == 1:
            row["path"] = "expert_system/releases/phase1.clp"
        content = (SHELL.parent / row["path"]).read_text(encoding="utf-8")
        match = re.search(
            r"^\(defrule " + re.escape(row["id"]) + r"\n.*?(?=^;|\Z)",
            content,
            re.MULTILINE | re.DOTALL,
        )
        if match is None:
            raise ValueError(f"Missing executable rule {row['id']}")
        catalog[row["id"]] = Rule(**row, code=match.group().strip())
    return catalog


@lru_cache
def technical_rules() -> dict[str, Rule]:
    root = SHELL / "technical"
    catalog = json.loads((root / "catalog.json").read_text()) + json.loads(
        (root / "acquisition.json").read_text()
    )
    return {
        row["id"]: Rule(**row, locator=sources()[row["source_id"]].section)
        for row in catalog
    }


@lru_cache
def records() -> dict[str, Record]:
    items = [
        Record(**r)
        for path in sorted(KB.glob("*/records.json"))
        for r in json.loads(path.read_text(encoding="utf-8"))
    ]
    for rule in (rules() | technical_rules()).values():
        items.append(
            Record(
                id=rule.id,
                category=rule.category,
                domain="KO14 preliminary assessment and acquisition",
                conditions=rule.conditions,
                conclusion=rule.conclusion,
                alternatives=(
                    ["elastic_response"]
                    if rule.id == "DIA-DEFORM-001"
                    else ["permanent_set"]
                    if rule.id == "DIA-RECOVERY-001"
                    else []
                ),
                constraints=["Bounded KO14 workflow"],
                exceptions=[],
                source_id=rule.source_id,
                section=rule.locator or sources()[rule.source_id].section,
                evidence=rule.explanation,
                knowledge_type="project inference strategy",
                evidence_status="inferred",
                review_status="approved",
                version=3 if rule.id in technical_rules() else 1,
                explanation=rule.explanation,
                rule_id=rule.id,
                path=rule.path,
            )
        )
    return {r.id: r for r in items}
