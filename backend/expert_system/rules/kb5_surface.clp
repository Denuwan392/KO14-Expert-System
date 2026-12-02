; Purpose: A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.
; Source: SCI-005. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-ROUGHNESS
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "roughness_parameter") (value "yes"))
  =>
  (assert (hypothesis (code "roughness_defined") (text "A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.") (rule "SUR-ROUGHNESS") (evidence "(technical-input (key \"roughness_parameter\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Electrochemical surface deterioration remains possible; examine exposure and material evidence.
; Source: SCI-002. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-CORROSION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  =>
  (assert (hypothesis (code "corrosion_possible") (text "Electrochemical surface deterioration remains possible; examine exposure and material evidence.") (rule "SUR-CORROSION") (evidence "(technical-input (key \"corrosion\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-ABRASION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (hypothesis (code "abrasion_possible") (text "Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.") (rule "SUR-ABRASION") (evidence "(technical-input (key \"abrasion\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-DIFFERENTIATE
  (declare (salience 20))
  (investigation (task "surface"))
  (hypothesis (code "corrosion_possible"))
  (hypothesis (code "abrasion_possible"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (recommendation (code "surface_differentiation") (text "Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.") (rule "SUR-DIFFERENTIATE") (evidence "(hypothesis (code \"corrosion_possible\"))" "(hypothesis (code \"abrasion_possible\"))") (state "possible") (priority 20))))

; Purpose: Moisture exposure and a reported ferrous material are consistent with rust.
; Source: SCI-002. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-RUST-001
  (declare (salience 30))
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "ferrous") (value "yes"))
  (technical-input (key "moisture") (value "yes"))
  =>
  (assert (hypothesis
      (code "iron_corrosion")
      (text "Moisture exposure and a reported ferrous material are consistent with rust.")
      (rule "DIA-RUST-001")
      (evidence "corrosion=yes" "ferrous=yes" "moisture=yes")
      (state "possible")
      (priority 30))))

; Purpose: Reported surface symptoms can require differentiating evidence.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-COVER-ABRASION
 (investigation (task "surface"))
 (technical-input (key "corrosion") (value "yes"))
 (not (hypothesis (code "abrasion_possible")))
 =>
 (assert (hypothesis (code "abrasion_possible") (rule "SUR-COVER-ABRASION") (text "The alternative abrasion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))

; Purpose: Unknown remains distinct from an explicit negative observation.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-CONTRADICT-ABRASION
 (investigation (task "surface"))
 (hypothesis (code "abrasion_possible"))
 (technical-input (key "abrasion") (value "no"))
 =>
 (assert (contradicting-evidence (code "abrasion_possible") (rule "SUR-CONTRADICT-ABRASION") (text "The reported absence of abrasion weighs against this explanation within the current observations.") (evidence "abrasion=no") (state "contradicted"))))

; Purpose: Reported surface symptoms can require differentiating evidence.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-COVER-CORROSION
 (investigation (task "surface"))
 (technical-input (key "abrasion") (value "yes"))
 (not (hypothesis (code "corrosion_possible")))
 =>
 (assert (hypothesis (code "corrosion_possible") (rule "SUR-COVER-CORROSION") (text "The alternative corrosion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))

; Purpose: Unknown remains distinct from an explicit negative observation.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule SUR-CONTRADICT-CORROSION
 (investigation (task "surface"))
 (hypothesis (code "corrosion_possible"))
 (technical-input (key "corrosion") (value "no"))
 =>
 (assert (contradicting-evidence (code "corrosion_possible") (rule "SUR-CONTRADICT-CORROSION") (text "The reported absence of corrosion weighs against this explanation within the current observations.") (evidence "corrosion=no") (state "contradicted"))))
