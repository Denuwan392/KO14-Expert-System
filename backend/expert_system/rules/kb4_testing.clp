; Purpose: Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.
; Source: SCI-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule TST-SCALE-LIMIT
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "same_scale") (value "no"))
  =>
  (assert (recommendation (code "incompatible_comparison") (text "Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.") (rule "TST-SCALE-LIMIT") (evidence "(technical-input (key \"same_scale\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.
; Source: SCI-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule TST-HARDNESS-SCOPE
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "scale") (value "yes"))
  =>
  (assert (hypothesis (code "identified_measurement") (text "The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.") (rule "TST-HARDNESS-SCOPE") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"scale\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.
; Source: SCI-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule TST-PROVENANCE
  (declare (salience 20))
  (investigation (task "testing"))
  (hypothesis (code "identified_measurement"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (classification-result (code "traceable_measurement") (text "The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.") (rule "TST-PROVENANCE") (evidence "(hypothesis (code \"identified_measurement\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QLT-SPEC-GAP
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "specification") (value "no"))
  =>
  (assert (recommendation (code "acceptance_unresolved") (text "No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.") (rule "QLT-SPEC-GAP") (evidence "(technical-input (key \"specification\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QLT-COMPARISON-READY
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "specification") (value "yes"))
  (technical-input (key "same_scale") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "comparison_documented") (text "The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.") (rule "QLT-COMPARISON-READY") (evidence "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"specification\") (value \"yes\"))" "(technical-input (key \"same_scale\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QLT-INTERVAL-INCOMPATIBLE
  (declare (salience 10))
  (comparison (comparable "no"))
  =>
  (assert (classification-result (code "incompatible") (rule "QLT-INTERVAL-INCOMPATIBLE") (text "The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.") (state "insufficient evidence") (priority 10))))

; Purpose: The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QLT-INTERVAL-WITHIN
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?lo ?a) (<= ?hi ?b)))
  =>
  (assert (classification-result (code "within") (rule "QLT-INTERVAL-WITHIN") (text "The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.") (state "supported") (priority 10))))

; Purpose: The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QLT-INTERVAL-OUTSIDE
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (or (< ?hi ?a) (> ?lo ?b)))
  =>
  (assert (classification-result (code "outside") (rule "QLT-INTERVAL-OUTSIDE") (text "The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.") (state "supported") (priority 10))))

; Purpose: The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QLT-INTERVAL-OVERLAP
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?hi ?a) (<= ?lo ?b) (or (< ?lo ?a) (> ?hi ?b))))
  =>
  (assert (classification-result (code "overlap") (rule "QLT-INTERVAL-OVERLAP") (text "The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.") (state "insufficient evidence") (priority 10))))

; Purpose: The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.
; Source: SCI-007. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule TST-TENSILE-DEFINITION
  (declare (salience 20))
  (investigation (task "testing"))
  (test-report (parameter "tensile_strength"))
  =>
  (assert (classification-result (code "tensile_quantity") (text "The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.") (rule "TST-TENSILE-DEFINITION") (state "possible") (priority 20))))
