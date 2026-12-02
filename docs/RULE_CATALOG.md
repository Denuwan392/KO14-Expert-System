# Rule catalog

diagnosis: 28, questioning: 16, acquisition: 13, validation: 12, explanation: 1, classification: 12

## DIA-DEFORM-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

Repeated bending may include a permanent change of shape.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-DEFORM-001
  (declare (salience 30))
  (consultation)
  (observation (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "permanent_set")
      (text "Repeated bending may include a permanent change of shape.")
      (rule "DIA-DEFORM-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))
```

## DIA-RECOVERY-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

A temporary change under load is another explanation for apparent bending.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-RECOVERY-001
  (declare (salience 30))
  (consultation)
  (observation (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "elastic_response")
      (text "A temporary change under load is another explanation for apparent bending.")
      (rule "DIA-RECOVERY-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))
```

## DIA-CRACK-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The reported crack warrants assessment of its extent.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CRACK-001
  (declare (salience 30))
  (consultation)
  (observation (key "crack") (value "yes"))
  =>
  (assert (hypothesis
      (code "visible_discontinuity")
      (text "The reported crack warrants assessment of its extent.")
      (rule "DIA-CRACK-001")
      (evidence "crack=yes")
      (state "supported")
      (priority 30))))
```

## DIA-CORROSION-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Surface deterioration has been reported. Its depth remains unresolved.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CORROSION-001
  (declare (salience 30))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  =>
  (assert (hypothesis
      (code "surface_deterioration")
      (text "Surface deterioration has been reported. Its depth remains unresolved.")
      (rule "DIA-CORROSION-001")
      (evidence "corrosion=yes")
      (state "supported")
      (priority 30))))
```

## DIA-RUST-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-002. 17.6 Corrosion.

Moisture exposure and a reported ferrous material are consistent with rust.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-RUST-001
  (declare (salience 30))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  (observation (key "ferrous") (value "yes"))
  (observation (key "moisture") (value "yes"))
  =>
  (assert (hypothesis
      (code "iron_corrosion")
      (text "Moisture exposure and a reported ferrous material are consistent with rust.")
      (rule "DIA-RUST-001")
      (evidence "corrosion=yes" "ferrous=yes" "moisture=yes")
      (state "possible")
      (priority 30))))
```

## DIA-WEAR-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The reported wear suggests a change in the working profile.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-WEAR-001
  (declare (salience 30))
  (consultation)
  (observation (key "wear") (value "yes"))
  =>
  (assert (hypothesis
      (code "profile_loss")
      (text "The reported wear suggests a change in the working profile.")
      (rule "DIA-WEAR-001")
      (evidence "wear=yes")
      (state "possible")
      (priority 30))))
```

## DIA-HISTORY-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Earlier damage may contribute to the reported shape change.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-HISTORY-001
  (declare (salience 30))
  (consultation)
  (observation (key "prior_damage") (value "yes"))
  (observation (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "preexisting_damage")
      (text "Earlier damage may contribute to the reported shape change.")
      (rule "DIA-HISTORY-001")
      (evidence "prior_damage=yes" "deformation=yes")
      (state "possible")
      (priority 30))))
```

## DIA-PERMANENT-SET-YES

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

Reported persistence after unloading is yes.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-PERMANENT-SET-YES
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (observation (key "persistent") (value "yes"))
  =>
  (assert (supporting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-PERMANENT-SET-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "supported")
      (priority 25))))
```

## DIA-ELASTIC-RESPONSE-YES

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

Reported persistence after unloading is yes.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-ELASTIC-RESPONSE-YES
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (observation (key "persistent") (value "yes"))
  =>
  (assert (contradicting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-ELASTIC-RESPONSE-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "contradicted")
      (priority 25))))
```

## DIA-ELASTIC-RESPONSE-NO

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

Reported persistence after unloading is no.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-ELASTIC-RESPONSE-NO
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (observation (key "persistent") (value "no"))
  =>
  (assert (supporting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-ELASTIC-RESPONSE-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "supported")
      (priority 25))))
```

## DIA-PERMANENT-SET-NO

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

Reported persistence after unloading is no.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-PERMANENT-SET-NO
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (observation (key "persistent") (value "no"))
  =>
  (assert (contradicting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-PERMANENT-SET-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "contradicted")
      (priority 25))))
```

## QST-CRACK-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Has a visible crack been reported?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-CRACK-001
  (declare (salience 90))
  (consultation)
  (unknown (key "crack"))
  =>
  (assert (question
      (code "crack")
      (text "Has a visible crack been reported?")
      (rule "QST-CRACK-001")
      (evidence "crack=unknown")
      (state "insufficient evidence")
      (priority 90))))
```

## QST-USE-KNOWN-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Is the implement’s intended use documented?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-USE-KNOWN-001
  (declare (salience 35))
  (consultation)
  (unknown (key "use_known"))
  =>
  (assert (question
      (code "use_known")
      (text "Is the implement’s intended use documented?")
      (rule "QST-USE-KNOWN-001")
      (evidence "use_known=unknown")
      (state "insufficient evidence")
      (priority 35))))
```

## QST-MATERIAL-KNOWN-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Is material identity supported by a record?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-MATERIAL-KNOWN-001
  (declare (salience 32))
  (consultation)
  (unknown (key "material_known"))
  =>
  (assert (question
      (code "material_known")
      (text "Is material identity supported by a record?")
      (rule "QST-MATERIAL-KNOWN-001")
      (evidence "material_known=unknown")
      (state "insufficient evidence")
      (priority 32))))
```

## QST-DEFORMATION-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Has the implement repeatedly changed shape?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-DEFORMATION-001
  (declare (salience 40))
  (consultation)
  (unknown (key "deformation"))
  =>
  (assert (question
      (code "deformation")
      (text "Has the implement repeatedly changed shape?")
      (rule "QST-DEFORMATION-001")
      (evidence "deformation=unknown")
      (state "insufficient evidence")
      (priority 40))))
```

## QST-CORROSION-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Is surface corrosion visible?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-CORROSION-001
  (declare (salience 37))
  (consultation)
  (unknown (key "corrosion"))
  =>
  (assert (question
      (code "corrosion")
      (text "Is surface corrosion visible?")
      (rule "QST-CORROSION-001")
      (evidence "corrosion=unknown")
      (state "insufficient evidence")
      (priority 37))))
```

## QST-WEAR-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Has the working profile visibly worn?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-WEAR-001
  (declare (salience 36))
  (consultation)
  (unknown (key "wear"))
  =>
  (assert (question
      (code "wear")
      (text "Has the working profile visibly worn?")
      (rule "QST-WEAR-001")
      (evidence "wear=unknown")
      (state "insufficient evidence")
      (priority 36))))
```

## QST-PERSISTENT-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

From existing observations, did the shape change remain after unloading?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-PERSISTENT-001
  (declare (salience 65))
  (consultation)
  (observation (key "deformation") (value "yes"))
  (unknown (key "persistent"))
  =>
  (assert (question
      (code "persistent")
      (text "From existing observations, did the shape change remain after unloading?")
      (rule "QST-PERSISTENT-001")
      (evidence "deformation=yes" "persistent=unknown")
      (state "insufficient evidence")
      (priority 65))))
```

## QST-PRIOR-DAMAGE-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Was there damage before the bending was noticed?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-PRIOR-DAMAGE-001
  (declare (salience 62))
  (consultation)
  (observation (key "deformation") (value "yes"))
  (unknown (key "prior_damage"))
  =>
  (assert (question
      (code "prior_damage")
      (text "Was there damage before the bending was noticed?")
      (rule "QST-PRIOR-DAMAGE-001")
      (evidence "deformation=yes" "prior_damage=unknown")
      (state "insufficient evidence")
      (priority 62))))
```

## QST-MOISTURE-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Is there a history of damp exposure?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-MOISTURE-001
  (declare (salience 55))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  (unknown (key "moisture"))
  =>
  (assert (question
      (code "moisture")
      (text "Is there a history of damp exposure?")
      (rule "QST-MOISTURE-001")
      (evidence "corrosion=yes" "moisture=unknown")
      (state "insufficient evidence")
      (priority 55))))
```

## QST-FERROUS-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Does a material record identify iron or steel?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-FERROUS-001
  (declare (salience 56))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  (unknown (key "ferrous"))
  =>
  (assert (question
      (code "ferrous")
      (text "Does a material record identify iron or steel?")
      (rule "QST-FERROUS-001")
      (evidence "corrosion=yes" "ferrous=unknown")
      (state "insufficient evidence")
      (priority 56))))
