# Project walkthrough

Start with the KADS model, the native productions, and the trace of a mammoty consultation. Paths below are relative to the repository root.

|File or file group|What to inspect|
|---|---|
|backend/app/main.py|ASGI entry point, migration lifespan, local Swagger, structured request logging and error handlers.|
|backend/app/core/config.py|Resource paths and database environment setting.|
|backend/app/api/v1/routes.py|HTTP operations, request transaction, dependency injection, review-key authentication and versioned rule downloads.|
|backend/app/schemas/contracts.py|Domain values, request and response contracts, review metadata, qualitative evidence and exceptions.|
|backend/app/domain/catalog.py|Source index and record assembly, including native CLIPS text read from disk.|
|backend/app/domain/compiler.py|Constrained templates for approved evidence requests. Only validated enums and server-generated identifiers enter the production.|
|backend/app/inference/engine.py|Independent environment creation, fact marshalling, single-step evaluation, agenda capture and result projection.|
|backend/app/services/workflows.py|Consultations, revisions, review state machine, regression and immutable version snapshots.|
|backend/app/models/entities.py|SQLAlchemy composite-key JSON aggregate.|
|backend/app/repositories/store.py|Typed repository reads/writes and workflow exceptions.|
|backend/app/database/runtime.py|Alembic startup, seeding and serialized write transactions.|
|backend/alembic.ini, backend/alembic/env.py, backend/alembic/versions/0001_documents.py|Migration configuration, connection and explicit initial schema.|
|backend/expert_system/manifest.json, templates/domain.clp|Load dependencies and CLIPS vocabulary.|
|backend/expert_system/facts/provenance.clp, facts/eligibility.clp|Rule/source associations, allowed source scopes and vague descriptors.|
|backend/expert_system/rules/diagnosis/rules.clp|Tool context, hypotheses, evidence updates, preliminary assessment and referral.|
|backend/expert_system/rules/questioning/rules.clp|Prioritized prompts for missing and conflicting evidence.|
|backend/expert_system/rules/acquisition/rules.clp|Missing-field questions, including scope, alternatives and confirmation.|
|backend/expert_system/rules/validation/rules.clp|Evidence eligibility, certainty wording, terminology, duplicates and overlap.|
|backend/expert_system/rules/explanation/rules.clp|Join hypotheses, observations and rule provenance into explanation events.|
|backend/knowledge_base/{historical,indigenous,scientific}/records.json|Source-verified paraphrases and citation locators.|
|backend/knowledge_base/reasoning/catalog.json, sources.json|Strategy metadata and bibliography.|
|backend/knowledge_base/candidates/synthetic.json, approved/README.md|Explicit demonstration candidate and approved storage model.|
|backend/scripts/cli.py, scripts/export.py|Interactive assessment, trace and source viewers, isolated review demo and documentation export.|
|backend/tests/conftest.py, tests/fixtures/scenarios.json|Isolated test database fixtures and named synthetic cases.|
|backend/tests/unit/test_validation.py|Schema boundaries and compiler input safety.|
|backend/tests/rules/test_shell.py, test_coverage.py|Shell state, conflict resolution, explanation evidence, limits and native production coverage.|
|backend/tests/scenarios/test_scenarios.py|Checks the expected evidence or question for each scenario.|
|backend/tests/integration/test_api.py|Full HTTP workflow, version pinning, isolation, rejection and rollback.|
|backend/pyproject.toml, uv.lock, Dockerfile, .dockerignore, .env.example|Dependencies, tool settings, locked environment, container build and local configuration.|
|backend/app/static/swagger|Pinned upstream browser assets and associated notices for offline Swagger.|
|research/source_registry.csv, extraction_records/verified.json, evidence_notes/method.md|Research audit trail, paraphrases and access limitations.|
|docker-compose.yml, AGENTS.md, README.md, backend/README.md|Local service topology, maintenance instructions and setup.|
|docs/openapi.json, RULE_CATALOG.md, SOURCE_REGISTER.md|Generated inspection artifacts. Remaining documents describe the methodology, operation, handoff and evaluation.|
|__init__.py files|Python package markers.|

## Essential characteristics

Demo numbers correspond to PROFESSOR_DEMO.md. Test names are executable pytest functions.

