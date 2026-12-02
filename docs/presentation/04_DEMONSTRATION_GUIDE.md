# 04 — Live Browser Demonstration Guide (All 6 Knowledge Bases)

Every demonstration below was executed in Google Chrome against a live isolated FastAPI + CLIPS backend (`docs/presentation/demonstrations.json`) and paired with a full-page screenshot in `docs/presentation/screenshots/`.

---

## Demo 1 — KB1: Material Identification and Selection
**Screenshot:** `screenshots/demo1_materials.png`

1. **Navigate**: Sidebar → **Expert Consultation** → click **Investigate** on **Material Identification and Selection (KB1)**.
2. **Setup**:
   - Mode: **Guided**
   - `Material identity documented`: **Yes**
   - Click **Start investigation**.
3. **Guided Questions & Answers (in exact sequence)**:
   - `Cast-iron family identified by report?` → **Yes**
   - `Composition report available? Supply an existing record or answer unknown.` → **Yes**
   - `Conflicting records? Supply an existing record or answer unknown.` → **No**
   - `Report linked to this specimen? Supply an existing record or answer unknown.` → **Yes**
   - `Graphite flakes reported in metallography?` → **Yes**
   - `Graphite spheroids reported in metallography?` → **Unknown** (or **No** to isolate flake graphite)
   - Click **Finish with available evidence**, then toggle **Expert / Academic View**.
4. **Actual Conclusions**:
   - `composition_evidence` (`POSSIBLE`, `MAT-COMPOSITION-LINK`, `SL-004`): *"A specimen-linked composition report can support compositional interpretation. Grade equivalence still requires a named specification."*
   - `cast_iron_context` (`POSSIBLE`, `MAT-CAST-IRON-CONTEXT`, `SCI-009`): *"The report supplies a cast-iron family context, composition and specimen linkage. Graphite morphology can differentiate candidate subtypes."*
5. **Simple English Explanation**: Having a composition report linked to the specimen confirms the cast-iron family context, and KO14 asks about graphite shape (flakes vs spheroids) to distinguish grey cast iron from ductile/nodular cast iron without jumping to an unsupported grade claim.
6. **Fired Productions**: `STR-GOAL-SEED` → `STR-EVIDENCE-DEPENDENCY` (×4) → `MAT-COMPOSITION-LINK` → `MAT-CAST-IRON-CONTEXT` → `QST-GRAPHITE_SPHEROIDS_REPORTED` → `EXP-EVIDENCE-001` (×2).
7. **VS Code**:
   ```bash
   code -g backend/expert_system/rules/kb1_materials.clp:63
   ```

---

## Demo 2 — KB2: Indigenous Blacksmithing Technology
**Screenshot:** `screenshots/demo2_indigenous.png`

1. **Navigate**: Sidebar → **Expert Consultation** → click **Investigate** on **Indigenous Blacksmithing Technology (KB2)**.
2. **Setup**:
   - Mode: **Guided**
   - `Supporting published source available`: **Yes**
   - `Published term`: `de-keti`
   - Click **Start investigation**.
3. **Guided Questions & Answers**:
   - `Historical period documented? Supply an existing record or answer unknown.` → **Yes**
   - `Locality documented? Supply an existing record or answer unknown.` → **Yes**
   - `Which crop is associated with the implement in the collection record?` → **Kurakkan**
   - `Does the collection record describe the smaller form?` → **Smaller**
4. **Actual Conclusions**:
   - `sickle` (`SUPPORTED`, `HIS-SICKLE`, `SL-005`): *"De-keti is the term for sickles in the account of ordinary smiths."*
   - `kurakkan_form` (`POSSIBLE`, `HIS-KURAKKAN-FORM`, `SL-005`): *"The recorded use and relative size fit the historical kurakkan-reaping form."*
   - `documented_context` (`POSSIBLE`, `IND-HISTORICAL-SCOPE`, `SL-002`): *"The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence."*
