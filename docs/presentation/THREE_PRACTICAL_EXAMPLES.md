# Three Practical Working Examples — Complete Teaching & Viva Guide

All three examples below were executed in Google Chrome against the live 94-rule CLIPS backend (`docs/presentation/bilingual_parity.json`), verified in both **English** and **Sinhala**, and saved with screenshots in `docs/presentation/screenshots/`.

---

## Practical Example 1 — Identifying Unknown Recycled Metal (KB1)
**Screenshots:** `screenshots/practical_1_en.png` (EN), `screenshots/practical_1_si.png` (SI)

### 1. Real-World Situation (සිංහල පැහැදිලි කිරීම)
ශ්‍රී ලංකාවේ ග්‍රාමීය කම්මල්කරුවෙකුට හෝ ආධුනිකයෙකුට පැරණි වාහන **දුනු කොළයකින් (leaf spring)** ලබාගත් නොදන්නා ලෝහ කැබැල්ලක් හමු වී ඇත. ඔහු සතුව රසායනාගාර රසායනික වාර්තාවක් නොමැත. එහෙත් කම්මලේදී කාන්දමක්, පීරක් සහ ග්‍රයින්ඩරයකින් පෙර නිරීක්ෂණය කළ ගිනිපුපුරු අනුව ලෝහය ගැන මූලික අදහසක් ලබා ගැනීමට අවශ්‍ය වේ.

- **Iron (යකඩ) vs Steel (වානේ):** පිරිසිදු යකඩ මෘදුය; එයට කාබන් (~0.1%–2.1%) මිශ්‍ර කළ විට **වානේ** සෑදේ. මධ්‍යම/ඉහළ කාබන් වානේ රත් කර නිවීමෙන් (quenching) දැඩි කළ හැකිය.
- **Spring steel (දුනු වානේ) & Leaf spring (දුනු කොළය):** වාහන දුනු කොළ සාමාන්‍යයෙන් මධ්‍යම කාබන් මිශ්‍ර දුනු වානේ වලින් සාදා ඇත. නමුත් පැරණි දුනු කොළවල **පැරණි වෙහෙස නිසා ඇති වූ සියුම් පැලීම් (fatigue micro-cracks)** තිබිය හැකිය.
- **Magnet test (කාන්දම් පරීක්ෂාව):** කාන්දමට ඇලීමෙන් මෙය යකඩ/වානේ පවුලේ (ferrous) ලෝහයක් බව පෙන්වයි, නමුත් කාන්දම් බලයේ ප්‍රමාණය හෝ වානේ ශ්‍රේණිය ඉන් ඔප්පු නොවේ.
- **Spark test (ගිනි පුපුරු පරීක්ෂාව):** අතු බෙදුණු තරු වැනි ගිනිපුපුරු වැඩි කාබන් අන්තර්ගතයක් යෝජනා කරයි, නමුත් මිශ්‍ර ලෝහ මූලද්‍රව්‍ය (Cr, W) එය වෙනස් කළ හැකිය.
- **Honest Limitation on File Test (`file_skates`):** `file_skates = yes` යන්න `MAT-FILE-SKIN-CAUTION` නීතිය සඳහා `composition = no` සමඟ ක්‍රියාත්මක වේ; මෙම සැසියේදී `composition` තවම `"unknown"` (ප්‍රශ්නය කල් දමා) ලෙස පැවති බැවින් `MAT-FILE-SKIN-CAUTION` ක්‍රියාත්මක **නොවූ** බව අවංකව සඳහන් කළ යුතුය.

### 2. Exact Inputs & Guided Question Sequence
1. **Material Identification and Selection (KB1)** -> `Do you have a record showing what type of metal this is?` = **No** -> **Start investigation**
2. `Does this metal stick to a magnet?` -> **Yes**
3. `When a metal file was used, did it slide over the surface without noticeably scraping it?` -> **Yes**
4. `Was this metal taken from an old vehicle's suspension leaf spring?` -> **Yes**
5. `Did you observe many branching, star-shaped sparks when this metal was previously ground?` -> **Yes**