```

## QST-HISTORY-KNOWN-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Is there a record of previous repairs or damage?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-HISTORY-KNOWN-001
  (declare (salience 60))
  (consultation)
  (observation (key "crack") (value "yes"))
  (unknown (key "history_known"))
  =>
  (assert (question
      (code "history_known")
      (text "Is there a record of previous repairs or damage?")
      (rule "QST-HISTORY-KNOWN-001")
      (evidence "crack=yes" "history_known=unknown")
      (state "insufficient evidence")
      (priority 60))))
```

## QST-CONFLICT-001

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Reconcile the conflicting reports for the indicated observation.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-CONFLICT-001
  (declare (salience 95))
  (consultation)
  (observation (key ?key) (value "conflicting"))
  =>
  (assert (question
      (code "clarify_conflict")
      (text "Reconcile the conflicting reports for the indicated observation.")
      (rule "QST-CONFLICT-001")
      (evidence ?key)
      (state "contradicted")
      (priority 95))))
```

## DIA-REVIEW-CRACK

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Withhold use pending professional inspection of the reported crack.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-REVIEW-CRACK
  (declare (salience 100))
  (consultation)
  (observation (key "crack") (value "yes"))
  =>
  (assert (recommendation
      (code "review_crack")
      (text "Withhold use pending professional inspection of the reported crack.")
      (rule "DIA-REVIEW-CRACK")
      (evidence "crack=yes")
      (state "insufficient evidence")
      (priority 100))))
```

## DIA-REVIEW-DEFORMATION

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Refer repeated bending for inspection before any repair decision.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-REVIEW-DEFORMATION
  (declare (salience 75))
  (consultation)
  (observation (key "deformation") (value "yes"))
  =>
  (assert (recommendation
      (code "review_deformation")
      (text "Refer repeated bending for inspection before any repair decision.")
      (rule "DIA-REVIEW-DEFORMATION")
      (evidence "deformation=yes")
      (state "insufficient evidence")
      (priority 75))))
```

## DIA-REVIEW-WEAR

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Document the worn profile for a comparative quality assessment.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-REVIEW-WEAR
  (declare (salience 40))
  (consultation)
  (observation (key "wear") (value "yes"))
  =>
  (assert (recommendation
      (code "review_wear")
      (text "Document the worn profile for a comparative quality assessment.")
      (rule "DIA-REVIEW-WEAR")
      (evidence "wear=yes")
      (state "insufficient evidence")
      (priority 40))))
```

## DIA-REVIEW-MATERIAL-KNOWN

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Seek a provenance record before drawing material-specific conclusions.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-REVIEW-MATERIAL-KNOWN
  (declare (salience 45))
  (consultation)
  (observation (key "material_known") (value "no"))
  =>
  (assert (recommendation
      (code "review_material_known")
      (text "Seek a provenance record before drawing material-specific conclusions.")
      (rule "DIA-REVIEW-MATERIAL-KNOWN")
      (evidence "material_known=no")
      (state "insufficient evidence")
      (priority 45))))
```

## DIA-QUALITY-001

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Available reports provide insufficient evidence for a condition assessment.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-QUALITY-001
  (declare (salience -10))
  (consultation)
  (not (hypothesis))
  =>
  (assert (recommendation
      (code "limited_assessment")
      (text "Available reports provide insufficient evidence for a condition assessment.")
      (rule "DIA-QUALITY-001")
      (evidence )
      (state "insufficient evidence")
      (priority -10))))
```

