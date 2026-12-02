; Purpose: A shared metarule selects prompts from explicit task facts.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QST-TASK-EVIDENCE
  (declare (salience 50))
  (investigation (task ?task))
  (technical-question (task ?task) (key ?key) (text ?text))
  (technical-input (key ?key) (value "unknown"))
  (not (question (code ?key)))
  (not (and (investigation (task "quality")) (comparison)))
  (relevant (key ?key) (reason ?reason) (priority ?priority))
  =>
  (assert (question (code ?key) (rule "QST-TASK-EVIDENCE") (text ?text)
    (evidence ?key ?reason) (state "insufficient evidence") (priority ?priority))))

; Purpose: Establish the minimal evidence for the selected goal.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule STR-GOAL-SEED
 (declare (salience 60))
 (investigation (task ?t))
 (not (and (investigation (task "indigenous")) (profile-query (term ?term&~"unknown"))))
 (seed (task ?t) (key ?key))
 =>
 (assert (relevant (key ?key) (reason "Establish the evidence needed for this consultation goal.") (priority 60))))

; Purpose: Select an evidence dependency activated by the current report.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule STR-EVIDENCE-DEPENDENCY
 (declare (salience 60))
 (investigation (task ?t))
 (dependency (task ?t) (observed ?o) (value ?v) (needed ?key) (reason ?why))
 (technical-input (key ?o) (value ?v))
 =>
 (assert (relevant (key ?key) (reason ?why) (priority 75))))

; Purpose: A completed question queue cannot settle unknown technical causes.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule STR-INSUFFICIENT-OUTCOME
 (declare (salience -100))
 (investigation)
 (not (hypothesis)) (not (classification-result)) (not (recommendation))
 =>
 (assert (recommendation (code "evidence_limited") (rule "STR-INSUFFICIENT-OUTCOME")
 (text "The current evidence does not support a substantive interpretation. Review the relevant records or request independent investigation; uncovered knowledge requires reviewed acquisition.")
 (state "insufficient evidence") (priority -100))))