|Characteristic|Implementation and rule example|Function or class|Test|Demo|
|---|---|---|---|---|
|Sri Lankan domain and provenance|knowledge_base/indigenous/records.json; DIA-CLASS-MAMMOTY|records|test_catalog_matches_shell|1|
|Domain/strategy separation|domain/catalog.py and rules/questioning/rules.clp; QST-PERSISTENT-001|records, ClipsEngine|test_synthetic_case|1, 3|
|KB, inference engine, UI|expert_system/manifest.json, inference/engine.py, scripts/cli.py; DIA-DEFORM-001|environment, consult, consultation|test_routes|2|
|Production rules and existing shell|rules/diagnosis/rules.clp; DIA-RECOVERY-001|environment|test_every_production_fires|2, 6|
|Forward chaining|rules/explanation/rules.clp; EXP-EVIDENCE-001|evaluate|test_agenda_and_trace|3|
|Conflict-set formation and resolution|inference/engine.py; DIA-REVIEW-CRACK|evaluate|test_agenda_and_trace|3|
|Intelligent questioning|rules/questioning/rules.clp; QST-PRIOR-DAMAGE-001|consult|test_synthetic_case|2|
|Cover and differentiate|rules/diagnosis/rules.clp; DIA-DEFORM-001, DIA-ELASTIC-RESPONSE-NO|consult|test_synthetic_case|3|
|Incomplete evidence|templates/domain.clp; DIA-QUALITY-001|consult|test_synthetic_case|2|
|Qualitative uncertainty and contradiction|rules/diagnosis/rules.clp; DIA-PERMANENT-SET-NO|evaluate|test_synthetic_case|3|
|Explanation and trace|rules/explanation/rules.clp; EXP-EVIDENCE-001|evaluate, trace|test_agenda_and_trace|2, 3|
|Elicitation and representation|rules/acquisition/rules.clp; ACQ-MISSING-CONDITIONS|acquire|test_meta_rules|4|
|Validation and duplicate detection|rules/validation/rules.clp; VAL-DUPLICATE, VAL-CONTRADICTION|acquire|test_overlap|4, 6|
|Controlled extension, review and rollback|domain/compiler.py, services/workflows.py; EXT generated rule|compile_rule, review, rollback|test_approval_cycle|4, 5|
|Isolation and bounded inference|inference/engine.py; all consultation productions|environment, evaluate|test_isolation, test_limit|3, 6|


The service-level regression failure test is in backend/tests/unit/test_service.py. The Alembic script.py.mako template supports future migration generation.


## Phase 2 enhancement

Phase 2 files include domain/compiler.py (two constrained categories), inference/engine.py (predicate_extent, classify, load_passages and native premise capture), services/workflows.py (register_source, review_source and deferral), repositories/store.py (legacy version decoding), expert_system/releases/phase1.clp (archived shell), reasoning/source_uses.json (baseline reviewed source scopes), rules/classification/rules.clp (catalogue inference), tests/fixtures/phase2.py (synthetic evidence sets), tests/rules/test_phase2.py and tests/integration/test_phase2.py. tests/integration/test_legacy.py exercises preservation and replay. SOURCE_RULE_MATRIX.md maps all production conditions, sources, locators and tests.


<!-- phase3-generated -->
SCI-006 adds alloy-dependent tempering interpretation, SCI-007 adds tensile-quantity distinctions and SCI-008 distinguishes surface and core property requirements. New files include app/services/technical.py, expert_system/technical/*, the immutable releases/technical-1 snapshot, knowledge_base/materials, heat_treatment, testing, surface and failure_analysis, tests/integration/test_technical.py, scripts/technical_docs.py and frontend/src/features/technical/technicalPage.js. Legacy inference is reused through ClipsEngine.evaluate with an explicit source mapping. The unified route is #/app/technical. Consolidation adds expert_system/technical/strategy.clp (STR-GOAL-SEED, STR-EVIDENCE-DEPENDENCY and STR-INSUFFICIENT-OUTCOME), the immutable technical-2 release, native memory snapshots in ClipsEngine.evaluate, and evidence status/stopping projections in TechnicalEngine.consult. frontend/src/features/technical/examples.js moves synthetic launches into Evaluation. frontend/src/components/consultation/assessment.js provides shared complete-report printing. backend/scripts/browser_acceptance.py and frontend/e2e/consolidation.js reproduce the isolated live tour. See SYSTEM_CONSOLIDATION.md for all 145 audited original productions and REASONING_AUDIT.md for qualified reasoning claims.