## ACQ-MISSING-CONDITIONS

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which observable condition must hold?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-CONDITIONS
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "conditions") (value "missing"))
  =>
  (assert (validation-finding
      (code "conditions")
      (text "Which observable condition must hold?")
      (rule "ACQ-MISSING-CONDITIONS")
      (evidence "conditions=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-CONCLUSION

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which supported evidence request should follow?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-CONCLUSION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "conclusion") (value "missing"))
  =>
  (assert (validation-finding
      (code "conclusion")
      (text "Which supported evidence request should follow?")
      (rule "ACQ-MISSING-CONCLUSION")
      (evidence "conclusion=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-SOURCE-ID

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which registered source supports this proposal?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-SOURCE-ID
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "source_id") (value "missing"))
  =>
  (assert (validation-finding
      (code "source_id")
      (text "Which registered source supports this proposal?")
      (rule "ACQ-MISSING-SOURCE-ID")
      (evidence "source_id=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-SECTION

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which section or passage supports the statement?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-SECTION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "section") (value "missing"))
  =>
  (assert (validation-finding
      (code "section")
      (text "Which section or passage supports the statement?")
      (rule "ACQ-MISSING-SECTION")
      (evidence "section=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-TERMINOLOGY

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

How are the terms defined in observable language?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-TERMINOLOGY
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "terminology") (value "missing"))
  =>
  (assert (validation-finding
      (code "terminology")
      (text "How are the terms defined in observable language?")
      (rule "ACQ-MISSING-TERMINOLOGY")
      (evidence "terminology=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-ALTERNATIVES

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

What other explanation could fit?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-ALTERNATIVES
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "alternatives") (value "missing"))
  =>
  (assert (validation-finding
      (code "alternatives")
      (text "What other explanation could fit?")
      (rule "ACQ-MISSING-ALTERNATIVES")
      (evidence "alternatives=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-DIFFERENTIATION

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

What observation separates the alternatives?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-DIFFERENTIATION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "differentiation") (value "missing"))
  =>
  (assert (validation-finding
      (code "differentiation")
      (text "What observation separates the alternatives?")
      (rule "ACQ-MISSING-DIFFERENTIATION")
      (evidence "differentiation=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-TOOL

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which supported implement does this apply to?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-TOOL
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "tool") (value "missing"))
  =>
  (assert (validation-finding
      (code "tool")
      (text "Which supported implement does this apply to?")
      (rule "ACQ-MISSING-TOOL")
      (evidence "tool=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-EXCEPTIONS

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

When would this rule fail to apply?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-EXCEPTIONS
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "exceptions") (value "missing"))
  =>
  (assert (validation-finding
      (code "exceptions")
      (text "When would this rule fail to apply?")
      (rule "ACQ-MISSING-EXCEPTIONS")
      (evidence "exceptions=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## ACQ-MISSING-CONFIRMED

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Has a human confirmed the structured interpretation?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-MISSING-CONFIRMED
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "confirmed") (value "missing"))
  =>
  (assert (validation-finding
      (code "confirmed")
      (text "Has a human confirmed the structured interpretation?")
      (rule "ACQ-MISSING-CONFIRMED")
      (evidence "confirmed=missing")
      (state "insufficient evidence")
      (priority 40))))
```

## VAL-CONFIDENCE

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Replace unsupported certainty with a qualitative claim.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-CONFIDENCE
  (declare (salience 65))
  (field (key "confidence-claim") (value "unsupported"))
  =>
  (assert (validation-finding
      (code "confidence")
      (text "Replace unsupported certainty with a qualitative claim.")
      (rule "VAL-CONFIDENCE")
      (evidence "confidence=unsupported")
      (state "insufficient evidence")
      (priority 65))))
```

## VAL-SOURCE

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Provide an eligible source for this evidence scope.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-SOURCE
  (declare (salience 65))
  (knowledge-candidate (scope ?s))
  (field (key "citation") (value ?id))
  (not (eligible-source (scope ?s) (id ?id)))
  =>
  (assert (validation-finding
      (code "source")
      (text "Provide an eligible source for this evidence scope.")
      (rule "VAL-SOURCE")
      (evidence ?id ?s)
      (state "insufficient evidence")
      (priority 65))))
```

## VAL-TERMINOLOGY

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Define the vague descriptor using observable evidence.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-TERMINOLOGY
  (declare (salience 65))
  (field (key "descriptor") (value ?d))
  (vague-term (term ?d))
  =>
  (assert (validation-finding
      (code "terminology")
      (text "Define the vague descriptor using observable evidence.")
      (rule "VAL-TERMINOLOGY")
      (evidence ?d)
      (state "insufficient evidence")
      (priority 65))))
```

## EXP-EVIDENCE-001

File: `backend/expert_system/rules/explanation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The hypothesis was generated from the listed observations.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule EXP-EVIDENCE-001
  (declare (salience -5))
  (hypothesis (code ?h) (rule ?r) (evidence $?e))
  (rule-provenance (rule ?r) (source ?s))
  =>
  (assert (explanation-event
      (code "hypothesis_basis")
      (text "The hypothesis was generated from the listed observations.")
      (rule "EXP-EVIDENCE-001")
      (evidence ?h ?r ?s ?e)
      (state "insufficient evidence")
      (priority -5))))
```

## DIA-CLASS-MAMMOTY

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SL-005. Chapter XI, c22.6–8, c22.30, c22.35–36 and plate XLV.

The reported mammoty corresponds to udalu in Coomaraswamy’s agricultural implement account. Document the intended task for this specimen.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CLASS-MAMMOTY
  (declare (salience 20))
  (consultation (tool "mammoty"))
  =>
  (assert (recommendation
      (code "tool_context")
      (text "The reported mammoty corresponds to udalu in Coomaraswamy’s agricultural implement account. Document the intended task for this specimen.")
      (rule "DIA-CLASS-MAMMOTY")
      (evidence "tool=mammoty")
      (state "supported")
      (priority 20))))
```

## DIA-CLASS-HOE

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Record the hoe as an agricultural hand implement and document its working profile.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CLASS-HOE
  (declare (salience 20))
  (consultation (tool "hoe"))
  =>
  (assert (recommendation
      (code "tool_context")
      (text "Record the hoe as an agricultural hand implement and document its working profile.")
      (rule "DIA-CLASS-HOE")
      (evidence "tool=hoe")
      (state "supported")
      (priority 20))))
```

## DIA-CLASS-TROWEL

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Record the trowel as a hand implement and identify its intended task.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CLASS-TROWEL
  (declare (salience 20))
  (consultation (tool "trowel"))
  =>
  (assert (recommendation
      (code "tool_context")
      (text "Record the trowel as a hand implement and identify its intended task.")
      (rule "DIA-CLASS-TROWEL")
      (evidence "tool=trowel")
      (state "supported")
      (priority 20))))
```

## VAL-ABSOLUTE-CLAIM

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

What evidence supports the absolute claim? Rephrase the statement within the observations available.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-ABSOLUTE-CLAIM
  (declare (salience 65))
  (field (key "statement") (value ?claim))
  (test (or (str-index "100%" ?claim) (str-index "guaranteed" ?claim)))
  =>
  (assert (validation-finding
      (code "absolute_claim")
      (text "What evidence supports the absolute claim? Rephrase the statement within the observations available.")
      (rule "VAL-ABSOLUTE-CLAIM")
      (evidence "statement")
      (priority 65))))
```

## HIS-MAMMOTY

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-005. Chapter XI, c22.6–8, c22.30, c22.35–36 and plate XLV.

Interpret udalu as mammoty within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-MAMMOTY
  (declare (salience 20))
  (profile-query (term "udalu"))
  (passage (id "INDIGENOUS-006") (statement ?passage))
  =>
  (assert (hypothesis
    (code "mammoty") (rule "HIS-MAMMOTY")
    (text ?passage)
    (evidence "term=udalu" "INDIGENOUS-006") (state "supported") (priority 20))))
```

## HIS-SICKLE

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-005. Chapter XI, c22.6–8, c22.30, c22.35–36 and plate XLV.

Interpret de-keti as sickle within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-SICKLE
  (declare (salience 20))
  (profile-query (term "de-keti"))
  (passage (id "INDIGENOUS-007") (statement ?passage))
  =>
  (assert (hypothesis
    (code "sickle") (rule "HIS-SICKLE")
    (text ?passage)
    (evidence "term=de-keti" "INDIGENOUS-007") (state "supported") (priority 20))))
```

## HIS-BORING-INSTRUMENT

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-005. Chapter XI, c22.6–8, c22.30, c22.35–36 and plate XLV.

Interpret gal-torapanaya as boring instrument within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-BORING-INSTRUMENT
  (declare (salience 20))
  (profile-query (term "gal-torapanaya"))
  (passage (id "INDIGENOUS-009") (statement ?passage))
  =>
  (assert (hypothesis
    (code "boring_instrument") (rule "HIS-BORING-INSTRUMENT")
    (text ?passage)
    (evidence "term=gal-torapanaya" "INDIGENOUS-009") (state "supported") (priority 20))))
```

## HIS-SMELTER

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B.

Interpret yamanno as smelter within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-SMELTER
  (declare (salience 20))
  (profile-query (term "yamanno"))
  (passage (id "INDIGENOUS-010") (statement ?passage))
  =>
  (assert (hypothesis
    (code "smelter") (rule "HIS-SMELTER")
    (text ?passage)
    (evidence "term=yamanno" "INDIGENOUS-010") (state "supported") (priority 20))))
```

## HIS-FOUNDRY-WORKER

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-006. Opening paragraph.

Interpret lokuru as foundry worker within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-FOUNDRY-WORKER
  (declare (salience 20))
  (profile-query (term "lokuru"))
  (passage (id "INDIGENOUS-005") (statement ?passage))
  =>
  (assert (hypothesis
    (code "foundry_worker") (rule "HIS-FOUNDRY-WORKER")
    (text ?passage)
    (evidence "term=lokuru" "INDIGENOUS-005") (state "supported") (priority 20))))
```

## HIS-ORE

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B.

Interpret yapas as ore within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-ORE
  (declare (salience 20))
  (profile-query (term "yapas"))
  (passage (id "INDIGENOUS-003") (statement ?passage))
  =>
  (assert (hypothesis
    (code "ore") (rule "HIS-ORE")
    (text ?passage)
    (evidence "term=yapas" "INDIGENOUS-003") (state "supported") (priority 20))))
```

## HIS-SLAG

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B.

Interpret yabora as slag within the cited vocabulary.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-SLAG
  (declare (salience 20))
  (profile-query (term "yabora"))
  (passage (id "INDIGENOUS-004") (statement ?passage))
  =>
  (assert (hypothesis
    (code "slag") (rule "HIS-SLAG")
    (text ?passage)
    (evidence "term=yabora" "INDIGENOUS-004") (state "supported") (priority 20))))
```

## HIS-ASK-CROP

File: `backend/expert_system/rules/classification/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which crop is associated with the implement in the collection record?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-ASK-CROP
  (declare (salience 35))
  (hypothesis (code "sickle"))
  (profile-query (crop "unknown"))
  =>
  (assert (question
    (code "crop") (rule "HIS-ASK-CROP")
    (text "Which crop is associated with the implement in the collection record?")
    (evidence "HIS-SICKLE" "crop=unknown") (state "possible") (priority 35))))
```

## HIS-ASK-SIZE

File: `backend/expert_system/rules/classification/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Does the collection record describe the smaller form?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-ASK-SIZE
  (declare (salience 35))
  (hypothesis (code "sickle"))
  (profile-query (size "unknown"))
  =>
  (assert (question
    (code "size") (rule "HIS-ASK-SIZE")
    (text "Does the collection record describe the smaller form?")
    (evidence "HIS-SICKLE" "size=unknown") (state "possible") (priority 35))))
```

## HIS-KURAKKAN-FORM

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-005. Chapter XI, c22.6–8, c22.30, c22.35–36 and plate XLV.

The recorded use and relative size fit the historical kurakkan-reaping form.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-KURAKKAN-FORM
  (declare (salience 20))
  (hypothesis (code "sickle"))
  (profile-query (crop "kurakkan") (size "smaller"))
  (passage (id "INDIGENOUS-008") (statement ?passage))
  =>
  (assert (hypothesis
    (code "kurakkan_form") (rule "HIS-KURAKKAN-FORM")
    (text "The recorded use and relative size fit the historical kurakkan-reaping form.")
    (evidence "HIS-SICKLE" "crop=kurakkan" "size=smaller" "INDIGENOUS-008") (state "possible") (priority 20))))
```

## HIS-COLLECTION-MATERIAL

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-004. pp. 38, 41; Chisels and Wedge; Discussion of the tools.

A shared collection is insufficient to assign a crucible-steel identity to its tools.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule HIS-COLLECTION-MATERIAL
  (declare (salience 20))
  (profile-query (term "siyadoris collection"))
  (passage (id "HISTORICAL-007") (statement ?passage))
  =>
  (assert (recommendation
    (code "collection_material") (rule "HIS-COLLECTION-MATERIAL")
    (text "A shared collection is insufficient to assign a crucible-steel identity to its tools.")
    (evidence "term=siyadoris collection" "HISTORICAL-007") (state "possible") (priority 20))))
```

## DIA-PLASTIC-BEHAVIOUR

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SCI-003. 12.4 Elasticity and Plasticity.

The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-PLASTIC-BEHAVIOUR
  (declare (salience 20))
  (supporting-evidence (code "permanent_set") (rule ?basis))
  =>
  (assert (hypothesis
    (code "plastic_behaviour") (rule "DIA-PLASTIC-BEHAVIOUR")
    (text "The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.")
    (evidence ?basis "deformation=yes" "persistent=yes") (state "possible") (priority 20))))
```

