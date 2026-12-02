; Purpose: The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule FAIL-CRACK
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  =>
  (assert (hypothesis (code "crack_symptom") (text "The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-CRACK") (evidence "(technical-input (key \"crack\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule FAIL-DEFORMATION
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis (code "deformation_symptom") (text "The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-DEFORMATION") (evidence "(technical-input (key \"deformation\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.
; Source: SL-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule FAIL-CAUSE-GAP
  (declare (salience 20))
  (investigation (task "failure"))
  (hypothesis)
  (technical-input (key "process_records") (value "no"))
  =>
  (assert (recommendation (code "cause_unresolved") (text "A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.") (rule "FAIL-CAUSE-GAP") (evidence "(hypothesis)" "(technical-input (key \"process_records\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: Repeated bending may include a permanent change of shape.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-DEFORM-001
  (declare (salience 30))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "permanent_set")
      (text "Repeated bending may include a permanent change of shape.")
      (rule "DIA-DEFORM-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))

; Purpose: A temporary change under load is another explanation for apparent bending.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-RECOVERY-001
  (declare (salience 30))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "elastic_response")
      (text "A temporary change under load is another explanation for apparent bending.")
      (rule "DIA-RECOVERY-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))

; Purpose: Reported persistence after unloading is yes.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-PERMANENT-SET-YES
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (technical-input (key "persistent") (value "yes"))
  =>
  (assert (supporting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-PERMANENT-SET-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "supported")
      (priority 25))))

; Purpose: Reported persistence after unloading is yes.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-ELASTIC-RESPONSE-YES
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (technical-input (key "persistent") (value "yes"))
  =>
  (assert (contradicting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-ELASTIC-RESPONSE-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "contradicted")
      (priority 25))))

; Purpose: Reported persistence after unloading is no.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-ELASTIC-RESPONSE-NO
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (technical-input (key "persistent") (value "no"))
  =>
  (assert (supporting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-ELASTIC-RESPONSE-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "supported")
      (priority 25))))

; Purpose: Reported persistence after unloading is no.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-PERMANENT-SET-NO
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (technical-input (key "persistent") (value "no"))
  =>
  (assert (contradicting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-PERMANENT-SET-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "contradicted")
      (priority 25))))

; Purpose: The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.
; Source: SCI-003. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule DIA-PLASTIC-BEHAVIOUR
  (declare (salience 20))
  (supporting-evidence (code "permanent_set") (rule ?basis))
  =>
  (assert (hypothesis
    (code "plastic_behaviour") (rule "DIA-PLASTIC-BEHAVIOUR")
    (text "The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.")
    (evidence ?basis "deformation=yes" "persistent=yes") (state "possible") (priority 20))))

; Purpose: Cracks reported alongside forging or heat-treatment records may reflect thermal gradients and residual stress across thick-to-thin sections.
; Source: SCI-008. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule FAIL-QUENCH-RESIDUAL-STRESS
  (declare (salience 18))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  (technical-input (key "process_records") (value "yes"))
  =>
  (assert (hypothesis
    (code "thermal_residual_stress_candidate") (rule "FAIL-QUENCH-RESIDUAL-STRESS")
    (text "Cracks appearing after forging or quenching can arise from thermal gradients, martensite volume expansion, and residual stress across thick-to-thin transitions. Fractography or metallography is needed to distinguish quench cracking from service fatigue.")
    (evidence "crack=yes" "process_records=yes") (state "possible") (priority 18))))
