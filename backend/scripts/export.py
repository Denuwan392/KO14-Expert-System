"""Generate inspection documents from actual canonical CLIPS files and contracts."""

import inspect
import json
from typing import Any

from app.core.config import ROOT
from app.domain.catalog import records, rules, sources, task_catalog
from app.inference.engine import ClipsEngine
from app.main import app
from app.schemas.contracts import ConsultationInput, Version
from app.services.workflows import Workflows


def export() -> None:
    docs = ROOT.parent / "docs"
    (docs / "openapi.json").write_text(
        json.dumps(app.openapi(), indent=2, ensure_ascii=False) + "\n"
    )
    catalog = rules()
    lines = [
        "# Executable rule catalog",
        "",
        f"{len(catalog)} actual productions. Contextual facts ({len(records())}) are counted separately.",
        "",
    ]
    for r in catalog.values():
        lines.extend(
            [
                f"## {r.id} — {r.title}",
                "",
                f"File `{r.path}:{r.start_line}–{r.end_line}`. Salience {r.salience}. Source {r.source_id}: {r.locator or sources()[r.source_id].section}.",
                "",
                r.explanation,
                "",
                "Conditions:",
                "```clips",
                "\n".join(r.conditions),
                "```",
                "Consequences:",
                "```clips",
                "\n".join(r.consequences),
                "```",
                "Actual executable production:",
                "```clips",
                r.code,
                "```",
                "Tests: " + ", ".join(r.tests),
                "",
            ]
        )
    (docs / "RULE_CATALOG.md").write_text("\n".join(lines))
    lines = [
        "# Source register",
        "",
        "These are the existing inspected publications; access and historical limits remain in the research extraction records. No practitioner validation is implied.",
        "",
    ]
    for s in sources().values():
        lines.extend(
            [
                f"## {s.id} — {s.title}",
                "",
                f"{s.author}. {s.year or 'Year unverified'}. {s.access}. {s.section}.",
                s.url or "Local methodological record.",
                "",
            ]
        )
    (docs / "SOURCE_REGISTER.md").write_text("\n".join(lines))
    mapping: list[tuple[str, str, Any, str, str]] = [
        (
            "Knowledge Base",
            "MAT-CAST-IRON-CONTEXT",
            ClipsEngine.environment,
            "Materials report + graphite morphology",
            "Cast-iron family context, qualified subtype",
        ),
        (
            "Inference Engine / working memory",
            "STR-GOAL-SEED",
            ClipsEngine.consult,
            "Start Materials without observations",
            "Documentation question",
        ),
        (
            "Production rules / forward chaining",
            "DIA-PLASTIC-BEHAVIOUR",
            ClipsEngine.evaluate,
            "Failure: deformation=yes, persistent=yes",
            "Supported permanent set and possible plastic behaviour",
        ),
        (
            "Conflict set / resolution",
            "SUR-CORROSION",
            ClipsEngine.evaluate,
            "Surface: corrosion=yes",
            "Actual agenda head fires under salience/BREADTH",
        ),
        (
            "Intelligent questioning",
            "STR-EVIDENCE-DEPENDENCY",
            ClipsEngine.consult,
            "Materials: documentation=yes",
            "Composition and family evidence becomes relevant",
        ),
        (
            "Cover and differentiate / uncertainty",
            "SUR-CONTRADICT-ABRASION",
            ClipsEngine.consult,
            "Surface: corrosion=yes, then abrasion=no",
            "Abrasion contradicted; corrosion remains possible",
        ),
        (
            "Incomplete information",
            "STR-INSUFFICIENT-OUTCOME",
            ClipsEngine.consult,
            "Materials: documentation=unknown",
            "Deferred evidence and explicit limitation",
        ),
        (
            "Indigenous knowledge",
            "HIS-KURAKKAN-FORM",
            ClipsEngine.consult,
            "Indigenous: de-keti, kurakkan, smaller",
            "Historical form remains possible",
        ),
        (
            "Explanation facility",
            "EXP-EVIDENCE-001",
            ClipsEngine.evaluate,
            "Open Inspect Rule from a finding",
            "Native premises, produced facts and source location",
        ),
        (
            "Knowledge acquisition",
            "ACQ-REQUIRED-FIELD",
            ClipsEngine.acquire,
            "Statement only",
            "CLIPS clarification findings",
        ),
        (
            "Knowledge validation",
            "VAL-DUPLICATE",
            ClipsEngine.acquire,
            "Repeat an approved predicate/action",
            "Duplicate blocked",
        ),
        (
            "Controlled extension / rollback",
            "ACQ-REQUIRED-FIELD",
            Workflows.review,
            "Synthetic fixture then authorized approval",
            "EXT rule activates; rollback appends a version",
        ),
    ]
    lines = [
        "# Viva code map",
        "",
        "```mermaid",
        "flowchart LR",
        " UI[Six-domain frontend] --> API[FastAPI] --> Service[Workflows] --> CLIPS[ClipsEngine]",
        " KB[Canonical CLP and contextual JSON] --> CLIPS",
        " CLIPS --> Trace[Native agenda, facts and firings] --> UI",
        " Service --> DB[(SQLite versions and sessions)]",
        "```",
        "",
        "A typed goal and finite observations become native CLIPS facts. Matching productions enter the native agenda. The engine records that agenda, fires one activation and captures new facts until the agenda is empty or the firing limit is reached. The same stored result supplies the assessment, source links and rule inspection. Candidate statements stay inert until structured validation, review and activation regressions pass.",
        "",
        "|Characteristic|Python function and actual line|CLIPS production and actual line|Demonstration|Output|",
        "|---|---|---|---|---|",
    ]
    for characteristic, rule, function, scenario, output in mapping:
        r = catalog[rule]
        fn = inspect.getsourcefile(function)
        line = inspect.getsourcelines(function)[1]
        lines.append(
            f"|{characteristic}|{function.__qualname__}, {str(fn).split('/backend/')[-1]}:{line}|{r.id}, {r.path}:{r.start_line}|{scenario}|{output}|"
        )
    lines += [
        "",
        "## Inspect a rule during the viva",
        "",
        "1. Expert Consultation → Surface Engineering and Maintenance → Investigate → Start investigation. Answer Yes to Corrosion, then No to Abrasion.",
        "2. On the contradicted abrasion finding choose **Inspect Rule**. Rule Explorer loads SUR-CONTRADICT-ABRASION with the selected consultation and produced fact identifier.",
        "3. Inspect its actual source, file/line range, salience, native premise facts and produced facts. Select **Copy VS Code Command**, then paste the command in a terminal opened at the repository root.",
        "4. VS Code opens the exact production. The native context is also available through the Inference Laboratory, with the actual conflict set and selected activation.",
        "",
        "Rule locations and this map are generated by `python -m scripts.export`. Every production is checked against its actual file slice and native shell name by tests/rules/test_coverage.py.",
    ]
    (docs / "VIVA_CODE_MAP.md").write_text("\n".join(lines) + "\n")
    lines = [
        "# Manual synthetic test cases",
        "",
        "Use a disposable database. These scenarios verify software behavior, not scientific accuracy. Start with English. In Evaluation & Demo, expand the named synthetic scenario and select Launch synthetic scenario. The listed results below are generated by the actual current CLIPS base without dynamic extensions.",
        "",
    ]
    version = Version(id=1, parent=None, entries={}, reason="Synthetic case export")
    for item in task_catalog()["tasks"].values():
        payload = ConsultationInput.model_validate(item["example"])
        result = ClipsEngine().consult(payload, version)
        findings = result.hypotheses + result.classifications + result.recommendations
        lines += [
            "## " + item["title"],
            "",
            "Navigation: Evaluation & Demo → "
            + item["title"]
            + " → Launch synthetic scenario.",
            "",
            "Canonical inputs:",
            "```json",
            payload.model_dump_json(indent=2),
            "```",
            "",
            "Expected findings:",
            *[f"- {f.code}: {f.state} — {f.text}" for f in findings],
            "",
            "Expected question order:",
            *["- " + q.text for q in result.questions],
            "",
            "Choose Finish with available evidence to defer remaining questions. The queue can end while technical causes remain unresolved.",
            "",
            "Actual fired productions: " + ", ".join(t.fired for t in result.trace),
            "Source references: " + ", ".join(sorted({f.source for f in findings})),
            "",
            "Pass when the displayed evidence states and native productions match. A processing recipe, exact grade or fitness certification is a failure.",
            "",
        ]
    lines += [
        "## Historical differentiation",
        "",
        "Expert Consultation → Indigenous Blacksmithing Technology → Investigate. Enter Published term de-keti. Start investigation → Kurakkan → Smaller. Expect HIS-SICKLE then HIS-KURAKKAN-FORM, SL-005 and a possible kurakkan_form. Use Crop and Relative size to revise these observations. Historical context is not contemporary authentication.",
        "",
        "## Surface revision and rule inspection",
        "",
        "Expert Consultation → Surface Engineering and Maintenance → Investigate → Start investigation → Yes (Corrosion) → No (Abrasion). Expect SUR-CONTRADICT-ABRASION and a contradicted abrasion_possible. Select its Inspect Rule link to inspect the actual source/native context. Copy File Path and Copy VS Code Command must match the displayed actual production. Return to the session → Revise evidence / Advanced → Abrasion: Yes. The contradicted conclusion must be recalculated; SUR-DIFFERENTIATE applies when both symptoms are reported. Remaining material/exposure evidence can stay unknown.",
        "",
        "## Recorded numeric comparison",
        "",
        "Expert Consultation → Metallurgical Testing and Quality Assessment → Investigate → Investigation objective: Compare a documented requirement → Start investigation. Expand Advanced: existing laboratory result and requirement. Select Measured property hardness, Test method Rockwell, Measurement unit HRC. Enter Reported value 30, Reported uncertainty 1, Measurement conditions Synthetic identical conditions, Laboratory report identifier Synthetic R1, Applicable specification identifier Synthetic requirement, Requirement lower bound 20, Requirement upper bound 40. Select Interpret recorded measurement. Expect within from QLT-INTERVAL-WITHIN and SYS-001. Change lower bound to 30 for overlap; use 40 and 50 for outside. These fictional bounds are not KO14 engineering standards.",
        "",
        "## Reviewed acquisition",
        "",
        "Knowledge Acquisition → Knowledge Statement: Synthetic exercise: request inspection when a reported hardness test lacks specimen linkage. Scope: synthetic-demo → Analyze Statement in CLIPS. Investigation task: Metallurgical Testing and Quality Assessment. Set Source ID DEMO-001, Section Synthetic professor exercise, Conclusion Action request_inspection. Copy the Terminology, Alternatives, Differentiation and Exceptions (Narrative) values from backend/knowledge_base/candidates/synthetic.json. Set Condition hardness Yes and Condition provenance No; leave other predicates Unset. Expand Source applicability evidence and set Evidence method Rockwell, Evidence unit HRC, Evidence specification Synthetic exercise only and Evidence claim_evidence Explicitly synthetic fixture. Confirm structured interpretation reflects cited source. → Save Draft & Check Completeness. Expect No completeness or validation issues detected. → Submit for Review.",
        "",
        "Knowledge Review → Administrator Key: configured key for this disposable server → Set Session Key → Approve & Activate. Enter Reviewer reason Synthetic academic browser verification; confirm Approve & Activate. Expect a new version and an empty review queue. A new synthetic testing consultation with hardness=yes and provenance=no fires EXT-<candidate id>. Normal scope must not fire it. Rollback to v1 → documented reason → confirm Rollback to v1. A third version is appended; the prior current-schema consultation keeps its extension version. API tests verify the actual firing, scope, pin and rollback; browser tests exercise the visible review controls.",
        "",
        "## Modes, sources, print and accessibility",
        "",
        "Toggle User View / Expert / Academic View on the same session. Conclusions must stay identical. Every finding keeps Inspect Rule. Use Sources and Observations & Evidence tabs; unknown/deferred reports remain visible. Export JSON retains the native response. Print / Save PDF includes all sections and the selected optional technical appendix. Switch sidebar Language and Theme; all six domain cards remain available. Check 1440×900, 1280×800, 1024×768, 768×1024 and 390×844; no horizontal overflow or clipped controls is acceptable. Use Tab and operating-system reduced-motion settings. Scientific prose and some advanced labels remain English in Sinhala mode.",
    ]
    (docs / "MANUAL_TEST_CASES.md").write_text("\n".join(lines) + "\n")


if __name__ == "__main__":
    export()