### 3. Native CLIPS Execution & Conclusions
- **Initial Working Memory:** `(investigation (task "materials") (scope "normal"))`, `(technical-input (key "documentation") (value "no"))`, `(technical-input (key "magnetic_attraction") (value "yes"))`, `(technical-input (key "spark_dense_bursts") (value "yes"))`, `(technical-input (key "recycled_leaf_spring") (value "yes"))`.
- **Fired Productions (parallel salience 20 firings under `BREADTH`):**
  - `STR-GOAL-SEED` (salience 60) -> `STR-EVIDENCE-DEPENDENCY` ×4 (salience 60)
  - `MAT-IDENTITY-GAP` (salience 20, `SL-004`) -> asserts `identity_unresolved` (`POSSIBLE`)
  - `MAT-SPARK-HIGH-CARBON` (salience 20, `RES-WORKSHOP-01`) -> asserts `high_carbon_candidate` (`POSSIBLE`)
  - `MAT-RECYCLED-LEAF-SPRING` (salience 20, `RES-KOTMALE-01`) -> asserts `spring_steel_candidate` (`POSSIBLE`)
  - `EXP-EVIDENCE-001` ×3 (salience -5) -> logs explanation events.
- **Notice:** All three domain rules fired **in parallel** from input facts (`technical-input`), **not** as a chain from one hypothesis to another!

### 4. English Presentation Script (45–60s)
> "Imagine a Sri Lankan blacksmith receives an unknown piece of steel from an old vehicle leaf spring with no lab report. Instead of failing, KO14 guides the user through safe workshop observations: magnet check, file feel, salvaged origin, and previously observed spark bursts. CLIPS fires `MAT-IDENTITY-GAP`, `MAT-SPARK-HIGH-CARBON`, and `MAT-RECYCLED-LEAF-SPRING` in parallel. It concludes that this is possibly a medium-to-high carbon spring-steel candidate, warns about hidden fatigue cracks in salvaged springs, and honestly states that exact grade certification still requires chemical composition testing."

### 5. Key CLIPS Production Explained (`MAT-SPARK-HIGH-CARBON`, `kb1_materials.clp`)
```clips
(defrule MAT-SPARK-HIGH-CARBON
  (declare (salience 20))                  ; Domain rule priority = 20
  (investigation (task "materials"))        ; IF user is in Materials domain
  (technical-input (key "magnetic_attraction") (value "yes")) ; AND magnet sticks
  (technical-input (key "spark_dense_bursts") (value "yes"))  ; AND dense star sparks observed
  =>
  (assert (hypothesis (code "high_carbon_candidate") ... (state "possible") ...)))
```

### 6. Five Viva Questions (Example 1)
1. **Why is `high_carbon_candidate` marked `possible` instead of `supported`?** Because spark bursts and magnetism are workshop heuristics; alloying elements can alter sparks and exact carbon % requires lab OES/XRF.
2. **Does `magnetic_attraction = yes` measure how strongly magnetic the metal is?** No. It is a binary observation separating magnetic ferrous alloys from non-magnetic metals/304 stainless steel.
3. **Why didn't `MAT-FILE-SKIN-CAUTION` fire here?** Because `MAT-FILE-SKIN-CAUTION` requires `(technical-input (key "composition") (value "no"))`, whereas `composition` remained `"unknown"`.
4. **Why does KO14 warn about leaf springs?** Salvaged springs often carry pre-existing fatigue micro-cracks and vary in alloy chemistry across manufacturers.
5. **Can KO14 certify this metal for structural welding?** No. It explicitly prohibits grade or fitness-for-use certification.

---

## Practical Example 2 — Indigenous Knowledge & Coconut-Oil Cooling Physics (KB2 + KB3)
**Screenshots:** `screenshots/practical_2_en.png` (EN), `screenshots/practical_2_si.png` (SI)

### 1. Real-World Situation (සිංහල පැහැදිලි කිරීම)
ශ්‍රී ලාංකේය සාම්ප්‍රදායික කම්මල් උරුමය අධ්‍යයනය කරන සිසුවෙකු හෝ පර්යේෂකයෙකු *දෑකැති (de-keti)* වර්ගීකරණය සහ පොල් තෙල්වලින් ලෝහ නිවීම (coconut-oil quenching) ගැන පරීක්ෂා කරයි.
- **Heat treatment (තාප පිරියම් කිරීම):** රත් කිරීම හා සිසිල් කිරීම මගින් ලෝහයේ ගුණ වෙනස් කිරීම.
- **Quenching (වේගවත් සිසිල් කිරීම):** රත් කළ වානේ ජලයේ හෝ තෙල්වල ගිල්වා දැඩි බව ලබා ගැනීම.
- **Tempering (පදම් කිරීම):** නිවා දැමූ පසු ඇති වන බිඳෙන සුළු බව අඩු කිරීමට මධ්‍යස්ථව නැවත රත් කිරීම.
- **Knowledge Distinction:** *දෑකැති* යන්න 1908 කුමාරස්වාමි මූලාශ්‍රයෙන් තහවුරු වූ ඓතිහාසික වර්ගීකරණයකි. පොල් තෙල් නිවීම පිළිබඳව, එය ජලයට වඩා මධ්‍යස්ථ වේගයකින් සිසිල් කරන බැවින් පැලීම් අඩු කරන බව **විද්‍යාත්මකව** පැහැදිලි කළ හැකි නමුත්, එය ශ්‍රී ලංකාවට පමණක් ආවේණික හෝ සෑම විටම විශිෂ්ට ක්‍රමයක් බවට **ඓතිහාසික වට්ටෝරුවක් ලෙස තහවුරු නොකරයි**.

