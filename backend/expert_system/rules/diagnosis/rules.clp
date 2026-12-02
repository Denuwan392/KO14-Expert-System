; Purpose: Repeated bending may include a permanent change of shape.
; Conditions: (consultation) (observation (key "deformation") (value "yes"))
; Consequence: record hypothesis permanent_set.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: A temporary change under load is another explanation for apparent bending.
; Conditions: (consultation) (observation (key "deformation") (value "yes"))
; Consequence: record hypothesis elastic_response.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: The reported crack warrants assessment of its extent.
; Conditions: (consultation) (observation (key "crack") (value "yes"))
; Consequence: record hypothesis visible_discontinuity.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Surface deterioration has been reported. Its depth remains unresolved.
; Conditions: (consultation) (observation (key "corrosion") (value "yes"))
; Consequence: record hypothesis surface_deterioration.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Moisture exposure and a reported ferrous material are consistent with rust.
; Conditions: (consultation) (observation (key "corrosion") (value "yes")) (observation (key "ferrous") (value "yes")) (observation (key "moisture") (value "yes"))
; Consequence: record hypothesis iron_corrosion.
; Source/method: SCI-002
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: The reported wear suggests a change in the working profile.
; Conditions: (consultation) (observation (key "wear") (value "yes"))
; Consequence: record hypothesis profile_loss.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Earlier damage may contribute to the reported shape change.
; Conditions: (consultation) (observation (key "prior_damage") (value "yes")) (observation (key "deformation") (value "yes"))
; Consequence: record hypothesis preexisting_damage.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Reported persistence after unloading is yes.
; Conditions: (hypothesis (code "permanent_set")) (observation (key "persistent") (value "yes"))
; Consequence: record supporting-evidence permanent_set.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Reported persistence after unloading is yes.
; Conditions: (hypothesis (code "elastic_response")) (observation (key "persistent") (value "yes"))
; Consequence: record contradicting-evidence elastic_response.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Reported persistence after unloading is no.
; Conditions: (hypothesis (code "elastic_response")) (observation (key "persistent") (value "no"))
; Consequence: record supporting-evidence elastic_response.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Reported persistence after unloading is no.
; Conditions: (hypothesis (code "permanent_set")) (observation (key "persistent") (value "no"))
; Consequence: record contradicting-evidence permanent_set.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Withhold use pending professional inspection of the reported crack.
; Conditions: (consultation) (observation (key "crack") (value "yes"))
; Consequence: record recommendation review_crack.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Refer repeated bending for inspection before any repair decision.
; Conditions: (consultation) (observation (key "deformation") (value "yes"))
; Consequence: record recommendation review_deformation.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Document the worn profile for a comparative quality assessment.
; Conditions: (consultation) (observation (key "wear") (value "yes"))
; Consequence: record recommendation review_wear.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Seek a provenance record before drawing material-specific conclusions.
; Conditions: (consultation) (observation (key "material_known") (value "no"))
; Consequence: record recommendation review_material_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Available reports provide insufficient evidence for a condition assessment.
; Conditions: (consultation) (not (hypothesis))
; Consequence: record recommendation limited_assessment.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: classify the reported implement.
; Conditions: (consultation (tool "mammoty"))
; Consequence: record context for preliminary assessment.
; Source/method: SL-005, chapter XI; project ontology.
; Scope: tool identity supplied by user.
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

; Purpose: classify the reported implement.
; Conditions: (consultation (tool "hoe"))
; Consequence: record context for preliminary assessment.
; Source/method: SYS-001; project ontology.
; Scope: tool identity supplied by user.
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

; Purpose: classify the reported implement.
; Conditions: (consultation (tool "trowel"))
; Consequence: record context for preliminary assessment.
; Source/method: SYS-001; project ontology.
; Scope: tool identity supplied by user.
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

; Purpose: The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.
; Conditions: (supporting-evidence (code "permanent_set") (rule ?basis))
; Consequence: hypothesis / plastic_behaviour
; Source: SCI-003, 12.4 Elasticity and Plasticity
; Scope: Requires existing observations after unloading. No loading test or alloy inference.
(defrule DIA-PLASTIC-BEHAVIOUR
  (declare (salience 20))
  (supporting-evidence (code "permanent_set") (rule ?basis))
  =>
  (assert (hypothesis
    (code "plastic_behaviour") (rule "DIA-PLASTIC-BEHAVIOUR")
    (text "The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.")
    (evidence ?basis "deformation=yes" "persistent=yes") (state "possible") (priority 20))))

; Purpose: A pre-existing handle curve is plausible. A present curve alone does not establish damage.
; Conditions: (consultation (tool "mammoty")), (observation (key "handle_curve") (value "yes")), (passage (id "INDIGENOUS-012"))
; Consequence: hypothesis existing_handle_profile.
; Source: SL-007, pp. 86–87, paragraph crossing page break immediately before fig. 5.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-HANDLE-PROFILE
  (declare (salience 25))
  (consultation (tool "mammoty"))
  (observation (key "handle_curve") (value "yes"))
  (passage (id "INDIGENOUS-012"))
  =>
  (assert (hypothesis (code "existing_handle_profile") (rule "DIA-HANDLE-PROFILE")
    (text "A pre-existing handle curve is plausible. A present curve alone does not establish damage.")
    (evidence "tool=mammoty" "handle_curve=yes" "INDIGENOUS-012") (state "possible") (priority 25))))