## ACQ-SAME-DIFFERENTIATOR

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-SAME-DIFFERENTIATOR
  (declare (salience 20))
  (field (key "same_differentiator") (value "present"))
  =>
  (assert (validation-finding
    (code "same_differentiator") (rule "ACQ-SAME-DIFFERENTIATOR")
    (text "Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.")
    (evidence "same_differentiator") (state "possible") (priority 20))))
```

## ACQ-CAUSAL-WORDING

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Supply independent evidence for the causal attribution or qualify the statement.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-CAUSAL-WORDING
  (declare (salience 20))
  (field (key "causal_wording") (value "present"))
  =>
  (assert (validation-finding
    (code "causal_wording") (rule "ACQ-CAUSAL-WORDING")
    (text "Supply independent evidence for the causal attribution or qualify the statement.")
    (evidence "causal_wording") (state "possible") (priority 20))))
```

## ACQ-NARRATIVE-EXCEPTION

File: `backend/expert_system/rules/acquisition/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Translate the stated exception into an observable unless predicate or narrow the proposed rule.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule ACQ-NARRATIVE-EXCEPTION
  (declare (salience 20))
  (field (key "narrative_exception") (value "present"))
  =>
  (assert (validation-finding
    (code "narrative_exception") (rule "ACQ-NARRATIVE-EXCEPTION")
    (text "Translate the stated exception into an observable unless predicate or narrow the proposed rule.")
    (evidence "narrative_exception") (state "possible") (priority 20))))
```

## VAL-DUPLICATE

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The explicit conditions, exceptions and action duplicate an active production.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-DUPLICATE
  (declare (salience 20))
  (relationship (extent "equal") (spelling "same") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "duplicate") (rule "VAL-DUPLICATE")
    (text "The explicit conditions, exceptions and action duplicate an active production.")
    (evidence ?id) (state "possible") (priority 20))))
```

## VAL-EQUIVALENT

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Different predicate encodings express the same requirement and action.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-EQUIVALENT
  (declare (salience 20))
  (relationship (extent "equal") (spelling "different") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "equivalent") (rule "VAL-EQUIVALENT")
    (text "Different predicate encodings express the same requirement and action.")
    (evidence ?id) (state "possible") (priority 20))))
```

## VAL-COMPATIBLE

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The same evidence can support these complementary requests. Review their combined usefulness.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-COMPATIBLE
  (declare (salience 20))
  (relationship (extent "equal") (proposed ?a) (existing ?b&~?a) (other ?id))
  (test (not (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented")))))
  =>
  (assert (explanation-event
    (code "compatible") (rule "VAL-COMPATIBLE")
    (text "The same evidence can support these complementary requests. Review their combined usefulness.")
    (evidence ?id) (state "possible") (priority 20))))
```

## VAL-OVERLAP

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Both productions can match some cases. Inspect the shared conditions.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-OVERLAP
  (declare (salience 20))
  (relationship (extent "intersection") (other ?id))
  =>
  (assert (explanation-event
    (code "overlap") (rule "VAL-OVERLAP")
    (text "Both productions can match some cases. Inspect the shared conditions.")
    (evidence ?id) (state "possible") (priority 20))))
```

## VAL-SUBSUMPTION

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

One predicate set contains the other. Check whether the narrower rule adds information.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-SUBSUMPTION
  (declare (salience 20))
  (relationship (extent ?e&"narrower"|"broader") (other ?id))
  =>
  (assert (explanation-event
    (code "subsumption") (rule "VAL-SUBSUMPTION")
    (text "One predicate set contains the other. Check whether the narrower rule adds information.")
    (evidence ?id) (state "possible") (priority 20))))
```

## VAL-CONTRADICTION

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Overlapping applicability yields mutually exclusive identity-evidence classes. Resolve this conflict.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-CONTRADICTION
  (declare (salience 20))
  (relationship (proposed ?a) (existing ?b) (other ?id))
  (test (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented"))))
  =>
  (assert (validation-finding
    (code "contradiction") (rule "VAL-CONTRADICTION")
    (text "Overlapping applicability yields mutually exclusive identity-evidence classes. Resolve this conflict.")
    (evidence ?id) (state "possible") (priority 20))))
```

## VAL-IDENTITY-BASIS

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Which report establishes the claimed availability of a material record?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-IDENTITY-BASIS
  (declare (salience 70))
  (field (key "identity_basis") (value "present"))
  =>
  (assert (validation-finding (code "identity_basis") (text "Which report establishes the claimed availability of a material record?")
    (rule "VAL-IDENTITY-BASIS") (evidence "identity_basis") (priority 70))))
```

## VAL-PASSAGE-MISMATCH

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Cite the approved passage or register the other passage for separate review.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-PASSAGE-MISMATCH
  (declare (salience 70))
  (field (key "passage_mismatch") (value "present"))
  =>
  (assert (validation-finding (code "passage_mismatch") (text "Cite the approved passage or register the other passage for separate review.")
    (rule "VAL-PASSAGE-MISMATCH") (evidence "passage_mismatch") (priority 70))))
```

## DIA-HANDLE-PROFILE

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SL-007. pp. 86–87, paragraphs around figs 4–5 and list of field activities.

A pre-existing handle curve is plausible. A present curve alone does not establish damage.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-HANDLE-PROFILE
  (declare (salience 25))
  (consultation (tool "mammoty"))
  (observation (key "handle_curve") (value "yes"))
  (passage (id "INDIGENOUS-012"))
  =>
  (assert (hypothesis (code "existing_handle_profile") (rule "DIA-HANDLE-PROFILE")
    (text "A pre-existing handle curve is plausible. A present curve alone does not establish damage.")
    (evidence "tool=mammoty" "handle_curve=yes" "INDIGENOUS-012") (state "possible") (priority 25))))
```

## DIA-CHANGED-PROFILE

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

A change since an earlier handle profile remains an alternative.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CHANGED-PROFILE
  (declare (salience 25))
  (hypothesis (code "existing_handle_profile"))
  =>
  (assert (hypothesis (code "changed_handle_profile") (rule "DIA-CHANGED-PROFILE")
    (text "A change since an earlier handle profile remains an alternative.")
    (evidence "DIA-HANDLE-PROFILE") (state "possible") (priority 25))))
```

## QST-EARLIER-PROFILE

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

Does an earlier dated record show the same curve in this handle?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-EARLIER-PROFILE
  (declare (salience 68))
  (hypothesis (code "changed_handle_profile"))
  (unknown (key "prior_profile_same"))
  =>
  (assert (question (code "prior_profile_same") (rule "QST-EARLIER-PROFILE")
    (text "Does an earlier dated record show the same curve in this handle?")
    (evidence "DIA-CHANGED-PROFILE" "prior_profile_same=unknown") (state "possible") (priority 68))))
```

## DIA-EXISTING-HANDLE-PROFILE-YES

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The reported comparison with the earlier profile leaves existing handle profile supported.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-EXISTING-HANDLE-PROFILE-YES
  (declare (salience 25))
  (hypothesis (code "existing_handle_profile"))
  (observation (key "prior_profile_same") (value "yes"))
  =>
  (assert (supporting-evidence (code "existing_handle_profile") (rule "DIA-EXISTING-HANDLE-PROFILE-YES")
    (text "The reported comparison with the earlier profile leaves existing handle profile supported.")
    (evidence "handle_curve=yes" "prior_profile_same=yes") (state "supported") (priority 25))))
```

## DIA-EXISTING-HANDLE-PROFILE-NO

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The reported comparison with the earlier profile leaves existing handle profile contradicted.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-EXISTING-HANDLE-PROFILE-NO
  (declare (salience 25))
  (hypothesis (code "existing_handle_profile"))
  (observation (key "prior_profile_same") (value "no"))
  =>
  (assert (contradicting-evidence (code "existing_handle_profile") (rule "DIA-EXISTING-HANDLE-PROFILE-NO")
    (text "The reported comparison with the earlier profile leaves existing handle profile contradicted.")
    (evidence "handle_curve=yes" "prior_profile_same=no") (state "contradicted") (priority 25))))
```

## DIA-CHANGED-HANDLE-PROFILE-NO

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The reported comparison with the earlier profile leaves changed handle profile supported.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CHANGED-HANDLE-PROFILE-NO
  (declare (salience 25))
  (hypothesis (code "changed_handle_profile"))
  (observation (key "prior_profile_same") (value "no"))
  =>
  (assert (supporting-evidence (code "changed_handle_profile") (rule "DIA-CHANGED-HANDLE-PROFILE-NO")
    (text "The reported comparison with the earlier profile leaves changed handle profile supported.")
    (evidence "handle_curve=yes" "prior_profile_same=no") (state "supported") (priority 25))))
```

