# 02 — Complete Domain Knowledge Guide (All 6 Knowledge Bases)

This guide explains **what each of the 6 Knowledge Bases (KBs) knows**, **why it exists**, **the metallurgy in simple English + Sinhala**, **exact UI inputs**, **actual contextual records**, **source references**, **derivable conclusions**, and **limitations**.

> **Important Distinction (Viva Rule):**  
> - **Genuine Domain Knowledge** = Metallurgical physics/chemistry (`SCI-*` sources) and published Sri Lankan archaeometallurgical/ethnographic records (`SL-*` sources).  
> - **System-Designed Reasoning Policy** = Epistemic guardrails (`SYS-001`), question ordering (`STR-*`), and refusal to certify grades or output processing recipes.

---

## KB1 — Material Identification and Selection (`kb1_materials.clp`)
**Sinhala Title:** යකඩ හා වානේ හඳුනාගැනීම

1. **Real-world problem**: Workshops and heritage collections often label iron/steel objects by appearance or recycled origin (e.g., leaf spring, scrap bar), or receive conflicting lab reports without specimen linkage. Also, grey cast iron (flake graphite) and ductile cast iron (spheroidal graphite) behave very differently under load.
2. **Who uses it**: Materials engineers, museum/heritage analysts, and quality inspectors verifying whether a material claim is actually supported.
3. **Why it is important**: Guessing a steel grade from visual appearance or mixing up cast-iron subtypes causes brittle fractures or failed parts.
4. **Fundamental concepts (English + Sinhala)**:
   - **Alloy (මිශ්‍ර ලෝහය)**: Iron mixed with carbon or other metals (`SCIENTIFIC-001`, `SL-001`). Pure iron is soft; adding ~0.1–2.1% carbon makes steel (වානේ), while >2% carbon typically gives cast iron (වාත්තු යකඩ).
   - **Composition vs Grade (සංයුතිය vs ප්‍රමිතිය)**: Knowing `%C` or `%Cr` does not automatically identify a named standard grade without a specification.
   - **Surface hardness vs Core toughness (මතුපිට දැඩි බව vs අභ්‍යන්තර ශක්තිමත් බව)**: Cutting edges or wear surfaces need hardness, while the core needs toughness to absorb shock without snapping (`MAT-FACT-SURFACE-CORE`).
   - **Graphite morphology (ග්‍රැෆයිට් හැඩය)**: In cast iron, **flake graphite (පතුරු ග්‍රැෆයිට්)** makes grey iron brittle in tension, whereas **spheroidal/nodular graphite (ගෝලාකාර ග්‍රැෆයිට්)** gives ductile cast iron much higher toughness (`MAT-FACT-GRAPHITE`).
5. **Contextual records**: `MAT-FACT-SURFACE-CORE` (`SCI-008`), `MAT-FACT-GRAPHITE` (`SCI-009`), `SCIENTIFIC-001` (`SL-001`), `HISTORICAL-007` (`SL-004`).
6. **Sources**: `SL-004` (Juleff 1999 / Crucible steelmaking in Sri Lanka), `SCI-008`, `SCI-009`, `SYS-001`.
7. **CLIPS rules (10)**: `MAT-IDENTITY-GAP`, `MAT-COMPOSITION-LINK`, `MAT-CONFLICT`, `MAT-SURFACE-CORE`, `MAT-NO-ALLOY-RECIPE`, `MAT-CAST-IRON-CONTEXT`, `MAT-FLAKE-GRAPHITE`, `MAT-SPHEROIDAL-GRAPHITE`, `MAT-GRAPHITE-UNRESOLVED`, plus `QST-GRAPHITE_SPHEROIDS_REPORTED` (when prompted).
8. **Exact input fields (9)**:
   - `documentation` (*Material identity documented*) — whether a named grade/material spec exists.
   - `composition` (*Composition report available*) — whether chemical analysis exists.
   - `provenance` (*Report linked to this specimen*) — whether the report belongs to this exact artifact/part.
   - `conflicting_records` (*Conflicting records*) — whether two reports disagree.
   - `surface_hardness_required` (*Surface hardness required by component use*)
   - `core_toughness_required` (*Core toughness required by component use*)
   - `cast_iron_documented` (*Cast-iron family identified by report*)
   - `graphite_flakes_reported` (*Graphite flakes reported in metallography*)
   - `graphite_spheroids_reported` (*Graphite spheroids reported in metallography*)
