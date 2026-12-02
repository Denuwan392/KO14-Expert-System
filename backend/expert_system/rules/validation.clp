; Purpose: Inconsistent reports need clarification.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-TECHNICAL-CONFLICT
  (declare (salience 90))
  (investigation)
  (technical-input (key ?key) (value "conflicting"))
  =>
  (assert (question (code ?key) (rule "VAL-TECHNICAL-CONFLICT")
    (text "Reconcile the conflicting reports for this evidence field before interpreting it.")
    (evidence ?key) (priority 90))))

; Purpose: The declared method and unit are not a supported pair. Identify the method and unit from the original report.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-TECH-METHOD-UNIT
  (declare (salience 70))
  (field (key "technical-method") (value ?m&~"missing"))
  (field (key "technical-unit") (value ?u&~"missing"))
  (not (method-unit (method ?m) (unit ?u)))
  =>
  (assert (validation-finding (code "val-tech-method-unit") (rule "VAL-TECH-METHOD-UNIT") (text "The declared method and unit are not a supported pair. Identify the method and unit from the original report.") (priority 70))))

; Purpose: A historical observation needs an explicit applicability review before it supports a present engineering claim.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-TECH-HISTORICAL-SCOPE
  (declare (salience 70))
  (field (key "technical-period") (value "historical"))
  (field (key "domain-module") (value ?m&~"indigenous"))
  =>
  (assert (validation-finding (code "val-tech-historical-scope") (rule "VAL-TECH-HISTORICAL-SCOPE") (text "A historical observation needs an explicit applicability review before it supports a present engineering claim.") (priority 70))))

; Purpose: Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-TECH-ORIGIN-CLAIM
  (declare (salience 70))
  (field (key "statement") (value ?s))
  (test (or (str-index "uniquely sri lankan" ?s) (str-index "superior" ?s)))
  =>
  (assert (validation-finding (code "val-tech-origin-claim") (rule "VAL-TECH-ORIGIN-CLAIM") (text "Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.") (priority 70))))

; Purpose: Replace unsupported certainty with a qualitative claim.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-CONFIDENCE
  (declare (salience 65))
  (field (key "confidence-claim") (value "unsupported"))
  =>
  (assert (validation-finding
      (code "confidence")
      (text "Replace unsupported certainty with a qualitative claim.")
      (rule "VAL-CONFIDENCE")
      (evidence "confidence=unsupported")
      (state "insufficient evidence")
      (priority 65))))

; Purpose: Provide an eligible source for this evidence scope.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-SOURCE
  (declare (salience 65))
  (knowledge-candidate (scope ?s))
  (field (key "citation") (value ?id))
  (not (eligible-source (scope ?s) (id ?id)))
  =>
  (assert (validation-finding
      (code "source")
      (text "Provide an eligible source for this evidence scope.")
      (rule "VAL-SOURCE")
      (evidence ?id ?s)
      (state "insufficient evidence")
      (priority 65))))

; Purpose: Define the vague descriptor using observable evidence.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-TERMINOLOGY
  (declare (salience 65))
  (field (key "descriptor") (value ?d))
  (vague-term (term ?d))
  =>
  (assert (validation-finding
      (code "terminology")
      (text "Define the vague descriptor using observable evidence.")
      (rule "VAL-TERMINOLOGY")
      (evidence ?d)
      (state "insufficient evidence")
      (priority 65))))

; Purpose: What evidence supports the absolute claim? Rephrase the statement within the observations available.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-ABSOLUTE-CLAIM
  (declare (salience 65))
  (field (key "statement") (value ?claim))
  (test (or (str-index "100%" ?claim) (str-index "guaranteed" ?claim)))
  =>
  (assert (validation-finding
      (code "absolute_claim")
      (text "What evidence supports the absolute claim? Rephrase the statement within the observations available.")
      (rule "VAL-ABSOLUTE-CLAIM")
      (evidence "statement")
      (priority 65))))

; Purpose: The explicit conditions, exceptions and action duplicate an active production.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-DUPLICATE
  (declare (salience 20))
  (relationship (extent "equal") (spelling "same") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "duplicate") (rule "VAL-DUPLICATE")
    (text "The explicit conditions, exceptions and action duplicate an active production.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: Different predicate encodings express the same requirement and action.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-EQUIVALENT
  (declare (salience 20))
  (relationship (extent "equal") (spelling "different") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "equivalent") (rule "VAL-EQUIVALENT")
    (text "Different predicate encodings express the same requirement and action.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: The same evidence can support these complementary requests. Review their combined usefulness.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-COMPATIBLE
  (declare (salience 20))
  (relationship (extent "equal") (proposed ?a) (existing ?b&~?a) (other ?id))
  (test (not (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented")))))
  =>
  (assert (explanation-event
    (code "compatible") (rule "VAL-COMPATIBLE")
    (text "The same evidence can support these complementary requests. Review their combined usefulness.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: Both productions can match some cases. Inspect the shared conditions.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-OVERLAP
  (declare (salience 20))
  (relationship (extent "intersection") (other ?id))
  =>
  (assert (explanation-event
    (code "overlap") (rule "VAL-OVERLAP")
    (text "Both productions can match some cases. Inspect the shared conditions.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: One predicate set contains the other. Check whether the narrower rule adds information.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-SUBSUMPTION
  (declare (salience 20))
  (relationship (extent ?e&"narrower"|"broader") (other ?id))
  =>
  (assert (explanation-event
    (code "subsumption") (rule "VAL-SUBSUMPTION")
    (text "One predicate set contains the other. Check whether the narrower rule adds information.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: Cite the approved passage or register the other passage for separate review.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule VAL-PASSAGE-MISMATCH
  (declare (salience 70))
  (field (key "passage_mismatch") (value "present"))
  =>
  (assert (validation-finding (code "passage_mismatch") (text "Cite the approved passage or register the other passage for separate review.")
    (rule "VAL-PASSAGE-MISMATCH") (evidence "passage_mismatch") (priority 70))))
