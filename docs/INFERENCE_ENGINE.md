# Inference engine

```mermaid
flowchart TD
  Answers --> Validate --> FreshEnvironment
  FreshEnvironment --> LoadRules --> AssertFacts --> Agenda
  Agenda -->|first activation| SingleFiring --> DerivedFacts --> Agenda
  Agenda -->|empty| Result
  Agenda -->|budget exhausted| Error
```

CLIPS matches patterns against facts and forms activations consisting of a rule and its matching fact basis. Higher salience fires first. At equal salience the BREADTH strategy favours older activations. Manifest load order, observation order and sorted extension IDs stabilize runs for a fixed release. Each step captures the native agenda, its first activation and the count returned by `env.run(1)`. A step is appended only after one firing succeeds. The fact bases in `conflict_set` distinguish two activations of the same rule. Refraction prevents a production firing repeatedly on the same unchanged basis. The adapter stops on an empty agenda or raises an error if activations remain after 128 firings. A limit failure cannot commit a partial result.

For reported deformation, DIA-DEFORM-001 and DIA-RECOVERY-001 cover persistent and temporary changes. QST-PERSISTENT-001 asks whether the shape remained changed after unloading. Differentiation rules assert supporting or contradicting evidence. The adapter projects the resulting state into each hypothesis and retains its evidence and rule ID. A hypothesis explanation joins the originating rule and provenance in CLIPS. A high-salience question can fire before the hypothesis it helps distinguish. Question generation records a prompt; the next external answer begins a fresh evaluation.

An absent observation and an explicit unknown both represent missing evidence in CLIPS. The persisted case preserves the original answer. A negative report is a separate observation. A conflicting report generates a clarification request. A reported crack has an inspection referral even when the cause is unknown. Repairability and fitness for use remain undetermined on self-report alone.

