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



## Phase 2 enhancement

ACQ-SAME-DIFFERENTIATOR compares normalized alternative and differentiation text. ACQ-CAUSAL-WORDING flags three causal phrases. ACQ-NARRATIVE-EXCEPTION requests structured exception predicates for explicit unless/except wording. These add to the ten original completeness rules. Test references are test_relationships and test_classification_compiler_and_pin.

Source registration uses administrator-only POST /review/sources followed by approve/reject. A proposal includes a bounded REF identifier, citation, passage summary, limitation and use category. Approval creates an immutable version grant. Historical, indigenous, contemporary-practice, scientific, operational, methodological and synthetic uses are recorded separately. Scientific/operational grants permit normal evidence requests; synthetic grants apply to demo scope. Other uses remain contextual. The approved passage locator must match the candidate. This controlled workflow relies on the human reviewer to verify accessible evidence.

Equal normalized predicates with the same action are duplicate or logical-equivalence findings. Complementary requests produce an advisory compatible event. Unequal but intersecting predicates produce overlap or directional subsumption findings. Blocking contradictions require mutually exclusive identity classifications. Python computes finite predicate relationships; CLIPS metarules classify them.


<!-- phase3-generated -->
The optional domain_module field selects module-specific metarules. Method/unit tuples and explicit historical or unique-origin claims receive deterministic validation findings before submission. technical_evidence holds material_identity, property, method, unit, specification, period, locality and claim_evidence. Missing descriptors produce actual ACQ task findings. The frontend structured editor exposes these fields. Existing compiler conclusions remain finite evidence requests and material-document classifications. Technical tasks accept reviewed evidence requests over the selected task vocabulary. The candidate editor exposes Executable technical task and Technical predicates JSON. Keep legacy conditions empty when selecting technical predicates. Human reviewers must evaluate historical/modern scope, causal language, property-versus-composition claims and comparative superiority. These semantic judgments are not claimed as automatic understanding.
