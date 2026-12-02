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
