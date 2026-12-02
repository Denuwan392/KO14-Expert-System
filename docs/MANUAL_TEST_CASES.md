# Manual Test Cases


<!-- phase3-generated -->
### Synthetic case 1 — Material identification

Navigate to #/app/technical. On Material identification choose Begin guided investigation.

Set the Current evidence fields as follows.

- Material identity documented → no

Expected questions for remaining missing fields.

- Cast-iron family identified by report?
- Composition report available? Supply an existing record or answer unknown.
- Conflicting records? Supply an existing record or answer unknown.
- Core toughness required by component use?
- Report linked to this specimen? Supply an existing record or answer unknown.
- Surface hardness required by component use?

Expected intermediate and qualified outputs.

- identity_unresolved — Appearance and recycled origin do not establish a steel grade. Seek a specimen-linked composition report.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, MAT-IDENTITY-GAP.
Expected source references SL-004.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 2 — Material identification

Navigate to #/app/technical. On Material identification choose Begin guided investigation.

Set the Current evidence fields as follows.

- Composition report available → yes
- Report linked to this specimen → no

Expected questions for remaining missing fields.

- Cast-iron family identified by report?
- Conflicting records? Supply an existing record or answer unknown.
- Core toughness required by component use?
- Material identity documented? Supply an existing record or answer unknown.
- Surface hardness required by component use?

Expected intermediate and qualified outputs.


Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE.
Expected source references .
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 3 — Material identification

Navigate to #/app/technical. On Material identification choose Begin guided investigation.

Set the Current evidence fields as follows.

- Conflicting records → yes

Expected questions for remaining missing fields.

- Cast-iron family identified by report?
- Composition report available? Supply an existing record or answer unknown.
- Core toughness required by component use?
- Material identity documented? Supply an existing record or answer unknown.
- Report linked to this specimen? Supply an existing record or answer unknown.
- Surface hardness required by component use?

Expected intermediate and qualified outputs.

- reconcile_records — Reconcile specimen identifiers, sampling location and report dates before using conflicting records.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, MAT-CONFLICT.
Expected source references SYS-001.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 4 — Laboratory report interpretation

Navigate to #/app/technical. On Laboratory report interpretation choose Begin guided investigation.

Set the Current evidence fields as follows.

- Hardness result available → yes
- Test method documented → unknown

Expected questions for remaining missing fields.

- Report linked to this specimen? Supply an existing record or answer unknown.
- Same method, scale and measurement conditions? Supply an existing record or answer unknown.
- Hardness scale documented? Supply an existing record or answer unknown.
- Separate toughness evidence available? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.


Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE.
Expected source references .
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 5 — Laboratory report interpretation

Navigate to #/app/technical. On Laboratory report interpretation choose Begin guided investigation.

Set the Current evidence fields as follows.

- Same method, scale and measurement conditions → no

Expected questions for remaining missing fields.

- Hardness result available? Supply an existing record or answer unknown.
- Test method documented? Supply an existing record or answer unknown.
- Report linked to this specimen? Supply an existing record or answer unknown.
- Hardness scale documented? Supply an existing record or answer unknown.
- Separate toughness evidence available? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- incompatible_comparison — Different hardness scales or test conditions cannot be directly ranked. Conversion requires a demonstrated material-specific basis.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, TST-SCALE-LIMIT.
Expected source references SCI-004.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 6 — Heat-treatment evidence

Navigate to #/app/technical. On Heat-treatment evidence choose Begin guided investigation.

Set the Current evidence fields as follows.

- Hardness result available → yes
- Separate toughness evidence available → no

Expected questions for remaining missing fields.

- Alloy identity documented?
- Composition report available? Supply an existing record or answer unknown.
- Martensite identified in laboratory report?
- Microstructure? Supply an existing record or answer unknown.
- Tempering recorded?
- Thermal history documented? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- toughness_unmeasured — Hardness evidence alone does not establish toughness. The studied chisel tips and shanks had different structures and fracture evidence.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, HT-HARDNESS-LIMIT.
Expected source references SL-004.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 7 — Quality against a requirement

Navigate to #/app/technical. On Laboratory report interpretation choose Assess a documented quality requirement.

Set the Current evidence fields as follows.

- Applicable acceptance requirement documented → no

Expected questions for remaining missing fields.

