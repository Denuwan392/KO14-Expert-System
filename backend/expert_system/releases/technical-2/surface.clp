
; Purpose: A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.
; Conditions: task and evidence below.
; Consequence: hypothesis roughness_defined.
; Source: SCI-005.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule SUR-ROUGHNESS
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "roughness_parameter") (value "yes"))
  =>
  (assert (hypothesis (code "roughness_defined") (text "A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.") (rule "SUR-ROUGHNESS") (evidence "(technical-input (key \"roughness_parameter\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Electrochemical surface deterioration remains possible; examine exposure and material evidence.
; Conditions: task and evidence below.
; Consequence: hypothesis corrosion_possible.
; Source: SCI-002.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule SUR-CORROSION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  =>
  (assert (hypothesis (code "corrosion_possible") (text "Electrochemical surface deterioration remains possible; examine exposure and material evidence.") (rule "SUR-CORROSION") (evidence "(technical-input (key \"corrosion\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.
; Conditions: task and evidence below.
; Consequence: hypothesis abrasion_possible.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule SUR-ABRASION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (hypothesis (code "abrasion_possible") (text "Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.") (rule "SUR-ABRASION") (evidence "(technical-input (key \"abrasion\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.
; Conditions: task and evidence below.
; Consequence: recommendation surface_differentiation.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule SUR-DIFFERENTIATE
  (declare (salience 20))
  (investigation (task "surface"))
  (hypothesis (code "corrosion_possible"))
  (hypothesis (code "abrasion_possible"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (recommendation (code "surface_differentiation") (text "Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.") (rule "SUR-DIFFERENTIATE") (evidence "(hypothesis (code \"corrosion_possible\"))" "(hypothesis (code \"abrasion_possible\"))") (state "possible") (priority 20))))
