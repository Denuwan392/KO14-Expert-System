# Frontend handoff

Generate client types from openapi.json. Point the client at the same origin under `/api/v1`. A separate development origin needs a same-origin reverse proxy or an explicitly configured origin policy. API keys belong in the local reviewer session and must stay out of the frontend bundle.

1. Create a consultation with tool, optional intended use, scope and any known observations. Store its ID and knowledge version. The default scope is normal. Display the returned hypotheses, states, limitations and recommendations.
2. Questions arrive in priority order. Use the question code as the answer key. For `clarify_conflict`, its first evidence entry names the observation to clarify. Render yes, no, unknown and conflicting as distinct choices. Allow the user to finish or defer an unknown. Keep a local list of deferred questions to avoid reasking indefinitely.
3. Submit a partial observation map. Replace the displayed result with the returned consultation. Show evidence and rule IDs with each item. Open `GET /sources/{id}` and `GET /rules/{id}?version=N` for provenance. Multiple hypotheses can coexist. A contradicted hypothesis stays visible.
4. The trace is an ordered list. `fired` identifies one production, `activation` includes its native fact basis, and `conflict_set` contains every activation before that step. Never count agenda entries as firings. Show the case and version alongside the trace.
5. Acquisition starts with a statement, scope and optional structured fields. Display findings with their suggested clarification text. Preserve draft fields when sending an edited, complete candidate, including confirmation. After submission, enable review only in the local administrator interface. Display review reasons and surface 409 when concurrent knowledge changes invalidate approval.
6. GET lists with limit and offset until a page is shorter than requested. Knowledge version IDs are integers; case/candidate IDs are opaque strings. Only create a new consultation when the user requests a fresh assessment on the current version. Rollback preserves earlier sessions.

The system has local administrative authorization and no multi-tenant user accounts. Scope, conditions, exception predicates and actions use finite enumerations in the contract. Free-text evidence and reviewer reasons should be rendered as text.



## Phase 2 enhancement

Existing routes and required fields remain available. Additive response fields include result.version, classifications, deferred_questions and question_status, Finding.layer/premises/fact_id and Step.basis/produced. New optional observations are handle_curve, prior_profile_same, blade_affected and same_tool_reference. Explicit unknown answers defer a question; list deferred questions separately if desired.

POST /classifications accepts term, crop (kurakkan/other/unknown) and size (smaller/other/unknown). Source review routes and the classification candidate category are optional additions. Existing evidence-request payloads retain their defaults. The existing frontend's ten unit tests pass. New Phase 2 features require frontend screens to expose them.

## Human-centered consultation display

Consultations and explanation reports default to User View. Expert / Academic View opens the same response's technical detail panels. The Inference Laboratory retains its native memory, agenda and trace interface.

Shared utilities in frontend/src/utils/assessment.js map canonical identifiers to English/Sinhala display labels and derive unresolved evidence from reported unknown/conflicting values plus pending/deferred questions. Components in frontend/src/components/consultation render findings, native details, source titles, evidence states and the ordered report. Display labels never enter answer payloads. Active consultation sends one canonical observation update per answer. “Answer later” persists an unknown through the existing backend endpoint.

The report orders summary, supported findings, alternatives, actions, observations, missing/deferred evidence, sources, limitations and technical details. Original backend text remains available in the selected UI alongside localized headings, identifier labels and evidence-state explanations. New identifiers receive a readable title fallback. Scientific prose from the backend remains in its source language.

Print / Save PDF uses a white reading layout. The appendix checkbox includes native response detail. Readable text export contains the displayed report, with an optional original JSON appendix. JSON export preserves the original consultation. Source loading failure is labelled explicitly and leaves the report usable.

Verification covers 22 frontend tests, ESLint and Vite build, plus 59 backend regressions. Native-backend browser checks exercise deformation, handle-profile change, corrosion, wear, historical classification and deferred unknown evidence. A 390px viewport was checked for horizontal overflow and PDF output was generated. No backend production changes were required.


<!-- phase3-generated -->
GET /api/v1/technical/tasks supplies task fields, source-linked records and labelled synthetic example inputs. POST /technical/consultations creates an investigation. GET by ID restores its original request and result. POST answers replaces the task request and preserves its version. Task/component changes are rejected. GET /technical/rules exports executable definitions. New investigations use technical-2; saved technical-1 requests retain their archive. Fields and measurements are finite contracts documented in OpenAPI. Result adds evidence_status, stopping_reason and native working_memory; trace steps add prefiring working_memory. Existing fields and routes remain compatible. GET /technical/rules?release=technical-1 or technical-2 resolves released provenance. GET /technical/examples supplies labelled synthetic inputs and actual native expectation projections for Evaluation, not an independent accuracy dataset. Do not translate canonical request values. The active Laboratory accepts investigationId in addition to consultationId.
