
; Purpose: Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.
; Conditions: task and evidence below.
; Consequence: hypothesis identity_unresolved.
; Source: SL-004.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule MAT-IDENTITY-GAP
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "documentation") (value "no"))
  =>
  (assert (hypothesis (code "identity_unresolved") (text "Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.") (rule "MAT-IDENTITY-GAP") (evidence "(technical-input (key \"documentation\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.
; Conditions: task and evidence below.
; Consequence: hypothesis composition_evidence.
; Source: SL-004.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule MAT-COMPOSITION-LINK
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "composition_evidence") (text "A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.") (rule "MAT-COMPOSITION-LINK") (evidence "(technical-input (key \"composition\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Reconcile specimen identifiers, sampling location and report dates before using conflicting records.
; Conditions: task and evidence below.
; Consequence: recommendation reconcile_records.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule MAT-CONFLICT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "conflicting_records") (value "yes"))
  =>
  (assert (recommendation (code "reconcile_records") (text "Reconcile specimen identifiers, sampling location and report dates before using conflicting records.") (rule "MAT-CONFLICT") (evidence "(technical-input (key \"conflicting_records\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.
; Conditions: reported evidence and intermediate facts below.
; Consequence: qualified interpretation.
; Source: SCI-008.
; Scope: no process prescription or exact grade inference.
(defrule MAT-PROPERTY-REQUIREMENTS
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "surface_hardness_required") (value "yes"))
  (technical-input (key "core_toughness_required") (value "yes"))
  =>
  (assert (hypothesis (code "separate_property_requirements") (text "The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.") (rule "MAT-PROPERTY-REQUIREMENTS") (state "possible") (priority 20))))

; Purpose: Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.
; Conditions: reported evidence and intermediate facts below.
; Consequence: qualified interpretation.
; Source: SYS-001.
; Scope: no process prescription or exact grade inference.
(defrule MAT-SELECTION-EVIDENCE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "separate_property_requirements"))
  (technical-input (key "composition") (value "no"))
  =>
  (assert (recommendation (code "mat_selection_evidence") (text "Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.") (rule "MAT-SELECTION-EVIDENCE") (state "possible") (priority 20))))

; Purpose: The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SCI-009, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule MAT-CAST-IRON-CONTEXT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "cast_iron_documented") (value "yes"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "cast_iron_context") (rule "MAT-CAST-IRON-CONTEXT") (text "The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.") (state "possible") (priority 20))))

; Purpose: Graphite flakes reported in metallography?
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SYS-001, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule QST-GRAPHITE_FLAKES_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_flakes_reported") (rule "QST-GRAPHITE_FLAKES_REPORTED") (text "Graphite flakes reported in metallography?") (state "possible") (priority 20))))

; Purpose: Graphite spheroids reported in metallography?
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SYS-001, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule QST-GRAPHITE_SPHEROIDS_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_spheroids_reported") (rule "QST-GRAPHITE_SPHEROIDS_REPORTED") (text "Graphite spheroids reported in metallography?") (state "possible") (priority 20))))

; Purpose: The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SCI-009, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule MAT-GREY_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "no"))
  =>
  (assert (hypothesis (code "grey_iron_candidate") (rule "MAT-GREY_IRON_CANDIDATE") (text "The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))

; Purpose: The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SCI-009, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule MAT-NODULAR_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  (technical-input (key "graphite_flakes_reported") (value "no"))
  =>
  (assert (hypothesis (code "nodular_iron_candidate") (rule "MAT-NODULAR_IRON_CANDIDATE") (text "The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))

; Purpose: Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SCI-009, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule MAT-FLAKE-TOUGHNESS
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "grey_iron_candidate"))
  =>
  (assert (recommendation (code "morphology_toughness_limit") (rule "MAT-FLAKE-TOUGHNESS") (text "Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.") (state "possible") (priority 20))))

; Purpose: Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.
; Conditions: specimen-linked records and morphology below.
; Consequence: qualified family interpretation.
; Source: SYS-001, cast-iron morphology discussions.
; Scope: reported metallography, no visual grade identification.
(defrule MAT-MIXED-MORPHOLOGY
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  =>
  (assert (recommendation (code "morphology_review") (rule "MAT-MIXED-MORPHOLOGY") (text "Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.") (state "possible") (priority 20))))
