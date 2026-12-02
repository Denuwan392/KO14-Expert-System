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

; Purpose: This condition and action already occur in the active knowledge.
; Conditions: (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a)) (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?a))
; Consequence: record validation-finding duplicate.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-DUPLICATE
  (declare (salience 80))
  (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a))
  (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?a))
  =>
  (assert (validation-finding
      (code "duplicate")
      (text "This condition and action already occur in the active knowledge.")
      (rule "VAL-DUPLICATE")
      (evidence ?p)
      (state "insufficient evidence")
      (priority 80))))

; Purpose: These conditions already lead to another action. Review potential overlap.
; Conditions: (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a)) (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?b&~?a))
; Consequence: record validation-finding contradiction.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-CONTRADICTION
  (declare (salience 80))
  (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a))
  (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?b&~?a))
  =>
  (assert (validation-finding
      (code "contradiction")
      (text "These conditions already lead to another action. Review potential overlap.")
      (rule "VAL-CONTRADICTION")
      (evidence ?p)
      (state "insufficient evidence")
      (priority 80))))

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