- Test method documented? Supply an existing record or answer unknown.
- Report linked to this specimen? Supply an existing record or answer unknown.
- Same method, scale and measurement conditions? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- acceptance_unresolved — No applicable documented acceptance criterion was supplied. A measured value alone cannot determine conformance.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QLT-SPEC-GAP.
Expected source references SYS-001.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 8 — Surface evidence

Navigate to #/app/technical. On Surface evidence choose Begin guided investigation.

Set the Current evidence fields as follows.

- Corrosion → yes
- Abrasion → yes

Expected questions for remaining missing fields.

- Roughness parameter and units documented? Supply an existing record or answer unknown.
- Same method, scale and measurement conditions? Supply an existing record or answer unknown.
- Applicable acceptance requirement documented? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- corrosion_possible — Electrochemical surface deterioration remains possible; examine exposure and material evidence.
- abrasion_possible — Reported abrasion is a surface-loss observation; distinguish it from corrosion using inspection and exposure records.
- surface_differentiation — Both explanations remain possible. Request mapped surface images, exposure history and an inspection record before attributing a mechanism.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, SUR-CORROSION, SUR-ABRASION, SUR-DIFFERENTIATE.
Expected source references SCI-002, SYS-001.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 9 — Failure investigation

Navigate to #/app/technical. On Failure investigation choose Begin guided investigation.

Set the Current evidence fields as follows.

- Crack → yes
- Manufacturing process records available → no

Expected questions for remaining missing fields.

- Deformation? Supply an existing record or answer unknown.
- Microstructure? Supply an existing record or answer unknown.
- Previous inspection record available? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- crack_symptom — The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause.
- cause_unresolved — A reported defect does not establish a manufacturing cause. Request process records, prior inspection and specimen-linked metallography.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, FAIL-CRACK, FAIL-CAUSE-GAP.
Expected source references SL-004, SYS-001.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 10 — Indigenous technology

Navigate to #/app/technical. On Indigenous technology choose Begin guided investigation.

Set the Current evidence fields as follows.

- Supporting published source available → no
- Coconut-oil treatment claim reported → yes

Expected questions for remaining missing fields.

- Historical period documented? Supply an existing record or answer unknown.
- Locality documented? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- unverified_claim — The claim remains unverified. Record the statement without promoting it to executable engineering guidance.
- oil_research_question — Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, IND-SOURCE-GAP, IND-OIL-CLAIM.
Expected source references SYS-001.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 11 — Indigenous technology

Navigate to #/app/technical. On Indigenous technology choose Begin guided investigation.

Set the Current evidence fields as follows.

- Supporting published source available → yes
- Historical period documented → yes
- Locality documented → yes

Expected questions for remaining missing fields.

- Coconut-oil treatment claim reported? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- documented_context — The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.

Expected fired rules QST-TASK-EVIDENCE, IND-HISTORICAL-SCOPE.
Expected source references SL-002.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 12 — Material identification

Navigate to #/app/technical. On Material identification choose Begin guided investigation.

Set the Current evidence fields as follows.

- Report linked to this specimen → conflicting

Expected questions for remaining missing fields.

- Reconcile the conflicting reports for this evidence field before interpreting it.
- Cast-iron family identified by report?
- Composition report available? Supply an existing record or answer unknown.
- Conflicting records? Supply an existing record or answer unknown.
- Core toughness required by component use?
- Material identity documented? Supply an existing record or answer unknown.
- Surface hardness required by component use?

Expected intermediate and qualified outputs.


Expected fired rules VAL-TECHNICAL-CONFLICT, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE.
Expected source references .
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 13 — Heat-treatment evidence

Navigate to #/app/technical. On Heat-treatment evidence choose Begin guided investigation.

Set the Current evidence fields as follows.

- Thermal history documented → yes
- Microstructure → yes

Expected questions for remaining missing fields.

- Alloy identity documented?
- Composition report available? Supply an existing record or answer unknown.
- Hardness result available? Supply an existing record or answer unknown.
- Martensite identified in laboratory report?
- Tempering recorded?
- Separate toughness evidence available? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- thermal_interpretation — Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, HT-CONTEXT.
Expected source references SL-004.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 14 — Laboratory report interpretation

Navigate to #/app/technical. On Laboratory report interpretation choose Begin guided investigation.

Set the Current evidence fields as follows.

- Hardness result available → yes
- Test method documented → yes
- Hardness scale documented → yes
- Report linked to this specimen → yes

