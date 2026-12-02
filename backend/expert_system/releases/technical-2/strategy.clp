(deffacts relevance-policy
(seed (task "materials") (key "documentation"))
(seed (task "indigenous") (key "published_source"))
(seed (task "thermal") (key "microstructure"))
(seed (task "testing") (key "hardness"))
(seed (task "quality") (key "specification"))
(seed (task "surface") (key "corrosion"))
(seed (task "failure") (key "crack"))
(dependency (task "materials") (observed "documentation") (value "yes") (needed "composition") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported documentation."))
(dependency (task "materials") (observed "composition") (value "yes") (needed "provenance") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported composition."))
(dependency (task "materials") (observed "documentation") (value "yes") (needed "cast_iron_documented") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported documentation."))
(dependency (task "materials") (observed "documentation") (value "yes") (needed "conflicting_records") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported documentation."))
(dependency (task "indigenous") (observed "published_source") (value "yes") (needed "historical_context") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported published source."))
(dependency (task "indigenous") (observed "historical_context") (value "yes") (needed "locality") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported historical context."))
(dependency (task "thermal") (observed "microstructure") (value "yes") (needed "thermal_history") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported microstructure."))
(dependency (task "thermal") (observed "microstructure") (value "yes") (needed "martensite_reported") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported microstructure."))
(dependency (task "thermal") (observed "martensite_reported") (value "yes") (needed "tempering_recorded") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported martensite reported."))
(dependency (task "thermal") (observed "tempering_recorded") (value "yes") (needed "alloy_identity_known") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported tempering recorded."))
(dependency (task "thermal") (observed "thermal_history") (value "yes") (needed "hardness") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported thermal history."))
(dependency (task "thermal") (observed "hardness") (value "yes") (needed "toughness") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported hardness."))
(dependency (task "testing") (observed "hardness") (value "yes") (needed "method") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported hardness."))
(dependency (task "testing") (observed "method") (value "yes") (needed "scale") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported method."))
(dependency (task "testing") (observed "scale") (value "yes") (needed "provenance") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported scale."))
(dependency (task "testing") (observed "scale") (value "yes") (needed "same_scale") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported scale."))
(dependency (task "quality") (observed "specification") (value "yes") (needed "method") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported specification."))
(dependency (task "quality") (observed "method") (value "yes") (needed "same_scale") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported method."))
(dependency (task "quality") (observed "same_scale") (value "yes") (needed "provenance") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported same scale."))
(dependency (task "surface") (observed "corrosion") (value "yes") (needed "abrasion") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported corrosion."))
(dependency (task "surface") (observed "corrosion") (value "no") (needed "abrasion") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported corrosion."))
(dependency (task "surface") (observed "abrasion") (value "yes") (needed "roughness_parameter") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported abrasion."))
(dependency (task "surface") (observed "roughness_parameter") (value "yes") (needed "specification") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported roughness parameter."))
(dependency (task "failure") (observed "crack") (value "yes") (needed "process_records") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported crack."))
(dependency (task "failure") (observed "crack") (value "no") (needed "deformation") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported crack."))
(dependency (task "failure") (observed "deformation") (value "yes") (needed "process_records") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported deformation."))
(dependency (task "failure") (observed "process_records") (value "yes") (needed "prior_inspection") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported process records."))
(dependency (task "failure") (observed "process_records") (value "yes") (needed "microstructure") (reason "This evidence distinguishes or qualifies the interpretation enabled by the reported process records."))
)

; Purpose: Establish the minimal evidence for the selected goal.
; Conditions: explicit goal/evidence dependencies below.
; Consequence: select relevant evidence or qualified outcome.
; Source: SYS-001 cover-and-differentiate policy.
; Scope: finite task knowledge, no diagnostic probability.
(defrule STR-GOAL-SEED
 (declare (salience 60))
 (investigation (task ?t))
 (seed (task ?t) (key ?key))
 =>
 (assert (relevant (key ?key) (reason "Establish the evidence needed for this consultation goal.") (priority 60))))

; Purpose: Select an evidence dependency activated by the current report.
; Conditions: explicit goal/evidence dependencies below.
; Consequence: select relevant evidence or qualified outcome.
; Source: SYS-001 cover-and-differentiate policy.
; Scope: finite task knowledge, no diagnostic probability.
(defrule STR-EVIDENCE-DEPENDENCY
 (declare (salience 60))
 (investigation (task ?t))
 (dependency (task ?t) (observed ?o) (value ?v) (needed ?key) (reason ?why))
 (technical-input (key ?o) (value ?v))
 =>
 (assert (relevant (key ?key) (reason ?why) (priority 75))))

; Purpose: give an explicit outcome when domain knowledge cannot yet conclude.
; Conditions: no substantive findings after forward chaining.
; Consequence: qualified evidence limitation.
; Source: SYS-001 stopping policy.
; Scope: incomplete reports.
(defrule STR-INSUFFICIENT-OUTCOME
 (declare (salience -100))
 (investigation)
 (not (hypothesis)) (not (classification-result)) (not (recommendation))
 =>
 (assert (recommendation (code "evidence_limited") (rule "STR-INSUFFICIENT-OUTCOME")
 (text "The current evidence does not support a substantive interpretation. Supply the selected record if available, or defer it for independent investigation.")
 (state "insufficient evidence") (priority -100))))


; Purpose: cover an alternative surface explanation.
; Conditions: another surface symptom is reported.
; Consequence: retain alternative.
; Source: SYS-001 differentiation policy.
; Scope: possible interpretation only.
(defrule SUR-COVER-ABRASION
 (investigation (task "surface"))
 (technical-input (key "corrosion") (value "yes"))
 (not (hypothesis (code "abrasion_possible")))
 =>
 (assert (hypothesis (code "abrasion_possible") (rule "SUR-COVER-ABRASION") (text "The alternative abrasion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))

; Purpose: evaluate differentiating negative evidence.
; Conditions: alternative and explicit negative report.
; Consequence: contradicted qualitative state.
; Source: SYS-001.
; Scope: report-based evidence only.
(defrule SUR-CONTRADICT-ABRASION
 (investigation (task "surface"))
 (hypothesis (code "abrasion_possible"))
 (technical-input (key "abrasion") (value "no"))
 =>
 (assert (contradicting-evidence (code "abrasion_possible") (rule "SUR-CONTRADICT-ABRASION") (text "The reported absence of abrasion weighs against this explanation within the current observations.") (evidence "abrasion=no") (state "contradicted"))))

; Purpose: cover an alternative surface explanation.
; Conditions: another surface symptom is reported.
; Consequence: retain alternative.
; Source: SYS-001 differentiation policy.
; Scope: possible interpretation only.
(defrule SUR-COVER-CORROSION
 (investigation (task "surface"))
 (technical-input (key "abrasion") (value "yes"))
 (not (hypothesis (code "corrosion_possible")))
 =>
 (assert (hypothesis (code "corrosion_possible") (rule "SUR-COVER-CORROSION") (text "The alternative corrosion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))

; Purpose: evaluate differentiating negative evidence.
; Conditions: alternative and explicit negative report.
; Consequence: contradicted qualitative state.
; Source: SYS-001.
; Scope: report-based evidence only.
(defrule SUR-CONTRADICT-CORROSION
 (investigation (task "surface"))
 (hypothesis (code "corrosion_possible"))
 (technical-input (key "corrosion") (value "no"))
 =>
 (assert (contradicting-evidence (code "corrosion_possible") (rule "SUR-CONTRADICT-CORROSION") (text "The reported absence of corrosion weighs against this explanation within the current observations.") (evidence "corrosion=no") (state "contradicted"))))