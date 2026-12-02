; Purpose: Replace unsupported certainty with a qualitative claim.
; Conditions: (field (key "confidence-claim") (value "unsupported"))
; Consequence: record validation-finding confidence.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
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
; Conditions: (knowledge-candidate (scope ?s)) (field (key "citation") (value ?id)) (not (eligible-source (scope ?s) (id ?id)))
; Consequence: record validation-finding source.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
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
; Conditions: (field (key "descriptor") (value ?d)) (vague-term (term ?d))
; Consequence: record validation-finding terminology.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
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

; Purpose: challenge absolute wording.
; Conditions: an explicit absolute marker occurs in a supplied statement.
; Consequence: request clarification before review.
; Source/method: SYS-001 elicitation policy.
; Scope: two lexical markers; human interpretation remains required.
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
; Conditions: (relationship (extent "equal") (spelling "same") (proposed ?a) (existing ?a) (other ?id))
; Consequence: validation-finding / duplicate
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Finite equality predicates within the same tool and scope.
(defrule VAL-DUPLICATE
  (declare (salience 20))
  (relationship (extent "equal") (spelling "same") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "duplicate") (rule "VAL-DUPLICATE")
    (text "The explicit conditions, exceptions and action duplicate an active production.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: Different predicate encodings express the same requirement and action.
; Conditions: (relationship (extent "equal") (spelling "different") (proposed ?a) (existing ?a) (other ?id))
; Consequence: validation-finding / equivalent
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Finite equality predicates within the same tool and scope.
(defrule VAL-EQUIVALENT
  (declare (salience 20))
  (relationship (extent "equal") (spelling "different") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "equivalent") (rule "VAL-EQUIVALENT")
    (text "Different predicate encodings express the same requirement and action.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: The same evidence can support these complementary requests. Review their combined usefulness.
; Conditions: (relationship (extent "equal") (proposed ?a) (existing ?b&~?a) (other ?id)) (test (not (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented")))))
; Consequence: explanation-event / compatible
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Finite equality predicates within the same tool and scope.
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
; Conditions: (relationship (extent "intersection") (other ?id))
; Consequence: explanation-event / overlap
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Finite equality predicates within the same tool and scope.
(defrule VAL-OVERLAP
  (declare (salience 20))
  (relationship (extent "intersection") (other ?id))
  =>
  (assert (explanation-event
    (code "overlap") (rule "VAL-OVERLAP")
    (text "Both productions can match some cases. Inspect the shared conditions.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: One predicate set contains the other. Check whether the narrower rule adds information.
; Conditions: (relationship (extent ?e&"narrower"|"broader") (other ?id))
; Consequence: explanation-event / subsumption
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Finite equality predicates within the same tool and scope.
(defrule VAL-SUBSUMPTION
  (declare (salience 20))
  (relationship (extent ?e&"narrower"|"broader") (other ?id))
  =>
  (assert (explanation-event
    (code "subsumption") (rule "VAL-SUBSUMPTION")
    (text "One predicate set contains the other. Check whether the narrower rule adds information.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: Overlapping applicability yields mutually exclusive identity-evidence classes. Resolve this conflict.
; Conditions: (relationship (proposed ?a) (existing ?b) (other ?id)) (test (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented"))))
; Consequence: validation-finding / contradiction
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Finite equality predicates within the same tool and scope.
(defrule VAL-CONTRADICTION
  (declare (salience 20))
  (relationship (proposed ?a) (existing ?b) (other ?id))
  (test (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented"))))
  =>
  (assert (validation-finding
    (code "contradiction") (rule "VAL-CONTRADICTION")
    (text "Overlapping applicability yields mutually exclusive identity-evidence classes. Resolve this conflict.")
    (evidence ?id) (state "possible") (priority 20))))

; Purpose: check proposed evidence scope.
; Conditions: identity_basis mismatch.
; Consequence: hold submission for clarification.
; Source: SYS-001.
; Scope: structured fields only.
(defrule VAL-IDENTITY-BASIS
  (declare (salience 70))
  (field (key "identity_basis") (value "present"))
  =>
  (assert (validation-finding (code "identity_basis") (text "Which report establishes the claimed availability of a material record?")
    (rule "VAL-IDENTITY-BASIS") (evidence "identity_basis") (priority 70))))

; Purpose: check proposed evidence scope.
; Conditions: passage_mismatch mismatch.
; Consequence: hold submission for clarification.
; Source: SYS-001.
; Scope: structured fields only.
(defrule VAL-PASSAGE-MISMATCH
  (declare (salience 70))
  (field (key "passage_mismatch") (value "present"))
  =>
  (assert (validation-finding (code "passage_mismatch") (text "Cite the approved passage or register the other passage for separate review.")
    (rule "VAL-PASSAGE-MISMATCH") (evidence "passage_mismatch") (priority 70))))
