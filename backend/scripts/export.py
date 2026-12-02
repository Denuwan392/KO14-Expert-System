"""Regenerate the frontend contract, source register and rule catalog from live definitions."""

import json
from collections import Counter

from app.core.config import ROOT
from app.domain.catalog import records, rules, sources
from app.main import app


def export() -> None:
    docs = ROOT.parent / "docs"
    (docs / "openapi.json").write_text(
        json.dumps(app.openapi(), indent=2, ensure_ascii=False) + "\n"
    )
    lines = [
        "# Rule catalog",
        "",
        ", ".join(
            f"{k}: {n}"
            for k, n in Counter(r.category for r in rules().values()).items()
        ),
        "",
    ]
    for r in rules().values():
        lines.extend(
            [
                f"## {r.id}",
                "",
                f"File: `backend/{r.path}`",
                "",
                f"Source: {r.source_id}. {sources()[r.source_id].section}.",
                "",
                r.conclusion,
                "",
                "Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`",
                "",
                "```clips",
                r.code,
                "```",
                "",
            ]
        )
    (docs / "RULE_CATALOG.md").write_text("\n".join(lines))
    lines = [
        "# Source register",
        "",
        "Access refers to material inspected for this implementation. A blank year represents an undated page or an unspecified publication year.",
        "",
    ]
    for s in sources().values():
        lines.extend(
            [
                f"## {s.id} — {s.title}",
                "",
                f"{s.author}. {s.year or 'Year unverified'}. {s.access}. {s.section}.",
                "",
                s.url or "Local project reference.",
                "",
            ]
        )
    (docs / "SOURCE_REGISTER.md").write_text("\n".join(lines))
    rows = [r.model_dump() for r in records().values() if r.rule_id is None]
    (ROOT.parent / "research/extraction_records/verified.json").write_text(
        json.dumps(rows, indent=2, ensure_ascii=False) + "\n"
    )

    from scripts.technical_docs import export_technical

    export_technical()


if __name__ == "__main__":
    export()
