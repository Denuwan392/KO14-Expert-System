# Knowledge acquisition

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Draft: clarify and confirm
  Draft --> Submitted: resolve findings
  Submitted --> Rejected: reviewer reason
  Submitted --> Approved: review and regression pass
  Approved --> Version: publish transaction
  Version --> RestoredVersion: rollback
```

An acquisition stores a statement and the intended evidence-request category. A free-text-only submission starts as a draft. The knowledge engineer supplies the observable predicates, scope and action, source and passage, terms, alternative explanation, differentiator and exceptions. Replacing the draft records its previous interpretation. Explicit confirmation precedes submission. Two lexical markers and a short vocabulary of vague descriptors support limited text screening. Human review is responsible for semantic interpretation, sufficiency of evidence and checking the cited passage.

Metarules compare normalized executable predicates and scope against active extensions. An identical action triggers a duplicate finding. Another action for the same predicate set triggers potential contradiction review. Overlapping but unequal predicate sets, paraphrases, and interactions with all possible baseline heuristics still need human inspection. The candidate format permits conjunctions of yes/no evidence and optional `unless` predicates. An exception must be explicitly ruled out in the case. Narrative exceptions provide review context; encode every operational exception as a predicate or reject the candidate.

POST the complete edited candidate to the answers endpoint. Read its findings, then submit. A reviewer approves or rejects with a reason and the configured `X-Admin-Key`. The service checks current knowledge again under a write lock, compiles the allowlisted tool, scope, keys, values and action, then exercises the resulting native rule on positive, missing-condition, exception and cross-scope inputs. A failed check aborts the transaction. The version snapshot stores the canonical JSON. Download its CLIPS projection using the versioned path returned by the rules API.

Only registered SCI-002 and SCI-003 serve as normal extension sources in this release. Synthetic cases use DEMO-001. Historical references remain contextual. To introduce a verified engineering source, update the registry and the reviewed eligibility deffacts with an accompanying test. The simulated review in the CLI exercises software behavior and supplies no practitioner evidence.