5. **Simple English Explanation**: `HIS-SICKLE` maps the Sinhala term *de-keti* (දෑකැති) to sickle using Coomaraswamy's *Mediaeval Sinhalese Art* (`SL-005`), asserting a `hypothesis` fact that chains directly into `HIS-KURAKKAN-FORM` when `crop=kurakkan` and `size=smaller` are supplied!
6. **Fired Productions**: `STR-EVIDENCE-DEPENDENCY` (×2) → `HIS-SICKLE` → `IND-HISTORICAL-SCOPE` → `HIS-KURAKKAN-FORM` → `EXP-EVIDENCE-001` (×2).
7. **VS Code**:
   ```bash
   code -g backend/expert_system/rules/kb2_indigenous.clp:98
   code -g backend/expert_system/rules/kb2_indigenous.clp:196
   ```

---

## Demo 3 — KB3: Heat-Treatment Science
**Screenshot:** `screenshots/demo3_thermal.png`

1. **Navigate**: Sidebar → **Expert Consultation** → click **Investigate** on **Heat-Treatment Science (KB3)**.
2. **Setup**:
   - Mode: **Guided**
   - `Microstructure evidence recorded`: **Yes**
   - Click **Start investigation**.
3. **Guided Questions & Answers**:
   - `Martensite identified in laboratory report?` → **Yes**
   - `Tempering recorded?` → **No**
   - `Thermal history documented? Supply an existing record or answer unknown.` → **Yes**
   - `Hardness result available? Supply an existing record or answer unknown.` → **Yes**
   - `Separate toughness evidence available? Supply an existing record or answer unknown.` → **Yes**
4. **Actual Conclusions**:
   - `thermal_interpretation` (`POSSIBLE`, `HT-CONTEXT`, `SL-004`): *"Recorded history and metallography permit a contextual comparison of treatment outcomes. They do not supply a processing schedule."*
   - `martensitic_context` (`POSSIBLE`, `HT-MARTENSITIC-CONTEXT`, `SCI-006`): *"A reported martensitic structure provides a microstructural context for interpreting tempering effects. Property changes depend on alloy and processing history."*
5. **Simple English Explanation**: Reporting martensite (hard quenched steel structure) alongside thermal history allows contextual interpretation of heat-treatment outcomes while explicitly refusing to invent a processing schedule.
6. **Fired Productions**: `STR-GOAL-SEED` → `STR-EVIDENCE-DEPENDENCY` (×5) → `HT-CONTEXT` → `HT-MARTENSITIC-CONTEXT` → `EXP-EVIDENCE-001` (×2).
7. **VS Code**:
   ```bash
   code -g backend/expert_system/rules/kb3_heat_treatment.clp:29
   ```

---

## Demo 4 — KB4: Metallurgical Testing and Quality Assessment (Interval Overlap)
**Screenshot:** `screenshots/demo4_testing_quality.png`

1. **Navigate**: Sidebar → **Expert Consultation** → click **Investigate** on **Metallurgical Testing and Quality Assessment (KB4)**.
2. **Setup**:
   - `Investigation objective`: **Compare a documented requirement** (`quality`)
   - Mode: **Guided**
   - Click **Start investigation**.
3. **Advanced Laboratory Measurement Input**:
   - Expand **Advanced: existing laboratory result and requirement**:
     - `Measured property`: `hardness`
     - `Test method`: `Rockwell`
     - `Measurement unit`: `HRC`
     - `Reported value`: `30`
     - `Reported uncertainty`: `1`
     - `Measurement conditions`: `Ambient 23C`
     - `Laboratory report identifier`: `LAB-HRC-001`
     - `Applicable specification identifier`: `SPEC-HARDNESS-30-40`
     - `Requirement lower bound`: `30`
     - `Requirement upper bound`: `40`
   - Click **Interpret recorded measurement**, then **Finish with available evidence**.
4. **Actual Conclusion**:
   - `overlap` (`INSUFFICIENT EVIDENCE`, `QLT-INTERVAL-OVERLAP`, `SYS-001`): *"The reported uncertainty interval crosses a supplied acceptance boundary. The evidence does not settle conformance under this interval comparison."*
