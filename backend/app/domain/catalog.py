"""Canonical facts, task vocabulary and source-located executable rule catalog."""

import hashlib
import json
import os
import re
from functools import lru_cache
from pathlib import Path

from app.core.config import KB, ROOT, SHELL
from app.schemas.contracts import Record, Rule, Source, Version


@lru_cache
def sources() -> dict[str, Source]:
    return {r["id"]: Source(**r) for r in json.loads((KB / "sources.json").read_text())}


@lru_cache
def records() -> dict[str, Record]:
    # Contextual facts only. Production metadata is a separate catalog.
    return {
        r["id"]: Record(**r)
        for path in sorted(KB.glob("*/records.json"))
        for r in json.loads(path.read_text())
    }


def task_catalog() -> dict:
    data = json.loads((SHELL / "tasks.json").read_text())
    examples = {
        "materials": {"documentation": "no"},
        "indigenous": {"oil_claim": "yes", "published_source": "no"},
        "thermal": {"hardness": "yes", "toughness": "no"},
        "testing": {"hardness": "yes", "same_scale": "no"},
        "quality": {"specification": "no"},
        "surface": {"corrosion": "yes", "abrasion": "yes"},
        "failure": {"deformation": "yes", "persistent": "yes", "process_records": "no"},
    }
    metadata = json.loads((KB / "reasoning/catalog.json").read_text())
    for task, item in data["tasks"].items():
        source_ids = {
            r["source_id"] for r in metadata if r["path"].endswith(item["rule_file"])
        }
        item["records"] = [
            record.model_dump()
            for record in records().values()
            if record.source_id in source_ids
        ]
        item["example"] = {
            "task": task,
            "scope": "synthetic-demo",
            "observations": examples[task],
        }
    return data


def base_digest() -> str:
    digest = hashlib.sha256()
    for path in sorted(
        [
            *SHELL.rglob("*.clp"),
            *KB.glob("*/records.json"),
            KB / "sources.json",
            SHELL / "manifest.json",
            SHELL / "tasks.json",
            KB / "reasoning/catalog.json",
            KB / "reasoning/source_uses.json",
        ]
    ):
        if "approved" not in path.parts:
            digest.update(path.relative_to(ROOT).as_posix().encode())
            digest.update(path.read_bytes())
    return digest.hexdigest()


def production_span(content: str, identifier: str) -> tuple[str, int, int]:
    match = re.search(
        r"^\(defrule " + re.escape(identifier) + r"(?=\s)", content, re.MULTILINE
    )
    if not match:
        raise ValueError(f"Missing production {identifier}")
    depth = 0
    quoted = False
    escaped = False
    comment = False
    for pos in range(match.start(), len(content)):
        c = content[pos]
        if comment:
            if c == "\n":
                comment = False
            continue
        if quoted:
            if escaped:
                escaped = False
            elif c == "\\":
                escaped = True
            elif c == '"':
                quoted = False
            continue
        if c == ";":
            comment = True
        elif c == '"':
            quoted = True
        elif c == "(":
            depth += 1
        elif c == ")":
            depth -= 1
            if depth == 0:
                code = content[match.start() : pos + 1]
                start = content[: match.start()].count("\n") + 1
                return code, start, start + code.count("\n")
    raise ValueError(f"Unbalanced production {identifier}")


def inspect_rule(metadata: dict, path: Path) -> Rule:
    code, start, end = production_span(path.read_text(), metadata["id"])
    lhs, rhs = code.split("=>", 1)
    salience = re.search(r"\(salience (-?\d+)\)", lhs)
    try:
        location = "backend/" + path.relative_to(ROOT).as_posix()
    except ValueError:
        location = str(path)
    return Rule(
        **{
            k: v for k, v in metadata.items() if k not in {"code", "conditions", "path"}
        },
        title=metadata["conclusion"],
        path=location,
        code=code,
        start_line=start,
        end_line=end,
        salience=int(salience[1]) if salience else 0,
        conditions=[
            line.rstrip()
            for line in lhs.splitlines()[1:]
            if line.strip() and not line.lstrip().startswith("(declare ")
        ],
        consequences=rhs.strip().splitlines(),
        tests=[
            "backend/tests/integration/test_api.py::test_approval_cycle"
            if metadata["id"].startswith("EXT-")
            else "backend/tests/rules/test_coverage.py::test_every_production_fires"
        ],
    )


def rules(version: Version | None = None) -> dict[str, Rule]:
    if version and version.base_digest != base_digest():
        from app.repositories.store import Conflict

        raise Conflict(
            "Source inspection requires the matching Git knowledge base. Stored results remain readable; use the matching revision or a separately reviewed database."
        )
    result = {
        r["id"]: inspect_rule(r, ROOT / r["path"])
        for r in json.loads((KB / "reasoning/catalog.json").read_text())
    }
    if version:
        from app.domain.compiler import ACTIONS, compile_rule

        output = (
            Path(os.getenv("KO14_RULE_OUTPUT", str(SHELL / "approved"))).resolve()
            / f"v{version.id}"
        )
        for key, candidate in version.entries.items():
            code = compile_rule(key, candidate)
            output.mkdir(parents=True, exist_ok=True)
            path = output / f"EXT-{key}.clp"
            if not path.exists() or path.read_text() != code:
                path.write_text(code)
            result["EXT-" + key] = inspect_rule(
                {
                    "id": "EXT-" + key,
                    "category": "approved",
                    "source_id": candidate.source_id,
                    "conclusion": ACTIONS[candidate.conclusion]
                    if candidate.conclusion
                    else "Evidence request",
                    "explanation": candidate.statement,
                    "locator": candidate.section,
                },
                path,
            )
    return result
