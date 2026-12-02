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
