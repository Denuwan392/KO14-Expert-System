; Purpose: consolidate repeated required-field checks.
; Conditions: selected module and a missing required field.
; Consequence: ask the matching clarification.
; Source: SYS-001 elicitation policy.
; Scope: structured completeness, not automatic scientific understanding.
(defrule ACQ-REQUIRED-FIELD
 (declare (salience 45))
 (knowledge-candidate)
 (field (key "domain-module") (value ?module))
 (required-field (module ?m&:(or (eq ?m "*") (eq ?m ?module))) (key ?key) (code ?code) (question ?question))
 (field (key ?key) (value "missing"))
 =>
 (assert (validation-finding (code ?code) (text ?question) (rule "ACQ-REQUIRED-FIELD") (evidence ?key) (priority 45))))

; Purpose: Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule ACQ-SAME-DIFFERENTIATOR
  (declare (salience 20))
  (field (key "same_differentiator") (value "present"))
  =>
  (assert (validation-finding
    (code "same_differentiator") (rule "ACQ-SAME-DIFFERENTIATOR")
    (text "Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.")
    (evidence "same_differentiator") (state "possible") (priority 20))))

; Purpose: Supply independent evidence for the causal attribution or qualify the statement.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule ACQ-CAUSAL-WORDING
  (declare (salience 20))
  (field (key "causal_wording") (value "present"))
  =>
  (assert (validation-finding
    (code "causal_wording") (rule "ACQ-CAUSAL-WORDING")
    (text "Supply independent evidence for the causal attribution or qualify the statement.")
    (evidence "causal_wording") (state "possible") (priority 20))))

; Purpose: Translate the stated exception into an observable unless predicate or narrow the proposed rule.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule ACQ-NARRATIVE-EXCEPTION
  (declare (salience 20))
  (field (key "narrative_exception") (value "present"))
  =>
  (assert (validation-finding
    (code "narrative_exception") (rule "ACQ-NARRATIVE-EXCEPTION")
    (text "Translate the stated exception into an observable unless predicate or narrow the proposed rule.")
    (evidence "narrative_exception") (state "possible") (priority 20))))