9. **Why asked**: To separate unsupported visual guesses from specimen-linked chemical/metallographic evidence, and to differentiate cast-iron subtypes.
10. **Derivable conclusions**: Material identity gap warning (`SL-004`), specimen-linked composition interpretation (`SL-004`), reconcile conflicting records (`SYS-001`), surface-core dual-property design context (`SCI-008`), grey vs spheroidal cast iron context (`SCI-009`).
11. **Cannot determine**: Exact commercial steel grade (e.g., EN/ASTM number), chemical recipe, or fitness-for-use certification.

---

## KB2 — Indigenous Blacksmithing Technology (`kb2_indigenous.clp`)
**Sinhala Title:** දේශීය කම්මල් තාක්ෂණය

1. **Real-world problem**: Traditional Sri Lankan blacksmithing vocabulary and tool classifications (*de-keti*, *udalu*, *gal-torapanaya*, *yakede*, *yapas*, *yabora*) exist in historical texts (e.g., Coomaraswamy 1908) and archaeological reports (Dehigaha-ala-kanda KO14, Samanalawewa, Veralugasmankada), and are often conflated with unverified modern claims (such as coconut-oil quenching recipes).
2. **Who uses it**: Heritage researchers, archaeologists, students of indigenous knowledge, and knowledge engineers studying Sri Lankan craft taxonomy.
3. **Why it is important**: Preserves authentic Sri Lankan terminology (*Sinhala* craft terms) with strict source provenance, preventing fabricated "ancient recipes".
4. **Fundamental concepts (English + Sinhala)**:
   - **Achari (ආචාරි)** vs **Lokuru (ලෝකුරු)**: Ordinary iron blacksmiths vs foundry/brass workers (`INDIGENOUS-005`).
   - **Yamanno (යමන්නෝ)**: Traditional iron smelters (`INDIGENOUS-010`).
   - **Yakede (යකඩ)** = iron, **Yapas (යපස්)** = iron ore, **Yabora (යබොර)** = iron slag (`INDIGENOUS-002..004`).
   - **De-keti (දෑකැති)** = sickle; smaller form linked to **kurakkan (කුරක්කන්)** reaping (`INDIGENOUS-007`, `INDIGENOUS-008`).
   - **Udalu (උදළු / Udalla)** = mammoty/hoe; **udalu gaanawa (උදළු ගානවා)** = weeding (`INDIGENOUS-006`, `INDIGENOUS-011..014`).
   - **Gal-torapanaya (ගල් තොරපනය)** = boring instrument (`INDIGENOUS-009`).
5. **Contextual records**: `INDIGENOUS-001` through `INDIGENOUS-014`, `HISTORICAL-001`..`008`.
6. **Sources**: `SL-001` (KO14/SIT 01 thesis), `SL-002` (Veralugasmankada), `SL-003` (Samanalawewa wind-powered smelting), `SL-004`, `SL-005` (Coomaraswamy 1908), `SL-006`, `SL-007`, `SL-008`, `SYS-001`.
7. **CLIPS rules (18)**: `IND-SOURCE-GAP`, `IND-HISTORICAL-SCOPE`, `IND-OIL-CLAIM`, `IND-TERM-YAKEDE`, `IND-TERM-YAMANNO`, `IND-TERM-PANA-POVANAWA`, `IND-TERM-THALIMANA`, `HIS-MAMMOTY`, `HIS-SICKLE`, `HIS-BORING-INSTRUMENT`, `HIS-FOUNDRY-WORKER`, `HIS-ORE`, `HIS-SLAG`, `HIS-ASK-CROP`, `HIS-ASK-SIZE`, `HIS-KURAKKAN-FORM`, `HIS-COLLECTION-MATERIAL`, `FUN-UDALU-GAANAWA`.
8. **Exact input fields (4 + 3 profile-query fields)**:
   - `published_source` (*Supporting published source available*)
   - `historical_context` (*Historical period documented*)
   - `locality` (*Locality documented*)
   - `oil_claim` (*Coconut-oil treatment claim reported*)
   - Profile query inputs: `Published term` (`de-keti`, `udalu`, `gal-torapanaya`, `lokuru`, `yapas`, `yabora`, `yakede`, `yamanno`, `pana powanawa`, `thalimana`, `udalu gaanawa`), `Crop` (`kurakkan`, `other`, `unknown`), `Relative size` (`smaller`, `other`, `unknown`).