## DIA-CHANGED-HANDLE-PROFILE-YES

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

The reported comparison with the earlier profile leaves changed handle profile contradicted.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-CHANGED-HANDLE-PROFILE-YES
  (declare (salience 25))
  (hypothesis (code "changed_handle_profile"))
  (observation (key "prior_profile_same") (value "yes"))
  =>
  (assert (contradicting-evidence (code "changed_handle_profile") (rule "DIA-CHANGED-HANDLE-PROFILE-YES")
    (text "The reported comparison with the earlier profile leaves changed handle profile contradicted.")
    (evidence "handle_curve=yes" "prior_profile_same=yes") (state "contradicted") (priority 25))))
```

## QST-MAMMOTY-BLADE

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SL-007. pp. 86–87, paragraphs around figs 4–5 and list of field activities.

Is the reported crack on the blade (thalaya)? Distinguish it from the neck (udalu mala) or handle (mita).

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-MAMMOTY-BLADE
  (declare (salience 78))
  (consultation (tool "mammoty"))
  (observation (key "crack") (value "yes"))
  (unknown (key "blade_affected"))
  (passage (id "INDIGENOUS-011"))
  =>
  (assert (question (code "blade_affected") (rule "QST-MAMMOTY-BLADE")
    (text "Is the reported crack on the blade (thalaya)? Distinguish it from the neck (udalu mala) or handle (mita).")
    (evidence "crack=yes" "tool=mammoty" "blade_affected=unknown" "INDIGENOUS-011") (state "possible") (priority 78))))
```

## DIA-UDALLA-FUNCTION

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SL-008. §4.4.10.2 Farm Equipment, paragraph on Udalla, printed p. 54.

The stated task fits documented mammoty use in land preparation. Individual suitability remains unassessed.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-UDALLA-FUNCTION
  (declare (salience 25))
  (consultation (tool "mammoty") (activity "soil_preparation"))
  (passage (id "INDIGENOUS-013"))
  =>
  (assert (classification-result (code "documented_soil_use") (rule "DIA-UDALLA-FUNCTION")
    (text "The stated task fits documented mammoty use in land preparation. Individual suitability remains unassessed.")
    (evidence "tool=mammoty" "activity=soil_preparation" "INDIGENOUS-013") (state "supported") (priority 25))))
```

## FUN-UDALU-GAANAWA

File: `backend/expert_system/rules/classification/rules.clp`

Source: SL-007. pp. 86–87, paragraphs around figs 4–5 and list of field activities.

The source records this expression for a weeding activity.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule FUN-UDALU-GAANAWA
  (declare (salience 25))
  (profile-query (term "udalu gaanawa"))
  (passage (id "INDIGENOUS-014"))
  =>
  (assert (classification-result (code "weeding_task") (rule "FUN-UDALU-GAANAWA")
    (text "The source records this expression for a weeding activity.")
    (evidence "term=udalu gaanawa" "INDIGENOUS-014") (state "supported") (priority 25))))
```

## QST-HANDLE-CURVE

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SL-007. pp. 86–87, paragraphs around figs 4–5 and list of field activities.

Is a curve visible in the handle itself (mita)?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-HANDLE-CURVE
  (declare (salience 58))
  (consultation (tool "mammoty"))
  (observation (key "deformation") (value "yes"))
  (unknown (key "handle_curve"))
  (passage (id "INDIGENOUS-012"))
  =>
  (assert (question (code "handle_curve") (rule "QST-HANDLE-CURVE")
    (text "Is a curve visible in the handle itself (mita)?")
    (evidence "tool=mammoty" "deformation=yes" "handle_curve=unknown" "INDIGENOUS-012") (priority 58))))
```

## QST-HOE-COMPARATOR

File: `backend/expert_system/rules/questioning/rules.clp`

Source: SL-009. Description of different hoe types used in the study, Table 1, pp. 205–206.

Is an earlier profile of this same hoe available for comparison?

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule QST-HOE-COMPARATOR
  (declare (salience 54))
  (consultation (tool "hoe"))
  (hypothesis (code "profile_loss"))
  (unknown (key "same_tool_reference"))
  (passage (id "SCIENTIFIC-004"))
  =>
  (assert (question (code "same_tool_reference") (rule "QST-HOE-COMPARATOR")
    (text "Is an earlier profile of this same hoe available for comparison?")
    (evidence "tool=hoe" "DIA-WEAR-001" "same_tool_reference=unknown" "SCIENTIFIC-004") (priority 54))))
```

## DIA-COMPARISON-LIMIT

File: `backend/expert_system/rules/diagnosis/rules.clp`

Source: SL-009. Description of different hoe types used in the study, Table 1, pp. 205–206.

Studied hoe types differed in their original dimensions. Comparing different hoes cannot by itself establish how much this hoe has worn.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule DIA-COMPARISON-LIMIT
  (declare (salience 19))
  (consultation (tool "hoe"))
  (hypothesis (code "profile_loss"))
  (observation (key "same_tool_reference") (value "no"))
  (passage (id "SCIENTIFIC-004"))
  =>
  (assert (recommendation (code "comparison_limit") (rule "DIA-COMPARISON-LIMIT")
    (text "Studied hoe types differed in their original dimensions. Comparing different hoes cannot by itself establish how much this hoe has worn.")
    (evidence "tool=hoe" "DIA-WEAR-001" "same_tool_reference=no" "SCIENTIFIC-004") (priority 19))))
```


<!-- phase3-generated -->
## Phase 3 technical productions

70 technical and acquisition productions. Original 82 productions retain their existing catalog.

### MAT-IDENTITY-GAP

Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.

Source SL-004. pp. 38, 41; Chisels and Wedge; Discussion of the tools. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-IDENTITY-GAP
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "documentation") (value "no"))
  =>
  (assert (hypothesis (code "identity_unresolved") (text "Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.") (rule "MAT-IDENTITY-GAP") (evidence "(technical-input (key \"documentation\") (value \"no\"))") (state "possible") (priority 20))))
```

### MAT-COMPOSITION-LINK

A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.

Source SL-004. pp. 38, 41; Chisels and Wedge; Discussion of the tools. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-COMPOSITION-LINK
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "composition_evidence") (text "A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.") (rule "MAT-COMPOSITION-LINK") (evidence "(technical-input (key \"composition\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```

### MAT-CONFLICT

Reconcile specimen identifiers, sampling location and report dates before using conflicting records.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-CONFLICT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "conflicting_records") (value "yes"))
  =>
  (assert (recommendation (code "reconcile_records") (text "Reconcile specimen identifiers, sampling location and report dates before using conflicting records.") (rule "MAT-CONFLICT") (evidence "(technical-input (key \"conflicting_records\") (value \"yes\"))") (state "possible") (priority 20))))
```

### IND-SOURCE-GAP

The claim remains unverified. Record the statement without promoting it to executable engineering guidance.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-SOURCE-GAP
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "no"))
  =>
  (assert (hypothesis (code "unverified_claim") (text "The claim remains unverified. Record the statement without promoting it to executable engineering guidance.") (rule "IND-SOURCE-GAP") (evidence "(technical-input (key \"published_source\") (value \"no\"))") (state "possible") (priority 20))))
```

### IND-HISTORICAL-SCOPE

The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.

Source SL-002. p. 122, discussion of basal chamber; original issue 2009. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-HISTORICAL-SCOPE
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "yes"))
  (technical-input (key "historical_context") (value "yes"))
  (technical-input (key "locality") (value "yes"))
  =>
  (assert (classification-result (code "documented_context") (text "The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.") (rule "IND-HISTORICAL-SCOPE") (evidence "(technical-input (key \"published_source\") (value \"yes\"))" "(technical-input (key \"historical_context\") (value \"yes\"))" "(technical-input (key \"locality\") (value \"yes\"))") (state "possible") (priority 20))))
```

### IND-OIL-CLAIM

Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-OIL-CLAIM
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (recommendation (code "oil_research_question") (text "Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.") (rule "IND-OIL-CLAIM") (evidence "(technical-input (key \"oil_claim\") (value \"yes\"))") (state "possible") (priority 20))))
```

### HT-CONTEXT

Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.

