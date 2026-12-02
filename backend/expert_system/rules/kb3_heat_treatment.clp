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

; Purpose: Explain the cooling physics and practical limitations of coconut or vegetable oil quenching compared to water.
; Source: RES-QUENCH-OIL-01. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-QUENCH-MEDIA-CONTEXT
  (declare (salience 18))
  (or (investigation (task "thermal")) (investigation (task "indigenous")))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (hypothesis (code "oil_vs_water_cooling_physics") (text "Vegetable oils such as coconut oil cool hot steel more moderately than water, reducing thermal shock and quench cracking while still hardening medium-carbon steels; however, high viscosity when cool, smoke, and oxidation limit repeatability.") (rule "HT-QUENCH-MEDIA-CONTEXT") (evidence "oil_claim=yes") (state "possible") (priority 18))))

; Purpose: Distinguish slow-cooled annealing (softening) from still-air normalizing (grain refinement) when thermal history is reported without hardness data.
; Source: SCI-008. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HT-ANNEAL-NORMALIZE-CONTEXT
  (declare (salience 18))
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "annealed_or_normalized") (value "yes"))
  =>
  (assert (hypothesis (code "anneal_normalize_distinction") (text "Annealing (very slow cooling) softens steel and relieves forging stress for filing or drilling, whereas normalizing (still-air cooling) refines coarse forging grains before final hardening.") (rule "HT-ANNEAL-NORMALIZE-CONTEXT") (evidence "thermal_history=yes" "annealed_or_normalized=yes") (state "possible") (priority 18))))