### 2. Exact Inputs & Guided Question Sequence
1. **Indigenous Blacksmithing Technology (KB2)** -> `Is there a published book or historical record mentioning this term or practice?` = **Yes**, `Published term` = `de-keti` -> **Start investigation**
2. `Is the historical time period documented in the source?` -> **Yes**
3. `Is the geographic village or region (locality) documented?` -> **Yes**
4. `Is coconut-oil quenching/cooling (පොල් තෙල්වලින් නිවීම) reported in this case?` -> **Yes**
5. `Which crop is associated with the implement in the collection record?` -> **Kurakkan**
6. `Does the collection record describe the smaller sickle form?` -> **Smaller**

### 3. Native CLIPS Execution & Chained Inference
- **True Multi-Step Forward Chaining:** `HIS-SICKLE` (using `profile-query` + `INDIGENOUS-007`) asserts `(hypothesis (code "sickle") ...)`. That derived fact then satisfies the LHS of `HIS-KURAKKAN-FORM` (together with `crop=kurakkan`, `size=smaller`, `INDIGENOUS-008`), asserting `kurakkan_form`!
- **Parallel Domain + Scientific Rules:** `IND-HISTORICAL-SCOPE` (`SL-002`), `IND-OIL-CLAIM` (`SYS-001`), and `HT-QUENCH-MEDIA-CONTEXT` (`RES-QUENCH-OIL-01`) fire from `technical-input` facts, bridging traditional reports with oil-vs-water cooling physics.

### 4. English Presentation Script (45–60s)
> "In our second demonstration, we study Sri Lankan indigenous blacksmithing (*de-keti* sickles) alongside a reported coconut-oil quenching practice. First, `HIS-SICKLE` maps *de-keti* using Coomaraswamy's 1908 record, and **chains** into `HIS-KURAKKAN-FORM` when *kurakkan* and *smaller* are selected. Second, when coconut-oil quenching is reported, `IND-OIL-CLAIM` keeps historical recipe claims strictly cautious, while `HT-QUENCH-MEDIA-CONTEXT` explains the real heat-transfer science: vegetable oil cools more moderately than water, reducing cracking risk, though viscosity and smoke limit repeatability."

### 5. Key CLIPS Production Explained (`HT-QUENCH-MEDIA-CONTEXT`, `kb3_heat_treatment.clp`)
```clips
(defrule HT-QUENCH-MEDIA-CONTEXT
  (declare (salience 18))
  (or (investigation (task "thermal")) (investigation (task "indigenous")))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (hypothesis (code "oil_vs_water_cooling_physics") ... (state "possible") ...)))
```

### 6. Five Viva Questions (Example 2)
1. **Why is `sickle` `supported` while `kurakkan_form` is `possible`?** `INDIGENOUS-007` directly defines *de-keti* as sickles, whereas *kurakkan* association depends on collection-record size matching (`INDIGENOUS-008`).
2. **Does KO14 say coconut oil is uniquely Sri Lankan?** No. `IND-OIL-CLAIM` explicitly treats superiority or unique Sri Lankan origin as an open research question.
3. **Why does oil reduce cracking compared to water?** Oil cools more gently through the lower martensite transformation range, creating lower thermal shock.
4. **What demonstrates multi-step forward chaining here?** `HIS-SICKLE` produces a `hypothesis` fact that triggers `HIS-KURAKKAN-FORM`.
5. **Why keep weapon knowledge non-operational?** Project ethics and safety policy restrict practical guidance to ordinary agricultural and industrial implements.

---

## Practical Example 3 — Manufacturing Cracks and Internal Stress (KB6)
**Screenshots:** `screenshots/practical_3_en.png` (EN), `screenshots/practical_3_si.png` (SI)

