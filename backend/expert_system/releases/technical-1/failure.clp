
; Purpose: The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.
; Conditions: task and evidence below.
; Consequence: hypothesis crack_symptom.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule FAIL-CRACK
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  =>
  (assert (hypothesis (code "crack_symptom") (text "The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-CRACK") (evidence "(technical-input (key \"crack\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.
; Conditions: task and evidence below.
; Consequence: hypothesis deformation_symptom.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule FAIL-DEFORMATION
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis (code "deformation_symptom") (text "The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-DEFORMATION") (evidence "(technical-input (key \"deformation\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.
; Conditions: task and evidence below.
; Consequence: recommendation cause_unresolved.
; Source: SL-004.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule FAIL-CAUSE-GAP
  (declare (salience 20))
  (investigation (task "failure"))
  (hypothesis)
  (technical-input (key "process_records") (value "no"))
  =>
  (assert (recommendation (code "cause_unresolved") (text "A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.") (rule "FAIL-CAUSE-GAP") (evidence "(hypothesis)" "(technical-input (key \"process_records\") (value \"no\"))") (state "possible") (priority 20))))