9. **Why asked**: To ground every traditional term in a cited publication, bound it to historical time/place, differentiate *de-keti* subtypes by crop/size, and reject unsupported oil-quenching recipes.
10. **Derivable conclusions**: Documented tool/role/material classifications (`SUPPORTED`), *kurakkan*-reaping sickle differentiation (`POSSIBLE`), historical scope boundary (`IND-HISTORICAL-SCOPE`), and oil-claim caution (`IND-OIL-CLAIM`).
11. **Cannot determine**: Contemporary workshop practice without field validation, or heat-treatment temperature/quenchant recipes.

---

## KB3 — Heat-Treatment Science (`kb3_heat_treatment.clp`)
**Sinhala Title:** තාප පිරියම් සාක්ෂි

1. **Real-world problem**: Blacksmithing and heat treatment involve heating steel, quenching (නිවීම), and tempering (පදම් කිරීම). People often misinterpret a single hardness number or a martensite observation as a complete heat-treatment recipe.
2. **Who uses it**: Metallurgy students, failure analysts, and workshop reviewers interpreting heat-treatment records.
3. **Why it is important**: Hardness alone cannot prove toughness or proper tempering; untempered martensite is hard but very brittle.
4. **Fundamental concepts (English + Sinhala)**:
   - **Microstructure (ක්ෂුද්‍ර ව්‍යුහය)**: The microscopic crystal arrangement inside steel (seen under a metallurgical microscope).
   - **Martensite (මාටෙන්සයිට්)**: Very hard, needle-like steel structure formed by rapid cooling (quenching / නිවීම). Strong in hardness, but brittle until tempered.
   - **Tempering (පදම් කිරීම)**: Reheating quenched steel to a controlled lower temperature to reduce brittleness and gain toughness (`HT-FACT-TEMPERING`).
   - **Hardness vs Toughness (දැඩි බව vs කැඩීමට ඔරොත්තු දීම)**: Hardness resists scratching/indentation; toughness resists sudden impact/fracture.
5. **Contextual records**: `HT-FACT-TEMPERING` (`SCI-006`).
6. **Sources**: `SL-004`, `SCI-001`, `SCI-006` (Tempered Martensite), `SYS-001`.
7. **CLIPS rules (5)**: `HT-CONTEXT`, `HT-HARDNESS-LIMIT`, `HT-MARTENSITIC-CONTEXT`, `HT-TEMPERING-EFFECTS`, `HT-ALLOY-EVIDENCE`.
8. **Exact input fields (8)**:
   - `composition`, `thermal_history`, `microstructure`, `hardness`, `toughness`, `martensite_reported`, `tempering_recorded`, `alloy_identity_known`.
9. **Why asked**: To verify whether thermal history + metallography exist together, prevent equating hardness with toughness, and check if tempering & alloy identity are known when martensite is reported.
10. **Derivable conclusions**: Contextual heat-treatment interpretation (`HT-CONTEXT`), hardness-does-not-establish-toughness caution (`HT-HARDNESS-LIMIT`), martensitic & tempering context (`HT-MARTENSITIC-CONTEXT`, `HT-TEMPERING-EFFECTS`, `HT-ALLOY-EVIDENCE`).
11. **Cannot determine**: Exact furnace temperatures, soak times, cooling rates, or quenching recipes (explicitly excluded by project policy).

---

## KB4 — Metallurgical Testing and Quality Assessment (`kb4_testing.clp`)
**Sinhala Title:** ලෝහ පරීක්ෂණ වාර්තා සහ ප්‍රමිති සැසඳීම

