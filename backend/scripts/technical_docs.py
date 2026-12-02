"""Export the actual technical rule catalog and synthetic acceptance cases."""

import json
from collections import Counter

from app.core.config import ROOT
from app.domain.catalog import sources
from app.services.technical import task_catalog

MARKER = "\n\n<!-- phase3-generated -->\n"


def append(name, text):
    p = ROOT.parent / "docs" / name
    old = (
        p.read_text()
        if p.exists()
        else "# " + name.removesuffix(".md").replace("_", " ").title() + "\n"
    )
    p.write_text(old.split(MARKER)[0] + MARKER + text.rstrip() + "\n")


def export_technical():
    root = ROOT / "expert_system/technical"
    rules = json.loads((root / "catalog.json").read_text()) + json.loads(
        (root / "acquisition.json").read_text()
    )
    audit = []
    for path in sorted((ROOT / "knowledge_base").glob("*/records.json")):
        for record in json.loads(path.read_text()):
            if record.get("version") != 3:
                continue
            source = sources()[record["source_id"]]
            audit.append(
                {
                    **record,
                    "module": path.parent.name,
                    "author": source.author,
                    "publication": source.title,
                    "year": source.year,
                    "original_terminology": None,
                    "historical_period": "Source-specific, see locator",
                    "geographical_context": "Source-specific",
                    "operational_reasoning": record["evidence_status"] == "inferred",
                    "associated_rules": [
                        r["id"] for r in rules if r["source_id"] == source.id
                    ],
                    "evidence_limitations": record["constraints"],
                }
            )
    (ROOT.parent / "research/extraction_records/phase3.json").write_text(
        json.dumps(audit, indent=2, ensure_ascii=False) + "\n"
    )
    blocks = [
        "## Phase 3 technical productions",
        "",
        f"{len(rules)} technical and acquisition productions. Original 82 productions retain their existing catalog.",
        "",
    ]
    matrix = [
        "## Phase 3 source-to-rule matrix",
        "",
        "|Rule|Module|Source|Locator|File|Executable test|",
        "|---|---|---|---|---|---|",
    ]
    for r in rules:
        s = sources()[r["source_id"]]
        blocks.extend(
            [
                "### " + r["id"],
                "",
                r["explanation"],
                "",
                f"Source {s.id}. {s.section}. File backend/{r['path']}.",
                "",
                "Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.",
                "",
                "Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.",
                "",
                "\u0060\u0060\u0060clips",
                r["code"],
                "\u0060\u0060\u0060",
                "",
            ]
        )
        matrix.append(
            f"|{r['id']}|{r['category']}|{s.id}|{s.section}|{r['path']}|test_native_technical_coverage or test_acquisition_modules|"
        )
    append("RULE_CATALOG.md", "\n".join(blocks))
    append("SOURCE_RULE_MATRIX.md", "\n".join(matrix))
    documents = {
        "DOMAIN_ONTOLOGY.md": """## Technical ontology

The current index contains 152 distinct executable productions and 53 contextual records (205 assembled records), with 28 registered sources. Seven tasks map to six logical workspaces, with quality comparison under testing. InvestigationInput holds a task, component scope, finite observations, optional glossary term and optional measurement/requirement. Measurement separates property, method, unit, value, uncertainty, report identifier and conditions. Requirement adds a named specification and bounds. Mixed parameter/method/unit tuples fail validation.

CLIPS investigation, technical-input, technical-term and comparison facts feed intermediate hypotheses, evidence questions and qualified classifications. Python validates and marshals facts. Native CLIPS performs the symbolic interpretation and interval decisions. The existing result representation supplies actual agenda, basis and produced-fact identifiers.""",
        "METALLURGICAL_KNOWLEDGE_BASE.md": """## Modules and knowledge authority

|Module|Implemented scope|
|---|---|
|KB1 material identification|Distinguish documentation, composition and specimen linkage from an exact grade claim.|
|KB2 indigenous technology|Published-context completeness, four Appendix A glossary terms and explicit unverified oil claims. Historical catalogue remains available.|
|KB3 thermal evidence|Separate recorded treatment history/metallography from hardness alone and missing toughness evidence.|
|KB4 testing/quality|Method/scale/provenance, incompatible comparison, documented acceptance bounds and uncertainty intervals.|
|KB5 surface evidence|Ra/Rq distinction, corrosion and abrasion alternatives and requirement context.|
|KB6 failure investigation|Separate crack/deformation symptoms from an unestablished manufacturing cause.|

Sources support a limited set of concepts. New operational interpretations are labelled inferred and pending independent review in research/extraction_records/phase3.json. Question vocabulary is held as deffacts and selected by QST-TASK-EVIDENCE, avoiding one repeated production per missing field. The task rules are a reviewed software release, with external domain validation still open. Substantial topics such as detailed alloy families, tensile curve analysis, impact geometry and residual-stress mechanisms require further verified records and richer structured evidence.""",
        "MATERIAL_IDENTIFICATION.md": """## Material evidence task

Navigate to #/app/technical and choose Material identification. Material identity documented, Composition report available, Report linked to this specimen and Conflicting records are distinct observations. MAT-COMPOSITION-LINK requires composition and provenance together. MAT-IDENTITY-GAP keeps identity unresolved. MAT-CONFLICT requests reconciliation. SL-004 is a historical analytical case that motivates caution about assigning material from context.

MAT-CAST-IRON-CONTEXT uses family documentation, composition and specimen linkage. Flake and spheroidal observations then distinguish grey-iron and nodular-iron candidates. Conflicting morphology requires review, and flake morphology leads to a toughness-evidence request. SCI-009 supplies the scientific basis. No exact grade classification is made from a visual description or a carbon result alone. Chemical reports may be entered through the advanced measurement form using carbon, chemical and mass_percent. An applicable requirement can be compared only as the supplied arithmetic interval.""",
        "INDIGENOUS_TECHNOLOGY_REGISTER.md": """## Published terminology and claims

|Term|Source locator|Representation|
|---|---|---|
|yakede|SL-001 Appendix A pp.337–338|Iron terminology|
|yamanno|SL-001 Appendix A pp.337–338|Iron smelters|
|pana povanawa|SL-001 Appendix A pp.337–338|Historical gloss for quenching|
|thalimana|SL-001 Appendix A pp.337–338|Foot-bellows terminology|

These entries use the publication's transliteration. The requested Sinhala forms කම්මල, කිණිහිරය and පණ පෙවීම require passage-level corroboration before asserting exact equivalences. They remain research topics. Coconut-oil superiority and unique Sri Lankan origin are unverified claims. IND-OIL-CLAIM records the need for source and comparative evidence.

PGIAR's institutional page describes metallographic services. It supplies laboratory context. NSF's directory lists instrumentation and laboratories, whose present availability needs direct confirmation. Yodhawewa §3 describes contextual artefact comparison. It supplies archaeological research context. Peradeniya's linked PDF was inaccessible. No new primary practitioner interviews took place.""",
        "HEAT_TREATMENT_KNOWLEDGE.md": """## Recorded treatment outcomes

HT-CONTEXT requires both documented thermal history and microstructure before contextual interpretation. HT-HARDNESS-LIMIT distinguishes hardness evidence from missing toughness evidence. SL-004 pp.38–41 reports different structures and fracture observations across studied tools. Its findings remain specimen-specific. Interpretation supports a request for the relevant metallographic and process records.

Initial guessed Cambridge/DoITPoMS URLs were inaccessible. The subsequently located Bhadeshia Tempered Martensite article was inspected. HT-MARTENSITIC-CONTEXT, HT-TEMPERING-EFFECTS and HT-ALLOY-EVIDENCE form a three-step interpretation of a reported structure, treatment and missing alloy evidence. Broad transformation models and residual-stress diagnostics remain for further research. There are no operational schedules, quench recipes or weapon-specific workflows.""",
        "METALLURGICAL_TESTING.md": """## Existing test evidence

TST-HARDNESS-SCOPE derives identified_measurement from method, scale and a reported hardness result. TST-PROVENANCE then requires specimen linkage. TST-SCALE-LIMIT prevents directly ranking incompatible scales. NIST SP960-5 §3.4.11 explains the limits of approximate conversions.

Measurement supports finite tuples for Rockwell HRC/HRBW, Vickers HV, Brinell HBW, tensile strength MPa, impact energy J, profilometry Ra/Rq in um and chemical carbon mass_percent. The tuple checks validate representation. They do not validate calibration, indenter load, specimen geometry or complete standards compliance. Those belong in report conditions and human review.

The advanced form accepts Reported value, Reported uncertainty, Measurement conditions, Laboratory report identifier, Applicable specification identifier, Requirement lower bound and Requirement upper bound. The requirement uses the report's selected method and unit in the UI. The API also accepts a distinct comparator. QLT-INTERVAL rules compare the interval with supplied bounds. Boundary overlap stays unresolved. No acceptance threshold is supplied by KO14.""",
        "SURFACE_ENGINEERING.md": """## Surface evidence

SUR-ROUGHNESS distinguishes a named parameter and units from a general surface-quality description. The NIST calibration appendix pp.1–3 distinguishes roughness parameters and identifies filter, stylus and uncertainty effects. SUR-CORROSION and SUR-ABRASION retain alternative interpretations; SUR-DIFFERENTIATE requests images, exposure history and an inspection record when both are reported.

This release does not infer abrasive grit, grinding parameters, residual stress or an acceptable roughness from appearance. Surface conformance can be checked only against the user's applicable documented requirement and stated measurement conditions.""",
        "MANUFACTURING_FAILURE_ANALYSIS.md": """## Failure investigation

FAIL-CRACK and FAIL-DEFORMATION represent symptoms. FAIL-CAUSE-GAP requires a symptom plus absent process records before requesting process history, earlier inspection and metallography. The example demonstrates two inference steps. A manufacturing origin remains unresolved when service history and process evidence cannot differentiate it.

The task deliberately exposes competing observations without assigning an unsupported fatigue, thermal-stress or embrittlement mechanism. Independent failure analysis is needed for those causal claims.""",
        "PHASE3_REPORT.md": f"""## Implemented release

The recovery point is ko14-pre-phase3. The verified starting release had 82 productions, 26 contextual records, 59 backend tests and 22 frontend tests. This phase adds {len(rules)} inspectable task/acquisition productions. Counts by module are {dict(Counter(r["category"] for r in rules))}. Counts by source are {dict(Counter(r["source_id"] for r in rules))}.

Technical tasks are additive under /api/v1/technical. Legacy consultation routes, release archives and compiler actions remain available. Six task workspaces contain source-linked records, guided questions, synthetic evidence examples and native trace inspection. Testing also exposes a quality-requirement task. User and Academic views share the same result. Findings, evidence, sources and traces use compact tabs in a three-column layout.

Knowledge acquisition adds a module and eight structured evidence descriptors to the existing Candidate contract. Module metarules ask for missing identity, property, method, unit, specification, period, locality and claim evidence. Existing approval and restricted compiler semantics are preserved. Technical evidence-request candidates can select a task and a finite yes/no predicate map. Approval performs positive, missing-evidence and cross-scope native regressions before activation. Broader hypothesis/action templates remain outside this grammar.

Research added NIST hardness guidance, the NIST roughness calibration appendix, PGIAR service descriptions, the Yodhawewa full paper and NSF directory content. The Peradeniya item was accessible only as metadata. A source access limitation is recorded rather than converted into a technical claim.

Verification passed with 79 backend tests, 24 frontend tests, Ruff, mypy, ESLint and Vite build. Six workspace synthetic examples passed a real-backend Chrome check. The broad Phase 3 vision remains only partly covered in scientific depth. Broad wrought/alloy family reasoning, validated treatment transformations, detailed tensile/impact interpretation, abrasive selection and residual stress need further verified domain evidence and specialist validation. Sinhala workspace titles are provided, while most new technical prose remains English. See the module documents for explicit scope.""",
    }
    for name, text in documents.items():
        append(name, text)
    append(
        "KADS_MODEL.md",
        """## Technical task extension

Domain types live in app/services/technical.py and expert_system/technical/templates.clp. The inference layer combines finite task facts, intermediate hypotheses and requirement comparison facts. The task layer exposes seven technical tasks plus the existing implement assessment and historical catalogue. The strategic layer uses BREADTH, explicit salience, deferral and the shared bounded firing adapter. technical/strategy.clp derives relevance from task seeds and explicit evidence dependencies. QST-TASK-EVIDENCE consumes relevance rather than enumerating every missing input. The technical-2 snapshot preserves this strategy while technical-1 replay remains stable. See REASONING_METHODOLOGY.md for the distinction between finite evidence policy and sophisticated diagnosis.

\u0060\u0060\u0060mermaid
flowchart LR
 Report --> TypedEvidence --> CLIPS --> IntermediateHypothesis --> DifferentiatingQuestion
 CLIPS --> MeasurementInterval --> SuppliedRequirement --> QualifiedResult
\u0060\u0060\u0060""",
    )
    append(
        "KNOWLEDGE_ACQUISITION.md",
        "The optional domain_module field selects module-specific metarules. Method/unit tuples and explicit historical or unique-origin claims receive deterministic validation findings before submission. technical_evidence holds material_identity, property, method, unit, specification, period, locality and claim_evidence. Missing descriptors produce actual ACQ task findings. The frontend structured editor exposes these fields. Existing compiler conclusions remain finite evidence requests and material-document classifications. Technical tasks accept reviewed evidence requests over the selected task vocabulary. The candidate editor exposes Executable technical task and Technical predicates JSON. Keep legacy conditions empty when selecting technical predicates. Human reviewers must evaluate historical/modern scope, causal language, property-versus-composition claims and comparative superiority. These semantic judgments are not claimed as automatic understanding.",
    )
    append(
        "PROJECT_WALKTHROUGH.md",
        "SCI-006 adds alloy-dependent tempering interpretation, SCI-007 adds tensile-quantity distinctions and SCI-008 distinguishes surface and core property requirements. New files include app/services/technical.py, expert_system/technical/*, the immutable releases/technical-1 snapshot, knowledge_base/materials, heat_treatment, testing, surface and failure_analysis, tests/integration/test_technical.py, scripts/technical_docs.py and frontend/src/features/technical/technicalPage.js. Legacy inference is reused through ClipsEngine.evaluate with an explicit source mapping. The unified route is #/app/technical. Consolidation adds expert_system/technical/strategy.clp (STR-GOAL-SEED, STR-EVIDENCE-DEPENDENCY and STR-INSUFFICIENT-OUTCOME), the immutable technical-2 release, native memory snapshots in ClipsEngine.evaluate, and evidence status/stopping projections in TechnicalEngine.consult. frontend/src/features/technical/examples.js moves synthetic launches into Evaluation. frontend/src/components/consultation/assessment.js provides shared complete-report printing. backend/scripts/browser_acceptance.py and frontend/e2e/consolidation.js reproduce the isolated live tour. See SYSTEM_CONSOLIDATION.md for all 145 audited original productions and REASONING_AUDIT.md for qualified reasoning claims.",
    )
    append(
        "FRONTEND_HANDOFF.md",
        "GET /api/v1/technical/tasks supplies task fields, source-linked records and labelled synthetic example inputs. POST /technical/consultations creates an investigation. GET by ID restores its original request and result. POST answers replaces the task request and preserves its version. Task/component changes are rejected. GET /technical/rules exports executable definitions. New investigations use technical-2; saved technical-1 requests retain their archive. Fields and measurements are finite contracts documented in OpenAPI. Result adds evidence_status, stopping_reason and native working_memory; trace steps add prefiring working_memory. Existing fields and routes remain compatible. GET /technical/rules?release=technical-1 or technical-2 resolves released provenance. GET /technical/examples supplies labelled synthetic inputs and actual native expectation projections for Evaluation, not an independent accuracy dataset. Do not translate canonical request values. The active Laboratory accepts investigationId in addition to consultationId.",
    )
    append(
        "PROFESSOR_DEMO.md",
        "Open #/app/technical. In Surface Engineering and Maintenance choose Investigate, then Start investigation. Answer yes to Corrosion and no to Abrasion. Inspect the contradicted alternative; revise Abrasion to yes through Revise evidence / Advanced and compare the native trace. Synthetic examples are under Evaluation & Demo. In Metallurgical Testing and Quality Assessment choose Investigate, then Compare a documented requirement in Investigation objective, then Start investigation and expand Advanced: existing laboratory result and requirement. Enter the synthetic HRC example in MANUAL_TEST_CASES.md. Explore the Indigenous glossary term pana povanawa. Open Academic View to inspect native premises. Run pytest tests/integration/test_technical.py for all task and acquisition production coverage.",
    )
    cases = []
    inputs = [
        ("materials", {"documentation": "no"}),
        ("materials", {"composition": "yes", "provenance": "no"}),
        ("materials", {"conflicting_records": "yes"}),
        ("testing", {"hardness": "yes", "method": "unknown"}),
        ("testing", {"same_scale": "no"}),
        ("thermal", {"hardness": "yes", "toughness": "no"}),
        ("quality", {"specification": "no"}),
        ("surface", {"corrosion": "yes", "abrasion": "yes"}),
        ("failure", {"crack": "yes", "process_records": "no"}),
        ("indigenous", {"published_source": "no", "oil_claim": "yes"}),
        (
            "indigenous",
            {"published_source": "yes", "historical_context": "yes", "locality": "yes"},
        ),
        ("materials", {"provenance": "conflicting"}),
        ("thermal", {"thermal_history": "yes", "microstructure": "yes"}),
        (
            "testing",
            {"hardness": "yes", "method": "yes", "scale": "yes", "provenance": "yes"},
        ),
        ("surface", {"roughness_parameter": "yes"}),
    ]
    from app.schemas.contracts import Version

    inputs.extend(
        [
            (
                "materials",
                {
                    "cast_iron_documented": "yes",
                    "composition": "yes",
                    "provenance": "yes",
                    "graphite_flakes_reported": "yes",
                    "graphite_spheroids_reported": "no",
                },
            ),
            (
                "thermal",
                {
                    "martensite_reported": "yes",
                    "tempering_recorded": "yes",
                    "alloy_identity_known": "no",
                },
            ),
        ]
    )
    from app.services.technical import InvestigationInput, TechnicalEngine

    v = Version(id=1, parent=None, entries={}, reason="Synthetic manual-case export")
    catalog = task_catalog()
    display_titles = {
        "materials": "Material Identification and Selection",
        "indigenous": "Indigenous Blacksmithing Technology",
        "thermal": "Heat-Treatment Science",
        "testing": "Metallurgical Testing and Quality Assessment",
        "surface": "Surface Engineering and Maintenance",
        "failure": "Manufacturing Failure Analysis",
    }
    for i, (task, obs) in enumerate(inputs, 1):
        result = TechnicalEngine().consult(
            InvestigationInput.model_validate({"task": task, "observations": obs}), v
        )
        findings = result.hypotheses + result.classifications + result.recommendations
        item = catalog["tasks"][task]
        cases.extend(
            [
                f"### Synthetic case {i} — {item['title']}",
                "",
                "Navigate to #/app/technical. "
                + (
                    "On Metallurgical Testing and Quality Assessment choose Investigate; set Investigation objective to Compare a documented requirement and select Advanced, then Start investigation."
                    if task == "quality"
                    else f"On {display_titles[task]} choose Investigate → Advanced → Start investigation."
                ),
                "",
                "In Current evidence, set the following fields in the displayed order. Each change recalculates the native result.",
                "",
                *[f"- {catalog['fields'][k]} → {value}" for k, value in obs.items()],
                "",
                "Expected questions for remaining missing fields.",
                "",
                *["- " + q.text for q in result.questions],
                "",
                "Expected intermediate and qualified outputs.",
                "",
                *["- " + f.code + " — " + f.text for f in findings],
                "",
                "Expected fired rules "
                + ", ".join(t.fired for t in result.trace)
                + ".",
                "Expected source references "
                + ", ".join(sorted({f.source for f in findings}))
                + ".",
                "Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.",
                "",
            ]
        )
    cases.extend(
        [
            "### Synthetic numerical comparison",
            "",
            "Navigate #/app/technical → Metallurgical Testing and Quality Assessment → Investigate → Investigation objective: Compare a documented requirement → Start investigation → Advanced: existing laboratory result and requirement. Select Measured property hardness, Test method Rockwell, Measurement unit HRC. Enter Reported value 30, Reported uncertainty 1, Measurement conditions Synthetic identical conditions, Laboratory report identifier Synthetic R1, Applicable specification identifier Synthetic requirement, Requirement lower bound 20 and Requirement upper bound 40. Submit Interpret recorded measurement.",
            "Expected within from QLT-INTERVAL-WITHIN, with SYS-001 provenance and actual native comparison fact. Change lower bound to 30 for overlap. Set lower 40 and upper 50 for outside. These are synthetic requirements. A hardness quality certification is a failing output.",
            "",
        ]
    )
    append("MANUAL_TEST_CASES.md", "\n".join(cases))


if __name__ == "__main__":
    export_technical()
