# Localization Coverage & Bilingual Verification Report

**Audit Date:** 2026-12-03  
**Canonical Baseline Preserved:** 94 executable CLIPS productions, 37 contextual records, 31 registered sources, `dummy.html` untouched byte-for-byte.

---

## 1. Programmatic Audit Results (`frontend/src/tests/localization.test.js`)

| Application Area | Coverage Status | Verified Details |
|---|---|---|
| **Global UI Dictionary (`en.json` / `si.json`)** | **100% key parity** | Every key in `en.json` has a non-empty natural Sinhala equivalent in `si.json` (verified by `localization.test.js`). |
| **Consultation Domain Cards & Navigation** | **100% EN + SI** | Sidebar, engine status, domain cards (`KB1`–`KB6`), active domain header, and mode controls localized. |
| **All 39 Observation Fields (`FIELD_TRANSLATIONS`)** | **39 / 39 (100%)** | Every canonical field in `backend/expert_system/tasks.json` has simplified English and natural Sri Lankan Sinhala in `frontend/src/i18n/bilingual.js`. |
| **Contextual Help (`QUESTION_HELP`)** | **8 key technical/workshop questions** | Covers `documentation`, `magnetic_attraction`, `file_skates`, `spark_dense_bursts`, `recycled_leaf_spring`, `microstructure`, `oil_claim`, `process_records` in both EN and SI. |
| **Finding & Recommendation Narratives (`FINDING_NARRATIVES`)** | **16 core findings/recommendations** | Plain-English + natural Sinhala explanations preserving exact qualitative evidence states (`supported`, `possible`, `contradicted`, `insufficient evidence`). |
| **Academic View (`assessment.js`)** | **100% EN + SI structured breakdown** | Replaced raw JSON dump with localized structured rows (*Triggered rule*, *Source provenance*, *Derived fact*, *Matched conditions*). |
| **Status & Limitations (`bilingual.js`)** | **100% EN + SI** | `localizedLimitations` and `localizedStoppingReason` translate session status and epistemic boundaries into Sinhala. |

---

## 2. Intentionally Untranslated Technical Items & Known Boundaries
- **Intentionally preserved in canonical form**: CLIPS rule IDs (`MAT-SPARK-HIGH-CARBON`, `HT-QUENCH-MEDIA-CONTEXT`), native CLIPS fact strings in Academic View / Inference Laboratory, source citation titles (`Mediaeval Sinhalese Art`, `SL-005`), and file paths.
- **Dynamic `EXT-*` approved rules**: Dynamically compiled user rules display their author-submitted statement text cleanly with localized qualitative state badges and rule-inspection links.
- **Secondary pages (`Rule Explorer`, `Evaluation & Demo`, `Project Methodology`)**: Page headings and primary controls use `t(...)`; raw `.clp` code and synthetic developer scenarios remain in English as technical artifacts.

---

## 3. Real Chrome EN/SI Parity Verification (`bilingual_parity.json`)
Executed all 3 practical examples in Google Chrome (`1440×900`), switching from English to Sinhala mid-consultation:
- **Practical 1 (Unknown Recycled Metal)**: Contextual help verified (`true`), Sinhala text rendered (`true`), horizontal overflow (`enOverflow: false`, `siOverflow: false`), identical fired rules (`11` firings) and findings (`identity_unresolved`, `high_carbon_candidate`, `spring_steel_candidate`).
- **Practical 2 (Indigenous + Coconut-Oil Physics)**: Sinhala text rendered (`true`), zero overflow (`false`), identical fired rules (`11` firings) and findings (`sickle`, `kurakkan_form`, `oil_vs_water_cooling_physics`, `documented_context`, `oil_research_question`).
- **Practical 3 (Manufacturing Crack & Residual Stress)**: Contextual help verified (`true`), Sinhala text rendered (`true`), zero overflow (`false`), identical fired rules (`8` firings) and findings (`crack_symptom`, `thermal_residual_stress_candidate`).
