# Practical Knowledge Gap Analysis (KO14 Realignment)

**Baseline inspected:** 87 executable CLIPS productions (`backend/expert_system/rules/*.clp`), 31 contextual knowledge records (`backend/knowledge_base/*/records.json`), 28 registered sources (`backend/knowledge_base/sources.json`), and 34 input fields (`backend/expert_system/tasks.json`).

---

## 1. Fundamental Diagnosis: Evidence Assessment vs. Practical Blacksmithing System

Currently, KO14 behaves primarily as an **epistemic & laboratory-documentation auditor**:
- Most `technical-input` fields ask *whether a document exists* (`documentation`, `composition`, `provenance`, `conflicting_records`, `thermal_history`, `method`, `scale`, `same_scale`, `specification`, `process_records`, `prior_inspection`).
- If a blacksmith, apprentice, or student **does not possess a laboratory report**, almost every domain returns *"insufficient evidence"* or *"seek a specimen-linked report"*—even when the user can observe physical workshop clues (spark stream, magnetism, file bite, fracture texture, bend/spring-back, heat-color/tempering context, or recycled part origin like automotive leaf springs).

| Dimension | Current KO14 Behaviour | Intended Practical KO14 System |
|---|---|---|
| **Primary User** | Lab/QA auditor checking report completeness | Traditional blacksmiths, apprentices, students, & researchers (with or without lab reports) |
| **Consultation Goals** | Audit whether documentation/specs exist | Understand an unknown metal; learn traditional techniques; understand heat-treatment behaviour; interpret quality; investigate surface damage & defects |
| **Material Inputs** | Mostly `yes/no/unknown` on report availability | Practical workshop observations (magnet, file, spark, fracture, bend) *plus* optional lab evidence |
| **Educational Value** | Strong epistemic cautions, thin practical instruction | Explains metallurgical & traditional concepts in simple English + natural Sinhala alongside explicit uncertainty & lab confirmation boundaries |

---

## 2. Structured Gap Analysis Across All 6 Knowledge Bases

### KB1 — Material Identification and Selection (`kb1_materials.clp`, 10 rules, 9 fields)
- **What exists:** Grade-claim caution (`MAT-IDENTITY-GAP`), specimen-linked composition (`MAT-COMPOSITION-LINK`), conflicting records (`MAT-CONFLICT`), surface-hardness/core-toughness (`MAT-SURFACE-CORE`), grey vs spheroidal cast iron (`MAT-CAST-IRON-CONTEXT`, `MAT-FLAKE-GRAPHITE`, `MAT-SPHEROIDAL-GRAPHITE`).
- **Gaps:**
  1. Zero practical workshop identification inputs (magnet test, file bite, spark-stream pattern, fracture appearance, recycled scrap origin such as leaf springs/rebars/files).
  2. No educational comparison of low-carbon mild steel, medium/high-carbon tool steel, and cast iron when a user has no lab report.

### KB2 — Indigenous Blacksmithing Technology (`kb2_indigenous.clp`, 18 rules, 4 fields + 3 profile-query fields)
- **What exists:** Strong historical vocabulary from Coomaraswamy (`SL-005`) and Solangaarachchi (`SL-001`)—*de-keti*, *udalu*, *gal-torapanaya*, *lokuru*, *yapas*, *yabora*, *yakede*, *yamanno*, *pana powanawa*, *thalimana*, *udalu gaanawa*, plus `IND-OIL-CLAIM` caution.
- **Gaps:**
  1. Heavy focus on archival/dictionary terms (`SL-005`, 1908) with limited coverage of **Kotmale** and contemporary hereditary *Achari* / *Navandanna* workshop practice (charcoal hearth *kammala*, bellows, anvil, *wak pihiya*, salvaged leaf-spring blades).
  2. `IND-OIL-CLAIM` only states that coconut oil lacks a documented recipe, without explaining the **actual metallurgical science** of coconut-oil quenching (Stage A/B/C cooling, viscosity, lower distortion vs water, thermal oxidation/smoke limits).

### KB3 — Heat-Treatment Science (`kb3_heat_treatment.clp`, 5 rules, 8 fields)
- **What exists:** Contextual link between thermal history & metallography (`HT-CONTEXT`), hardness-vs-toughness limit (`HT-HARDNESS-LIMIT`), martensite & tempering context (`HT-MARTENSITIC-CONTEXT`, `HT-TEMPERING-EFFECTS`, `HT-ALLOY-EVIDENCE`).
- **Gaps:**
  1. Missing core educational concepts: **annealing** (softening/stress relief), **normalizing** (grain refinement), **quenching media severity** (water/brine vs oil vs air), and **austenitizing -> martensite** transformation.
  2. No bridge between observable workshop cues (e.g., file skating after quench, temper color/brittleness risk) and scientific microstructure.

### KB4 — Metallurgical Testing & Quality Assessment (`kb4_testing.clp`, 10 rules)
- **What exists:** Excellent interval-comparison logic (`QLT-INTERVAL-WITHIN`, `QLT-INTERVAL-OUTSIDE`, `QLT-INTERVAL-OVERLAP`, `QLT-INTERVAL-INCOMPATIBLE`) and scale/tensile cautions (`TST-SCALE-LIMIT`, `TST-TENSILE-DEFINITION`).
- **Gaps:**
  1. Assumes the user already has a lab test report (`Rockwell`, `Vickers`, `Brinell`, `tensile`, `impact`).
  2. Lacks a **practical workshop vs laboratory** tier (explaining how relative file hardness or bend tests relate to—and cannot replace—calibrated Rockwell/tensile testing).

### KB5 — Surface Engineering and Maintenance (`kb5_surface.clp`, 8 rules, 7 fields)
- **What exists:** Strong cover-and-differentiate between corrosion and abrasion (`SUR-CORROSION`, `SUR-COVER-ABRASION`, `SUR-CONTRADICT-ABRASION`, `SUR-RUST-SUPPORT`), plus roughness calibration (`SUR-ROUGHNESS-COMPARE`, `SUR-ROUGHNESS-LIMIT`).
- **Gaps:**
  1. Limited practical maintenance/prevention concepts (e.g., moisture/oxygen exclusion, oxide scale vs active red rust, abrasive wear vs impact chipping on agricultural blades).

### KB6 — Manufacturing Failure Analysis (`kb6_failure.clp`, 10 rules, 6 fields)
- **What exists:** Good symptom-vs-cause separation (`FAIL-CRACK`, `DIA-SYMPTOM-CRACK`) and elastic vs persistent plastic deformation (`DIA-ELASTIC-RESPONSE`, `DIA-PERMANENT-SET`, `DIA-PLASTIC-BEHAVIOUR`).
- **Gaps:**
  1. Missing practical failure mechanisms encountered by blacksmiths and students: **quench cracking**, **thermal distortion/warping**, **residual stress**, **overheating/grain coarsening**, and **fatigue vs brittle overload** fracture appearance.

---

## 3. Recommended Realignment Principle
Do **not** turn workshop heuristics into fake "grade certifications." Instead, structure KO14 into **two complementary evidence tiers**:
1. **Tier 1 — Practical Workshop Observations & Educational Guidance**: Always accessible without lab reports; narrows candidate material families or mechanisms and teaches the underlying science in English + Sinhala.
2. **Tier 2 — Advanced Laboratory & Specification Evidence**: Refines, confirms, or bounds Tier 1 hypotheses using quantitative testing (`KB4`), metallography (`KB1`, `KB3`), and documented provenance.
