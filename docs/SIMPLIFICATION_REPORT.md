# Final simplification report

Recovery tag: ko14-pre-simplification. The baseline working tree was clean. Git preserves prior implementations; active runtime archives and replay branches have been removed. dummy.html is byte-for-byte unchanged. Original research extraction files remain, with useful older audits retained under research/evidence_notes. No new source research or practitioner validation is claimed.

## Actual reduction

|Measure|Before|After|
|---|---:|---:|
|Executable productions|152|87|
|Contextual catalog records|53|31|
|Knowledge repository entries|205|31|
|Python lines: app + scripts|2577|2138|
|JavaScript lines: src|7863|5015|
|REST method/path operations|38|26|
|Current docs/*.md files|43|12|

86 original productions were retained and consolidated. 66 original production IDs were deleted, including 26 repeated missing-field productions merged into one ACQ-REQUIRED-FIELD rule and required-field facts. That one replacement gives 87 final productions. There was no expansion of domain rule count.

Twenty repeated rule-description records were removed from the contextual-fact catalog; two repeated collection-material records were merged into HISTORICAL-007, which has the precise p.41 locator. Their full original records remain in the research retirement audit. Rules and contextual facts are separate endpoints and counts. The combined inspection inventory is 118 entries, compared with 205 before; only 31 are contextual knowledge records. Sources remain 28.

Line counts include comments and blanks. Python covers app and scripts, excluding backend tests. JavaScript covers all src/*.js files recursively, including frontend unit tests (production-only JavaScript is 7317 → 4635 lines). Dependencies, CSS, JSON and CLP are excluded. Documentation count covers current docs/*.md; research evidence is deliberately separate.

## Removed implementations

107 baseline file paths no longer exist. Some were consolidated into clearly named replacements; the complete list is research/evidence_notes/file_retirement_audit.json. Removed trees include expert_system/releases, expert_system/technical and the nested rules/*/rules.clp files. The old TechnicalEngine service, tool questionnaire, separate historical form/API, replay adapters, duplicate classification compiler, activeConsultation component, separate explanation page and inference SVG/playback implementation were removed.

The API has one task-based /consultations contract. /technical and /classifications routes are gone. Duplicate questions/result/trace projections, candidate-only projections, review-detail alias and CLP-download wrapper were removed; their data remains in the canonical consultation/acquisition/rule responses. /tasks, /examples, /knowledge, /rules, source review, authorized candidate review and append-only versions remain.

One ClipsEngine and Workflows service handle consultation and acquisition. There is one template set, one manifest and ten descriptive rule modules. Source/code line spans are read from actual CLP rather than duplicated metadata. Approved candidates use one finite evidence-request grammar. Generated CLP files are reproducible caches of canonical versioned JSON, not independent knowledge copies.

## Original productions actually deleted

ACQ-MATERIALS-MATERIAL_IDENTITY, ACQ-MATERIALS-CLAIM_EVIDENCE, ACQ-INDIGENOUS-PERIOD, ACQ-INDIGENOUS-LOCALITY, ACQ-INDIGENOUS-CLAIM_EVIDENCE, ACQ-THERMAL-MATERIAL_IDENTITY, ACQ-THERMAL-PROPERTY, ACQ-THERMAL-CLAIM_EVIDENCE, ACQ-TESTING-METHOD, ACQ-TESTING-UNIT, ACQ-TESTING-SPECIFICATION, ACQ-TESTING-CLAIM_EVIDENCE, ACQ-SURFACE-METHOD, ACQ-SURFACE-UNIT, ACQ-SURFACE-SPECIFICATION, ACQ-FAILURE-MATERIAL_IDENTITY, ACQ-FAILURE-CLAIM_EVIDENCE, DIA-CRACK-001, DIA-CORROSION-001, DIA-WEAR-001, DIA-HISTORY-001, QST-CRACK-001, QST-USE-KNOWN-001, QST-MATERIAL-KNOWN-001, QST-DEFORMATION-001, QST-CORROSION-001, QST-WEAR-001, QST-PERSISTENT-001, QST-PRIOR-DAMAGE-001, QST-MOISTURE-001, QST-FERROUS-001, QST-HISTORY-KNOWN-001, QST-CONFLICT-001, DIA-REVIEW-CRACK, DIA-REVIEW-DEFORMATION, DIA-REVIEW-WEAR, DIA-REVIEW-MATERIAL-KNOWN, DIA-QUALITY-001, ACQ-MISSING-CONDITIONS, ACQ-MISSING-CONCLUSION, ACQ-MISSING-SOURCE-ID, ACQ-MISSING-SECTION, ACQ-MISSING-TERMINOLOGY, ACQ-MISSING-ALTERNATIVES, ACQ-MISSING-DIFFERENTIATION, ACQ-MISSING-TOOL, ACQ-MISSING-EXCEPTIONS, ACQ-MISSING-CONFIRMED, DIA-CLASS-MAMMOTY, DIA-CLASS-HOE, DIA-CLASS-TROWEL, HIS-SMELTER, VAL-CONTRADICTION, VAL-IDENTITY-BASIS, DIA-HANDLE-PROFILE, DIA-CHANGED-PROFILE, QST-EARLIER-PROFILE, DIA-EXISTING-HANDLE-PROFILE-YES, DIA-EXISTING-HANDLE-PROFILE-NO, DIA-CHANGED-HANDLE-PROFILE-NO, DIA-CHANGED-HANDLE-PROFILE-YES, QST-MAMMOTY-BLADE, DIA-UDALLA-FUNCTION, QST-HANDLE-CURVE, QST-HOE-COMPARATOR, DIA-COMPARISON-LIMIT

