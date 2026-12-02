# International Metallurgical Science Knowledge Register

This register covers the Phase 4 international metallurgical concepts needed to connect practical workshop observations with scientific explanations in English and Sinhala, without fabricating recipes or exceeding evidence limits.

---

## `MET-K-01` — Hardening & Austenitizing-to-Martensite Transformation
- **Domain:** KB3 (`thermal`)
- **English Title:** Hardening Principles and Martensite Formation
- **Sinhala Title:** වානේ දැඩි කිරීම (Hardening) සහ මාටෙන්සයිට් සෑදීම
- **Simple English Explanation:** Heating medium/high-carbon steel into the red-hot austenite region and cooling it faster than the critical cooling rate traps carbon atoms in a strained crystal lattice called **martensite**—making the steel very hard, yet brittle until tempered.
- **Natural Sinhala Explanation:** මධ්‍යම හෝ ඉහළ කාබන් වානේ රත් කොට ක්ෂණිකව සිසිල් කිරීමෙන් (quenching) කාබන් අණු සිරවී **මාටෙන්සයිට් (Martensite)** නම් ඉතා දැඩි ව්‍යුහය සෑදේ. මෙය ඉතා දැඩි වුවද, පදම් කිරීමට (tempering) පෙර ඉතා බිඳෙන සුළු වේ.
- **Original Source:** ASM Subject Guide: Heat Treating (`SCI-008`), Bhadeshia (`SCI-006`).
- **Type of Knowledge:** Documented scientific principle.
- **Applicability:** Explains why file-hard quenched carbon steel can snap under shock if untempered.
- **Required Observations:** `martensite_reported=yes` or post-quench `file_test=skates` + `carbon_class != low`.
- **Exceptions:** Low-carbon mild steel (< ~0.2% C) cannot achieve high martensitic hardness by simple quenching.
- **Alternative Interpretations:** High hardness can also come from cold work-hardening or white cast iron.
- **Evidence Limitations:** Does not output furnace temperature schedules.
- **Validation Status:** `scientific-principle` (partially in `HT-MARTENSITIC-CONTEXT`).

---

## `MET-K-02` — Quenching Media Severity & Cooling Stages
- **Domain:** KB3 / KB6 (`thermal`, `failure`)
- **English Title:** Quenching Severity (Water/Brine vs. Oil vs. Air) and Cracking Risk
- **Sinhala Title:** සිසිලන මාධ්‍යවල තීව්‍රතාව (ජලය, තෙල්, වාතය) සහ පැලීමේ අවදානම
- **Simple English Explanation:** Water/brine extracts heat very rapidly (high hardness, high risk of thermal shock, warping, and quench cracks); oil cools more moderately through the lower martensite range (lower distortion and cracking risk); air cools slowest (suitable only for air-hardening alloy steels or normalizing).
- **Natural Sinhala Explanation:** ජලය මගින් ඉතා වේගයෙන් තාපය ඉවත් කරන නිසා දැඩි බව වැඩි වුවද ලෝහය ඇදවීමේ හා පැලීමේ අවදානම ඉහළය. තෙල් මගින් මධ්‍යස්ථ වේගයකින් සිසිල් කරන නිසා පැලීමේ අවදානම අඩු වේ.
- **Original Source:** ASM Heat Treating (`SCI-008`); vegetable/mineral oil cooling-curve studies.
- **Type of Knowledge:** Documented scientific principle.
- **Applicability:** Connects traditional oil vs water quenching choices to distortion and quench-cracking physics.
- **Validation Status:** `scientific-principle` (proposed `HT-QUENCH-MEDIA-CONTEXT`).

---

## `MET-K-03` — Tempering (Restoring Toughness After Quenching)
- **Domain:** KB3 (`thermal`)
- **English Title:** Tempering Martensite: Trading Peak Hardness for Toughness
- **Sinhala Title:** පදම් කිරීම (Tempering): බිඳෙන සුළු බව අඩු කර ශක්තිමත් බව ලබා ගැනීම
- **Simple English Explanation:** Reheating quenched martensite to a controlled sub-critical temperature allows trapped carbon to precipitate as fine carbides, relieving internal stress and increasing **toughness** so blades do not shatter on impact.
- **Natural Sinhala Explanation:** නිවා දැමූ වානේ නැවත මධ්‍යස්ථ උෂ්ණත්වයකට රත් කර සිසිල් කිරීමෙන් (පදම් කිරීම) අභ්‍යන්තර ආතතිය අඩු වී, කම්පනයට ඔරොත්තු දීමේ හැකියාව (toughness) වැඩි වේ.
- **Original Source:** Bhadeshia (*Tempered Martensite*, `SCI-006`).
- **Type of Knowledge:** Documented scientific principle (`HT-FACT-TEMPERING`, `HT-TEMPERING-EFFECTS`).
- **Exceptions:** Secondary hardening and temper embrittlement in certain alloy steels (`SCI-006`).
- **Validation Status:** `source-verified` (already active in `HT-TEMPERING-EFFECTS`).