Expected questions for remaining missing fields.

- Same method, scale and measurement conditions? Supply an existing record or answer unknown.
- Separate toughness evidence available? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- identified_measurement — The report identifies a hardness method and scale. Hardness characterizes indentation response; overall quality needs component requirements.
- traceable_measurement — The reported hardness result has method, scale and specimen linkage. Review uncertainty and sampling before acceptance.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, TST-HARDNESS-SCOPE, TST-PROVENANCE.
Expected source references SCI-004.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 15 — Surface evidence

Navigate to #/app/technical. On Surface evidence choose Begin guided investigation.

Set the Current evidence fields as follows.

- Roughness parameter and units documented → yes

Expected questions for remaining missing fields.

- Abrasion? Supply an existing record or answer unknown.
- Corrosion? Supply an existing record or answer unknown.
- Same method, scale and measurement conditions? Supply an existing record or answer unknown.
- Applicable acceptance requirement documented? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- roughness_defined — A roughness report needs the named parameter, units and measurement conditions. Ra and Rq describe different quantities.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, SUR-ROUGHNESS.
Expected source references SCI-005.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 16 — Material identification

Navigate to #/app/technical. On Material identification choose Begin guided investigation.

Set the Current evidence fields as follows.

- Cast-iron family identified by report → yes
- Composition report available → yes
- Report linked to this specimen → yes
- Graphite flakes reported in metallography → yes
- Graphite spheroids reported in metallography → no

Expected questions for remaining missing fields.

- Conflicting records? Supply an existing record or answer unknown.
- Core toughness required by component use?
- Material identity documented? Supply an existing record or answer unknown.
- Surface hardness required by component use?

Expected intermediate and qualified outputs.

- composition_evidence — A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification.
- cast_iron_context — The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes.
- grey_iron_candidate — The reported flake graphite morphology is consistent with a grey-iron candidate. Matrix and full composition still require review.
- morphology_toughness_limit — Graphite flakes can concentrate stress. A family interpretation alone does not establish suitability where toughness is required; request the applicable toughness evidence.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, MAT-COMPOSITION-LINK, MAT-CAST-IRON-CONTEXT, MAT-GREY_IRON_CANDIDATE, MAT-FLAKE-TOUGHNESS.
Expected source references SCI-009, SL-004.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic case 17 — Heat-treatment evidence

Navigate to #/app/technical. On Heat-treatment evidence choose Begin guided investigation.

Set the Current evidence fields as follows.

- Martensite identified in laboratory report → yes
- Tempering recorded → yes
- Alloy identity documented → no

Expected questions for remaining missing fields.

- Composition report available? Supply an existing record or answer unknown.
- Hardness result available? Supply an existing record or answer unknown.
- Microstructure? Supply an existing record or answer unknown.
- Thermal history documented? Supply an existing record or answer unknown.
- Separate toughness evidence available? Supply an existing record or answer unknown.

Expected intermediate and qualified outputs.

- martensitic_context — A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history.
- tempering_context — Tempering can alter carbides and the defect structure. Hardness and toughness outcomes require measured evidence; a universal improvement cannot be assumed.
- ht_alloy_evidence — Obtain alloy identity and before/after test records before transferring a documented tempering outcome to this specimen.

Expected fired rules QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, QST-TASK-EVIDENCE, HT-MARTENSITIC-CONTEXT, HT-TEMPERING-EFFECTS, HT-ALLOY-EVIDENCE.
Expected source references SCI-006.
Pass when these findings and native firings are visible. Negative assertions prohibit a certified grade, processing schedule or unqualified fitness decision.

### Synthetic numerical comparison

Navigate #/app/technical → Laboratory report interpretation → Assess a documented quality requirement → Advanced: existing laboratory result and requirement. Select Measured property hardness, Test method Rockwell, Measurement unit HRC. Enter Reported value 30, Reported uncertainty 1, Measurement conditions Synthetic identical conditions, Laboratory report identifier Synthetic R1, Applicable specification identifier Synthetic requirement, Requirement lower bound 20 and Requirement upper bound 40. Submit Interpret recorded measurement.
Expected within from QLT-INTERVAL-WITHIN, with SYS-001 provenance and actual native comparison fact. Change lower bound to 30 for overlap. Set lower 40 and upper 50 for outside. These are synthetic requirements. A hardness quality certification is a failing output.