All 152 individual decisions, classifications and purposes are in research/evidence_notes/production_retirement_audit.json. Retained IDs and exact current files/lines are in RULE_CATALOG.md. The duplicate yamanno production was removed while IND-TERM-YAMANNO retained that source-backed concept. Valuable deformation and rust reasoning now run inside Failure and Surface. Historical classification runs inside Indigenous Technology, not through a second consultation system.

## Remaining capabilities and inspection

All six domains remain. Material morphology and thermal-evidence chains, historical crop/size differentiation, surface alternatives, physical deformation interpretation, documented numerical comparisons, goal-dependent questions, Unknown deferral, qualitative uncertainty, source provenance, native conflict sets, actual fired rules, controlled acquisition, source eligibility, review, version pinning and rollback remain executable.

Every consultation finding has Inspect Rule in User and Academic views. Rule Explorer displays its stable ID, readable title, actual file, computed start/end lines, salience, conditions, consequences, source, related test and contextual native premises/produced facts. Copy File Path and Copy VS Code Command are functional. The live browser checked the copied command against the actual defrule line and inspected an approved extension’s real generated CLP. The Laboratory now exposes eight understandable native steps, with advanced memory/trace disclosure.

## Data preservation

The original local database was not upgraded. A read-only 281-document export was created at the Git-ignored exports/ko14-before-simplification.json. A temporary copy was migrated: all 253 non-source original payloads remained exactly equal in retired_documents; automatic SQLite and JSON backups were verified. The original database hash remained unchanged. Source bibliography is reused, while old sessions/candidates stay raw and recoverable rather than executable through obsolete adapters. Current-schema versions preserve approved extensions and rollback behavior. See README for first-start migration and recovery details.

## Verification and limitations

54 backend tests, 19 frontend unit tests and three Playwright end-to-end tests pass. Ruff, mypy across 27 source files, ESLint and production build pass. Native coverage observes all 87 productions; catalog/file line mappings, compiler safety, source scopes, extension activation, pinning and rollback are checked. The real browser tour passed 30 checks with no console/network errors across all five requested sizes. See EVALUATION.md and screenshots/simplification/results.json. The existing CLI demo passed in its own disposable database.

Tests for intentionally retired functionality were replaced or removed with explicit decisions in research/evidence_notes/test_retirement_audit.json; the smaller test count is not presented as a quality improvement. No retained failure was hidden by deleting its test.

Scientific depth remains finite and source-bounded. There is no universal metallurgical diagnosis, hazardous processing advice, certification or empirical accuracy estimate. Some scientific prose and advanced labels remain English in Sinhala mode. Browser coverage is not exhaustive accessibility certification or OS print-dialog verification. Docker and other operating systems were not reverified. Base-code changes require matching Git/knowledge digest or a separately reviewed database; older runtime implementations are recovered through Git rather than app replay.

## Production distribution

|Category|Count|
|---|---:|
|materials|12|
|indigenous|7|
|thermal|5|
|testing|4|
|quality|6|
|surface|4|
|failure|3|
|validation|14|
|questioning|1|
|strategy|7|
|diagnosis|8|
|explanation|1|
|classification|11|
|acquisition|4|

|Source|Production count|
|---|---:|
|SCI-002|2|
|SCI-003|7|
|SCI-004|3|
|SCI-005|1|
|SCI-006|3|
|SCI-007|1|
|SCI-008|1|
|SCI-009|4|
|SL-001|6|
|SL-002|1|
|SL-004|6|
|SL-005|4|
|SL-006|1|
|SL-007|1|
|SYS-001|46|