---

## `MET-K-04` — Annealing & Normalizing (Softening and Grain Refinement)
- **Domain:** KB3 (`thermal`)
- **English Title:** Annealing vs. Normalizing for Machinability and Grain Uniformity
- **Sinhala Title:** ඇනීලිං (මෘදු කිරීම) සහ නෝමලයිසිං (ධාන්‍ය ව්‍යුහය සමතුලිත කිරීම)
- **Simple English Explanation:** **Annealing** (very slow cooling, e.g., in ashes/furnace) softens steel and relieves forging stress so it can be filed or drilled easily. **Normalizing** (cooling in still air after uniform heating) refines coarse grains left by high-temperature forging before final hardening.
- **Natural Sinhala Explanation:** රත් කළ වානේ අළු තුළ හෝ උදුනේ ඉතා සෙමින් නිවීම (**Annealing**) මගින් ලෝහය මෘදු වී පීරි ගෑම හා සිදුරු කිරීම පහසු වේ. සාමාන්‍ය වාතයේ නිවීම (**Normalizing**) මගින් තැලීමේදී ඇති වූ රළු අභ්‍යන්තර ව්‍යුහය සියුම් හා ඒකාකාරී කරයි.
- **Original Source:** ASM Subject Guide: Heat Treating (`SCI-008`).
- **Type of Knowledge:** Documented scientific principle.
- **Applicability:** Explains why forged agricultural blades are normalized before quenching and annealed before filing.
- **Validation Status:** `scientific-principle` (proposed `HT-ANNEAL-NORMALIZE-CONTEXT`).

---

## `MET-K-05` — Hardness, Toughness, Ductility & Brittleness
- **Domain:** KB3 / KB4 / KB6 (`thermal`, `testing`, `failure`)
- **English Title:** Mechanical Property Trade-offs: Hardness vs. Toughness & Ductility
- **Sinhala Title:** දැඩි බව, කම්පන ඔරොත්තුව (Toughness), නම්‍යශීලී බව සහ බිඳෙන සුළු බව
- **Simple English Explanation:** **Hardness** resists indentation/wear; **ductility** allows permanent bending without breaking; **toughness** absorbs impact energy without fracturing; **brittleness** causes sudden fracture with little warning. Increasing hardness often reduces ductility and toughness.
- **Natural Sinhala Explanation:** **දැඩි බව (Hardness)** යනු සීරීම් හා ගෙවීම්වලට ඔරොත්තු දීමයි. **නම්‍යශීලී බව (Ductility)** යනු නොකැඩී නැවීමේ හැකියාවයි. **බිඳෙන සුළු බව (Brittleness)** ඇති විට ලෝහය නොනැමී ක්ෂණිකව කැඩී යයි.
- **Original Source:** OpenStax University Physics (`SCI-003`), MIT Tensile Testing (`SCI-007`), NIST SP 960-5 (`SCI-004`).
- **Validation Status:** `source-verified`.

---

## `MET-K-06` — Thermal Distortion, Residual Stress & Quench Cracking
- **Domain:** KB6 (`failure`)
- **English Title:** Thermal Distortion, Residual Stress, and Quench-Cracking Mechanisms
- **Sinhala Title:** තාප විකෘති වීම (Warping), අභ්‍යන්තර ආතතිය සහ නිවීමේදී පැලී යාම
- **Simple English Explanation:** Uneven heating or rapid cooling causes thick and thin sections of a forged tool to contract at different rates and transform to martensite (which expands in volume) at different times. This creates **residual stress** that warps the blade or initiates **quench cracks**.
- **Natural Sinhala Explanation:** ලෝහයේ ඝන සහ තුනී කොටස් අසමාන ලෙස රත් වීම හෝ වේගයෙන් සිසිල් වීම නිසා අභ්‍යන්තර ආතතිය (residual stress) ඇති වී තලය ඇදවීම හෝ පැලී යාම සිදු විය හැකිය.
- **Original Source:** Failure Analysis and Prevention (`SCI-001`), ASM Heat Treating (`SCI-008`).
- **Type of Knowledge:** Documented engineering principle.
- **Applicability:** Failure analysis when cracks or warping appear immediately after quenching or forging.
- **Validation Status:** `scientific-principle` (proposed `FAIL-THERMAL-RESIDUAL-STRESS`).