5. **Simple English Explanation**: Python computes `[value - uncertainty, value + uncertainty]` = `[29.0, 31.0]` vs `[30.0, 40.0]` and asserts a `comparison` fact. Because `29.0 < 30.0`, the uncertainty interval straddles the lower limit, so `QLT-INTERVAL-OVERLAP` refuses to falsely pass or fail the specimen!
6. **Fired Productions**: `STR-GOAL-SEED` → `QLT-INTERVAL-OVERLAP`.
7. **VS Code**:
   ```bash
   code -g backend/expert_system/rules/kb4_testing.clp:98
   ```

---

## Demo 5 — KB5: Surface Engineering and Maintenance (Cover-and-Differentiate)
**Screenshot:** `screenshots/demo5_surface.png`

1. **Navigate**: Sidebar → **Expert Consultation** → click **Investigate** on **Surface Engineering and Maintenance (KB5)**.
2. **Setup**:
   - Mode: **Guided**
   - `Corrosion`: **Yes**
   - Click **Start investigation**.
3. **Guided Question & Answer**:
   - `Abrasion? Supply an existing record or answer unknown.` → **No**
   - Click **Finish with available evidence**.
4. **Actual Conclusions**:
   - `corrosion_possible` (`POSSIBLE`, `SUR-CORROSION`, `SCI-002`): *"Electrochemical surface deterioration remains possible; examine exposure and material evidence."*
   - `abrasion_possible` (`CONTRADICTED`, `SUR-CONTRADICT-ABRASION`, `SYS-001`): *"The reported absence of abrasion weighs against this explanation within the current observations."*
5. **Simple English Explanation**: This is the cleanest **cover-and-differentiate** demo in KO14: `Corrosion = Yes` covers electrochemical corrosion (`SUR-CORROSION`) and keeps mechanical abrasion as an alternative (`SUR-COVER-ABRASION`); then `Abrasion = No` fires `SUR-CONTRADICT-ABRASION` to contradict abrasion while keeping corrosion possible.
6. **Fired Productions**: `STR-GOAL-SEED` → `STR-EVIDENCE-DEPENDENCY` (×3) → `SUR-CORROSION` → `SUR-COVER-ABRASION` → `SUR-CONTRADICT-ABRASION` → `EXP-EVIDENCE-001` (×2).
7. **VS Code**:
   ```bash
   code -g backend/expert_system/rules/kb5_surface.clp:16
   code -g backend/expert_system/rules/kb5_surface.clp:82
   ```

---

## Demo 6 — KB6: Manufacturing Failure Analysis
**Screenshot:** `screenshots/demo6_failure.png`

1. **Navigate**: Sidebar → **Expert Consultation** → click **Investigate** on **Manufacturing Failure Analysis (KB6)**.
2. **Setup**:
   - Mode: **Guided**
   - `Crack reported`: **Yes**
   - Click **Start investigation**.
3. **Guided Questions & Answers**:
   - `Manufacturing process records available? Supply an existing record or answer unknown.` → **Yes**
   - `Microstructure? Supply an existing record or answer unknown.` → **Yes**
   - `Previous inspection record available? Supply an existing record or answer unknown.` → **Yes**
4. **Actual Conclusion**:
   - `crack_symptom` (`POSSIBLE`, `FAIL-CRACK`, `SYS-001`): *"The reported crack is a symptom. Manufacturing, service history and material evidence must be distinguished before assigning a cause."*
5. **Simple English Explanation**: KO14 treats a crack as an observable **symptom** (`observable_symptom`), not a root cause—preventing premature blame until manufacturing history, microstructure, and prior inspection records are examined.
6. **Fired Productions**: `STR-GOAL-SEED` → `STR-EVIDENCE-DEPENDENCY` (×3) → `FAIL-CRACK` → `EXP-EVIDENCE-001`.
7. **VS Code**:
   ```bash
   code -g backend/expert_system/rules/kb6_failure.clp:5
   ```
