(deftemplate method-unit (slot method (type STRING)) (slot unit (type STRING)))
(deffacts acquisition-units
(method-unit (method "rockwell") (unit "hrc"))
(method-unit (method "rockwell") (unit "hrbw"))
(method-unit (method "vickers") (unit "hv"))
(method-unit (method "brinell") (unit "hbw"))
(method-unit (method "tensile") (unit "mpa"))
(method-unit (method "impact") (unit "j"))
(method-unit (method "profilometry") (unit "um"))
(method-unit (method "chemical") (unit "mass_percent")))
; Purpose: Provide documented material identity for this materials knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-MATERIALS-MATERIAL_IDENTITY
  (declare (salience 45))
  (field (key "domain-module") (value "materials"))
  (field (key "technical-material_identity") (value "missing"))
  =>
  (assert (validation-finding (code "material_identity") (text "Provide documented material identity for this materials knowledge claim.") (rule "ACQ-MATERIALS-MATERIAL_IDENTITY") (priority 45))))

; Purpose: Provide documented claim evidence for this materials knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-MATERIALS-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "materials"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this materials knowledge claim.") (rule "ACQ-MATERIALS-CLAIM_EVIDENCE") (priority 45))))

; Purpose: Provide documented period for this indigenous knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-INDIGENOUS-PERIOD
  (declare (salience 45))
  (field (key "domain-module") (value "indigenous"))
  (field (key "technical-period") (value "missing"))
  =>
  (assert (validation-finding (code "period") (text "Provide documented period for this indigenous knowledge claim.") (rule "ACQ-INDIGENOUS-PERIOD") (priority 45))))

; Purpose: Provide documented locality for this indigenous knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-INDIGENOUS-LOCALITY
  (declare (salience 45))
  (field (key "domain-module") (value "indigenous"))
  (field (key "technical-locality") (value "missing"))
  =>
  (assert (validation-finding (code "locality") (text "Provide documented locality for this indigenous knowledge claim.") (rule "ACQ-INDIGENOUS-LOCALITY") (priority 45))))

; Purpose: Provide documented claim evidence for this indigenous knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-INDIGENOUS-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "indigenous"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this indigenous knowledge claim.") (rule "ACQ-INDIGENOUS-CLAIM_EVIDENCE") (priority 45))))

; Purpose: Provide documented material identity for this thermal knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-THERMAL-MATERIAL_IDENTITY
  (declare (salience 45))
  (field (key "domain-module") (value "thermal"))
  (field (key "technical-material_identity") (value "missing"))
  =>
  (assert (validation-finding (code "material_identity") (text "Provide documented material identity for this thermal knowledge claim.") (rule "ACQ-THERMAL-MATERIAL_IDENTITY") (priority 45))))

; Purpose: Provide documented property for this thermal knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-THERMAL-PROPERTY
  (declare (salience 45))
  (field (key "domain-module") (value "thermal"))
  (field (key "technical-property") (value "missing"))
  =>
  (assert (validation-finding (code "property") (text "Provide documented property for this thermal knowledge claim.") (rule "ACQ-THERMAL-PROPERTY") (priority 45))))

; Purpose: Provide documented claim evidence for this thermal knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-THERMAL-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "thermal"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this thermal knowledge claim.") (rule "ACQ-THERMAL-CLAIM_EVIDENCE") (priority 45))))

; Purpose: Provide documented method for this testing knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-TESTING-METHOD
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-method") (value "missing"))
  =>
  (assert (validation-finding (code "method") (text "Provide documented method for this testing knowledge claim.") (rule "ACQ-TESTING-METHOD") (priority 45))))

; Purpose: Provide documented unit for this testing knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-TESTING-UNIT
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-unit") (value "missing"))
  =>
  (assert (validation-finding (code "unit") (text "Provide documented unit for this testing knowledge claim.") (rule "ACQ-TESTING-UNIT") (priority 45))))

; Purpose: Provide documented specification for this testing knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-TESTING-SPECIFICATION
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-specification") (value "missing"))
  =>
  (assert (validation-finding (code "specification") (text "Provide documented specification for this testing knowledge claim.") (rule "ACQ-TESTING-SPECIFICATION") (priority 45))))

; Purpose: Provide documented claim evidence for this testing knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-TESTING-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "testing"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this testing knowledge claim.") (rule "ACQ-TESTING-CLAIM_EVIDENCE") (priority 45))))

