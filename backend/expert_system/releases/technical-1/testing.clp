
; Purpose: Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.
; Conditions: task and evidence below.
; Consequence: recommendation incompatible_comparison.
; Source: SCI-004.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule TST-SCALE-LIMIT
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "same_scale") (value "no"))
  =>
  (assert (recommendation (code "incompatible_comparison") (text "Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.") (rule "TST-SCALE-LIMIT") (evidence "(technical-input (key \"same_scale\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.
; Conditions: task and evidence below.
; Consequence: hypothesis identified_measurement.
; Source: SCI-004.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule TST-HARDNESS-SCOPE
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "scale") (value "yes"))
  =>
  (assert (hypothesis (code "identified_measurement") (text "The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.") (rule "TST-HARDNESS-SCOPE") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"scale\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.
; Conditions: task and evidence below.
; Consequence: classification-result traceable_measurement.
; Source: SCI-004.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule TST-PROVENANCE
  (declare (salience 20))
  (investigation (task "testing"))
  (hypothesis (code "identified_measurement"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (classification-result (code "traceable_measurement") (text "The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.") (rule "TST-PROVENANCE") (evidence "(hypothesis (code \"identified_measurement\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: clarify contradictory evidence.
; Conditions: conflicting input.
; Consequence: priority question.
; Source: SYS-001.
; Scope: all technical tasks.
(defrule VAL-TECHNICAL-CONFLICT
  (declare (salience 90))
  (investigation)
  (technical-input (key ?key) (value "conflicting"))
  =>
  (assert (question (code ?key) (rule "VAL-TECHNICAL-CONFLICT")
    (text "Reconcile the conflicting reports for this evidence field before interpreting it.")
    (evidence ?key) (priority 90))))

; Purpose: The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.
; Conditions: reported evidence and intermediate facts below.
; Consequence: qualified interpretation.
; Source: SCI-007.
; Scope: no process prescription or exact grade inference.
(defrule TST-TENSILE-DEFINITION
  (declare (salience 20))
  (investigation (task "testing"))
  (test-report (parameter "tensile_strength"))
  =>
  (assert (classification-result (code "tensile_quantity") (text "The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.") (rule "TST-TENSILE-DEFINITION") (state "possible") (priority 20))))
