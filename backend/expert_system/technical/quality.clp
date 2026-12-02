
; Purpose: No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.
; Conditions: task and evidence below.
; Consequence: recommendation acceptance_unresolved.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule QLT-SPEC-GAP
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "specification") (value "no"))
  =>
  (assert (recommendation (code "acceptance_unresolved") (text "No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.") (rule "QLT-SPEC-GAP") (evidence "(technical-input (key \"specification\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.
; Conditions: task and evidence below.
; Consequence: hypothesis comparison_documented.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule QLT-COMPARISON-READY
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "specification") (value "yes"))
  (technical-input (key "same_scale") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "comparison_documented") (text "The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.") (rule "QLT-COMPARISON-READY") (evidence "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"specification\") (value \"yes\"))" "(technical-input (key \"same_scale\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: interpret a supplied measurement interval.
; Conditions: documented comparator and bounds.
; Consequence: qualified arithmetic assessment.
; Source: SYS-001 explicit interval decision policy; SCI-004 uncertainty discussion.
; Scope: user-supplied requirement; no universal acceptance threshold.
(defrule QLT-INTERVAL-INCOMPATIBLE
  (declare (salience 10))
  (comparison (comparable "no"))
  =>
  (assert (classification-result (code "incompatible") (rule "QLT-INTERVAL-INCOMPATIBLE") (text "The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.") (state "insufficient evidence") (priority 10))))

; Purpose: interpret a supplied measurement interval.
; Conditions: documented comparator and bounds.
; Consequence: qualified arithmetic assessment.
; Source: SYS-001 explicit interval decision policy; SCI-004 uncertainty discussion.
; Scope: user-supplied requirement; no universal acceptance threshold.
(defrule QLT-INTERVAL-WITHIN
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?lo ?a) (<= ?hi ?b)))
  =>
  (assert (classification-result (code "within") (rule "QLT-INTERVAL-WITHIN") (text "The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.") (state "supported") (priority 10))))

; Purpose: interpret a supplied measurement interval.
; Conditions: documented comparator and bounds.
; Consequence: qualified arithmetic assessment.
; Source: SYS-001 explicit interval decision policy; SCI-004 uncertainty discussion.
; Scope: user-supplied requirement; no universal acceptance threshold.
(defrule QLT-INTERVAL-OUTSIDE
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (or (< ?hi ?a) (> ?lo ?b)))
  =>
  (assert (classification-result (code "outside") (rule "QLT-INTERVAL-OUTSIDE") (text "The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.") (state "supported") (priority 10))))

; Purpose: interpret a supplied measurement interval.
; Conditions: documented comparator and bounds.
; Consequence: qualified arithmetic assessment.
; Source: SYS-001 explicit interval decision policy; SCI-004 uncertainty discussion.
; Scope: user-supplied requirement; no universal acceptance threshold.
(defrule QLT-INTERVAL-OVERLAP
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?hi ?a) (<= ?lo ?b) (or (< ?lo ?a) (> ?hi ?b))))
  =>
  (assert (classification-result (code "overlap") (rule "QLT-INTERVAL-OVERLAP") (text "The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.") (state "insufficient evidence") (priority 10))))
