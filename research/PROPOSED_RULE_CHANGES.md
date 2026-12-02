# Proposed Production Rule Changes (Post-Presentation Backlog)

> **Status:** Design specification only. **Zero rules added or modified** in the current 87-rule baseline.  
> Every proposed rule below specifies its source evidence, conditions, conclusions, alternative interpretations, and applicability limits.

---

## 1. Proposed KB1 Rules (Practical Workshop Identification)

### `PR-MAT-SPARK-HIGH-CARBON` (Proposed)
- **Source Evidence:** `RES-WORKSHOP-01` (Workshop spark-test principles) + `MAT-IDENTITY-GAP` (`SL-004`).
- **IF Conditions:** `(investigation (task "materials"))` AND `(technical-input (key "magnetic_attraction") (value "yes"))` AND `(technical-input (key "spark_pattern") (value "dense_star_bursts"))`.
- **THEN Conclusion:** `hypothesis` (`code "high_carbon_candidate"`, `state "possible"`): *"Magnetic attraction with dense star-like spark bursts suggests a medium-to-high carbon or tool-steel candidate."*
- **Alternative Interpretations:** Alloying elements (Cr, W, Mo) alter spark bursts; grey cast iron produces shorter dark-red feather bursts.
- **Applicability Limits:** Visual spark triage only; cannot establish a named steel grade or alloy percentages without OES/XRF (`SL-004`).

### `PR-MAT-NONMAGNETIC-FERROUS-CAUTION` (Proposed)
- **Source Evidence:** `RES-WORKSHOP-01`.
- **IF Conditions:** `(investigation (task "materials"))` AND `(technical-input (key "magnetic_attraction") (value "no"))`.
- **THEN Conclusion:** `hypothesis` (`code "nonmagnetic_or_austenitic"`, `state "possible"`): *"Lack of magnetic attraction rules out ordinary carbon steel and cast iron, pointing toward non-ferrous metals or austenitic stainless steel (such as 304/316)."*
- **Alternative Interpretations:** Heavily cold-worked austenitic stainless steel can show weak magnetism.
- **Applicability Limits:** Does not identify specific non-ferrous alloy (Al, Cu, brass).

### `PR-MAT-FILE-SKIN-CAUTION` (Proposed)
- **Source Evidence:** `RES-WORKSHOP-01`.
- **IF Conditions:** `(investigation (task "materials"))` AND `(technical-input (key "file_bite") (value "skates"))` AND `(technical-input (key "composition") (value "no"))`.
- **THEN Conclusion:** `recommendation` (`code "surface_hardening_caution"`, `state "possible"`): *"A file skating on the surface indicates high surface hardness, which could be through-hardened tool steel, chilled cast iron, or a case-hardened mild-steel skin."*
- **Applicability Limits:** File test cannot measure core toughness or case depth.

### `PR-MAT-RECYCLED-LEAF-SPRING` (Proposed)
- **Source Evidence:** `IND-K-04` (contemporary *kammala* practice) + `SL-004`.
- **IF Conditions:** `(investigation (task "materials"))` AND `(technical-input (key "recycled_origin") (value "leaf_spring"))`.
- **THEN Conclusion:** `hypothesis` (`code "spring_steel_candidate"`, `state "possible"`): *"Automotive leaf springs are commonly medium-carbon alloy spring steels suitable for hardenable edges, but salvaged parts may contain prior fatigue micro-cracks and unverified chemistry."*
- **Applicability Limits:** Never equates salvaged origin with a certified steel grade.

---

## 2. Proposed KB2 & KB3 Rules (Indigenous Context & Heat-Treatment Science)

### `PR-HT-QUENCH-MEDIA-COMPARISON` (Proposed)
- **Source Evidence:** `SCI-008` (ASM Heat Treating) + `RES-QUENCH-OIL-01` (vegetable/coconut oil Stage A/B/C studies).
- **IF Conditions:** `(investigation (task "indigenous" | "thermal"))` AND `(technical-input (key "oil_claim") (value "yes"))`.
- **THEN Conclusion:** `hypothesis` (`code "oil_vs_water_cooling_physics"`, `state "possible"`): *"Oil quenching (including vegetable oils such as coconut oil) extracts heat more moderately than water, reducing thermal shock and quench-cracking risk, though viscosity, smoke point, and oxidation limit industrial repeatability."*
- **Alternative Interpretations:** Low-carbon steels do not harden significantly in oil regardless of medium; preheating viscous oils (~40–60°C) alters Stage A vapor-blanket collapse.
- **Applicability Limits:** Educational physics only; emits **no** temperature/timing recipe (`IND-OIL-CLAIM` remains active).

### `PR-HT-ANNEAL-NORMALIZE-CONTEXT` (Proposed)
- **Source Evidence:** `SCI-008` (ASM Subject Guide: Heat Treating).
- **IF Conditions:** `(investigation (task "thermal"))` AND `(technical-input (key "thermal_history") (value "yes"))` AND `(technical-input (key "hardness") (value "no"))`.
- **THEN Conclusion:** `hypothesis` (`code "anneal_normalize_distinction"`, `state "possible"`): *"Annealing (very slow cooling) softens steel for filing/machining, whereas normalizing (still-air cooling) refines coarse forging grains prior to hardening."*
- **Applicability Limits:** Conceptual distinction only; no furnace schedule generated.

---

## 3. Proposed KB6 Rule (Quench Cracking & Residual Stress)

### `PR-FAIL-QUENCH-RESIDUAL-STRESS` (Proposed)
- **Source Evidence:** `SCI-001`, `SCI-008`.
- **IF Conditions:** `(investigation (task "failure"))` AND `(technical-input (key "crack") (value "yes"))` AND `(technical-input (key "process_records") (value "yes"))`.
- **THEN Conclusion:** `hypothesis` (`code "thermal_residual_stress_candidate"`, `state "possible"`): *"Cracks appearing after forging or quenching can arise from thermal gradients, volume expansion during martensite formation, and residual stress across thick-to-thin transitions."*
- **Alternative Interpretations:** Service overload, fatigue from prior notches, or inclusion defects.
- **Applicability Limits:** Does not assign root cause without fractography/metallography.