; Purpose: Provide documented method for this surface knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-SURFACE-METHOD
  (declare (salience 45))
  (field (key "domain-module") (value "surface"))
  (field (key "technical-method") (value "missing"))
  =>
  (assert (validation-finding (code "method") (text "Provide documented method for this surface knowledge claim.") (rule "ACQ-SURFACE-METHOD") (priority 45))))

; Purpose: Provide documented unit for this surface knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-SURFACE-UNIT
  (declare (salience 45))
  (field (key "domain-module") (value "surface"))
  (field (key "technical-unit") (value "missing"))
  =>
  (assert (validation-finding (code "unit") (text "Provide documented unit for this surface knowledge claim.") (rule "ACQ-SURFACE-UNIT") (priority 45))))

; Purpose: Provide documented specification for this surface knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-SURFACE-SPECIFICATION
  (declare (salience 45))
  (field (key "domain-module") (value "surface"))
  (field (key "technical-specification") (value "missing"))
  =>
  (assert (validation-finding (code "specification") (text "Provide documented specification for this surface knowledge claim.") (rule "ACQ-SURFACE-SPECIFICATION") (priority 45))))

; Purpose: Provide documented material identity for this failure knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-FAILURE-MATERIAL_IDENTITY
  (declare (salience 45))
  (field (key "domain-module") (value "failure"))
  (field (key "technical-material_identity") (value "missing"))
  =>
  (assert (validation-finding (code "material_identity") (text "Provide documented material identity for this failure knowledge claim.") (rule "ACQ-FAILURE-MATERIAL_IDENTITY") (priority 45))))

; Purpose: Provide documented claim evidence for this failure knowledge claim.
; Conditions: selected module and missing evidence.
; Consequence: request clarification.
; Source: SYS-001 acquisition policy.
; Scope: structured review, no semantic extraction.
(defrule ACQ-FAILURE-CLAIM_EVIDENCE
  (declare (salience 45))
  (field (key "domain-module") (value "failure"))
  (field (key "technical-claim_evidence") (value "missing"))
  =>
  (assert (validation-finding (code "claim_evidence") (text "Provide documented claim evidence for this failure knowledge claim.") (rule "ACQ-FAILURE-CLAIM_EVIDENCE") (priority 45)))); Purpose: The declared method and unit are not a supported pair. Identify the method and unit from the original report.
; Conditions: explicit structured or lexical mismatch.
; Consequence: hold for clarification.
; Source: SYS-001 validation policy.
; Scope: finite vocabulary and markers only.
(defrule VAL-TECH-METHOD-UNIT
  (declare (salience 70))
  (field (key "technical-method") (value ?m))
  (field (key "technical-unit") (value ?u))
  (not (method-unit (method ?m) (unit ?u)))
  =>
  (assert (validation-finding (code "val-tech-method-unit") (rule "VAL-TECH-METHOD-UNIT") (text "The declared method and unit are not a supported pair. Identify the method and unit from the original report.") (priority 70))))
; Purpose: A historical observation needs an explicit applicability review before it supports a present engineering claim.
; Conditions: explicit structured or lexical mismatch.
; Consequence: hold for clarification.
; Source: SYS-001 validation policy.
; Scope: finite vocabulary and markers only.
(defrule VAL-TECH-HISTORICAL-SCOPE
  (declare (salience 70))
  (field (key "technical-period") (value "historical"))
  (field (key "domain-module") (value ?m&~"indigenous"))
  =>
  (assert (validation-finding (code "val-tech-historical-scope") (rule "VAL-TECH-HISTORICAL-SCOPE") (text "A historical observation needs an explicit applicability review before it supports a present engineering claim.") (priority 70))))
; Purpose: Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.
; Conditions: explicit structured or lexical mismatch.
; Consequence: hold for clarification.
; Source: SYS-001 validation policy.
; Scope: finite vocabulary and markers only.
(defrule VAL-TECH-ORIGIN-CLAIM
  (declare (salience 70))
  (field (key "statement") (value ?s))
  (test (or (str-index "uniquely sri lankan" ?s) (str-index "superior" ?s)))
  =>
  (assert (validation-finding (code "val-tech-origin-claim") (rule "VAL-TECH-ORIGIN-CLAIM") (text "Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.") (priority 70))))
