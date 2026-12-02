# Executable rule catalog

94 actual productions. Contextual facts (37) are counted separately.

## MAT-IDENTITY-GAP — Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.

File `backend/expert_system/rules/kb1_materials.clp:5–10`. Salience 20. Source SL-004: pp. 38, 41; Chisels and Wedge; Discussion of the tools.

Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "documentation") (value "no"))
```
Consequences:
```clips
(assert (hypothesis (code "identity_unresolved") (text "Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.") (rule "MAT-IDENTITY-GAP") (evidence "(technical-input (key \"documentation\") (value \"no\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-IDENTITY-GAP
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "documentation") (value "no"))
  =>
  (assert (hypothesis (code "identity_unresolved") (text "Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.") (rule "MAT-IDENTITY-GAP") (evidence "(technical-input (key \"documentation\") (value \"no\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-COMPOSITION-LINK — A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.

File `backend/expert_system/rules/kb1_materials.clp:16–22`. Salience 20. Source SL-004: pp. 38, 41; Chisels and Wedge; Discussion of the tools.

A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "composition_evidence") (text "A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.") (rule "MAT-COMPOSITION-LINK") (evidence "(technical-input (key \"composition\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-COMPOSITION-LINK
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "composition_evidence") (text "A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.") (rule "MAT-COMPOSITION-LINK") (evidence "(technical-input (key \"composition\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-CONFLICT — Reconcile specimen identifiers, sampling location and report dates before using conflicting records.

File `backend/expert_system/rules/kb1_materials.clp:28–33`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Reconcile specimen identifiers, sampling location and report dates before using conflicting records.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "conflicting_records") (value "yes"))
```
Consequences:
```clips
(assert (recommendation (code "reconcile_records") (text "Reconcile specimen identifiers, sampling location and report dates before using conflicting records.") (rule "MAT-CONFLICT") (evidence "(technical-input (key \"conflicting_records\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-CONFLICT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "conflicting_records") (value "yes"))
  =>
  (assert (recommendation (code "reconcile_records") (text "Reconcile specimen identifiers, sampling location and report dates before using conflicting records.") (rule "MAT-CONFLICT") (evidence "(technical-input (key \"conflicting_records\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-SOURCE-GAP — The claim remains unverified. Record the statement without promoting it to executable engineering guidance.

File `backend/expert_system/rules/kb2_indigenous.clp:5–10`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The claim remains unverified. Record the statement without promoting it to executable engineering guidance.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "no"))
```
Consequences:
```clips
(assert (hypothesis (code "unverified_claim") (text "The claim remains unverified. Record the statement without promoting it to executable engineering guidance.") (rule "IND-SOURCE-GAP") (evidence "(technical-input (key \"published_source\") (value \"no\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule IND-SOURCE-GAP
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "no"))
  =>
  (assert (hypothesis (code "unverified_claim") (text "The claim remains unverified. Record the statement without promoting it to executable engineering guidance.") (rule "IND-SOURCE-GAP") (evidence "(technical-input (key \"published_source\") (value \"no\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-HISTORICAL-SCOPE — The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.

File `backend/expert_system/rules/kb2_indigenous.clp:16–23`. Salience 20. Source SL-002: p. 122, discussion of basal chamber; original issue 2009.

The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "yes"))
  (technical-input (key "historical_context") (value "yes"))
  (technical-input (key "locality") (value "yes"))
```
Consequences:
```clips
(assert (classification-result (code "documented_context") (text "The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.") (rule "IND-HISTORICAL-SCOPE") (evidence "(technical-input (key \"published_source\") (value \"yes\"))" "(technical-input (key \"historical_context\") (value \"yes\"))" "(technical-input (key \"locality\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule IND-HISTORICAL-SCOPE
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "yes"))
  (technical-input (key "historical_context") (value "yes"))
  (technical-input (key "locality") (value "yes"))
  =>
  (assert (classification-result (code "documented_context") (text "The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.") (rule "IND-HISTORICAL-SCOPE") (evidence "(technical-input (key \"published_source\") (value \"yes\"))" "(technical-input (key \"historical_context\") (value \"yes\"))" "(technical-input (key \"locality\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-OIL-CLAIM — Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.

File `backend/expert_system/rules/kb2_indigenous.clp:29–34`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-input (key "oil_claim") (value "yes"))
```
Consequences:
```clips
(assert (recommendation (code "oil_research_question") (text "Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.") (rule "IND-OIL-CLAIM") (evidence "(technical-input (key \"oil_claim\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule IND-OIL-CLAIM
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (recommendation (code "oil_research_question") (text "Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.") (rule "IND-OIL-CLAIM") (evidence "(technical-input (key \"oil_claim\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-CONTEXT — Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.

File `backend/expert_system/rules/kb3_heat_treatment.clp:5–11`. Salience 20. Source SL-004: pp. 38, 41; Chisels and Wedge; Discussion of the tools.

Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.

Conditions:
```clips
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "microstructure") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "thermal_interpretation") (text "Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.") (rule "HT-CONTEXT") (evidence "(technical-input (key \"thermal_history\") (value \"yes\"))" "(technical-input (key \"microstructure\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HT-CONTEXT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "microstructure") (value "yes"))
  =>
  (assert (hypothesis (code "thermal_interpretation") (text "Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.") (rule "HT-CONTEXT") (evidence "(technical-input (key \"thermal_history\") (value \"yes\"))" "(technical-input (key \"microstructure\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-HARDNESS-LIMIT — Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.

File `backend/expert_system/rules/kb3_heat_treatment.clp:17–23`. Salience 20. Source SL-004: pp. 38, 41; Chisels and Wedge; Discussion of the tools.

Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.

Conditions:
```clips
  (investigation (task "thermal"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "toughness") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "toughness_unmeasured") (text "Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.") (rule "HT-HARDNESS-LIMIT") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"toughness\") (value \"no\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HT-HARDNESS-LIMIT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "toughness") (value "no"))
  =>
  (assert (recommendation (code "toughness_unmeasured") (text "Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.") (rule "HT-HARDNESS-LIMIT") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"toughness\") (value \"no\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## TST-SCALE-LIMIT — Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.

File `backend/expert_system/rules/kb4_testing.clp:5–10`. Salience 20. Source SCI-004: §2.3–2.4; §3.4.11, printed p.36.

Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.

Conditions:
```clips
  (investigation (task "testing"))
  (technical-input (key "same_scale") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "incompatible_comparison") (text "Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.") (rule "TST-SCALE-LIMIT") (evidence "(technical-input (key \"same_scale\") (value \"no\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule TST-SCALE-LIMIT
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "same_scale") (value "no"))
  =>
  (assert (recommendation (code "incompatible_comparison") (text "Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.") (rule "TST-SCALE-LIMIT") (evidence "(technical-input (key \"same_scale\") (value \"no\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## TST-HARDNESS-SCOPE — The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.

File `backend/expert_system/rules/kb4_testing.clp:16–23`. Salience 20. Source SCI-004: §2.3–2.4; §3.4.11, printed p.36.

The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.

Conditions:
```clips
  (investigation (task "testing"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "scale") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "identified_measurement") (text "The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.") (rule "TST-HARDNESS-SCOPE") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"scale\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule TST-HARDNESS-SCOPE
  (declare (salience 20))
  (investigation (task "testing"))
  (technical-input (key "hardness") (value "yes"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "scale") (value "yes"))
  =>
  (assert (hypothesis (code "identified_measurement") (text "The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.") (rule "TST-HARDNESS-SCOPE") (evidence "(technical-input (key \"hardness\") (value \"yes\"))" "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"scale\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## TST-PROVENANCE — The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.

File `backend/expert_system/rules/kb4_testing.clp:29–35`. Salience 20. Source SCI-004: §2.3–2.4; §3.4.11, printed p.36.

The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.

Conditions:
```clips
  (investigation (task "testing"))
  (hypothesis (code "identified_measurement"))
  (technical-input (key "provenance") (value "yes"))
```
Consequences:
```clips
(assert (classification-result (code "traceable_measurement") (text "The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.") (rule "TST-PROVENANCE") (evidence "(hypothesis (code \"identified_measurement\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule TST-PROVENANCE
  (declare (salience 20))
  (investigation (task "testing"))
  (hypothesis (code "identified_measurement"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (classification-result (code "traceable_measurement") (text "The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.") (rule "TST-PROVENANCE") (evidence "(hypothesis (code \"identified_measurement\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QLT-SPEC-GAP — No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.

File `backend/expert_system/rules/kb4_testing.clp:41–46`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.

Conditions:
```clips
  (investigation (task "quality"))
  (technical-input (key "specification") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "acceptance_unresolved") (text "No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.") (rule "QLT-SPEC-GAP") (evidence "(technical-input (key \"specification\") (value \"no\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule QLT-SPEC-GAP
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "specification") (value "no"))
  =>
  (assert (recommendation (code "acceptance_unresolved") (text "No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.") (rule "QLT-SPEC-GAP") (evidence "(technical-input (key \"specification\") (value \"no\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QLT-COMPARISON-READY — The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.

File `backend/expert_system/rules/kb4_testing.clp:52–60`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.

Conditions:
```clips
  (investigation (task "quality"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "specification") (value "yes"))
  (technical-input (key "same_scale") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "comparison_documented") (text "The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.") (rule "QLT-COMPARISON-READY") (evidence "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"specification\") (value \"yes\"))" "(technical-input (key \"same_scale\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule QLT-COMPARISON-READY
  (declare (salience 20))
  (investigation (task "quality"))
  (technical-input (key "method") (value "yes"))
  (technical-input (key "specification") (value "yes"))
  (technical-input (key "same_scale") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "comparison_documented") (text "The reported documentation supports reviewing this result against its named requirement. Numerical acceptance remains pending the actual value, limit and decision rule.") (rule "QLT-COMPARISON-READY") (evidence "(technical-input (key \"method\") (value \"yes\"))" "(technical-input (key \"specification\") (value \"yes\"))" "(technical-input (key \"same_scale\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-ROUGHNESS — A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.

File `backend/expert_system/rules/kb5_surface.clp:5–10`. Salience 20. Source SCI-005: Appendix A pp.1–3, Measurement Conditions and Sources of Uncertainty; Table 1.

A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.

Conditions:
```clips
  (investigation (task "surface"))
  (technical-input (key "roughness_parameter") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "roughness_defined") (text "A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.") (rule "SUR-ROUGHNESS") (evidence "(technical-input (key \"roughness_parameter\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule SUR-ROUGHNESS
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "roughness_parameter") (value "yes"))
  =>
  (assert (hypothesis (code "roughness_defined") (text "A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.") (rule "SUR-ROUGHNESS") (evidence "(technical-input (key \"roughness_parameter\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-CORROSION — Electrochemical surface deterioration remains possible; examine exposure and material evidence.

File `backend/expert_system/rules/kb5_surface.clp:16–21`. Salience 20. Source SCI-002: 17.6 Corrosion.

Electrochemical surface deterioration remains possible; examine exposure and material evidence.

Conditions:
```clips
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "corrosion_possible") (text "Electrochemical surface deterioration remains possible; examine exposure and material evidence.") (rule "SUR-CORROSION") (evidence "(technical-input (key \"corrosion\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule SUR-CORROSION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  =>
  (assert (hypothesis (code "corrosion_possible") (text "Electrochemical surface deterioration remains possible; examine exposure and material evidence.") (rule "SUR-CORROSION") (evidence "(technical-input (key \"corrosion\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-ABRASION — Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.

File `backend/expert_system/rules/kb5_surface.clp:27–32`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.

Conditions:
```clips
  (investigation (task "surface"))
  (technical-input (key "abrasion") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "abrasion_possible") (text "Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.") (rule "SUR-ABRASION") (evidence "(technical-input (key \"abrasion\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule SUR-ABRASION
  (declare (salience 20))
  (investigation (task "surface"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (hypothesis (code "abrasion_possible") (text "Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.") (rule "SUR-ABRASION") (evidence "(technical-input (key \"abrasion\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-DIFFERENTIATE — Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.

File `backend/expert_system/rules/kb5_surface.clp:38–46`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.

Conditions:
```clips
  (investigation (task "surface"))
  (hypothesis (code "corrosion_possible"))
  (hypothesis (code "abrasion_possible"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "abrasion") (value "yes"))
```
Consequences:
```clips
(assert (recommendation (code "surface_differentiation") (text "Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.") (rule "SUR-DIFFERENTIATE") (evidence "(hypothesis (code \"corrosion_possible\"))" "(hypothesis (code \"abrasion_possible\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule SUR-DIFFERENTIATE
  (declare (salience 20))
  (investigation (task "surface"))
  (hypothesis (code "corrosion_possible"))
  (hypothesis (code "abrasion_possible"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "abrasion") (value "yes"))
  =>
  (assert (recommendation (code "surface_differentiation") (text "Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.") (rule "SUR-DIFFERENTIATE") (evidence "(hypothesis (code \"corrosion_possible\"))" "(hypothesis (code \"abrasion_possible\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## FAIL-CRACK — The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.

File `backend/expert_system/rules/kb6_failure.clp:5–10`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.

Conditions:
```clips
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "crack_symptom") (text "The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-CRACK") (evidence "(technical-input (key \"crack\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule FAIL-CRACK
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  =>
  (assert (hypothesis (code "crack_symptom") (text "The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-CRACK") (evidence "(technical-input (key \"crack\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## FAIL-DEFORMATION — The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.

File `backend/expert_system/rules/kb6_failure.clp:16–21`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.

Conditions:
```clips
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "deformation_symptom") (text "The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-DEFORMATION") (evidence "(technical-input (key \"deformation\") (value \"yes\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule FAIL-DEFORMATION
  (declare (salience 20))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis (code "deformation_symptom") (text "The reported deformation is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.") (rule "FAIL-DEFORMATION") (evidence "(technical-input (key \"deformation\") (value \"yes\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## FAIL-CAUSE-GAP — A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.

File `backend/expert_system/rules/kb6_failure.clp:27–33`. Salience 20. Source SL-004: pp. 38, 41; Chisels and Wedge; Discussion of the tools.

A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.

Conditions:
```clips
  (investigation (task "failure"))
  (hypothesis)
  (technical-input (key "process_records") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "cause_unresolved") (text "A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.") (rule "FAIL-CAUSE-GAP") (evidence "(hypothesis)" "(technical-input (key \"process_records\") (value \"no\"))") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule FAIL-CAUSE-GAP
  (declare (salience 20))
  (investigation (task "failure"))
  (hypothesis)
  (technical-input (key "process_records") (value "no"))
  =>
  (assert (recommendation (code "cause_unresolved") (text "A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.") (rule "FAIL-CAUSE-GAP") (evidence "(hypothesis)" "(technical-input (key \"process_records\") (value \"no\"))") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QLT-INTERVAL-INCOMPATIBLE — The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.

File `backend/expert_system/rules/kb4_testing.clp:66–70`. Salience 10. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.

Conditions:
```clips
  (comparison (comparable "no"))
```
Consequences:
```clips
(assert (classification-result (code "incompatible") (rule "QLT-INTERVAL-INCOMPATIBLE") (text "The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.") (state "insufficient evidence") (priority 10))))
```
Actual executable production:
```clips
(defrule QLT-INTERVAL-INCOMPATIBLE
  (declare (salience 10))
  (comparison (comparable "no"))
  =>
  (assert (classification-result (code "incompatible") (rule "QLT-INTERVAL-INCOMPATIBLE") (text "The recorded parameter, method, unit or conditions differ. Direct acceptance comparison is unavailable.") (state "insufficient evidence") (priority 10))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QLT-INTERVAL-WITHIN — The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.

File `backend/expert_system/rules/kb4_testing.clp:76–81`. Salience 10. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.

Conditions:
```clips
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?lo ?a) (<= ?hi ?b)))
```
Consequences:
```clips
(assert (classification-result (code "within") (rule "QLT-INTERVAL-WITHIN") (text "The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.") (state "supported") (priority 10))))
```
Actual executable production:
```clips
(defrule QLT-INTERVAL-WITHIN
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?lo ?a) (<= ?hi ?b)))
  =>
  (assert (classification-result (code "within") (rule "QLT-INTERVAL-WITHIN") (text "The reported measurement interval lies within the supplied requirement bounds. This arithmetic result depends on the applicability of the cited specification and uncertainty statement.") (state "supported") (priority 10))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QLT-INTERVAL-OUTSIDE — The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.

File `backend/expert_system/rules/kb4_testing.clp:87–92`. Salience 10. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.

Conditions:
```clips
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (or (< ?hi ?a) (> ?lo ?b)))
```
Consequences:
```clips
(assert (classification-result (code "outside") (rule "QLT-INTERVAL-OUTSIDE") (text "The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.") (state "supported") (priority 10))))
```
Actual executable production:
```clips
(defrule QLT-INTERVAL-OUTSIDE
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (or (< ?hi ?a) (> ?lo ?b)))
  =>
  (assert (classification-result (code "outside") (rule "QLT-INTERVAL-OUTSIDE") (text "The reported measurement interval lies outside the supplied requirement bounds. Review the report and decision rule before any disposition.") (state "supported") (priority 10))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QLT-INTERVAL-OVERLAP — The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.

File `backend/expert_system/rules/kb4_testing.clp:98–103`. Salience 10. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.

Conditions:
```clips
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?hi ?a) (<= ?lo ?b) (or (< ?lo ?a) (> ?hi ?b))))
```
Consequences:
```clips
(assert (classification-result (code "overlap") (rule "QLT-INTERVAL-OVERLAP") (text "The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.") (state "insufficient evidence") (priority 10))))
```
Actual executable production:
```clips
(defrule QLT-INTERVAL-OVERLAP
  (declare (salience 10))
  (comparison (comparable "yes") (low ?lo) (high ?hi) (minimum ?a) (maximum ?b))
  (test (and (>= ?hi ?a) (<= ?lo ?b) (or (< ?lo ?a) (> ?hi ?b))))
  =>
  (assert (classification-result (code "overlap") (rule "QLT-INTERVAL-OVERLAP") (text "The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison.") (state "insufficient evidence") (priority 10))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-TERM-YAKEDE — The recorded glossary uses yakede for iron.

File `backend/expert_system/rules/kb2_indigenous.clp:40–45`. Salience 25. Source SL-001: Ch. 7 figs. 7-9, 7-14; Appendices A and B.

The recorded glossary uses yakede for iron.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-term (value "yakede"))
```
Consequences:
```clips
(assert (classification-result (code "documented_term") (text "The recorded glossary uses yakede for iron.") (rule "IND-TERM-YAKEDE") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Actual executable production:
```clips
(defrule IND-TERM-YAKEDE
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yakede"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yakede for iron.") (rule "IND-TERM-YAKEDE") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-TERM-YAMANNO — The recorded glossary uses yamanno for iron smelters.

File `backend/expert_system/rules/kb2_indigenous.clp:51–56`. Salience 25. Source SL-001: Ch. 7 figs. 7-9, 7-14; Appendices A and B.

The recorded glossary uses yamanno for iron smelters.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-term (value "yamanno"))
```
Consequences:
```clips
(assert (classification-result (code "documented_term") (text "The recorded glossary uses yamanno for iron smelters.") (rule "IND-TERM-YAMANNO") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Actual executable production:
```clips
(defrule IND-TERM-YAMANNO
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yamanno"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yamanno for iron smelters.") (rule "IND-TERM-YAMANNO") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-TERM-PANA-POVANAWA — The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.

File `backend/expert_system/rules/kb2_indigenous.clp:62–67`. Salience 25. Source SL-001: Ch. 7 figs. 7-9, 7-14; Appendices A and B.

The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-term (value "pana povanawa"))
```
Consequences:
```clips
(assert (classification-result (code "documented_term") (text "The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.") (rule "IND-TERM-PANA-POVANAWA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Actual executable production:
```clips
(defrule IND-TERM-PANA-POVANAWA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "pana povanawa"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.") (rule "IND-TERM-PANA-POVANAWA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## IND-TERM-THALIMANA — The recorded glossary identifies thalimana as foot bellows used in iron production.

File `backend/expert_system/rules/kb2_indigenous.clp:73–78`. Salience 25. Source SL-001: Ch. 7 figs. 7-9, 7-14; Appendices A and B.

The recorded glossary identifies thalimana as foot bellows used in iron production.

Conditions:
```clips
  (investigation (task "indigenous"))
  (technical-term (value "thalimana"))
```
Consequences:
```clips
(assert (classification-result (code "documented_term") (text "The recorded glossary identifies thalimana as foot bellows used in iron production.") (rule "IND-TERM-THALIMANA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Actual executable production:
```clips
(defrule IND-TERM-THALIMANA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "thalimana"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary identifies thalimana as foot bellows used in iron production.") (rule "IND-TERM-THALIMANA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-TECHNICAL-CONFLICT — Reconcile conflicting evidence.

File `backend/expert_system/rules/validation.clp:5–12`. Salience 90. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Inconsistent reports need clarification.

Conditions:
```clips
  (investigation)
  (technical-input (key ?key) (value "conflicting"))
```
Consequences:
```clips
(assert (question (code ?key) (rule "VAL-TECHNICAL-CONFLICT")
    (text "Reconcile the conflicting reports for this evidence field before interpreting it.")
    (evidence ?key) (priority 90))))
```
Actual executable production:
```clips
(defrule VAL-TECHNICAL-CONFLICT
  (declare (salience 90))
  (investigation)
  (technical-input (key ?key) (value "conflicting"))
  =>
  (assert (question (code ?key) (rule "VAL-TECHNICAL-CONFLICT")
    (text "Reconcile the conflicting reports for this evidence field before interpreting it.")
    (evidence ?key) (priority 90))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-PROPERTY-REQUIREMENTS — The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.

File `backend/expert_system/rules/kb1_materials.clp:39–45`. Salience 20. Source SCI-008: Surface hardening discussion, paragraph beginning There are some applications.

The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "surface_hardness_required") (value "yes"))
  (technical-input (key "core_toughness_required") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "separate_property_requirements") (text "The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.") (rule "MAT-PROPERTY-REQUIREMENTS") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-PROPERTY-REQUIREMENTS
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "surface_hardness_required") (value "yes"))
  (technical-input (key "core_toughness_required") (value "yes"))
  =>
  (assert (hypothesis (code "separate_property_requirements") (text "The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.") (rule "MAT-PROPERTY-REQUIREMENTS") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-SELECTION-EVIDENCE — Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.

File `backend/expert_system/rules/kb1_materials.clp:51–57`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "separate_property_requirements"))
  (technical-input (key "composition") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "mat_selection_evidence") (text "Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.") (rule "MAT-SELECTION-EVIDENCE") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-SELECTION-EVIDENCE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "separate_property_requirements"))
  (technical-input (key "composition") (value "no"))
  =>
  (assert (recommendation (code "mat_selection_evidence") (text "Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.") (rule "MAT-SELECTION-EVIDENCE") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-MARTENSITIC-CONTEXT — A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.

File `backend/expert_system/rules/kb3_heat_treatment.clp:29–34`. Salience 20. Source SCI-006: Introduction; secondary hardening and temper embrittlement discussions.

A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.

Conditions:
```clips
  (investigation (task "thermal"))
  (technical-input (key "martensite_reported") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "martensitic_context") (text "A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.") (rule "HT-MARTENSITIC-CONTEXT") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HT-MARTENSITIC-CONTEXT
  (declare (salience 20))
  (investigation (task "thermal"))
  (technical-input (key "martensite_reported") (value "yes"))
  =>
  (assert (hypothesis (code "martensitic_context") (text "A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.") (rule "HT-MARTENSITIC-CONTEXT") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-TEMPERING-EFFECTS — Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.

File `backend/expert_system/rules/kb3_heat_treatment.clp:40–46`. Salience 20. Source SCI-006: Introduction; secondary hardening and temper embrittlement discussions.

Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.

Conditions:
```clips
  (investigation (task "thermal"))
  (hypothesis (code "martensitic_context"))
  (technical-input (key "tempering_recorded") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "tempering_context") (text "Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.") (rule "HT-TEMPERING-EFFECTS") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HT-TEMPERING-EFFECTS
  (declare (salience 20))
  (investigation (task "thermal"))
  (hypothesis (code "martensitic_context"))
  (technical-input (key "tempering_recorded") (value "yes"))
  =>
  (assert (hypothesis (code "tempering_context") (text "Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.") (rule "HT-TEMPERING-EFFECTS") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-ALLOY-EVIDENCE — Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.

File `backend/expert_system/rules/kb3_heat_treatment.clp:52–58`. Salience 20. Source SCI-006: Introduction; secondary hardening and temper embrittlement discussions.

Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.

Conditions:
```clips
  (investigation (task "thermal"))
  (hypothesis (code "tempering_context"))
  (technical-input (key "alloy_identity_known") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "ht_alloy_evidence") (text "Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.") (rule "HT-ALLOY-EVIDENCE") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HT-ALLOY-EVIDENCE
  (declare (salience 20))
  (investigation (task "thermal"))
  (hypothesis (code "tempering_context"))
  (technical-input (key "alloy_identity_known") (value "no"))
  =>
  (assert (recommendation (code "ht_alloy_evidence") (text "Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.") (rule "HT-ALLOY-EVIDENCE") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## TST-TENSILE-DEFINITION — The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.

File `backend/expert_system/rules/kb4_testing.clp:109–114`. Salience 20. Source SCI-007: Overview p.1; definitions pp.3–4.

The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.

Conditions:
```clips
  (investigation (task "testing"))
  (test-report (parameter "tensile_strength"))
```
Consequences:
```clips
(assert (classification-result (code "tensile_quantity") (text "The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.") (rule "TST-TENSILE-DEFINITION") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule TST-TENSILE-DEFINITION
  (declare (salience 20))
  (investigation (task "testing"))
  (test-report (parameter "tensile_strength"))
  =>
  (assert (classification-result (code "tensile_quantity") (text "The supplied result is a tensile-strength quantity. Check that the report identifies maximum engineering stress and distinguishes it from yield stress or true stress.") (rule "TST-TENSILE-DEFINITION") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-CAST-IRON-CONTEXT — The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.

File `backend/expert_system/rules/kb1_materials.clp:63–70`. Salience 20. Source SCI-009: Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron.

The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "cast_iron_documented") (value "yes"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "cast_iron_context") (rule "MAT-CAST-IRON-CONTEXT") (text "The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-CAST-IRON-CONTEXT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "cast_iron_documented") (value "yes"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "cast_iron_context") (rule "MAT-CAST-IRON-CONTEXT") (text "The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QST-GRAPHITE_FLAKES_REPORTED — Graphite flakes reported in metallography?

File `backend/expert_system/rules/kb1_materials.clp:76–82`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Graphite flakes reported in metallography?

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "unknown"))
```
Consequences:
```clips
(assert (question (code "graphite_flakes_reported") (rule "QST-GRAPHITE_FLAKES_REPORTED") (text "Graphite flakes reported in metallography?") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule QST-GRAPHITE_FLAKES_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_flakes_reported") (rule "QST-GRAPHITE_FLAKES_REPORTED") (text "Graphite flakes reported in metallography?") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QST-GRAPHITE_SPHEROIDS_REPORTED — Graphite spheroids reported in metallography?

File `backend/expert_system/rules/kb1_materials.clp:88–94`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Graphite spheroids reported in metallography?

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "unknown"))
```
Consequences:
```clips
(assert (question (code "graphite_spheroids_reported") (rule "QST-GRAPHITE_SPHEROIDS_REPORTED") (text "Graphite spheroids reported in metallography?") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule QST-GRAPHITE_SPHEROIDS_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_spheroids_reported") (rule "QST-GRAPHITE_SPHEROIDS_REPORTED") (text "Graphite spheroids reported in metallography?") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-GREY_IRON_CANDIDATE — The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.

File `backend/expert_system/rules/kb1_materials.clp:100–107`. Salience 20. Source SCI-009: Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron.

The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "no"))
```
Consequences:
```clips
(assert (hypothesis (code "grey_iron_candidate") (rule "MAT-GREY_IRON_CANDIDATE") (text "The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-GREY_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "no"))
  =>
  (assert (hypothesis (code "grey_iron_candidate") (rule "MAT-GREY_IRON_CANDIDATE") (text "The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-NODULAR_IRON_CANDIDATE — The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.

File `backend/expert_system/rules/kb1_materials.clp:113–120`. Salience 20. Source SCI-009: Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron.

The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  (technical-input (key "graphite_flakes_reported") (value "no"))
```
Consequences:
```clips
(assert (hypothesis (code "nodular_iron_candidate") (rule "MAT-NODULAR_IRON_CANDIDATE") (text "The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-NODULAR_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  (technical-input (key "graphite_flakes_reported") (value "no"))
  =>
  (assert (hypothesis (code "nodular_iron_candidate") (rule "MAT-NODULAR_IRON_CANDIDATE") (text "The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-FLAKE-TOUGHNESS — Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.

File `backend/expert_system/rules/kb1_materials.clp:126–131`. Salience 20. Source SCI-009: Introduction; Grey Cast Iron (Flake Graphite); Spheroidal Graphite Cast Iron.

Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "grey_iron_candidate"))
```
Consequences:
```clips
(assert (recommendation (code "morphology_toughness_limit") (rule "MAT-FLAKE-TOUGHNESS") (text "Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-FLAKE-TOUGHNESS
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "grey_iron_candidate"))
  =>
  (assert (recommendation (code "morphology_toughness_limit") (rule "MAT-FLAKE-TOUGHNESS") (text "Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-MIXED-MORPHOLOGY — Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.

File `backend/expert_system/rules/kb1_materials.clp:137–144`. Salience 20. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.

Conditions:
```clips
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
```
Consequences:
```clips
(assert (recommendation (code "morphology_review") (rule "MAT-MIXED-MORPHOLOGY") (text "Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-MIXED-MORPHOLOGY
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  =>
  (assert (recommendation (code "morphology_review") (rule "MAT-MIXED-MORPHOLOGY") (text "Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## QST-TASK-EVIDENCE — Request task-relevant missing evidence from the reviewed vocabulary.

File `backend/expert_system/rules/questioning.clp:5–15`. Salience 50. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

A shared metarule selects prompts from explicit task facts.

Conditions:
```clips
  (investigation (task ?task))
  (technical-question (task ?task) (key ?key) (text ?text))
  (technical-input (key ?key) (value "unknown"))
  (not (question (code ?key)))
  (not (and (investigation (task "quality")) (comparison)))
  (relevant (key ?key) (reason ?reason) (priority ?priority))
```
Consequences:
```clips
(assert (question (code ?key) (rule "QST-TASK-EVIDENCE") (text ?text)
    (evidence ?key ?reason) (state "insufficient evidence") (priority ?priority))))
```
Actual executable production:
```clips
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
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## STR-GOAL-SEED — Establish the minimal evidence for the selected goal.

File `backend/expert_system/rules/questioning.clp:21–27`. Salience 60. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Establish the minimal evidence for the selected goal.

Conditions:
```clips
 (investigation (task ?t))
 (not (and (investigation (task "indigenous")) (profile-query (term ?term&~"unknown"))))
 (seed (task ?t) (key ?key))
```
Consequences:
```clips
(assert (relevant (key ?key) (reason "Establish the evidence needed for this consultation goal.") (priority 60))))
```
Actual executable production:
```clips
(defrule STR-GOAL-SEED
 (declare (salience 60))
 (investigation (task ?t))
 (not (and (investigation (task "indigenous")) (profile-query (term ?term&~"unknown"))))
 (seed (task ?t) (key ?key))
 =>
 (assert (relevant (key ?key) (reason "Establish the evidence needed for this consultation goal.") (priority 60))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## STR-EVIDENCE-DEPENDENCY — Select an evidence dependency activated by the current report.

File `backend/expert_system/rules/questioning.clp:33–39`. Salience 60. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Select an evidence dependency activated by the current report.

Conditions:
```clips
 (investigation (task ?t))
 (dependency (task ?t) (observed ?o) (value ?v) (needed ?key) (reason ?why))
 (technical-input (key ?o) (value ?v))
```
Consequences:
```clips
(assert (relevant (key ?key) (reason ?why) (priority 75))))
```
Actual executable production:
```clips
(defrule STR-EVIDENCE-DEPENDENCY
 (declare (salience 60))
 (investigation (task ?t))
 (dependency (task ?t) (observed ?o) (value ?v) (needed ?key) (reason ?why))
 (technical-input (key ?o) (value ?v))
 =>
 (assert (relevant (key ?key) (reason ?why) (priority 75))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## STR-INSUFFICIENT-OUTCOME — State the current evidence limitation.

File `backend/expert_system/rules/questioning.clp:45–52`. Salience -100. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

A completed question queue cannot settle unknown technical causes.

Conditions:
```clips
 (investigation)
 (not (hypothesis)) (not (classification-result)) (not (recommendation))
```
Consequences:
```clips
(assert (recommendation (code "evidence_limited") (rule "STR-INSUFFICIENT-OUTCOME")
 (text "The current evidence does not support a substantive interpretation. Review the relevant records or request independent investigation; uncovered knowledge requires reviewed acquisition.")
 (state "insufficient evidence") (priority -100))))
```
Actual executable production:
```clips
(defrule STR-INSUFFICIENT-OUTCOME
 (declare (salience -100))
 (investigation)
 (not (hypothesis)) (not (classification-result)) (not (recommendation))
 =>
 (assert (recommendation (code "evidence_limited") (rule "STR-INSUFFICIENT-OUTCOME")
 (text "The current evidence does not support a substantive interpretation. Review the relevant records or request independent investigation; uncovered knowledge requires reviewed acquisition.")
 (state "insufficient evidence") (priority -100))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-COVER-ABRASION — Retain possible abrasion.

File `backend/expert_system/rules/kb5_surface.clp:71–76`. Salience 0. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Reported surface symptoms can require differentiating evidence.

Conditions:
```clips
 (investigation (task "surface"))
 (technical-input (key "corrosion") (value "yes"))
 (not (hypothesis (code "abrasion_possible")))
```
Consequences:
```clips
(assert (hypothesis (code "abrasion_possible") (rule "SUR-COVER-ABRASION") (text "The alternative abrasion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))
```
Actual executable production:
```clips
(defrule SUR-COVER-ABRASION
 (investigation (task "surface"))
 (technical-input (key "corrosion") (value "yes"))
 (not (hypothesis (code "abrasion_possible")))
 =>
 (assert (hypothesis (code "abrasion_possible") (rule "SUR-COVER-ABRASION") (text "The alternative abrasion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-CONTRADICT-ABRASION — Contradict abrasion using explicit report.

File `backend/expert_system/rules/kb5_surface.clp:82–87`. Salience 0. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Unknown remains distinct from an explicit negative observation.

Conditions:
```clips
 (investigation (task "surface"))
 (hypothesis (code "abrasion_possible"))
 (technical-input (key "abrasion") (value "no"))
```
Consequences:
```clips
(assert (contradicting-evidence (code "abrasion_possible") (rule "SUR-CONTRADICT-ABRASION") (text "The reported absence of abrasion weighs against this explanation within the current observations.") (evidence "abrasion=no") (state "contradicted"))))
```
Actual executable production:
```clips
(defrule SUR-CONTRADICT-ABRASION
 (investigation (task "surface"))
 (hypothesis (code "abrasion_possible"))
 (technical-input (key "abrasion") (value "no"))
 =>
 (assert (contradicting-evidence (code "abrasion_possible") (rule "SUR-CONTRADICT-ABRASION") (text "The reported absence of abrasion weighs against this explanation within the current observations.") (evidence "abrasion=no") (state "contradicted"))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-COVER-CORROSION — Retain possible corrosion.

File `backend/expert_system/rules/kb5_surface.clp:93–98`. Salience 0. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Reported surface symptoms can require differentiating evidence.

Conditions:
```clips
 (investigation (task "surface"))
 (technical-input (key "abrasion") (value "yes"))
 (not (hypothesis (code "corrosion_possible")))
```
Consequences:
```clips
(assert (hypothesis (code "corrosion_possible") (rule "SUR-COVER-CORROSION") (text "The alternative corrosion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))
```
Actual executable production:
```clips
(defrule SUR-COVER-CORROSION
 (investigation (task "surface"))
 (technical-input (key "abrasion") (value "yes"))
 (not (hypothesis (code "corrosion_possible")))
 =>
 (assert (hypothesis (code "corrosion_possible") (rule "SUR-COVER-CORROSION") (text "The alternative corrosion explanation remains possible until the corresponding surface evidence is reviewed.") (state "possible"))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## SUR-CONTRADICT-CORROSION — Contradict corrosion using explicit report.

File `backend/expert_system/rules/kb5_surface.clp:104–109`. Salience 0. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Unknown remains distinct from an explicit negative observation.

Conditions:
```clips
 (investigation (task "surface"))
 (hypothesis (code "corrosion_possible"))
 (technical-input (key "corrosion") (value "no"))
```
Consequences:
```clips
(assert (contradicting-evidence (code "corrosion_possible") (rule "SUR-CONTRADICT-CORROSION") (text "The reported absence of corrosion weighs against this explanation within the current observations.") (evidence "corrosion=no") (state "contradicted"))))
```
Actual executable production:
```clips
(defrule SUR-CONTRADICT-CORROSION
 (investigation (task "surface"))
 (hypothesis (code "corrosion_possible"))
 (technical-input (key "corrosion") (value "no"))
 =>
 (assert (contradicting-evidence (code "corrosion_possible") (rule "SUR-CONTRADICT-CORROSION") (text "The reported absence of corrosion weighs against this explanation within the current observations.") (evidence "corrosion=no") (state "contradicted"))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-TECH-METHOD-UNIT — The declared method and unit are not a supported pair. Identify the method and unit from the original report.

File `backend/expert_system/rules/validation.clp:18–24`. Salience 70. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The declared method and unit are not a supported pair. Identify the method and unit from the original report.

Conditions:
```clips
  (field (key "technical-method") (value ?m&~"missing"))
  (field (key "technical-unit") (value ?u&~"missing"))
  (not (method-unit (method ?m) (unit ?u)))
```
Consequences:
```clips
(assert (validation-finding (code "val-tech-method-unit") (rule "VAL-TECH-METHOD-UNIT") (text "The declared method and unit are not a supported pair. Identify the method and unit from the original report.") (priority 70))))
```
Actual executable production:
```clips
(defrule VAL-TECH-METHOD-UNIT
  (declare (salience 70))
  (field (key "technical-method") (value ?m&~"missing"))
  (field (key "technical-unit") (value ?u&~"missing"))
  (not (method-unit (method ?m) (unit ?u)))
  =>
  (assert (validation-finding (code "val-tech-method-unit") (rule "VAL-TECH-METHOD-UNIT") (text "The declared method and unit are not a supported pair. Identify the method and unit from the original report.") (priority 70))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-TECH-HISTORICAL-SCOPE — A historical observation needs an explicit applicability review before it supports a present engineering claim.

File `backend/expert_system/rules/validation.clp:30–35`. Salience 70. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

A historical observation needs an explicit applicability review before it supports a present engineering claim.

Conditions:
```clips
  (field (key "technical-period") (value "historical"))
  (field (key "domain-module") (value ?m&~"indigenous"))
```
Consequences:
```clips
(assert (validation-finding (code "val-tech-historical-scope") (rule "VAL-TECH-HISTORICAL-SCOPE") (text "A historical observation needs an explicit applicability review before it supports a present engineering claim.") (priority 70))))
```
Actual executable production:
```clips
(defrule VAL-TECH-HISTORICAL-SCOPE
  (declare (salience 70))
  (field (key "technical-period") (value "historical"))
  (field (key "domain-module") (value ?m&~"indigenous"))
  =>
  (assert (validation-finding (code "val-tech-historical-scope") (rule "VAL-TECH-HISTORICAL-SCOPE") (text "A historical observation needs an explicit applicability review before it supports a present engineering claim.") (priority 70))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-TECH-ORIGIN-CLAIM — Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.

File `backend/expert_system/rules/validation.clp:41–46`. Salience 70. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.

Conditions:
```clips
  (field (key "statement") (value ?s))
  (test (or (str-index "uniquely sri lankan" ?s) (str-index "superior" ?s)))
```
Consequences:
```clips
(assert (validation-finding (code "val-tech-origin-claim") (rule "VAL-TECH-ORIGIN-CLAIM") (text "Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.") (priority 70))))
```
Actual executable production:
```clips
(defrule VAL-TECH-ORIGIN-CLAIM
  (declare (salience 70))
  (field (key "statement") (value ?s))
  (test (or (str-index "uniquely sri lankan" ?s) (str-index "superior" ?s)))
  =>
  (assert (validation-finding (code "val-tech-origin-claim") (rule "VAL-TECH-ORIGIN-CLAIM") (text "Provide comparative evidence for superiority or unique origin. These lexical markers trigger human review rather than proving the statement false.") (priority 70))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-DEFORM-001 — Repeated bending may include a permanent change of shape.

File `backend/expert_system/rules/kb6_failure.clp:39–50`. Salience 30. Source SCI-003: 12.4 Elasticity and Plasticity.

Repeated bending may include a permanent change of shape.

Conditions:
```clips
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis
      (code "permanent_set")
      (text "Repeated bending may include a permanent change of shape.")
      (rule "DIA-DEFORM-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))
```
Actual executable production:
```clips
(defrule DIA-DEFORM-001
  (declare (salience 30))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "permanent_set")
      (text "Repeated bending may include a permanent change of shape.")
      (rule "DIA-DEFORM-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-RECOVERY-001 — A temporary change under load is another explanation for apparent bending.

File `backend/expert_system/rules/kb6_failure.clp:56–67`. Salience 30. Source SCI-003: 12.4 Elasticity and Plasticity.

A temporary change under load is another explanation for apparent bending.

Conditions:
```clips
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis
      (code "elastic_response")
      (text "A temporary change under load is another explanation for apparent bending.")
      (rule "DIA-RECOVERY-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))
```
Actual executable production:
```clips
(defrule DIA-RECOVERY-001
  (declare (salience 30))
  (investigation (task "failure"))
  (technical-input (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "elastic_response")
      (text "A temporary change under load is another explanation for apparent bending.")
      (rule "DIA-RECOVERY-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-RUST-001 — Moisture exposure and a reported ferrous material are consistent with rust.

File `backend/expert_system/rules/kb5_surface.clp:52–65`. Salience 30. Source SCI-002: 17.6 Corrosion.

Moisture exposure and a reported ferrous material are consistent with rust.

Conditions:
```clips
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "ferrous") (value "yes"))
  (technical-input (key "moisture") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis
      (code "iron_corrosion")
      (text "Moisture exposure and a reported ferrous material are consistent with rust.")
      (rule "DIA-RUST-001")
      (evidence "corrosion=yes" "ferrous=yes" "moisture=yes")
      (state "possible")
      (priority 30))))
```
Actual executable production:
```clips
(defrule DIA-RUST-001
  (declare (salience 30))
  (investigation (task "surface"))
  (technical-input (key "corrosion") (value "yes"))
  (technical-input (key "ferrous") (value "yes"))
  (technical-input (key "moisture") (value "yes"))
  =>
  (assert (hypothesis
      (code "iron_corrosion")
      (text "Moisture exposure and a reported ferrous material are consistent with rust.")
      (rule "DIA-RUST-001")
      (evidence "corrosion=yes" "ferrous=yes" "moisture=yes")
      (state "possible")
      (priority 30))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-PERMANENT-SET-YES — Reported persistence after unloading is yes.

File `backend/expert_system/rules/kb6_failure.clp:73–84`. Salience 25. Source SCI-003: 12.4 Elasticity and Plasticity.

Reported persistence after unloading is yes.

Conditions:
```clips
  (hypothesis (code "permanent_set"))
  (technical-input (key "persistent") (value "yes"))
```
Consequences:
```clips
(assert (supporting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-PERMANENT-SET-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "supported")
      (priority 25))))
```
Actual executable production:
```clips
(defrule DIA-PERMANENT-SET-YES
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (technical-input (key "persistent") (value "yes"))
  =>
  (assert (supporting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-PERMANENT-SET-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "supported")
      (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-ELASTIC-RESPONSE-YES — Reported persistence after unloading is yes.

File `backend/expert_system/rules/kb6_failure.clp:90–101`. Salience 25. Source SCI-003: 12.4 Elasticity and Plasticity.

Reported persistence after unloading is yes.

Conditions:
```clips
  (hypothesis (code "elastic_response"))
  (technical-input (key "persistent") (value "yes"))
```
Consequences:
```clips
(assert (contradicting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-ELASTIC-RESPONSE-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "contradicted")
      (priority 25))))
```
Actual executable production:
```clips
(defrule DIA-ELASTIC-RESPONSE-YES
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (technical-input (key "persistent") (value "yes"))
  =>
  (assert (contradicting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-ELASTIC-RESPONSE-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "contradicted")
      (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-ELASTIC-RESPONSE-NO — Reported persistence after unloading is no.

File `backend/expert_system/rules/kb6_failure.clp:107–118`. Salience 25. Source SCI-003: 12.4 Elasticity and Plasticity.

Reported persistence after unloading is no.

Conditions:
```clips
  (hypothesis (code "elastic_response"))
  (technical-input (key "persistent") (value "no"))
```
Consequences:
```clips
(assert (supporting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-ELASTIC-RESPONSE-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "supported")
      (priority 25))))
```
Actual executable production:
```clips
(defrule DIA-ELASTIC-RESPONSE-NO
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (technical-input (key "persistent") (value "no"))
  =>
  (assert (supporting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-ELASTIC-RESPONSE-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "supported")
      (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-PERMANENT-SET-NO — Reported persistence after unloading is no.

File `backend/expert_system/rules/kb6_failure.clp:124–135`. Salience 25. Source SCI-003: 12.4 Elasticity and Plasticity.

Reported persistence after unloading is no.

Conditions:
```clips
  (hypothesis (code "permanent_set"))
  (technical-input (key "persistent") (value "no"))
```
Consequences:
```clips
(assert (contradicting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-PERMANENT-SET-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "contradicted")
      (priority 25))))
```
Actual executable production:
```clips
(defrule DIA-PERMANENT-SET-NO
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (technical-input (key "persistent") (value "no"))
  =>
  (assert (contradicting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-PERMANENT-SET-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "contradicted")
      (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-CONFIDENCE — Replace unsupported certainty with a qualitative claim.

File `backend/expert_system/rules/validation.clp:52–62`. Salience 65. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Replace unsupported certainty with a qualitative claim.

Conditions:
```clips
  (field (key "confidence-claim") (value "unsupported"))
```
Consequences:
```clips
(assert (validation-finding
      (code "confidence")
      (text "Replace unsupported certainty with a qualitative claim.")
      (rule "VAL-CONFIDENCE")
      (evidence "confidence=unsupported")
      (state "insufficient evidence")
      (priority 65))))
```
Actual executable production:
```clips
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
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-SOURCE — Provide an eligible source for this evidence scope.

File `backend/expert_system/rules/validation.clp:68–80`. Salience 65. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Provide an eligible source for this evidence scope.

Conditions:
```clips
  (knowledge-candidate (scope ?s))
  (field (key "citation") (value ?id))
  (not (eligible-source (scope ?s) (id ?id)))
```
Consequences:
```clips
(assert (validation-finding
      (code "source")
      (text "Provide an eligible source for this evidence scope.")
      (rule "VAL-SOURCE")
      (evidence ?id ?s)
      (state "insufficient evidence")
      (priority 65))))
```
Actual executable production:
```clips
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
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-TERMINOLOGY — Define the vague descriptor using observable evidence.

File `backend/expert_system/rules/validation.clp:86–97`. Salience 65. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Define the vague descriptor using observable evidence.

Conditions:
```clips
  (field (key "descriptor") (value ?d))
  (vague-term (term ?d))
```
Consequences:
```clips
(assert (validation-finding
      (code "terminology")
      (text "Define the vague descriptor using observable evidence.")
      (rule "VAL-TERMINOLOGY")
      (evidence ?d)
      (state "insufficient evidence")
      (priority 65))))
```
Actual executable production:
```clips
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
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## EXP-EVIDENCE-001 — The hypothesis was generated from the listed observations.

File `backend/expert_system/rules/explanation.clp:5–16`. Salience -5. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

The hypothesis was generated from the listed observations.

Conditions:
```clips
  (hypothesis (code ?h) (rule ?r) (evidence $?e))
  (rule-provenance (rule ?r) (source ?s))
```
Consequences:
```clips
(assert (explanation-event
      (code "hypothesis_basis")
      (text "The hypothesis was generated from the listed observations.")
      (rule "EXP-EVIDENCE-001")
      (evidence ?h ?r ?s ?e)
      (state "insufficient evidence")
      (priority -5))))
```
Actual executable production:
```clips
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
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-ABSOLUTE-CLAIM — What evidence supports the absolute claim? Rephrase the statement within the observations available.

File `backend/expert_system/rules/validation.clp:103–113`. Salience 65. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

What evidence supports the absolute claim? Rephrase the statement within the observations available.

Conditions:
```clips
  (field (key "statement") (value ?claim))
  (test (or (str-index "100%" ?claim) (str-index "guaranteed" ?claim)))
```
Consequences:
```clips
(assert (validation-finding
      (code "absolute_claim")
      (text "What evidence supports the absolute claim? Rephrase the statement within the observations available.")
      (rule "VAL-ABSOLUTE-CLAIM")
      (evidence "statement")
      (priority 65))))
```
Actual executable production:
```clips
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
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-MAMMOTY — Interpret udalu as mammoty within the cited vocabulary.

File `backend/expert_system/rules/kb2_indigenous.clp:84–92`. Salience 20. Source SL-005: Chapter XI, paragraph beginning “The chief work of ordinary smiths”.

Interpret udalu as mammoty within the cited vocabulary.

Conditions:
```clips
  (profile-query (term "udalu"))
  (passage (id "INDIGENOUS-006") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "mammoty") (rule "HIS-MAMMOTY")
    (text ?passage)
    (evidence "term=udalu" "INDIGENOUS-006") (state "supported") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-MAMMOTY
  (declare (salience 20))
  (profile-query (term "udalu"))
  (passage (id "INDIGENOUS-006") (statement ?passage))
  =>
  (assert (hypothesis
    (code "mammoty") (rule "HIS-MAMMOTY")
    (text ?passage)
    (evidence "term=udalu" "INDIGENOUS-006") (state "supported") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-SICKLE — Interpret de-keti as sickle within the cited vocabulary.

File `backend/expert_system/rules/kb2_indigenous.clp:98–106`. Salience 20. Source SL-005: XI, c22.35.

Interpret de-keti as sickle within the cited vocabulary.

Conditions:
```clips
  (profile-query (term "de-keti"))
  (passage (id "INDIGENOUS-007") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "sickle") (rule "HIS-SICKLE")
    (text ?passage)
    (evidence "term=de-keti" "INDIGENOUS-007") (state "supported") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-SICKLE
  (declare (salience 20))
  (profile-query (term "de-keti"))
  (passage (id "INDIGENOUS-007") (statement ?passage))
  =>
  (assert (hypothesis
    (code "sickle") (rule "HIS-SICKLE")
    (text ?passage)
    (evidence "term=de-keti" "INDIGENOUS-007") (state "supported") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-BORING-INSTRUMENT — Interpret gal-torapanaya as boring instrument within the cited vocabulary.

File `backend/expert_system/rules/kb2_indigenous.clp:112–120`. Salience 20. Source SL-005: XI, c22.30, figure 91.

Interpret gal-torapanaya as boring instrument within the cited vocabulary.

Conditions:
```clips
  (profile-query (term "gal-torapanaya"))
  (passage (id "INDIGENOUS-009") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "boring_instrument") (rule "HIS-BORING-INSTRUMENT")
    (text ?passage)
    (evidence "term=gal-torapanaya" "INDIGENOUS-009") (state "supported") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-BORING-INSTRUMENT
  (declare (salience 20))
  (profile-query (term "gal-torapanaya"))
  (passage (id "INDIGENOUS-009") (statement ?passage))
  =>
  (assert (hypothesis
    (code "boring_instrument") (rule "HIS-BORING-INSTRUMENT")
    (text ?passage)
    (evidence "term=gal-torapanaya" "INDIGENOUS-009") (state "supported") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-FOUNDRY-WORKER — Interpret lokuru as foundry worker within the cited vocabulary.

File `backend/expert_system/rules/kb2_indigenous.clp:126–134`. Salience 20. Source SL-006: Opening paragraph.

Interpret lokuru as foundry worker within the cited vocabulary.

Conditions:
```clips
  (profile-query (term "lokuru"))
  (passage (id "INDIGENOUS-005") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "foundry_worker") (rule "HIS-FOUNDRY-WORKER")
    (text ?passage)
    (evidence "term=lokuru" "INDIGENOUS-005") (state "supported") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-FOUNDRY-WORKER
  (declare (salience 20))
  (profile-query (term "lokuru"))
  (passage (id "INDIGENOUS-005") (statement ?passage))
  =>
  (assert (hypothesis
    (code "foundry_worker") (rule "HIS-FOUNDRY-WORKER")
    (text ?passage)
    (evidence "term=lokuru" "INDIGENOUS-005") (state "supported") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-ORE — Interpret yapas as ore within the cited vocabulary.

File `backend/expert_system/rules/kb2_indigenous.clp:140–148`. Salience 20. Source SL-001: Appendix A, yapas.

Interpret yapas as ore within the cited vocabulary.

Conditions:
```clips
  (profile-query (term "yapas"))
  (passage (id "INDIGENOUS-003") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "ore") (rule "HIS-ORE")
    (text ?passage)
    (evidence "term=yapas" "INDIGENOUS-003") (state "supported") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-ORE
  (declare (salience 20))
  (profile-query (term "yapas"))
  (passage (id "INDIGENOUS-003") (statement ?passage))
  =>
  (assert (hypothesis
    (code "ore") (rule "HIS-ORE")
    (text ?passage)
    (evidence "term=yapas" "INDIGENOUS-003") (state "supported") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-SLAG — Interpret yabora as slag within the cited vocabulary.

File `backend/expert_system/rules/kb2_indigenous.clp:154–162`. Salience 20. Source SL-001: Appendix A, yabora.

Interpret yabora as slag within the cited vocabulary.

Conditions:
```clips
  (profile-query (term "yabora"))
  (passage (id "INDIGENOUS-004") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "slag") (rule "HIS-SLAG")
    (text ?passage)
    (evidence "term=yabora" "INDIGENOUS-004") (state "supported") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-SLAG
  (declare (salience 20))
  (profile-query (term "yabora"))
  (passage (id "INDIGENOUS-004") (statement ?passage))
  =>
  (assert (hypothesis
    (code "slag") (rule "HIS-SLAG")
    (text ?passage)
    (evidence "term=yabora" "INDIGENOUS-004") (state "supported") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-ASK-CROP — Which crop is associated with the implement in the collection record?

File `backend/expert_system/rules/kb2_indigenous.clp:168–176`. Salience 35. Source SYS-001: KO14 elicitation and assessment policy.

Which crop is associated with the implement in the collection record?

Conditions:
```clips
  (hypothesis (code "sickle"))
  (profile-query (crop "unknown"))
```
Consequences:
```clips
(assert (question
    (code "crop") (rule "HIS-ASK-CROP")
    (text "Which crop is associated with the implement in the collection record?")
    (evidence "HIS-SICKLE" "crop=unknown") (state "possible") (priority 35))))
```
Actual executable production:
```clips
(defrule HIS-ASK-CROP
  (declare (salience 35))
  (hypothesis (code "sickle"))
  (profile-query (crop "unknown"))
  =>
  (assert (question
    (code "crop") (rule "HIS-ASK-CROP")
    (text "Which crop is associated with the implement in the collection record?")
    (evidence "HIS-SICKLE" "crop=unknown") (state "possible") (priority 35))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-ASK-SIZE — Does the collection record describe the smaller form?

File `backend/expert_system/rules/kb2_indigenous.clp:182–190`. Salience 35. Source SYS-001: KO14 elicitation and assessment policy.

Does the collection record describe the smaller form?

Conditions:
```clips
  (hypothesis (code "sickle"))
  (profile-query (size "unknown"))
```
Consequences:
```clips
(assert (question
    (code "size") (rule "HIS-ASK-SIZE")
    (text "Does the collection record describe the smaller form?")
    (evidence "HIS-SICKLE" "size=unknown") (state "possible") (priority 35))))
```
Actual executable production:
```clips
(defrule HIS-ASK-SIZE
  (declare (salience 35))
  (hypothesis (code "sickle"))
  (profile-query (size "unknown"))
  =>
  (assert (question
    (code "size") (rule "HIS-ASK-SIZE")
    (text "Does the collection record describe the smaller form?")
    (evidence "HIS-SICKLE" "size=unknown") (state "possible") (priority 35))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-KURAKKAN-FORM — The recorded use and relative size fit the historical kurakkan-reaping form.

File `backend/expert_system/rules/kb2_indigenous.clp:196–205`. Salience 20. Source SL-005: XI, c22.36, plate XLV items 13–14.

The recorded use and relative size fit the historical kurakkan-reaping form.

Conditions:
```clips
  (hypothesis (code "sickle"))
  (profile-query (crop "kurakkan") (size "smaller"))
  (passage (id "INDIGENOUS-008") (statement ?passage))
```
Consequences:
```clips
(assert (hypothesis
    (code "kurakkan_form") (rule "HIS-KURAKKAN-FORM")
    (text "The recorded use and relative size fit the historical kurakkan-reaping form.")
    (evidence "HIS-SICKLE" "crop=kurakkan" "size=smaller" "INDIGENOUS-008") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-KURAKKAN-FORM
  (declare (salience 20))
  (hypothesis (code "sickle"))
  (profile-query (crop "kurakkan") (size "smaller"))
  (passage (id "INDIGENOUS-008") (statement ?passage))
  =>
  (assert (hypothesis
    (code "kurakkan_form") (rule "HIS-KURAKKAN-FORM")
    (text "The recorded use and relative size fit the historical kurakkan-reaping form.")
    (evidence "HIS-SICKLE" "crop=kurakkan" "size=smaller" "INDIGENOUS-008") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HIS-COLLECTION-MATERIAL — A shared collection is insufficient to assign a crucible-steel identity to its tools.

File `backend/expert_system/rules/kb2_indigenous.clp:211–219`. Salience 20. Source SL-004: p. 41, Discussion of the tools.

A shared collection is insufficient to assign a crucible-steel identity to its tools.

Conditions:
```clips
  (profile-query (term "siyadoris collection"))
  (passage (id "HISTORICAL-007") (statement ?passage))
```
Consequences:
```clips
(assert (recommendation
    (code "collection_material") (rule "HIS-COLLECTION-MATERIAL")
    (text "A shared collection is insufficient to assign a crucible-steel identity to its tools.")
    (evidence "term=siyadoris collection" "HISTORICAL-007") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule HIS-COLLECTION-MATERIAL
  (declare (salience 20))
  (profile-query (term "siyadoris collection"))
  (passage (id "HISTORICAL-007") (statement ?passage))
  =>
  (assert (recommendation
    (code "collection_material") (rule "HIS-COLLECTION-MATERIAL")
    (text "A shared collection is insufficient to assign a crucible-steel identity to its tools.")
    (evidence "term=siyadoris collection" "HISTORICAL-007") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## DIA-PLASTIC-BEHAVIOUR — The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.

File `backend/expert_system/rules/kb6_failure.clp:141–148`. Salience 20. Source SCI-003: 12.4 Elasticity and Plasticity.

The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.

Conditions:
```clips
  (supporting-evidence (code "permanent_set") (rule ?basis))
```
Consequences:
```clips
(assert (hypothesis
    (code "plastic_behaviour") (rule "DIA-PLASTIC-BEHAVIOUR")
    (text "The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.")
    (evidence ?basis "deformation=yes" "persistent=yes") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule DIA-PLASTIC-BEHAVIOUR
  (declare (salience 20))
  (supporting-evidence (code "permanent_set") (rule ?basis))
  =>
  (assert (hypothesis
    (code "plastic_behaviour") (rule "DIA-PLASTIC-BEHAVIOUR")
    (text "The reported residual shape is consistent with plastic deformation. The load and material cause remain unresolved.")
    (evidence ?basis "deformation=yes" "persistent=yes") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## ACQ-SAME-DIFFERENTIATOR — Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.

File `backend/expert_system/rules/acquisition.clp:19–26`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.

Conditions:
```clips
  (field (key "same_differentiator") (value "present"))
```
Consequences:
```clips
(assert (validation-finding
    (code "same_differentiator") (rule "ACQ-SAME-DIFFERENTIATOR")
    (text "Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.")
    (evidence "same_differentiator") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule ACQ-SAME-DIFFERENTIATOR
  (declare (salience 20))
  (field (key "same_differentiator") (value "present"))
  =>
  (assert (validation-finding
    (code "same_differentiator") (rule "ACQ-SAME-DIFFERENTIATOR")
    (text "Describe an observation that could distinguish the alternatives; the two supplied descriptions are identical.")
    (evidence "same_differentiator") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## ACQ-CAUSAL-WORDING — Supply independent evidence for the causal attribution or qualify the statement.

File `backend/expert_system/rules/acquisition.clp:32–39`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

Supply independent evidence for the causal attribution or qualify the statement.

Conditions:
```clips
  (field (key "causal_wording") (value "present"))
```
Consequences:
```clips
(assert (validation-finding
    (code "causal_wording") (rule "ACQ-CAUSAL-WORDING")
    (text "Supply independent evidence for the causal attribution or qualify the statement.")
    (evidence "causal_wording") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule ACQ-CAUSAL-WORDING
  (declare (salience 20))
  (field (key "causal_wording") (value "present"))
  =>
  (assert (validation-finding
    (code "causal_wording") (rule "ACQ-CAUSAL-WORDING")
    (text "Supply independent evidence for the causal attribution or qualify the statement.")
    (evidence "causal_wording") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## ACQ-NARRATIVE-EXCEPTION — Translate the stated exception into an observable unless predicate or narrow the proposed rule.

File `backend/expert_system/rules/acquisition.clp:45–52`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

Translate the stated exception into an observable unless predicate or narrow the proposed rule.

Conditions:
```clips
  (field (key "narrative_exception") (value "present"))
```
Consequences:
```clips
(assert (validation-finding
    (code "narrative_exception") (rule "ACQ-NARRATIVE-EXCEPTION")
    (text "Translate the stated exception into an observable unless predicate or narrow the proposed rule.")
    (evidence "narrative_exception") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule ACQ-NARRATIVE-EXCEPTION
  (declare (salience 20))
  (field (key "narrative_exception") (value "present"))
  =>
  (assert (validation-finding
    (code "narrative_exception") (rule "ACQ-NARRATIVE-EXCEPTION")
    (text "Translate the stated exception into an observable unless predicate or narrow the proposed rule.")
    (evidence "narrative_exception") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-DUPLICATE — The explicit conditions, exceptions and action duplicate an active production.

File `backend/expert_system/rules/validation.clp:119–126`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

The explicit conditions, exceptions and action duplicate an active production.

Conditions:
```clips
  (relationship (extent "equal") (spelling "same") (proposed ?a) (existing ?a) (other ?id))
```
Consequences:
```clips
(assert (validation-finding
    (code "duplicate") (rule "VAL-DUPLICATE")
    (text "The explicit conditions, exceptions and action duplicate an active production.")
    (evidence ?id) (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule VAL-DUPLICATE
  (declare (salience 20))
  (relationship (extent "equal") (spelling "same") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "duplicate") (rule "VAL-DUPLICATE")
    (text "The explicit conditions, exceptions and action duplicate an active production.")
    (evidence ?id) (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-EQUIVALENT — Different predicate encodings express the same requirement and action.

File `backend/expert_system/rules/validation.clp:132–139`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

Different predicate encodings express the same requirement and action.

Conditions:
```clips
  (relationship (extent "equal") (spelling "different") (proposed ?a) (existing ?a) (other ?id))
```
Consequences:
```clips
(assert (validation-finding
    (code "equivalent") (rule "VAL-EQUIVALENT")
    (text "Different predicate encodings express the same requirement and action.")
    (evidence ?id) (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule VAL-EQUIVALENT
  (declare (salience 20))
  (relationship (extent "equal") (spelling "different") (proposed ?a) (existing ?a) (other ?id))
  =>
  (assert (validation-finding
    (code "equivalent") (rule "VAL-EQUIVALENT")
    (text "Different predicate encodings express the same requirement and action.")
    (evidence ?id) (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-COMPATIBLE — The same evidence can support these complementary requests. Review their combined usefulness.

File `backend/expert_system/rules/validation.clp:145–153`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

The same evidence can support these complementary requests. Review their combined usefulness.

Conditions:
```clips
  (relationship (extent "equal") (proposed ?a) (existing ?b&~?a) (other ?id))
  (test (not (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented")))))
```
Consequences:
```clips
(assert (explanation-event
    (code "compatible") (rule "VAL-COMPATIBLE")
    (text "The same evidence can support these complementary requests. Review their combined usefulness.")
    (evidence ?id) (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule VAL-COMPATIBLE
  (declare (salience 20))
  (relationship (extent "equal") (proposed ?a) (existing ?b&~?a) (other ?id))
  (test (not (or (and (eq ?a "identity_documented") (eq ?b "identity_unresolved")) (and (eq ?a "identity_unresolved") (eq ?b "identity_documented")))))
  =>
  (assert (explanation-event
    (code "compatible") (rule "VAL-COMPATIBLE")
    (text "The same evidence can support these complementary requests. Review their combined usefulness.")
    (evidence ?id) (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-OVERLAP — Both productions can match some cases. Inspect the shared conditions.

File `backend/expert_system/rules/validation.clp:159–166`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

Both productions can match some cases. Inspect the shared conditions.

Conditions:
```clips
  (relationship (extent "intersection") (other ?id))
```
Consequences:
```clips
(assert (explanation-event
    (code "overlap") (rule "VAL-OVERLAP")
    (text "Both productions can match some cases. Inspect the shared conditions.")
    (evidence ?id) (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule VAL-OVERLAP
  (declare (salience 20))
  (relationship (extent "intersection") (other ?id))
  =>
  (assert (explanation-event
    (code "overlap") (rule "VAL-OVERLAP")
    (text "Both productions can match some cases. Inspect the shared conditions.")
    (evidence ?id) (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-SUBSUMPTION — One predicate set contains the other. Check whether the narrower rule adds information.

File `backend/expert_system/rules/validation.clp:172–179`. Salience 20. Source SYS-001: KO14 elicitation and assessment policy.

One predicate set contains the other. Check whether the narrower rule adds information.

Conditions:
```clips
  (relationship (extent ?e&"narrower"|"broader") (other ?id))
```
Consequences:
```clips
(assert (explanation-event
    (code "subsumption") (rule "VAL-SUBSUMPTION")
    (text "One predicate set contains the other. Check whether the narrower rule adds information.")
    (evidence ?id) (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule VAL-SUBSUMPTION
  (declare (salience 20))
  (relationship (extent ?e&"narrower"|"broader") (other ?id))
  =>
  (assert (explanation-event
    (code "subsumption") (rule "VAL-SUBSUMPTION")
    (text "One predicate set contains the other. Check whether the narrower rule adds information.")
    (evidence ?id) (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## VAL-PASSAGE-MISMATCH — Cite the approved passage or register the other passage for separate review.

File `backend/expert_system/rules/validation.clp:185–190`. Salience 70. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

Cite the approved passage or register the other passage for separate review.

Conditions:
```clips
  (field (key "passage_mismatch") (value "present"))
```
Consequences:
```clips
(assert (validation-finding (code "passage_mismatch") (text "Cite the approved passage or register the other passage for separate review.")
    (rule "VAL-PASSAGE-MISMATCH") (evidence "passage_mismatch") (priority 70))))
```
Actual executable production:
```clips
(defrule VAL-PASSAGE-MISMATCH
  (declare (salience 70))
  (field (key "passage_mismatch") (value "present"))
  =>
  (assert (validation-finding (code "passage_mismatch") (text "Cite the approved passage or register the other passage for separate review.")
    (rule "VAL-PASSAGE-MISMATCH") (evidence "passage_mismatch") (priority 70))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## FUN-UDALU-GAANAWA — The source records this expression for a weeding activity.

File `backend/expert_system/rules/kb2_indigenous.clp:225–232`. Salience 25. Source SL-007: p. 87, field activities list.

The source records this expression for a weeding activity.

Conditions:
```clips
  (profile-query (term "udalu gaanawa"))
  (passage (id "INDIGENOUS-014"))
```
Consequences:
```clips
(assert (classification-result (code "weeding_task") (rule "FUN-UDALU-GAANAWA")
    (text "The source records this expression for a weeding activity.")
    (evidence "term=udalu gaanawa" "INDIGENOUS-014") (state "supported") (priority 25))))
```
Actual executable production:
```clips
(defrule FUN-UDALU-GAANAWA
  (declare (salience 25))
  (profile-query (term "udalu gaanawa"))
  (passage (id "INDIGENOUS-014"))
  =>
  (assert (classification-result (code "weeding_task") (rule "FUN-UDALU-GAANAWA")
    (text "The source records this expression for a weeding activity.")
    (evidence "term=udalu gaanawa" "INDIGENOUS-014") (state "supported") (priority 25))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## ACQ-REQUIRED-FIELD — Request a missing general or module-specific knowledge field.

File `backend/expert_system/rules/acquisition.clp:6–13`. Salience 45. Source SYS-001: docs/INFERENCE_ENGINE.md — elicitation, differentiation and review policy.

A single data-driven CLIPS metarule checks required-field facts against the selected module and missing candidate fields.

Conditions:
```clips
 (knowledge-candidate)
 (field (key "domain-module") (value ?module))
 (required-field (module ?m&:(or (eq ?m "*") (eq ?m ?module))) (key ?key) (code ?code) (question ?question))
 (field (key ?key) (value "missing"))
```
Consequences:
```clips
(assert (validation-finding (code ?code) (text ?question) (rule "ACQ-REQUIRED-FIELD") (evidence ?key) (priority 45))))
```
Actual executable production:
```clips
(defrule ACQ-REQUIRED-FIELD
 (declare (salience 45))
 (knowledge-candidate)
 (field (key "domain-module") (value ?module))
 (required-field (module ?m&:(or (eq ?m "*") (eq ?m ?module))) (key ?key) (code ?code) (question ?question))
 (field (key ?key) (value "missing"))
 =>
 (assert (validation-finding (code ?code) (text ?question) (rule "ACQ-REQUIRED-FIELD") (evidence ?key) (priority 45))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-SPARK-HIGH-CARBON — Magnetic attraction with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate without certifying a grade.

File `backend/expert_system/rules/kb1_materials.clp:150–156`. Salience 20. Source RES-WORKSHOP-01: Magnetic attraction, file-bite hardness, spark-stream bursts, and case-hardening caveats.

Strong magnetism with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate. Alloying elements can alter spark appearance; laboratory composition is needed to confirm a grade.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "magnetic_attraction") (value "yes"))
  (technical-input (key "spark_dense_bursts") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "high_carbon_candidate") (rule "MAT-SPARK-HIGH-CARBON") (text "Strong magnetism with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate. Alloying elements can alter spark appearance; laboratory composition is needed to confirm a grade.") (evidence "magnetic_attraction=yes" "spark_dense_bursts=yes") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-SPARK-HIGH-CARBON
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "magnetic_attraction") (value "yes"))
  (technical-input (key "spark_dense_bursts") (value "yes"))
  =>
  (assert (hypothesis (code "high_carbon_candidate") (rule "MAT-SPARK-HIGH-CARBON") (text "Strong magnetism with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate. Alloying elements can alter spark appearance; laboratory composition is needed to confirm a grade.") (evidence "magnetic_attraction=yes" "spark_dense_bursts=yes") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-NONMAGNETIC-CAUTION — Absence of magnetic attraction rules out ordinary carbon steel and cast iron, pointing toward non-ferrous metals or austenitic stainless steel.

File `backend/expert_system/rules/kb1_materials.clp:162–167`. Salience 20. Source RES-WORKSHOP-01: Magnetic attraction, file-bite hardness, spark-stream bursts, and case-hardening caveats.

Lack of magnetic attraction points toward non-ferrous metals (such as aluminium or copper alloys) or austenitic stainless steel (304/316) rather than ordinary carbon steel or cast iron.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "magnetic_attraction") (value "no"))
```
Consequences:
```clips
(assert (hypothesis (code "nonmagnetic_or_austenitic") (rule "MAT-NONMAGNETIC-CAUTION") (text "Lack of magnetic attraction points toward non-ferrous metals (such as aluminium or copper alloys) or austenitic stainless steel (304/316) rather than ordinary carbon steel or cast iron.") (evidence "magnetic_attraction=no") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-NONMAGNETIC-CAUTION
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "magnetic_attraction") (value "no"))
  =>
  (assert (hypothesis (code "nonmagnetic_or_austenitic") (rule "MAT-NONMAGNETIC-CAUTION") (text "Lack of magnetic attraction points toward non-ferrous metals (such as aluminium or copper alloys) or austenitic stainless steel (304/316) rather than ordinary carbon steel or cast iron.") (evidence "magnetic_attraction=no") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-FILE-SKIN-CAUTION — A file skating on the surface without composition records can indicate through-hardened tool steel, chilled cast iron, or a case-hardened skin.

File `backend/expert_system/rules/kb1_materials.clp:173–179`. Salience 15. Source RES-WORKSHOP-01: Magnetic attraction, file-bite hardness, spark-stream bursts, and case-hardening caveats.

A file sliding off the surface shows high surface hardness, which may be through-hardened steel, chilled cast iron, or only a thin case-hardened skin over a softer core.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "file_skates") (value "yes"))
  (technical-input (key "composition") (value "no"))
```
Consequences:
```clips
(assert (recommendation (code "surface_hardening_caution") (rule "MAT-FILE-SKIN-CAUTION") (text "A file sliding off the surface shows high surface hardness, which may be through-hardened steel, chilled cast iron, or only a thin case-hardened skin over a softer core.") (evidence "file_skates=yes" "composition=no") (state "possible") (priority 15))))
```
Actual executable production:
```clips
(defrule MAT-FILE-SKIN-CAUTION
  (declare (salience 15))
  (investigation (task "materials"))
  (technical-input (key "file_skates") (value "yes"))
  (technical-input (key "composition") (value "no"))
  =>
  (assert (recommendation (code "surface_hardening_caution") (rule "MAT-FILE-SKIN-CAUTION") (text "A file sliding off the surface shows high surface hardness, which may be through-hardened steel, chilled cast iron, or only a thin case-hardened skin over a softer core.") (evidence "file_skates=yes" "composition=no") (state "possible") (priority 15))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## MAT-RECYCLED-LEAF-SPRING — Salvaged automotive leaf springs suggest a medium-carbon spring-steel candidate while warning about prior fatigue cracks and unverified chemistry.

File `backend/expert_system/rules/kb1_materials.clp:185–190`. Salience 20. Source RES-KOTMALE-01: Kotmale kammala, Achari / Navandanna craft roles, and salvaged spring-steel agricultural blades.

Salvaged automotive leaf springs are typically medium-carbon alloy spring steels suited for hardenable agricultural edges, though salvaged parts can carry prior fatigue micro-cracks and unverified chemistry.

Conditions:
```clips
  (investigation (task "materials"))
  (technical-input (key "recycled_leaf_spring") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "spring_steel_candidate") (rule "MAT-RECYCLED-LEAF-SPRING") (text "Salvaged automotive leaf springs are typically medium-carbon alloy spring steels suited for hardenable agricultural edges, though salvaged parts can carry prior fatigue micro-cracks and unverified chemistry.") (evidence "recycled_leaf_spring=yes") (state "possible") (priority 20))))
```
Actual executable production:
```clips
(defrule MAT-RECYCLED-LEAF-SPRING
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "recycled_leaf_spring") (value "yes"))
  =>
  (assert (hypothesis (code "spring_steel_candidate") (rule "MAT-RECYCLED-LEAF-SPRING") (text "Salvaged automotive leaf springs are typically medium-carbon alloy spring steels suited for hardenable agricultural edges, though salvaged parts can carry prior fatigue micro-cracks and unverified chemistry.") (evidence "recycled_leaf_spring=yes") (state "possible") (priority 20))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-QUENCH-MEDIA-CONTEXT — Explain the cooling physics and practical limitations of coconut or vegetable oil quenching compared to water.

File `backend/expert_system/rules/kb3_heat_treatment.clp:64–69`. Salience 18. Source RES-QUENCH-OIL-01: Stage A/B/C cooling, oil vs water distortion, and thermal oxidation limits.

Vegetable oils such as coconut oil cool hot steel more moderately than water, reducing thermal shock and quench cracking while still hardening medium-carbon steels; however, high viscosity when cool, smoke, and oxidation limit repeatability.

Conditions:
```clips
  (or (investigation (task "thermal")) (investigation (task "indigenous")))
  (technical-input (key "oil_claim") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "oil_vs_water_cooling_physics") (text "Vegetable oils such as coconut oil cool hot steel more moderately than water, reducing thermal shock and quench cracking while still hardening medium-carbon steels; however, high viscosity when cool, smoke, and oxidation limit repeatability.") (rule "HT-QUENCH-MEDIA-CONTEXT") (evidence "oil_claim=yes") (state "possible") (priority 18))))
```
Actual executable production:
```clips
(defrule HT-QUENCH-MEDIA-CONTEXT
  (declare (salience 18))
  (or (investigation (task "thermal")) (investigation (task "indigenous")))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (hypothesis (code "oil_vs_water_cooling_physics") (text "Vegetable oils such as coconut oil cool hot steel more moderately than water, reducing thermal shock and quench cracking while still hardening medium-carbon steels; however, high viscosity when cool, smoke, and oxidation limit repeatability.") (rule "HT-QUENCH-MEDIA-CONTEXT") (evidence "oil_claim=yes") (state "possible") (priority 18))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## HT-ANNEAL-NORMALIZE-CONTEXT — Distinguish slow-cooled annealing (softening) from still-air normalizing (grain refinement) when thermal history is reported.

File `backend/expert_system/rules/kb3_heat_treatment.clp:75–81`. Salience 18. Source SCI-008: Surface hardening discussion, paragraph beginning There are some applications.

Annealing (very slow cooling) softens steel and relieves forging stress for filing or drilling, whereas normalizing (still-air cooling) refines coarse forging grains before final hardening.

Conditions:
```clips
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "annealed_or_normalized") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis (code "anneal_normalize_distinction") (text "Annealing (very slow cooling) softens steel and relieves forging stress for filing or drilling, whereas normalizing (still-air cooling) refines coarse forging grains before final hardening.") (rule "HT-ANNEAL-NORMALIZE-CONTEXT") (evidence "thermal_history=yes" "annealed_or_normalized=yes") (state "possible") (priority 18))))
```
Actual executable production:
```clips
(defrule HT-ANNEAL-NORMALIZE-CONTEXT
  (declare (salience 18))
  (investigation (task "thermal"))
  (technical-input (key "thermal_history") (value "yes"))
  (technical-input (key "annealed_or_normalized") (value "yes"))
  =>
  (assert (hypothesis (code "anneal_normalize_distinction") (text "Annealing (very slow cooling) softens steel and relieves forging stress for filing or drilling, whereas normalizing (still-air cooling) refines coarse forging grains before final hardening.") (rule "HT-ANNEAL-NORMALIZE-CONTEXT") (evidence "thermal_history=yes" "annealed_or_normalized=yes") (state "possible") (priority 18))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires

## FAIL-QUENCH-RESIDUAL-STRESS — Cracks reported alongside forging or heat-treatment records may reflect thermal gradients and residual stress across thick-to-thin sections.

File `backend/expert_system/rules/kb6_failure.clp:154–163`. Salience 18. Source SCI-008: Surface hardening discussion, paragraph beginning There are some applications.

Cracks appearing after forging or quenching can arise from thermal gradients, martensite volume expansion, and residual stress across thick-to-thin transitions.

Conditions:
```clips
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  (technical-input (key "process_records") (value "yes"))
```
Consequences:
```clips
(assert (hypothesis
    (code "thermal_residual_stress_candidate") (rule "FAIL-QUENCH-RESIDUAL-STRESS")
    (text "Cracks appearing after forging or quenching can arise from thermal gradients, martensite volume expansion, and residual stress across thick-to-thin transitions. Fractography or metallography is needed to distinguish quench cracking from service fatigue.")
    (evidence "crack=yes" "process_records=yes") (state "possible") (priority 18))))
```
Actual executable production:
```clips
(defrule FAIL-QUENCH-RESIDUAL-STRESS
  (declare (salience 18))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  (technical-input (key "process_records") (value "yes"))
  =>
  (assert (hypothesis
    (code "thermal_residual_stress_candidate") (rule "FAIL-QUENCH-RESIDUAL-STRESS")
    (text "Cracks appearing after forging or quenching can arise from thermal gradients, martensite volume expansion, and residual stress across thick-to-thin transitions. Fractography or metallography is needed to distinguish quench cracking from service fatigue.")
    (evidence "crack=yes" "process_records=yes") (state "possible") (priority 18))))
```
Tests: backend/tests/rules/test_coverage.py::test_every_production_fires
