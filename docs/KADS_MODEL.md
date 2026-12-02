# KADS-inspired model
|Layer|Representation|Inspect|
|---|---|---|
|Domain|Mammoties, hoes and trowels, reported defects, historical terminology and material concepts|backend/knowledge_base, backend/app/schemas/contracts.py|
|Inference|Cover a report with competing explanations and differentiate through observable evidence|backend/expert_system/rules/diagnosis and questioning|
|Task|Consult, clarify, review and publish|backend/app/services/workflows.py|
|Strategic|Prioritize cracks, clarify conflicting evidence, bound execution and require review|backend/app/inference/engine.py and validation rules|

```mermaid
flowchart LR
  Report --> Cover --> Hypotheses --> Differentiate --> Question --> Report
  Hypotheses --> Inspection
```
KO14 borrows cover-and-differentiate from MOLE. Local terms establish context. Hypothesis states describe the evidence in a single consultation. An academic project policy governs referral and quality review.


## Phase 2 enhancement

The domain layer adds locality-scoped component and task vocabulary. The inference layer distinguishes a reported curve from a change of handle profile. The task layer provides POST /api/v1/classifications for historical catalogue interpretation. The strategic layer defers explicit unknown answers and preserves a code-release marker per knowledge version.

```mermaid
flowchart LR
  CurveReport --> ExistingProfile
  ExistingProfile --> ChangedProfileAlternative
  ChangedProfileAlternative --> EarlierDatedEvidence
  EarlierDatedEvidence --> QualitativeUpdate
```


<!-- phase3-generated -->
## Technical task extension

Domain types live in app/services/technical.py and expert_system/technical/templates.clp. The inference layer combines finite task facts, intermediate hypotheses and requirement comparison facts. The task layer exposes seven technical tasks plus the existing implement assessment and historical catalogue. The strategic layer uses BREADTH, explicit salience, deferral and the shared bounded firing adapter. technical/strategy.clp derives relevance from task seeds and explicit evidence dependencies. QST-TASK-EVIDENCE consumes relevance rather than enumerating every missing input. The technical-2 snapshot preserves this strategy while technical-1 replay remains stable. See REASONING_METHODOLOGY.md for the distinction between finite evidence policy and sophisticated diagnosis.

```mermaid
flowchart LR
 Report --> TypedEvidence --> CLIPS --> IntermediateHypothesis --> DifferentiatingQuestion
 CLIPS --> MeasurementInterval --> SuppliedRequirement --> QualifiedResult
```
