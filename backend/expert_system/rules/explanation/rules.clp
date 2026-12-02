; Purpose: The hypothesis was generated from the listed observations.
; Conditions: (hypothesis (code ?h) (rule ?r) (evidence $?e)) (rule-provenance (rule ?r) (source ?s))
; Consequence: record explanation-event hypothesis_basis.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule EXP-EVIDENCE-001
  (declare (salience -5))
  (hypothesis (code ?h) (rule ?r) (evidence $?e))
  (rule-provenance (rule ?r) (source ?s))
  =>
  (assert (explanation-event
      (code "hypothesis_basis")
      (text "The hypothesis was generated from the listed observations.")
      (rule "EXP-EVIDENCE-001")
      (evidence ?h ?r ?s ?e)
      (state "insufficient evidence")
      (priority -5))))
