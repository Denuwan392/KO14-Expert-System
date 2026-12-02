Historical audit, superseded for runtime behavior by docs/SIMPLIFICATION_REPORT.md. Source observations remain research evidence.

# Reasoning audit

The original 145 productions were inspected through both catalogs, executable CLIPS and the Python adapter. QST-TASK-EVIDENCE joined the selected task and every unknown input. It enumerated all missing fields at priority 50. It was a task-specific completeness checker, with alphabetical output ordering at equal priority. This did not establish sophisticated diagnosis.

MAT-CAST-IRON-CONTEXT → MAT-GREY_IRON_CANDIDATE → MAT-FLAKE-TOUGHNESS and HT-MARTENSITIC-CONTEXT → HT-TEMPERING-EFFECTS → HT-ALLOY-EVIDENCE are actual multi-step symbolic reasoning. They interpret reported records and require human validation. Numeric QLT-INTERVAL rules are interval comparisons, not general quality certification. ACQ and VAL field checks are metaknowledge, not diagnosis. The original deformation cover/differentiate rules remain useful in the implement goal.

Technical-2 adds explicit seed/dependency facts, STR-GOAL-SEED and STR-EVIDENCE-DEPENDENCY. QST-TASK-EVIDENCE requires a derived relevance fact. A materials goal starts with documentation; positive documentation activates composition and family context. A surface report activates distinguishing abrasion evidence. SUR-COVER-* retains alternatives; SUR-CONTRADICT-* uses explicit negative reports. SUR-DIFFERENTIATE now requires both symptoms actually reported, avoiding the stale statement that both remain possible after a negative answer. STR-INSUFFICIENT-OUTCOME supplies an explicit outcome when no substantive finding exists.

Limits remain. Dependencies are curated finite policy and can resemble local decision-tree structure. They do not calculate information gain or independently validate a report. Multiple domain claims are heuristic interpretations of records. Unknown answers remain distinct from no. The adapter keeps native question events for audit while deferring explicit unknowns from the displayed queue. Task-ineligible input is rejected by the schema. Unselected fields may become relevant after new evidence and are labelled accordingly.

Executable acceptance is in tests/integration/test_technical.py::test_adaptive_paths_revision_and_deferral, test_native_technical_coverage, and the existing acquisition/rollback/legacy replay tests. Native firing order and output priorities are different concepts. Output priorities rank useful questions; they are not diagnostic probabilities.

The Laboratory formerly reconstructed input fact strings and labelled them working memory. This was a demonstrated transparency defect. The adapter now records native prefiring and final memory, including real fact indices. The Laboratory consumes these snapshots for both saved implement consultations and technical investigations. Older records explicitly report snapshot unavailability. test_native_memory_corresponds_to_trace checks the native basis/produced-fact correspondence.


## Executed acceptance checks

All references below are in backend/tests/integration/test_technical.py unless stated otherwise. The full suite passes; these outcomes are software behavior on synthetic evidence.

|Test|Observed result|Executable reference|
|---|---|---|
|A|Empty Materials selected documentation only; documentation=yes enabled composition and documented-family questions.|test_adaptive_paths_revision_and_deferral|
|B|Re-evaluation of Surface with abrasion=no replaced its possible alternative with a contradicted evidence fact; revision back to yes was also exercised in Chrome.|test_adaptive_paths_revision_and_deferral; frontend/e2e/consolidation.js|
|C|A corrosion report with missing abrasion retained both candidate explanations as possible.|test_adaptive_paths_revision_and_deferral|
|D|Explicit abrasion=no fired SUR-CONTRADICT-ABRASION and removed SUR-DIFFERENTIATE from the current result.|test_adaptive_paths_revision_and_deferral|
|E|Two repeated explicit unknown answers produced no repeat pending prompt; unavailable documentation remained visible.|test_archived_technical_http_replay|
|F|A corrosion field supplied to Materials was rejected with 422; this was input-scope validation, not diagnosis.|test_irrelevant_evidence_and_unverified_claim_cannot_publish|
|G|An unsupported superiority claim remained draft with findings; submission returned 409.|test_irrelevant_evidence_and_unverified_claim_cannot_publish|
|H|Every firing matched the head of its captured native agenda. Premise IDs existed before firing, and produced IDs appeared in native output. Chrome displayed the actual technical-input memory.|test_native_technical_coverage; test_native_memory_corresponds_to_trace|
|I|No pending questions after unknown deferral did not remove deferred/unavailable evidence or the explicit limited recommendation.|test_adaptive_paths_revision_and_deferral; test_archived_technical_http_replay|
|J|A saved technical-1 investigation replayed identical native trace through HTTP after technical-2 became the default. Original legacy replay also passed.|test_archived_technical_http_replay; tests/integration/test_legacy.py::test_old_database_replay|

The curation of explicit dependencies improves task relevance but remains finite author-designed problem-solving knowledge. Only selected surface alternatives currently receive the new general cover/contradict policy. It should not be described as universal failure-mechanism diagnosis across all six domains. Unasked fields are labelled not currently selected because later evidence may activate them; the system does not claim to prove every such field irrelevant.