### 1. Real-World Situation (සිංහල පැහැදිලි කිරීම)
නිෂ්පාදනයෙන් පසු සාමාන්‍ය කෘෂිකාර්මික හෝ කාර්මික ලෝහ කොටසක දෘශ්‍ය **පැල්මක් (crack)** මතු වී ඇත.
- **Crack (පැල්ම):** එය පිටතින් පෙනෙන රෝග ලක්ෂණයක් (symptom) මිස අවසන් හේතුව නොවේ.
- **Residual stress (අභ්‍යන්තර ආතතිය):** බාහිර බලයක් නොමැති විට පවා, රත් කිරීමේ හා සිසිල් කිරීමේ අසමානතා නිසා ලෝහය ඇතුළත සිරවී පවතින ආතතිය.
- **Martensite (මාටෙන්සයිට්):** වේගයෙන් සිසිල් කළ විට ඇති වන දැඩි ව්‍යුහය ප්‍රමාණයෙන් මඳක් ප්‍රසාරණය වන බැවින් ඝන හා තුනී කොටස් අතර අභ්‍යන්තර ආතතිය වැඩි කරයි.
- **Honest Evidence Limitation:** මෙම උදාහරණයේදී `process_records = yes` මගින් නිෂ්පාදන වාර්තා පවතින බව පමණක් තහවුරු වේ—එය නිශ්චිතවම තාප පිරියම් දෝෂයක් බව ස්ථිර නොකරයි. එබැවින් KO14 `thermal_residual_stress_candidate` යන්න **හැකි හේතුවක් (`POSSIBLE`)** ලෙස පමණක් ඉදිරිපත් කරයි.

### 2. Exact Inputs & Guided Question Sequence
1. **Manufacturing Failure Analysis (KB6)** -> `Is there a visible crack on the metal?` = **Yes** -> **Start investigation**
2. `Are records of the forging, heating, or manufacturing steps available?` -> **Yes**
3. `Do you have a microscope (metallography) report of the metal's internal grain structure?` -> **Yes**
4. `Was there a previous inspection record before the crack or bend appeared?` -> **Yes**

### 3. Native CLIPS Execution & Conclusions
- **Fired Productions:** `STR-GOAL-SEED` (60) -> `STR-EVIDENCE-DEPENDENCY` ×3 (60) -> `FAIL-CRACK` (20, `SYS-001`) -> `FAIL-QUENCH-RESIDUAL-STRESS` (18, `SCI-008`) -> `EXP-EVIDENCE-001` ×2 (-5).
- **Derived Findings:**
  - `crack_symptom` (`POSSIBLE`, `FAIL-CRACK`): Treats the crack as an observable symptom requiring history & material separation.
  - `thermal_residual_stress_candidate` (`POSSIBLE`, `FAIL-QUENCH-RESIDUAL-STRESS`): Explains thermal gradients and martensite volume expansion as a candidate mechanism while requiring fractography/metallography to distinguish from service fatigue.

### 4. English Presentation Script (45–60s)
> "In our third example, a manufactured part develops a visible crack. Instead of guessing a single cause, `FAIL-CRACK` classifies the crack strictly as a symptom. Because manufacturing process records exist alongside the crack, `FAIL-QUENCH-RESIDUAL-STRESS` fires at salience 18 and explains how uneven heating/cooling and martensite volume expansion create internal residual stress—while explicitly noting that confirming quench cracking over service fatigue requires fractography."

### 5. Key CLIPS Production Explained (`FAIL-QUENCH-RESIDUAL-STRESS`, `kb6_failure.clp`)
```clips
(defrule FAIL-QUENCH-RESIDUAL-STRESS
  (declare (salience 18))
  (investigation (task "failure"))
  (technical-input (key "crack") (value "yes"))
  (technical-input (key "process_records") (value "yes"))
  =>
  (assert (hypothesis (code "thermal_residual_stress_candidate") ... (state "possible") ...)))
```

### 6. Five Viva Questions (Example 3)
1. **Why is `crack_symptom` not a root cause?** Cracks can stem from forging, quenching, grinding, fatigue, or overload; symptoms must be separated from causes.
2. **How can metal have stress without an external load?** Uneven thermal contraction and phase transformation expansion lock internal residual stress inside the part.
3. **Does `process_records = yes` prove quench cracking occurred?** No. It only proves manufacturing records exist, so residual stress is reported as `possible`.
4. **Why did `FAIL-CRACK` fire before `FAIL-QUENCH-RESIDUAL-STRESS`?** `FAIL-CRACK` has salience `20` and `FAIL-QUENCH-RESIDUAL-STRESS` has salience `18`.
5. **What test is needed to confirm quench cracking vs fatigue?** Laboratory fractography and metallography on the fracture surface.
