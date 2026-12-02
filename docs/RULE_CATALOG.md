# Rule catalog

diagnosis: 19, questioning: 12, acquisition: 10, validation: 6, explanation: 1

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

## VAL-DUPLICATE

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

This condition and action already occur in the active knowledge.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-DUPLICATE
  (declare (salience 80))
  (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a))
  (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?a))
  =>
  (assert (validation-finding
      (code "duplicate")
      (text "This condition and action already occur in the active knowledge.")
      (rule "VAL-DUPLICATE")
      (evidence ?p)
      (state "insufficient evidence")
      (priority 80))))
```

## VAL-CONTRADICTION

File: `backend/expert_system/rules/validation/rules.clp`

Source: SYS-001. docs/KADS_MODEL.md.

These conditions already lead to another action. Review potential overlap.

Test: `backend/tests/rules/test_coverage.py::test_every_production_fires`

```clips
(defrule VAL-CONTRADICTION
  (declare (salience 80))
  (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a))
  (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?b&~?a))
  =>
  (assert (validation-finding
      (code "contradiction")
      (text "These conditions already lead to another action. Review potential overlap.")
      (rule "VAL-CONTRADICTION")
      (evidence ?p)
      (state "insufficient evidence")
      (priority 80))))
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

Source: SL-005. Ch. XI c22.6–8.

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
