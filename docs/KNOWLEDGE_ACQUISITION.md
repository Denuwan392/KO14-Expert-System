# Controlled knowledge acquisition

A free-text statement is inert. The knowledge engineer selects one task, finite conditions, explicit exceptions and a permitted evidence request; adds source/locator and applicability evidence; then confirms the structured interpretation. There is one compiler grammar and no separate implement/classification extension language.

```mermaid
flowchart LR
 Statement --> StructuredCandidate --> CLIPSChecks --> Clarification
 Clarification --> StructuredCandidate
 CLIPSChecks --> Submit --> HumanReview
 HumanReview --> Reject
 HumanReview --> NativeRegression --> NewVersion --> Consult
 NewVersion --> AppendOnlyRollback
```

ACQ-REQUIRED-FIELD replaces 26 repeated missing-field productions using required-field facts. Conditions remain in CLIPS. The task-specific requirements still ask for identity, property, method, unit, specification, period, locality or comparative evidence where applicable. Lexical checks identify repeated differentiators, causal wording, unsupported certainty, historical-scope mismatch and unsupported superiority. These are deterministic prompts for human judgment, not automatic semantic understanding.

Normalized predicate extents identify duplicate/equivalent rules, overlap and subsumption. Different evidence-request actions are treated as potentially complementary rather than automatic contradictions. The removed identity-classification compiler no longer needs its exclusive-class validation rules.

Authorization uses a configured X-Admin-Key. Approval rechecks the current knowledge, compiles only finite task/scope/equality predicates, verifies positive firing, missing-condition exclusion, explicit exception exclusion, scope isolation and unchanged base hypotheses. A new version contains canonical candidate JSON. Rollback appends a new snapshot; existing current-schema sessions retain their extension version. Base-code changes require explicit review rather than silently replaying old implementations.

Source registration and approval retain bibliographic metadata, passage summary, limitation and permitted source use. Eligibility is versioned and is not independent expert validation. Historical/terminological source status does not automatically authorize operational extensions. Use synthetic-demo plus DEMO-001 for classroom exercises. The exact fixture is backend/knowledge_base/candidates/synthetic.json.
