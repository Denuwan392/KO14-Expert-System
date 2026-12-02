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