Source SL-004. pp. 38, 41; Chisels and Wedge; Discussion of the tools. File backend/expert_system/technical/thermal.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule HT-CONTEXT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "microstructure") (value "yes"))
  =>
  (assert (hypothesis (code "thermal_interpretation") (text "Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.") (rule "HT-CONTEXT") (evidence "(technical-input (key \"thermal_history\") (value \"yes\"))" "(technical-input (key \"microstructure\") (value \"yes\"))") (state "possible") (priority 20))))
```

### HT-HARDNESS-LIMIT

Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.

Source SL-004. pp. 38, 41; Chisels and Wedge; Discussion of the tools. File backend/expert_system/technical/thermal.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule HT-HARDNESS-LIMIT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "toughness") (value "no"))
  =>
  (assert (recommendation (code "toughness_unmeasured") (text "Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.") (rule "HT-HARDNESS-LIMIT") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"toughness\") (value \"no\"))") (state "possible") (priority 20))))
```

### TST-SCALE-LIMIT

Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.

Source SCI-004. §2.3–2.4; §3.4.11, printed p.36. File backend/expert_system/technical/testing.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule TST-SCALE-LIMIT
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "same_scale") (value "no"))
  =>
  (assert (recommendation (code "incompatible_comparison") (text "Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.") (rule "TST-SCALE-LIMIT") (evidence "(technical-input (key \"same_scale\") (value \"no\"))") (state "possible") (priority 20))))
```

### TST-HARDNESS-SCOPE

The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.

Source SCI-004. §2.3–2.4; §3.4.11, printed p.36. File backend/expert_system/technical/testing.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule TST-HARDNESS-SCOPE
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "scale") (value "yes"))
  =>
  (assert (hypothesis (code "identified_measurement") (text "The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.") (rule "TST-HARDNESS-SCOPE") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"scale\") (value \"yes\"))") (state "possible") (priority 20))))
```

### TST-PROVENANCE

The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.

Source SCI-004. §2.3–2.4; §3.4.11, printed p.36. File backend/expert_system/technical/testing.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule TST-PROVENANCE
  (declare (salience 20))
  (investigation (task "testing"))
  (hypothesis (code "identified_measurement"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (classification-result (code "traceable_measurement") (text "The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.") (rule "TST-PROVENANCE") (evidence "(hypothesis (code \"identified_measurement\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```

### QLT-SPEC-GAP

No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/quality.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QLT-SPEC-GAP
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "specification") (value "no"))
  =>
  (assert (recommendation (code "acceptance_unresolved") (text "No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.") (rule "QLT-SPEC-GAP") (evidence "(technical-input (key \"specification\") (value \"no\"))") (state "possible") (priority 20))))
```

### QLT-COMPARISON-READY

The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/quality.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QLT-COMPARISON-READY
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "specification") (value "yes"))
  (technical-input (key "same_scale") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "comparison_documented") (text "The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.") (rule "QLT-COMPARISON-READY") (evidence "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"specification\") (value \"yes\"))" "(technical-input (key \"same_scale\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```

### SUR-ROUGHNESS

A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.

Source SCI-005. Appendix A pp.1–3, Measurement Conditions and Sources of Uncertainty; Table 1. File backend/expert_system/technical/surface.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-ROUGHNESS
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "roughness_parameter") (value "yes"))
  =>
  (assert (hypothesis (code "roughness_defined") (text "A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.") (rule "SUR-ROUGHNESS") (evidence "(technical-input (key \"roughness_parameter\") (value \"yes\"))") (state "possible") (priority 20))))
```

### SUR-CORROSION

Electrochemical surface deterioration remains possible; examine exposure and material evidence.

Source SCI-002. 17.6 Corrosion. File backend/expert_system/technical/surface.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-CORROSION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  =>
  (assert (hypothesis (code "corrosion_possible") (text "Electrochemical surface deterioration remains possible; examine exposure and material evidence.") (rule "SUR-CORROSION") (evidence "(technical-input (key \"corrosion\") (value \"yes\"))") (state "possible") (priority 20))))
```

### SUR-ABRASION

Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/surface.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-ABRASION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (hypothesis (code "abrasion_possible") (text "Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.") (rule "SUR-ABRASION") (evidence "(technical-input (key \"abrasion\") (value \"yes\"))") (state "possible") (priority 20))))
```

### SUR-DIFFERENTIATE

Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/surface.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-DIFFERENTIATE
  (declare (salience 20))
  (investigation (task "surface"))
  (hypothesis (code "corrosion_possible"))
  (hypothesis (code "abrasion_possible"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (recommendation (code "surface_differentiation") (text "Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.") (rule "SUR-DIFFERENTIATE") (evidence "(hypothesis (code \"corrosion_possible\"))" "(hypothesis (code \"abrasion_possible\"))") (state "possible") (priority 20))))
```

### FAIL-CRACK

The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/failure.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule FAIL-CRACK
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  =>
  (assert (hypothesis (code "crack_symptom") (text "The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-CRACK") (evidence "(technical-input (key \"crack\") (value \"yes\"))") (state "possible") (priority 20))))
```

### FAIL-DEFORMATION

The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/failure.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule FAIL-DEFORMATION
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis (code "deformation_symptom") (text "The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-DEFORMATION") (evidence "(technical-input (key \"deformation\") (value \"yes\"))") (state "possible") (priority 20))))
```

### FAIL-CAUSE-GAP

A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.

Source SL-004. pp. 38, 41; Chisels and Wedge; Discussion of the tools. File backend/expert_system/technical/failure.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule FAIL-CAUSE-GAP
  (declare (salience 20))
  (investigation (task "failure"))
  (hypothesis)
  (technical-input (key "process_records") (value "no"))
  =>
  (assert (recommendation (code "cause_unresolved") (text "A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.") (rule "FAIL-CAUSE-GAP") (evidence "(hypothesis)" "(technical-input (key \"process_records\") (value \"no\"))") (state "possible") (priority 20))))
```

### QLT-INTERVAL-INCOMPATIBLE

The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/quality.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QLT-INTERVAL-INCOMPATIBLE
  (declare (salience 10))
  (comparison (comparable "no"))
  =>
  (assert (classification-result (code "incompatible") (rule "QLT-INTERVAL-INCOMPATIBLE") (text "The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.") (state "insufficient evidence") (priority 10))))
```

### QLT-INTERVAL-WITHIN

The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/quality.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QLT-INTERVAL-WITHIN
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?lo ?a) (<= ?hi ?b)))
  =>
  (assert (classification-result (code "within") (rule "QLT-INTERVAL-WITHIN") (text "The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.") (state "supported") (priority 10))))
```

### QLT-INTERVAL-OUTSIDE

The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/quality.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QLT-INTERVAL-OUTSIDE
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (or (< ?hi ?a) (> ?lo ?b)))
  =>
  (assert (classification-result (code "outside") (rule "QLT-INTERVAL-OUTSIDE") (text "The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.") (state "supported") (priority 10))))
```

### QLT-INTERVAL-OVERLAP

The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/quality.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QLT-INTERVAL-OVERLAP
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?hi ?a) (<= ?lo ?b) (or (< ?lo ?a) (> ?hi ?b))))
  =>
  (assert (classification-result (code "overlap") (rule "QLT-INTERVAL-OVERLAP") (text "The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.") (state "insufficient evidence") (priority 10))))
```

### IND-TERM-YAKEDE

The recorded glossary uses yakede for iron.

Source SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-TERM-YAKEDE
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yakede"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yakede for iron.") (rule "IND-TERM-YAKEDE") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```

### IND-TERM-YAMANNO

The recorded glossary uses yamanno for iron smelters.

Source SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-TERM-YAMANNO
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yamanno"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yamanno for iron smelters.") (rule "IND-TERM-YAMANNO") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```

### IND-TERM-PANA-POVANAWA

The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.

Source SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-TERM-PANA-POVANAWA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "pana povanawa"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.") (rule "IND-TERM-PANA-POVANAWA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```

### IND-TERM-THALIMANA

The recorded glossary identifies thalimana as foot bellows used in iron production.

Source SL-001. Ch. 7 figs. 7-9, 7-14; Appendices A and B. File backend/expert_system/technical/indigenous.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule IND-TERM-THALIMANA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "thalimana"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary identifies thalimana as foot bellows used in iron production.") (rule "IND-TERM-THALIMANA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```

### VAL-TECHNICAL-CONFLICT

Inconsistent reports need clarification.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/testing.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule VAL-TECHNICAL-CONFLICT
  (declare (salience 90))
  (investigation)
  (technical-input (key ?key) (value "conflicting"))
  =>
  (assert (question (code ?key) (rule "VAL-TECHNICAL-CONFLICT")
    (text "Reconcile the conflicting reports for this evidence field before interpreting it.")
    (evidence ?key) (priority 90))))

```

