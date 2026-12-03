# Final Demo Quick Reference (Today's Presentation Cheat Sheet)

**Baseline:** 94 CLIPS productions · 37 contextual records · 31 sources · Knowledge v2 · `BREADTH + Salience`

---

## Demo 1 — Unknown Recycled Metal (`KB1`)
- **Click:** Consultation → **Material Identification and Selection** → **Investigate**
- **Setup:** `Do you have a record showing what type of metal this is?` = **No** → **Start investigation**
- **Answer:** Magnet **Yes** → File slides off **Yes** → Leaf spring **Yes** → Dense star sparks **Yes**
- **Conclusions (`POSSIBLE`):** `identity_unresolved` (`MAT-IDENTITY-GAP`), `high_carbon_candidate` (`MAT-SPARK-HIGH-CARBON`), `spring_steel_candidate` (`MAT-RECYCLED-LEAF-SPRING`)
- **VS Code:** `code -g backend/expert_system/rules/kb1_materials.clp:150`
- **Backup Screenshots:** `screenshots/practical_1_en.png` / `screenshots/practical_1_si.png`

---

## Demo 2 — Indigenous *De-keti* & Coconut-Oil Quenching (`KB2 + KB3`)
- **Click:** Consultation → **Indigenous Blacksmithing Technology** → **Investigate**
- **Setup:** `Published source` = **Yes**, `Published term` = `de-keti` → **Start investigation**
- **Answer:** Historical period **Yes** → Locality **Yes** → Coconut-oil **Yes** → Crop **Kurakkan** → Smaller form **Smaller**
- **Conclusions:** `sickle` (`SUPPORTED`, `HIS-SICKLE`) → chains to `kurakkan_form` (`POSSIBLE`, `HIS-KURAKKAN-FORM`); plus `oil_vs_water_cooling_physics` (`POSSIBLE`, `HT-QUENCH-MEDIA-CONTEXT`) & `oil_research_question` (`IND-OIL-CLAIM`)
- **VS Code:** `code -g backend/expert_system/rules/kb2_indigenous.clp:196` & `code -g backend/expert_system/rules/kb3_heat_treatment.clp:64`
- **Backup Screenshots:** `screenshots/practical_2_en.png` / `screenshots/practical_2_si.png`

---

## Demo 3 — Manufacturing Cracks & Residual Stress (`KB6`)
- **Click:** Consultation → **Manufacturing Failure Analysis** → **Investigate**
- **Setup:** `Is there a visible crack on the metal?` = **Yes** → **Start investigation**
- **Answer:** Manufacturing steps **Yes** → Microscope report **Yes** → Previous inspection **Yes**
- **Conclusions (`POSSIBLE`):** `crack_symptom` (`FAIL-CRACK`), `thermal_residual_stress_candidate` (`FAIL-QUENCH-RESIDUAL-STRESS`)
- **VS Code:** `code -g backend/expert_system/rules/kb6_failure.clp:154`
- **Backup Screenshots:** `screenshots/practical_3_en.png` / `screenshots/practical_3_si.png`

---

## Live Language Switch Tip (Show During Demo!)
Click **Language EN / භාෂාව SI** right inside any completed consultation: all questions, findings, contextual help, and structured Academic View trace cards switch cleanly between simplified English and natural Sinhala **without losing answers or re-running CLIPS**.