; Purpose: A change since an earlier handle profile remains an alternative.
; Conditions: (hypothesis (code "existing_handle_profile"))
; Consequence: hypothesis changed_handle_profile.
; Source: SYS-001, Project cover-and-differentiate strategy.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-CHANGED-PROFILE
  (declare (salience 25))
  (hypothesis (code "existing_handle_profile"))
  =>
  (assert (hypothesis (code "changed_handle_profile") (rule "DIA-CHANGED-PROFILE")
    (text "A change since an earlier handle profile remains an alternative.")
    (evidence "DIA-HANDLE-PROFILE") (state "possible") (priority 25))))

; Purpose: The reported comparison with the earlier profile leaves existing handle profile supported.
; Conditions: (hypothesis (code "existing_handle_profile")), (observation (key "prior_profile_same") (value "yes"))
; Consequence: supporting-evidence existing_handle_profile.
; Source: SYS-001, Project cover-and-differentiate strategy.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-EXISTING-HANDLE-PROFILE-YES
  (declare (salience 25))
  (hypothesis (code "existing_handle_profile"))
  (observation (key "prior_profile_same") (value "yes"))
  =>
  (assert (supporting-evidence (code "existing_handle_profile") (rule "DIA-EXISTING-HANDLE-PROFILE-YES")
    (text "The reported comparison with the earlier profile leaves existing handle profile supported.")
    (evidence "handle_curve=yes" "prior_profile_same=yes") (state "supported") (priority 25))))

; Purpose: The reported comparison with the earlier profile leaves existing handle profile contradicted.
; Conditions: (hypothesis (code "existing_handle_profile")), (observation (key "prior_profile_same") (value "no"))
; Consequence: contradicting-evidence existing_handle_profile.
; Source: SYS-001, Project cover-and-differentiate strategy.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-EXISTING-HANDLE-PROFILE-NO
  (declare (salience 25))
  (hypothesis (code "existing_handle_profile"))
  (observation (key "prior_profile_same") (value "no"))
  =>
  (assert (contradicting-evidence (code "existing_handle_profile") (rule "DIA-EXISTING-HANDLE-PROFILE-NO")
    (text "The reported comparison with the earlier profile leaves existing handle profile contradicted.")
    (evidence "handle_curve=yes" "prior_profile_same=no") (state "contradicted") (priority 25))))

; Purpose: The reported comparison with the earlier profile leaves changed handle profile supported.
; Conditions: (hypothesis (code "changed_handle_profile")), (observation (key "prior_profile_same") (value "no"))
; Consequence: supporting-evidence changed_handle_profile.
; Source: SYS-001, Project cover-and-differentiate strategy.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-CHANGED-HANDLE-PROFILE-NO
  (declare (salience 25))
  (hypothesis (code "changed_handle_profile"))
  (observation (key "prior_profile_same") (value "no"))
  =>
  (assert (supporting-evidence (code "changed_handle_profile") (rule "DIA-CHANGED-HANDLE-PROFILE-NO")
    (text "The reported comparison with the earlier profile leaves changed handle profile supported.")
    (evidence "handle_curve=yes" "prior_profile_same=no") (state "supported") (priority 25))))

; Purpose: The reported comparison with the earlier profile leaves changed handle profile contradicted.
; Conditions: (hypothesis (code "changed_handle_profile")), (observation (key "prior_profile_same") (value "yes"))
; Consequence: contradicting-evidence changed_handle_profile.
; Source: SYS-001, Project cover-and-differentiate strategy.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-CHANGED-HANDLE-PROFILE-YES
  (declare (salience 25))
  (hypothesis (code "changed_handle_profile"))
  (observation (key "prior_profile_same") (value "yes"))
  =>
  (assert (contradicting-evidence (code "changed_handle_profile") (rule "DIA-CHANGED-HANDLE-PROFILE-YES")
    (text "The reported comparison with the earlier profile leaves changed handle profile contradicted.")
    (evidence "handle_curve=yes" "prior_profile_same=yes") (state "contradicted") (priority 25))))

; Purpose: The stated task fits documented mammoty use in land preparation. Individual suitability remains unassessed.
; Conditions: (consultation (tool "mammoty") (activity "soil_preparation")), (passage (id "INDIGENOUS-013"))
; Consequence: classification-result documented_soil_use.
; Source: SL-008, §4.4.10.2 Farm Equipment, mammoty paragraph.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule DIA-UDALLA-FUNCTION
  (declare (salience 25))
  (consultation (tool "mammoty") (activity "soil_preparation"))
  (passage (id "INDIGENOUS-013"))
  =>
  (assert (classification-result (code "documented_soil_use") (rule "DIA-UDALLA-FUNCTION")
    (text "The stated task fits documented mammoty use in land preparation. Individual suitability remains unassessed.")
    (evidence "tool=mammoty" "activity=soil_preparation" "INDIGENOUS-013") (state "supported") (priority 25))))

; Purpose: Studied hoe types differed in their original dimensions. Comparing different hoes cannot by itself establish how much this hoe has worn.
; Conditions: (consultation (tool "hoe")), (hypothesis (code "profile_loss")), (observation (key "same_tool_reference") (value "no")), (passage (id "SCIENTIFIC-004"))
; Consequence: recommendation comparison_limit.
; Source: SL-009, Description of different hoe types used in the study, Table 1.
; Scope: Evidence gathering only. Regional tool observations do not establish the original shape of this specimen.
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
