; Purpose: Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.
; Source: SL-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-CONTEXT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "microstructure") (value "yes"))
  =>
  (assert (hypothesis (code "thermal_interpretation") (text "Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.") (rule "HT-CONTEXT") (evidence "(technical-input (key \"thermal_history\") (value \"yes\"))" "(technical-input (key \"microstructure\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.
; Source: SL-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-HARDNESS-LIMIT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "toughness") (value "no"))
  =>
  (assert (recommendation (code "toughness_unmeasured") (text "Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.") (rule "HT-HARDNESS-LIMIT") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"toughness\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.
; Source: SCI-006. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-MARTENSITIC-CONTEXT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "martensite_reported") (value "yes"))
  =>
  (assert (hypothesis (code "martensitic_context") (text "A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.") (rule "HT-MARTENSITIC-CONTEXT") (state "possible") (priority 20))))

; Purpose: Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.
; Source: SCI-006. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-TEMPERING-EFFECTS
  (declare (salience 20))
  (investigation (task "thermal"))
  (hypothesis (code "martensitic_context"))
  (technical-input (key "tempering_recorded") (value "yes"))
  =>
  (assert (hypothesis (code "tempering_context") (text "Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.") (rule "HT-TEMPERING-EFFECTS") (state "possible") (priority 20))))

; Purpose: Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.
; Source: SCI-006. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-ALLOY-EVIDENCE
  (declare (salience 20))
  (investigation (task "thermal"))
  (hypothesis (code "tempering_context"))
  (technical-input (key "alloy_identity_known") (value "no"))
  =>
  (assert (recommendation (code "ht_alloy_evidence") (text "Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.") (rule "HT-ALLOY-EVIDENCE") (state "possible") (priority 20))))