1. **Real-world problem**: Lab reports often compare incompatible hardness scales (e.g., Vickers HV vs Rockwell HRC), omit measurement uncertainty (`± u`), or ignore whether a test report actually links to the specimen under review.
2. **Who uses it**: Quality engineers, lab reviewers, and students checking specification conformance.
3. **Why it is important**: Ignoring measurement uncertainty near a specification boundary leads to false PASS/FAIL decisions.
4. **Fundamental concepts (English + Sinhala)**:
   - **Hardness scales (දැඩි බව මැනීමේ පරිමාණ)**: Rockwell (`HRC`/`HRBW`), Vickers (`HV`), Brinell (`HBW`). Conversions between scales are approximate (`TST-FACT-CONVERSION`).
   - **Measurement uncertainty (මිනුම් අවිනිශ්චිතතාව `± u`)**: Real measurements are intervals `[value - u, value + u]`, not exact points.
   - **Tensile properties (ආතන්‍ය ගුණ)**: Maximum tensile stress, yield response, and true stress (`TST-FACT-TENSILE`).
5. **Contextual records**: `TST-FACT-CONVERSION` (`SCI-004`), `TST-FACT-TENSILE` (`SCI-007`).
6. **Sources**: `SCI-004`, `SCI-005`, `SCI-007`, `SYS-001`.
7. **CLIPS rules (10)**: `TST-SCALE-LIMIT`, `TST-HARDNESS-SCOPE`, `TST-PROVENANCE`, `TST-TENSILE-DEFINITION`, `QLT-SPEC-GAP`, `QLT-COMPARISON-READY`, `QLT-INTERVAL-INCOMPATIBLE`, `QLT-INTERVAL-WITHIN`, `QLT-INTERVAL-OUTSIDE`, `QLT-INTERVAL-OVERLAP`.
8. **Exact input fields**:
   - `testing` (6): `method`, `scale`, `same_scale`, `provenance`, `hardness`, `toughness`.
   - `quality` (4 + measurement/requirement form): `method`, `specification`, `same_scale`, `provenance`, plus `parameter`, `method`, `unit`, `value`, `uncertainty`, `conditions`, `lower`, `upper`.
9. **Why asked**: To ensure scale compatibility, specimen provenance, and interval-based requirement checking.
10. **Derivable conclusions**: Interval conformance (`QLT-INTERVAL-WITHIN`), non-conformance (`QLT-INTERVAL-OUTSIDE`), inconclusive boundary overlap (`QLT-INTERVAL-OVERLAP`), incompatible comparison (`QLT-INTERVAL-INCOMPATIBLE`), scale conversion & tensile scope cautions.
11. **Cannot determine**: Legal certification or fitness-for-service approval.

---

## KB5 — Surface Engineering and Maintenance (`kb5_surface.clp`)
**Sinhala Title:** මතුපිට සාක්ෂි සහ නඩත්තුව

1. **Real-world problem**: Surface damage on iron/steel parts (rusting/corrosion vs mechanical wear/abrasion) is easily confused, and surface roughness (`Ra`, `Rq`) reports are often compared without matching filter/stylus conditions.
2. **Who uses it**: Maintenance engineers, surface inspectors, and Failure/QA reviewers.
3. **Why it is important**: Fixing corrosion (moisture/electrochemical) requires very different action than fixing mechanical abrasion, and roughness specs fail if measurement conditions differ.
4. **Fundamental concepts (English + Sinhala)**:
   - **Corrosion / Rusting (මලකඩ කෑම / විඛාදනය)**: Electrochemical deterioration of iron in the presence of moisture and oxygen (`SCIENTIFIC-002`).
   - **Abrasion (ගෙවී යාම / සීරීම)**: Mechanical scraping/wear of a surface.
   - **Surface Roughness (මතුපිට රළු බව `Ra`, `Rq`)**: Depends on filtering, stylus geometry, and uncertainty (`SUR-FACT-CONDITIONS`).
