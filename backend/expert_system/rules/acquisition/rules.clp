; Purpose: Which observable condition must hold?
; Conditions: (knowledge-candidate) (field (key "conditions") (value "missing"))
; Consequence: record validation-finding conditions.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-CONDITIONS
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "conditions") (value "missing"))
  =>
  (assert (validation-finding
      (code "conditions")
      (text "Which observable condition must hold?")
      (rule "ACQ-MISSING-CONDITIONS")
      (evidence "conditions=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which supported evidence request should follow?
; Conditions: (knowledge-candidate) (field (key "conclusion") (value "missing"))
; Consequence: record validation-finding conclusion.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-CONCLUSION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "conclusion") (value "missing"))
  =>
  (assert (validation-finding
      (code "conclusion")
      (text "Which supported evidence request should follow?")
      (rule "ACQ-MISSING-CONCLUSION")
      (evidence "conclusion=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which registered source supports this proposal?
; Conditions: (knowledge-candidate) (field (key "source_id") (value "missing"))
; Consequence: record validation-finding source_id.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-SOURCE-ID
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "source_id") (value "missing"))
  =>
  (assert (validation-finding
      (code "source_id")
      (text "Which registered source supports this proposal?")
      (rule "ACQ-MISSING-SOURCE-ID")
      (evidence "source_id=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which section or passage supports the statement?
; Conditions: (knowledge-candidate) (field (key "section") (value "missing"))
; Consequence: record validation-finding section.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-SECTION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "section") (value "missing"))
  =>
  (assert (validation-finding
      (code "section")
      (text "Which section or passage supports the statement?")
      (rule "ACQ-MISSING-SECTION")
      (evidence "section=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: How are the terms defined in observable language?
; Conditions: (knowledge-candidate) (field (key "terminology") (value "missing"))
; Consequence: record validation-finding terminology.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-TERMINOLOGY
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "terminology") (value "missing"))
  =>
  (assert (validation-finding
      (code "terminology")
      (text "How are the terms defined in observable language?")
      (rule "ACQ-MISSING-TERMINOLOGY")
      (evidence "terminology=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: What other explanation could fit?
; Conditions: (knowledge-candidate) (field (key "alternatives") (value "missing"))
; Consequence: record validation-finding alternatives.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-ALTERNATIVES
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "alternatives") (value "missing"))
  =>
  (assert (validation-finding
      (code "alternatives")
      (text "What other explanation could fit?")
      (rule "ACQ-MISSING-ALTERNATIVES")
      (evidence "alternatives=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: What observation separates the alternatives?
; Conditions: (knowledge-candidate) (field (key "differentiation") (value "missing"))
; Consequence: record validation-finding differentiation.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-DIFFERENTIATION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "differentiation") (value "missing"))
  =>
  (assert (validation-finding
      (code "differentiation")
      (text "What observation separates the alternatives?")
      (rule "ACQ-MISSING-DIFFERENTIATION")
      (evidence "differentiation=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which supported implement does this apply to?
; Conditions: (knowledge-candidate) (field (key "tool") (value "missing"))
; Consequence: record validation-finding tool.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-TOOL
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "tool") (value "missing"))
  =>
  (assert (validation-finding
      (code "tool")
      (text "Which supported implement does this apply to?")
      (rule "ACQ-MISSING-TOOL")
      (evidence "tool=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: When would this rule fail to apply?
; Conditions: (knowledge-candidate) (field (key "exceptions") (value "missing"))
; Consequence: record validation-finding exceptions.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-EXCEPTIONS
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "exceptions") (value "missing"))
  =>
  (assert (validation-finding
      (code "exceptions")
      (text "When would this rule fail to apply?")
      (rule "ACQ-MISSING-EXCEPTIONS")
      (evidence "exceptions=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Has a human confirmed the structured interpretation?
; Conditions: (knowledge-candidate) (field (key "confirmed") (value "missing"))
; Consequence: record validation-finding confirmed.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-CONFIRMED
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "confirmed") (value "missing"))
  =>
  (assert (validation-finding
      (code "confirmed")
      (text "Has a human confirmed the structured interpretation?")
      (rule "ACQ-MISSING-CONFIRMED")
      (evidence "confirmed=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.
; Conditions: (field (key "same_differentiator") (value "present"))
; Consequence: validation-finding / same_differentiator
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Deterministic text comparison or marker only; human interpretation required.
(defrule ACQ-SAME-DIFFERENTIATOR
  (declare (salience 20))
  (field (key "same_differentiator") (value "present"))
  =>
  (assert (validation-finding
    (code "same_differentiator") (rule "ACQ-SAME-DIFFERENTIATOR")
    (text "Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.")
    (evidence "same_differentiator") (state "possible") (priority 20))))

; Purpose: Supply independent evidence for the causal attribution or qualify the statement.
; Conditions: (field (key "causal_wording") (value "present"))
; Consequence: validation-finding / causal_wording
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Deterministic text comparison or marker only; human interpretation required.
(defrule ACQ-CAUSAL-WORDING
  (declare (salience 20))
  (field (key "causal_wording") (value "present"))
  =>
  (assert (validation-finding
    (code "causal_wording") (rule "ACQ-CAUSAL-WORDING")
    (text "Supply independent evidence for the causal attribution or qualify the statement.")
    (evidence "causal_wording") (state "possible") (priority 20))))

; Purpose: Translate the stated exception into an observable unless predicate or narrow the proposed rule.
; Conditions: (field (key "narrative_exception") (value "present"))
; Consequence: validation-finding / narrative_exception
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Deterministic text comparison or marker only; human interpretation required.
(defrule ACQ-NARRATIVE-EXCEPTION
  (declare (salience 20))
  (field (key "narrative_exception") (value "present"))
  =>
  (assert (validation-finding
    (code "narrative_exception") (rule "ACQ-NARRATIVE-EXCEPTION")
    (text "Translate the stated exception into an observable unless predicate or narrow the proposed rule.")
    (evidence "narrative_exception") (state "possible") (priority 20))))