### MAT-PROPERTY-REQUIREMENTS

The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.

Source SCI-008. Surface hardening discussion, paragraph beginning There are some applications. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-PROPERTY-REQUIREMENTS
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "surface_hardness_required") (value "yes"))
  (technical-input (key "core_toughness_required") (value "yes"))
  =>
  (assert (hypothesis (code "separate_property_requirements") (text "The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.") (rule "MAT-PROPERTY-REQUIREMENTS") (state "possible") (priority 20))))
```

### MAT-SELECTION-EVIDENCE

Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-SELECTION-EVIDENCE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "separate_property_requirements"))
  (technical-input (key "composition") (value "no"))
  =>
  (assert (recommendation (code "mat_selection_evidence") (text "Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.") (rule "MAT-SELECTION-EVIDENCE") (state "possible") (priority 20))))
```

### HT-MARTENSITIC-CONTEXT

A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.

Source SCI-006. Introduction; secondary hardening and temper embrittlement discussions. File backend/expert_system/technical/thermal.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule HT-MARTENSITIC-CONTEXT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "martensite_reported") (value "yes"))
  =>
  (assert (hypothesis (code "martensitic_context") (text "A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.") (rule "HT-MARTENSITIC-CONTEXT") (state "possible") (priority 20))))
```

### HT-TEMPERING-EFFECTS

Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.

Source SCI-006. Introduction; secondary hardening and temper embrittlement discussions. File backend/expert_system/technical/thermal.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule HT-TEMPERING-EFFECTS
  (declare (salience 20))
  (investigation (task "thermal"))
  (hypothesis (code "martensitic_context"))
  (technical-input (key "tempering_recorded") (value "yes"))
  =>
  (assert (hypothesis (code "tempering_context") (text "Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.") (rule "HT-TEMPERING-EFFECTS") (state "possible") (priority 20))))
```

### HT-ALLOY-EVIDENCE

Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.

Source SCI-006. Introduction; secondary hardening and temper embrittlement discussions. File backend/expert_system/technical/thermal.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule HT-ALLOY-EVIDENCE
  (declare (salience 20))
  (investigation (task "thermal"))
  (hypothesis (code "tempering_context"))
  (technical-input (key "alloy_identity_known") (value "no"))
  =>
  (assert (recommendation (code "ht_alloy_evidence") (text "Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.") (rule "HT-ALLOY-EVIDENCE") (state "possible") (priority 20))))
```

### TST-TENSILE-DEFINITION

The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.

Source SCI-007. Overview p.1; definitions pp.3–4. File backend/expert_system/technical/testing.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule TST-TENSILE-DEFINITION
  (declare (salience 20))
  (investigation (task "testing"))
  (test-report (parameter "tensile_strength"))
  =>
  (assert (classification-result (code "tensile_quantity") (text "The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.") (rule "TST-TENSILE-DEFINITION") (state "possible") (priority 20))))
```

### MAT-CAST-IRON-CONTEXT

The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.

Source SCI-009. Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-CAST-IRON-CONTEXT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "cast_iron_documented") (value "yes"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "cast_iron_context") (rule "MAT-CAST-IRON-CONTEXT") (text "The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.") (state "possible") (priority 20))))
```

### QST-GRAPHITE_FLAKES_REPORTED

Graphite flakes reported in metallography?

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QST-GRAPHITE_FLAKES_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_flakes_reported") (rule "QST-GRAPHITE_FLAKES_REPORTED") (text "Graphite flakes reported in metallography?") (state "possible") (priority 20))))
```

### QST-GRAPHITE_SPHEROIDS_REPORTED

Graphite spheroids reported in metallography?

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QST-GRAPHITE_SPHEROIDS_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_spheroids_reported") (rule "QST-GRAPHITE_SPHEROIDS_REPORTED") (text "Graphite spheroids reported in metallography?") (state "possible") (priority 20))))
```

### MAT-GREY_IRON_CANDIDATE

The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.

Source SCI-009. Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-GREY_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "no"))
  =>
  (assert (hypothesis (code "grey_iron_candidate") (rule "MAT-GREY_IRON_CANDIDATE") (text "The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))
```

### MAT-NODULAR_IRON_CANDIDATE

The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.

Source SCI-009. Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-NODULAR_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  (technical-input (key "graphite_flakes_reported") (value "no"))
  =>
  (assert (hypothesis (code "nodular_iron_candidate") (rule "MAT-NODULAR_IRON_CANDIDATE") (text "The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))
```

### MAT-FLAKE-TOUGHNESS

Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.

Source SCI-009. Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-FLAKE-TOUGHNESS
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "grey_iron_candidate"))
  =>
  (assert (recommendation (code "morphology_toughness_limit") (rule "MAT-FLAKE-TOUGHNESS") (text "Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.") (state "possible") (priority 20))))
```

### MAT-MIXED-MORPHOLOGY

Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/materials.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule MAT-MIXED-MORPHOLOGY
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  =>
  (assert (recommendation (code "morphology_review") (rule "MAT-MIXED-MORPHOLOGY") (text "Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.") (state "possible") (priority 20))))
```

### QST-TASK-EVIDENCE

A shared metarule selects prompts from explicit task facts.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/questioning.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule QST-TASK-EVIDENCE
  (declare (salience 50))
  (investigation (task ?task))
  (technical-question (task ?task) (key ?key) (text ?text))
  (technical-input (key ?key) (value "unknown"))
  (not (and (investigation (task "quality")) (comparison)))
  (relevant (key ?key) (reason ?reason) (priority ?priority))
  =>
  (assert (question (code ?key) (rule "QST-TASK-EVIDENCE") (text ?text)
    (evidence ?key ?reason) (state "insufficient evidence") (priority ?priority))))
```

### STR-GOAL-SEED

Establish the minimal evidence for the selected goal.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule STR-GOAL-SEED
 (declare (salience 60))
 (investigation (task ?t))
 (seed (task ?t) (key ?key))
 =>
 (assert (relevant (key ?key) (reason "Establish the evidence needed for this consultation goal.") (priority 60))))
```

### STR-EVIDENCE-DEPENDENCY

Select an evidence dependency activated by the current report.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule STR-EVIDENCE-DEPENDENCY
 (declare (salience 60))
 (investigation (task ?t))
 (dependency (task ?t) (observed ?o) (value ?v) (needed ?key) (reason ?why))
 (technical-input (key ?o) (value ?v))
 =>
 (assert (relevant (key ?key) (reason ?why) (priority 75))))
```

### STR-INSUFFICIENT-OUTCOME

A completed question queue cannot settle unknown technical causes.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule STR-INSUFFICIENT-OUTCOME
 (declare (salience -100))
 (investigation)
 (not (hypothesis)) (not (classification-result)) (not (recommendation))
 =>
 (assert (recommendation (code "evidence_limited") (rule "STR-INSUFFICIENT-OUTCOME")
 (text "The current evidence does not support a substantive interpretation. Supply the selected record if available, or defer it for independent investigation.")
 (state "insufficient evidence") (priority -100))))
```

### SUR-COVER-ABRASION

Reported surface symptoms can require differentiating evidence.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-COVER-ABRASION
 (investigation (task "surface"))
 (technical-input (key "corrosion") (value "yes"))
 (not (hypothesis (code "abrasion_possible")))
 =>
 (assert (hypothesis (code "abrasion_possible") (rule "SUR-COVER-ABRASION") (text "The alternative abrasion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))
```

### SUR-CONTRADICT-ABRASION

Unknown remains distinct from an explicit negative observation.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-CONTRADICT-ABRASION
 (investigation (task "surface"))
 (hypothesis (code "abrasion_possible"))
 (technical-input (key "abrasion") (value "no"))
 =>
 (assert (contradicting-evidence (code "abrasion_possible") (rule "SUR-CONTRADICT-ABRASION") (text "The reported absence of abrasion weighs against this explanation within the current observations.") (evidence "abrasion=no") (state "contradicted"))))
```

### SUR-COVER-CORROSION

Reported surface symptoms can require differentiating evidence.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-COVER-CORROSION
 (investigation (task "surface"))
 (technical-input (key "abrasion") (value "yes"))
 (not (hypothesis (code "corrosion_possible")))
 =>
 (assert (hypothesis (code "corrosion_possible") (rule "SUR-COVER-CORROSION") (text "The alternative corrosion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))
```

### SUR-CONTRADICT-CORROSION

