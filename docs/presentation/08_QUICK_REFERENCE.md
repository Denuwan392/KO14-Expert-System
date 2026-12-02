# 08 — One-Page Quick Reference (Code, Rules & Viva Commands)

## 1. Core Architecture Files
- **CLIPS Engine & Inference Loop**: `backend/app/inference/engine.py`
  - `ClipsEngine.environment` (`engine.py:61`) — creates isolated `clips.Environment()`, loads `manifest.json`, asserts `rule-provenance`, `passage`, `eligible-source`.
  - `ClipsEngine.consult` (`engine.py:116`) — asserts `investigation`, `technical-input`, `profile-query`, `test-report`, `comparison`; separates `questions` vs `deferred_questions`.
  - `ClipsEngine.acquire` (`engine.py:192`) — checks candidate completeness, lexical/semantic flags, and `predicate_extent` (`equal`, `broader`, `narrower`, `intersection`).
  - `ClipsEngine.evaluate` (`engine.py:264`) — `while agenda := list(env.activations()): env.run(1)` captures native `agenda`, `conflict_set`, `fired`, `basis` fact IDs, and `produced` fact IDs.
- **Workflows & Versioning**: `backend/app/services/workflows.py`
  - `Workflows.consult` (`workflows.py:36`), `Workflows.answer` (`workflows.py:47`), `Workflows.acquire` (`workflows.py:60`), `Workflows.submit` (`workflows.py:81`), `Workflows.review` (`workflows.py:92`).
- **Templates & Tasks**: `backend/expert_system/templates/domain.clp`, `backend/expert_system/tasks.json`, `backend/expert_system/manifest.json`
- **Frontend Consultation UI**: `frontend/src/features/consultation/consultationPage.js`

---

## 2. Top 15 Academically Important CLIPS Productions (Verified Line Ranges)

| # | Rule ID | File & Lines | Salience | Source | Role |
|---|---|---|---|---|---|
| 1 | `STR-GOAL-SEED` | `backend/expert_system/rules/questioning.clp:20-26` | 60 | `SYS-001` | Seeds minimal initial question for selected goal |
| 2 | `STR-EVIDENCE-DEPENDENCY` | `backend/expert_system/rules/questioning.clp:32-38` | 60 | `SYS-001` | Activates dependent follow-up question when evidence arrives |
| 3 | `STR-INSUFFICIENT-OUTCOME` | `backend/expert_system/rules/questioning.clp:44-51` | -100 | `SYS-001` | Emits explicit limitation when no substantive finding fires |
| 4 | `EXP-EVIDENCE-001` | `backend/expert_system/rules/explanation.clp:5-16` | -5 | `SYS-001` | Logs `explanation-event` linking hypothesis to observations |
| 5 | `MAT-IDENTITY-GAP` | `backend/expert_system/rules/kb1_materials.clp:5-10` | 20 | `SL-004` | Appearance/recycled origin cannot establish steel grade |
| 6 | `MAT-CAST-IRON-CONTEXT` | `backend/expert_system/rules/kb1_materials.clp:63-70` | 20 | `SCI-009` | Cast-iron family + composition + provenance -> graphite subtype check |
| 7 | `HIS-SICKLE` | `backend/expert_system/rules/kb2_indigenous.clp:98-106` | 20 | `SL-005` | Maps `de-keti` to sickle within cited Sri Lankan vocabulary |
| 8 | `HIS-KURAKKAN-FORM` | `backend/expert_system/rules/kb2_indigenous.clp:196-205` | 20 | `SL-005` | Differentiates `kurakkan` + `smaller` historical reaping form |
| 9 | `IND-OIL-CLAIM` | `backend/expert_system/rules/kb2_indigenous.clp:29-34` | 20 | `SL-004` | Flags oil-quenching claims as undocumented; no recipe generated |
| 10 | `HT-MARTENSITIC-CONTEXT` | `backend/expert_system/rules/kb3_heat_treatment.clp:29-34` | 20 | `SCI-001` | Martensite reported -> requires tempering & alloy context |
| 11 | `QLT-INTERVAL-OVERLAP` | `backend/expert_system/rules/kb4_testing.clp:98-103` | 10 | `SCI-006` | Measurement `[v-u, v+u]` straddles `[min, max]` -> inconclusive |
| 12 | `SUR-CORROSION` | `backend/expert_system/rules/kb5_surface.clp:16-21` | 20 | `SCI-002` | Corrosion reported -> electrochemical deterioration possible |
| 13 | `SUR-CONTRADICT-ABRASION` | `backend/expert_system/rules/kb5_surface.clp:82-87` | 0 | `SYS-001` | Explicit `abrasion=no` contradicts alternative abrasion hypothesis |
| 14 | `DIA-PLASTIC-BEHAVIOUR` | `backend/expert_system/rules/kb6_failure.clp:141-148` | 20 | `SCI-003` | Persistent deformation -> plastic behaviour possible |
| 15 | `ACQ-REQUIRED-FIELD` | `backend/expert_system/rules/acquisition.clp:6-13` | 45 | `SYS-001` | Blocks incomplete candidate rules missing required metadata |

---

## 3. Copyable VS Code Commands (Run from Repository Root)

```bash
code -g backend/expert_system/rules/questioning.clp:20
code -g backend/expert_system/rules/kb1_materials.clp:63
code -g backend/expert_system/rules/kb2_indigenous.clp:196
code -g backend/expert_system/rules/kb4_testing.clp:98
code -g backend/expert_system/rules/kb5_surface.clp:82
code -g backend/expert_system/rules/kb6_failure.clp:141
code -g backend/app/inference/engine.py:264
```

---

## 4. Key Distinctions to State Clearly in Your Viva
1. **Salience vs Agenda Order**: Salience (`60`, `20`, `10`, `0`, `-5`, `-100`) is explicit rule priority; equal-salience activations are ordered by CLIPS `BREADTH` strategy.
2. **Evidence States**: `supported`, `possible`, `contradicted`, `insufficient evidence` — qualitative only, **no probabilities**.
3. **`No` vs `Unknown`**: `No` can contradict an alternative (`SUR-CONTRADICT-ABRASION`); `Unknown` moves the question to `deferred_questions` without guessing.
4. **Domain vs Policy vs Metaknowledge**: Metallurgy/history (`MAT-*`, `HIS-*`, `HT-*`, `SUR-*`, `DIA-*`), reasoning/questioning (`STR-*`, `EXP-*`), and acquisition/validation (`ACQ-*`, `VAL-*`).
