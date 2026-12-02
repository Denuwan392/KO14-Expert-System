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