Unknown remains distinct from an explicit negative observation.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/strategy.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule SUR-CONTRADICT-CORROSION
 (investigation (task "surface"))
 (hypothesis (code "corrosion_possible"))
 (technical-input (key "corrosion") (value "no"))
 =>
 (assert (contradicting-evidence (code "corrosion_possible") (rule "SUR-CONTRADICT-CORROSION") (text "The reported absence of corrosion weighs against this explanation within the current observations.") (evidence "corrosion=no") (state "contradicted"))))
```

### ACQ-MATERIALS-MATERIAL_IDENTITY

Provide documented material identity for this materials knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-MATERIALS-MATERIAL_IDENTITY
  (declare (salience 45))
  (field (key "domain-module") (value "materials"))
  (field (key "technical-material_identity") (value "missing"))
  =>
  (assert (validation-finding (code "material_identity") (text "Provide documented material identity for this materials knowledge claim.") (rule "ACQ-MATERIALS-MATERIAL_IDENTITY") (priority 45))))
```

### ACQ-MATERIALS-CLAIM_EVIDENCE

Provide documented claim evidence for this materials knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-MATERIALS-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "materials"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this materials knowledge claim.") (rule "ACQ-MATERIALS-CLAIM_EVIDENCE") (priority 45))))
```

### ACQ-INDIGENOUS-PERIOD

Provide documented period for this indigenous knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-INDIGENOUS-PERIOD
  (declare (salience 45))
  (field (key "domain-module") (value "indigenous"))
  (field (key "technical-period") (value "missing"))
  =>
  (assert (validation-finding (code "period") (text "Provide documented period for this indigenous knowledge claim.") (rule "ACQ-INDIGENOUS-PERIOD") (priority 45))))
```

### ACQ-INDIGENOUS-LOCALITY

Provide documented locality for this indigenous knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-INDIGENOUS-LOCALITY
  (declare (salience 45))
  (field (key "domain-module") (value "indigenous"))
  (field (key "technical-locality") (value "missing"))
  =>
  (assert (validation-finding (code "locality") (text "Provide documented locality for this indigenous knowledge claim.") (rule "ACQ-INDIGENOUS-LOCALITY") (priority 45))))
```

### ACQ-INDIGENOUS-CLAIM_EVIDENCE

Provide documented claim evidence for this indigenous knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-INDIGENOUS-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "indigenous"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this indigenous knowledge claim.") (rule "ACQ-INDIGENOUS-CLAIM_EVIDENCE") (priority 45))))
```

### ACQ-THERMAL-MATERIAL_IDENTITY

Provide documented material identity for this thermal knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-THERMAL-MATERIAL_IDENTITY
  (declare (salience 45))
  (field (key "domain-module") (value "thermal"))
  (field (key "technical-material_identity") (value "missing"))
  =>
  (assert (validation-finding (code "material_identity") (text "Provide documented material identity for this thermal knowledge claim.") (rule "ACQ-THERMAL-MATERIAL_IDENTITY") (priority 45))))
```

### ACQ-THERMAL-PROPERTY

Provide documented property for this thermal knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-THERMAL-PROPERTY
  (declare (salience 45))
  (field (key "domain-module") (value "thermal"))
  (field (key "technical-property") (value "missing"))
  =>
  (assert (validation-finding (code "property") (text "Provide documented property for this thermal knowledge claim.") (rule "ACQ-THERMAL-PROPERTY") (priority 45))))
```

### ACQ-THERMAL-CLAIM_EVIDENCE

Provide documented claim evidence for this thermal knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-THERMAL-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "thermal"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this thermal knowledge claim.") (rule "ACQ-THERMAL-CLAIM_EVIDENCE") (priority 45))))
```

### ACQ-TESTING-METHOD

Provide documented method for this testing knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-TESTING-METHOD
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-method") (value "missing"))
  =>
  (assert (validation-finding (code "method") (text "Provide documented method for this testing knowledge claim.") (rule "ACQ-TESTING-METHOD") (priority 45))))
```

### ACQ-TESTING-UNIT

Provide documented unit for this testing knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-TESTING-UNIT
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-unit") (value "missing"))
  =>
  (assert (validation-finding (code "unit") (text "Provide documented unit for this testing knowledge claim.") (rule "ACQ-TESTING-UNIT") (priority 45))))
```

### ACQ-TESTING-SPECIFICATION

Provide documented specification for this testing knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-TESTING-SPECIFICATION
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-specification") (value "missing"))
  =>
  (assert (validation-finding (code "specification") (text "Provide documented specification for this testing knowledge claim.") (rule "ACQ-TESTING-SPECIFICATION") (priority 45))))
```

### ACQ-TESTING-CLAIM_EVIDENCE

Provide documented claim evidence for this testing knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-TESTING-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this testing knowledge claim.") (rule "ACQ-TESTING-CLAIM_EVIDENCE") (priority 45))))
```

### ACQ-SURFACE-METHOD

Provide documented method for this surface knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-SURFACE-METHOD
  (declare (salience 45))
  (field (key "domain-module") (value "surface"))
  (field (key "technical-method") (value "missing"))
  =>
  (assert (validation-finding (code "method") (text "Provide documented method for this surface knowledge claim.") (rule "ACQ-SURFACE-METHOD") (priority 45))))
```

### ACQ-SURFACE-UNIT

Provide documented unit for this surface knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-SURFACE-UNIT
  (declare (salience 45))
  (field (key "domain-module") (value "surface"))
  (field (key "technical-unit") (value "missing"))
  =>
  (assert (validation-finding (code "unit") (text "Provide documented unit for this surface knowledge claim.") (rule "ACQ-SURFACE-UNIT") (priority 45))))
```

### ACQ-SURFACE-SPECIFICATION

Provide documented specification for this surface knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-SURFACE-SPECIFICATION
  (declare (salience 45))
  (field (key "domain-module") (value "surface"))
  (field (key "technical-specification") (value "missing"))
  =>
  (assert (validation-finding (code "specification") (text "Provide documented specification for this surface knowledge claim.") (rule "ACQ-SURFACE-SPECIFICATION") (priority 45))))
```

### ACQ-FAILURE-MATERIAL_IDENTITY

Provide documented material identity for this failure knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-FAILURE-MATERIAL_IDENTITY
  (declare (salience 45))
  (field (key "domain-module") (value "failure"))
  (field (key "technical-material_identity") (value "missing"))
  =>
  (assert (validation-finding (code "material_identity") (text "Provide documented material identity for this failure knowledge claim.") (rule "ACQ-FAILURE-MATERIAL_IDENTITY") (priority 45))))
```

### ACQ-FAILURE-CLAIM_EVIDENCE

Provide documented claim evidence for this failure knowledge claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule ACQ-FAILURE-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "failure"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this failure knowledge claim.") (rule "ACQ-FAILURE-CLAIM_EVIDENCE") (priority 45))))
```

### VAL-TECH-METHOD-UNIT

The declared method and unit are not a supported pair. Identify the method and unit from the original report.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule VAL-TECH-METHOD-UNIT
  (declare (salience 70))
  (field (key "technical-method") (value ?m))
  (field (key "technical-unit") (value ?u))
  (not (method-unit (method ?m) (unit ?u)))
  =>
  (assert (validation-finding (code "val-tech-method-unit") (rule "VAL-TECH-METHOD-UNIT") (text "The declared method and unit are not a supported pair. Identify the method and unit from the original report.") (priority 70))))
```

### VAL-TECH-HISTORICAL-SCOPE

A historical observation needs an explicit applicability review before it supports a present engineering claim.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule VAL-TECH-HISTORICAL-SCOPE
  (declare (salience 70))
  (field (key "technical-period") (value "historical"))
  (field (key "domain-module") (value ?m&~"indigenous"))
  =>
  (assert (validation-finding (code "val-tech-historical-scope") (rule "VAL-TECH-HISTORICAL-SCOPE") (text "A historical observation needs an explicit applicability review before it supports a present engineering claim.") (priority 70))))
```

### VAL-TECH-ORIGIN-CLAIM

Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.

Source SYS-001. docs/KADS_MODEL.md. File backend/expert_system/technical/acquisition.clp.

Applicability is interpretation of existing reports for ordinary components. Independent expert validation remains pending.

Test backend/tests/integration/test_technical.py. Native firing coverage includes this production.

```clips
(defrule VAL-TECH-ORIGIN-CLAIM
  (declare (salience 70))
  (field (key "statement") (value ?s))
  (test (or (str-index "uniquely sri lankan" ?s) (str-index "superior" ?s)))
  =>
  (assert (validation-finding (code "val-tech-origin-claim") (rule "VAL-TECH-ORIGIN-CLAIM") (text "Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.") (priority 70))))
```