5. **Contextual records**: `SCIENTIFIC-002` (`SCI-002`), `SUR-FACT-CONDITIONS` (`SCI-005`).
6. **Sources**: `SCI-002`, `SCI-005`, `SYS-001`.
7. **CLIPS rules (8)**: `SUR-CORROSION`, `SUR-ABRASION`, `SUR-ROUGHNESS-COMPARE`, `SUR-ROUGHNESS-LIMIT`, `SUR-RUST-SUPPORT`, `SUR-COVER-ABRASION`, `SUR-COVER-CORROSION`, `SUR-CONTRADICT-ABRASION`.
8. **Exact input fields (7)**:
   - `corrosion`, `abrasion`, `roughness_parameter`, `specification`, `same_scale`, `moisture`, `ferrous`.
9. **Why asked**: Uses **cover-and-differentiate**: when one surface mechanism is reported, the other remains a possible alternative until explicit negative evidence (`no`) contradicts it, or supporting evidence (`moisture` + `ferrous`) strengthens corrosion.
10. **Derivable conclusions**: Corrosion possible (`SUR-CORROSION`), rust supported (`SUR-RUST-SUPPORT`), abrasion covered (`SUR-COVER-ABRASION`) or contradicted (`SUR-CONTRADICT-ABRASION`), roughness comparable vs limited (`SUR-ROUGHNESS-COMPARE`, `SUR-ROUGHNESS-LIMIT`).
11. **Cannot determine**: Remaining service life or protective coating formulation.

---

## KB6 — Manufacturing Failure Analysis (`kb6_failure.clp`)
**Sinhala Title:** නිෂ්පාදන දෝෂ විමර්ශනය

1. **Real-world problem**: When a tool or part cracks or bends, people jump to blaming the material or blacksmith without checking whether deformation was elastic or permanent (plastic), or whether process/inspection records exist.
2. **Who uses it**: Failure analysis engineers and manufacturing quality reviewers.
3. **Why it is important**: A crack or bend is a **symptom**, not a root cause. Distinguishing elastic deflection from permanent plastic set prevents misdiagnosing overload vs material defect.
4. **Fundamental concepts (English + Sinhala)**:
   - **Symptom vs Cause (ලක්ෂණය vs මූලික හේතුව)**: A visible crack (`FAIL-CRACK`) is an observation that requires process + microstructure + history before assigning a cause.
   - **Elastic vs Plastic Deformation (ප්‍රත්‍යාස්ථ vs ස්ථිර ප්ලාස්ටික් විරූපණය)**: Elastic deformation springs back when load is removed; **plastic deformation** leaves a **persistent** shape change after unloading (`SCIENTIFIC-003`).
5. **Contextual records**: `SCIENTIFIC-003` (`SCI-003`).
6. **Sources**: `SCI-001`, `SCI-003` (University Physics Vol 1), `SYS-001`.
7. **CLIPS rules (9)**: `FAIL-CRACK`, `FAIL-DEFORMATION`, `FAIL-SEPARATE-EVIDENCE`, `FAIL-HISTORY-GAP`, `FAIL-MICROSTRUCTURE-LINK`, `DIA-SYMPTOM-CRACK`, `DIA-SYMPTOM-DEFORMATION`, `DIA-ELASTIC-RESPONSE`, `DIA-PERMANENT-SET`, `DIA-PLASTIC-BEHAVIOUR` (note: `kb6_failure.clp` contains these 10 productions—see `03_RULE_STUDY_GUIDE.md` for exact line numbers).
8. **Exact input fields (6)**:
   - `crack`, `deformation`, `process_records`, `prior_inspection`, `microstructure`, `persistent`.
9. **Why asked**: To separate visible symptoms (`crack`, `deformation`) from physical mechanisms (`elastic` vs `plastic` behaviour) and require manufacturing/inspection history.
10. **Derivable conclusions**: Symptom classification (`FAIL-CRACK`, `DIA-SYMPTOM-CRACK`), elastic response (`DIA-ELASTIC-RESPONSE`), permanent set & plastic behaviour (`DIA-PERMANENT-SET`, `DIA-PLASTIC-BEHAVIOUR`), history gap (`FAIL-HISTORY-GAP`).
11. **Cannot determine**: Legal liability, root-cause certainty without physical fractography, or safety certification.
