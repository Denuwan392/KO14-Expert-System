; Purpose: Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.
; Source: SL-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-IDENTITY-GAP
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "documentation") (value "no"))
  =>
  (assert (hypothesis (code "identity_unresolved") (text "Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.") (rule "MAT-IDENTITY-GAP") (evidence "(technical-input (key \"documentation\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.
; Source: SL-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-COMPOSITION-LINK
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "composition_evidence") (text "A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.") (rule "MAT-COMPOSITION-LINK") (evidence "(technical-input (key \"composition\") (value \"yes\"))" "(technical-input (key \"provenance\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Reconcile specimen identifiers, sampling location and report dates before using conflicting records.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-CONFLICT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "conflicting_records") (value "yes"))
  =>
  (assert (recommendation (code "reconcile_records") (text "Reconcile specimen identifiers, sampling location and report dates before using conflicting records.") (rule "MAT-CONFLICT") (evidence "(technical-input (key \"conflicting_records\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.
; Source: SCI-008. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-PROPERTY-REQUIREMENTS
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "surface_hardness_required") (value "yes"))
  (technical-input (key "core_toughness_required") (value "yes"))
  =>
  (assert (hypothesis (code "separate_property_requirements") (text "The requirements distinguish surface hardness from core toughness. A single hardness result cannot establish both.") (rule "MAT-PROPERTY-REQUIREMENTS") (state "possible") (priority 20))))

; Purpose: Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-SELECTION-EVIDENCE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "separate_property_requirements"))
  (technical-input (key "composition") (value "no"))
  =>
  (assert (recommendation (code "mat_selection_evidence") (text "Request a specimen-linked composition and separate surface/core test evidence before selecting a material or treatment route.") (rule "MAT-SELECTION-EVIDENCE") (state "possible") (priority 20))))

; Purpose: The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.
; Source: SCI-009. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-CAST-IRON-CONTEXT
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "cast_iron_documented") (value "yes"))
  (technical-input (key "composition") (value "yes"))
  (technical-input (key "provenance") (value "yes"))
  =>
  (assert (hypothesis (code "cast_iron_context") (rule "MAT-CAST-IRON-CONTEXT") (text "The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.") (state "possible") (priority 20))))

; Purpose: Graphite flakes reported in metallography?
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QST-GRAPHITE_FLAKES_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_flakes_reported") (rule "QST-GRAPHITE_FLAKES_REPORTED") (text "Graphite flakes reported in metallography?") (state "possible") (priority 20))))

; Purpose: Graphite spheroids reported in metallography?
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule QST-GRAPHITE_SPHEROIDS_REPORTED
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "unknown"))
  =>
  (assert (question (code "graphite_spheroids_reported") (rule "QST-GRAPHITE_SPHEROIDS_REPORTED") (text "Graphite spheroids reported in metallography?") (state "possible") (priority 20))))

; Purpose: The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.
; Source: SCI-009. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-GREY_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "no"))
  =>
  (assert (hypothesis (code "grey_iron_candidate") (rule "MAT-GREY_IRON_CANDIDATE") (text "The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))

; Purpose: The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.
; Source: SCI-009. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-NODULAR_IRON_CANDIDATE
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  (technical-input (key "graphite_flakes_reported") (value "no"))
  =>
  (assert (hypothesis (code "nodular_iron_candidate") (rule "MAT-NODULAR_IRON_CANDIDATE") (text "The reported spheroidal graphite morphology is consistent with a nodular-iron candidate. Matrix and full composition still require review.") (state "possible") (priority 20))))

; Purpose: Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.
; Source: SCI-009. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-FLAKE-TOUGHNESS
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "grey_iron_candidate"))
  =>
  (assert (recommendation (code "morphology_toughness_limit") (rule "MAT-FLAKE-TOUGHNESS") (text "Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.") (state "possible") (priority 20))))

; Purpose: Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-MIXED-MORPHOLOGY
  (declare (salience 20))
  (investigation (task "materials"))
  (hypothesis (code "cast_iron_context"))
  (technical-input (key "graphite_flakes_reported") (value "yes"))
  (technical-input (key "graphite_spheroids_reported") (value "yes"))
  =>
  (assert (recommendation (code "morphology_review") (rule "MAT-MIXED-MORPHOLOGY") (text "Both graphite forms were reported. Inspect sample locations and micrographs before assigning a single subtype.") (state "possible") (priority 20))))

; Purpose: Magnetic attraction with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate without certifying a grade.
; Source: RES-WORKSHOP-01. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-SPARK-HIGH-CARBON
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "magnetic_attraction") (value "yes"))
  (technical-input (key "spark_dense_bursts") (value "yes"))
  =>
  (assert (hypothesis (code "high_carbon_candidate") (rule "MAT-SPARK-HIGH-CARBON") (text "Strong magnetism with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate. Alloying elements can alter spark appearance; laboratory composition is needed to confirm a grade.") (evidence "magnetic_attraction=yes" "spark_dense_bursts=yes") (state "possible") (priority 20))))

; Purpose: Absence of magnetic attraction rules out ordinary carbon steel and cast iron, pointing toward non-ferrous metals or austenitic stainless steel.
; Source: RES-WORKSHOP-01. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-NONMAGNETIC-CAUTION
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "magnetic_attraction") (value "no"))
  =>
  (assert (hypothesis (code "nonmagnetic_or_austenitic") (rule "MAT-NONMAGNETIC-CAUTION") (text "Lack of magnetic attraction points toward non-ferrous metals (such as aluminium or copper alloys) or austenitic stainless steel (304/316) rather than ordinary carbon steel or cast iron.") (evidence "magnetic_attraction=no") (state "possible") (priority 20))))

; Purpose: A file skating on the surface without composition records can indicate through-hardened tool steel, chilled cast iron, or a case-hardened skin.
; Source: RES-WORKSHOP-01. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-FILE-SKIN-CAUTION
  (declare (salience 15))
  (investigation (task "materials"))
  (technical-input (key "file_skates") (value "yes"))
  (technical-input (key "composition") (value "no"))
  =>
  (assert (recommendation (code "surface_hardening_caution") (rule "MAT-FILE-SKIN-CAUTION") (text "A file sliding off the surface shows high surface hardness, which may be through-hardened steel, chilled cast iron, or only a thin case-hardened skin over a softer core.") (evidence "file_skates=yes" "composition=no") (state "possible") (priority 15))))

; Purpose: Salvaged automotive leaf springs suggest a medium-carbon spring-steel candidate while warning about prior fatigue cracks and unverified chemistry.
; Source: RES-KOTMALE-01. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule MAT-RECYCLED-LEAF-SPRING
  (declare (salience 20))
  (investigation (task "materials"))
  (technical-input (key "recycled_leaf_spring") (value "yes"))
  =>
  (assert (hypothesis (code "spring_steel_candidate") (rule "MAT-RECYCLED-LEAF-SPRING") (text "Salvaged automotive leaf springs are typically medium-carbon alloy spring steels suited for hardenable agricultural edges, though salvaged parts can carry prior fatigue micro-cracks and unverified chemistry.") (evidence "recycled_leaf_spring=yes") (state "possible") (priority 20))))
