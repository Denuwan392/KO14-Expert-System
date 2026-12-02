; Purpose: Has a visible crack been reported?
; Conditions: (consultation) (unknown (key "crack"))
; Consequence: record question crack.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Is the implement’s intended use documented?
; Conditions: (consultation) (unknown (key "use_known"))
; Consequence: record question use_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Is material identity supported by a record?
; Conditions: (consultation) (unknown (key "material_known"))
; Consequence: record question material_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Has the implement repeatedly changed shape?
; Conditions: (consultation) (unknown (key "deformation"))
; Consequence: record question deformation.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Is surface corrosion visible?
; Conditions: (consultation) (unknown (key "corrosion"))
; Consequence: record question corrosion.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Has the working profile visibly worn?
; Conditions: (consultation) (unknown (key "wear"))
; Consequence: record question wear.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: From existing observations, did the shape change remain after unloading?
; Conditions: (consultation) (observation (key "deformation") (value "yes")) (unknown (key "persistent"))
; Consequence: record question persistent.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Was there damage before the bending was noticed?
; Conditions: (consultation) (observation (key "deformation") (value "yes")) (unknown (key "prior_damage"))
; Consequence: record question prior_damage.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Is there a history of damp exposure?
; Conditions: (consultation) (observation (key "corrosion") (value "yes")) (unknown (key "moisture"))
; Consequence: record question moisture.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Does a material record identify iron or steel?
; Conditions: (consultation) (observation (key "corrosion") (value "yes")) (unknown (key "ferrous"))
; Consequence: record question ferrous.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Is there a record of previous repairs or damage?
; Conditions: (consultation) (observation (key "crack") (value "yes")) (unknown (key "history_known"))
; Consequence: record question history_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Reconcile the conflicting reports for the indicated observation.
; Conditions: (consultation) (observation (key ?key) (value "conflicting"))
; Consequence: record question clarify_conflict.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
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

; Purpose: Does an earlier dated record show the same curve in this handle?
; Conditions: (hypothesis (code "changed_handle_profile")), (unknown (key "prior_profile_same"))
; Consequence: question prior_profile_same.
; Source: SYS-001, Project cover-and-differentiate strategy.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule QST-EARLIER-PROFILE
  (declare (salience 68))
  (hypothesis (code "changed_handle_profile"))
  (unknown (key "prior_profile_same"))
  =>
  (assert (question (code "prior_profile_same") (rule "QST-EARLIER-PROFILE")
    (text "Does an earlier dated record show the same curve in this handle?")
    (evidence "DIA-CHANGED-PROFILE" "prior_profile_same=unknown") (state "possible") (priority 68))))

; Purpose: Is the reported crack on the blade (thalaya)? Distinguish it from the neck (udalu mala) or handle (mita).
; Conditions: (consultation (tool "mammoty")), (observation (key "crack") (value "yes")), (unknown (key "blade_affected")), (passage (id "INDIGENOUS-011"))
; Consequence: question blade_affected.
; Source: SL-007, pp. 86–87, description of the investigated mamoty, figs 4–5.
; Scope: reported mammoty context; specimen condition needs separate evidence.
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

; Purpose: Is a curve visible in the handle itself (mita)?
; Conditions: (consultation (tool "mammoty")), (observation (key "deformation") (value "yes")), (unknown (key "handle_curve")), (passage (id "INDIGENOUS-012"))
; Consequence: question handle_curve.
; Source: SL-007, pp. 86–87, handle-profile paragraph around figs 4–5.
; Scope: Evidence gathering only. Regional tool observations do not establish the original shape of this specimen.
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

; Purpose: Is an earlier profile of this same hoe available for comparison?
; Conditions: (consultation (tool "hoe")), (hypothesis (code "profile_loss")), (unknown (key "same_tool_reference")), (passage (id "SCIENTIFIC-004"))
; Consequence: question same_tool_reference.
; Source: SL-009, Description of different hoe types used in the study, Table 1.
; Scope: Evidence gathering only. Regional tool observations do not establish the original shape of this specimen.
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
