# 05 — Detailed Inference Walkthrough (3 Strongest Native CLIPS Traces)

All trace data below is captured verbatim from `docs/presentation/demonstrations.json` executed through `ClipsEngine.consult` (`backend/app/inference/engine.py:116`) and `ClipsEngine.evaluate` (`engine.py:264`).

---

## Crucial Concepts: Don't Confuse These Four!

| Term | Where It Lives | Meaning in KO14 |
|---|---|---|
| **Production Salience** | `(declare (salience N))` in `.clp` | Controls **which rule fires first** on the CLIPS agenda (`60` questioning -> `20` domain findings -> `10` interval quality -> `0` cover/contradict -> `-5` explanation -> `-100` insufficient-outcome fallback). |
| **Agenda Order (BREADTH)** | `env.strategy = clips.Strategy.BREADTH` (`engine.py:67`) | Among activations of **equal salience**, CLIPS uses `BREADTH` (oldest-matched activations fire first in FIFO order). Agenda position is **not** diagnostic confidence. |
| **Question Priority** | `(question ... (priority P))` sorted by `(-f.priority, f.code)` (`engine.py:352`) | Controls **which pending question is shown first** to the user in the UI (`questions[0]`), independent of rule salience. |
| **Evidence State** | `(slot state ...)` on findings | Qualitative conclusion status: `supported`, `possible`, `contradicted`, or `insufficient evidence`. Never a probability. |

---

## Walkthrough 1 — Surface Engineering: Cover-and-Differentiate (`demo5_surface`)

### 1. Initial User Inputs
- Task: `surface`, Scope: `normal`
- Observations: `corrosion = "yes"`, `abrasion = "no"`

### 2. Facts Asserted Into CLIPS (`engine.py:118-130`)
- `f-215`: `(investigation (task "surface") (scope "normal"))`
- `f-216`: `(technical-input (key "corrosion") (value "yes"))`
- `f-217`: `(technical-input (key "abrasion") (value "no"))`
- Remaining unentered fields (`roughness_parameter`, `specification`, `same_scale`, `moisture`, `ferrous`) asserted as `"unknown"`.

### 3. Working Memory Before Inference
- Loaded templates (`domain.clp`), 31 `passage` facts, `rule-provenance` facts (`f-130` for `SUR-CORROSION`, `f-162` for `SUR-COVER-ABRASION`), `eligible-source` facts, plus `f-215..f-222`.

### 4–10. Step-by-Step Native Execution (`env.run(1)`)
- **Step 1**: Conflict set has 7 activations (`STR-GOAL-SEED` at salience `60`, `STR-EVIDENCE-DEPENDENCY` ×3 at `60`, `SUR-CORROSION` at `20`, `SUR-COVER-ABRASION` at `0`, `STR-INSUFFICIENT-OUTCOME` at `-100`). **Selected**: `60 STR-GOAL-SEED: f-215,*,f-53` -> produces `f-223` (initial question).
- **Steps 2–4**: `60 STR-EVIDENCE-DEPENDENCY` fires 3 times (`f-215,f-85,f-216`, `f-215,f-84,f-216`, `f-215,f-74,f-216`) -> produces follow-up questions `f-224`, `f-225`, `f-226` (roughness, moisture, ferrous).
- **Step 5**: **Selected**: `20 SUR-CORROSION: f-215,f-216` -> produces `f-227`:
  `(hypothesis (code "corrosion_possible") ... (state "possible") (priority 20))`
- **Step 6**: **Selected**: `0 SUR-COVER-ABRASION: f-215,f-216,*` -> **MOLE-style covering**: asserts `f-228` `(hypothesis (code "abrasion_possible") ... (state "possible"))`. Notice `STR-INSUFFICIENT-OUTCOME` (`-100`) drops off the agenda because a hypothesis now exists!
- **Step 7**: **Further activation triggered by `f-228`!** `f-228` + `f-217 (abrasion=no)` matches `SUR-CONTRADICT-ABRASION` (`salience 0`)! **Selected**: `0 SUR-CONTRADICT-ABRASION: f-215,f-228,f-217` -> produces `f-229` `(contradicting-evidence (code "abrasion_possible") ... (state "contradicted"))`.
- **Steps 8–9**: `-5 EXP-EVIDENCE-001` fires twice (`f-227,f-130` and `f-228,f-162`), producing `explanation-event` facts `f-230` and `f-231`.

### 11–12. Final Conclusion & Explanation
- `corrosion_possible` stays `possible` (`SUR-CORROSION`, `SCI-002`); `abrasion_possible` becomes `contradicted` (`SUR-CONTRADICT-ABRASION`, `SYS-001`). Clicking **Inspect Rule** passes `consultationId` and `factId=229` to Rule Explorer to display `f-215, f-228, f-217` as native premises.

---

## Walkthrough 2 — Indigenous Technology: Chained Historical Classification (`demo2_indigenous`)

### 1. Initial User Inputs
- Task: `indigenous`, `term = "de-keti"`, `crop = "kurakkan"`, `size = "smaller"`
- Observations: `published_source = "yes"`, `historical_context = "yes"`, `locality = "yes"`

### 2–3. Asserted Facts
- `f-215`: `(investigation (task "indigenous") (scope "normal"))`
- `f-217`: `(profile-query (term "de-keti") (crop "kurakkan") (size "smaller"))`
- `f-218..f-220`: `technical-input` for `published_source`, `historical_context`, `locality` (`"yes"`)
- Pre-loaded `passage` facts: `f-208` (`INDIGENOUS-007`), `f-209` (`INDIGENOUS-008`).

### 4–10. Step-by-Step Native Execution
- **Steps 1–2**: `60 STR-EVIDENCE-DEPENDENCY` fires twice -> produces `f-222`, `f-223`.
- **Step 3**: `20 HIS-SICKLE: f-217,f-208` fires -> matches `de-keti` + `INDIGENOUS-007` -> produces `f-224` `(hypothesis (code "sickle") ... (state "supported"))`.
- **Step 4**: `20 IND-HISTORICAL-SCOPE: f-215,f-218,f-219,f-220` fires -> produces `f-225` `(classification-result (code "documented_context") ... (state "possible"))`.
- **Step 5 (Chained Activation!)**: Because Step 3 produced `f-224` (`sickle`), `20 HIS-KURAKKAN-FORM: f-224,f-217,f-209` entered the agenda and now fires! Produces `f-226` `(hypothesis (code "kurakkan_form") ... (state "possible"))`.
- **Steps 6–7**: `-5 EXP-EVIDENCE-001` fires twice for `f-224` and `f-226`.

### 11–12. Final Conclusion
- `sickle` (`supported`, `SL-005`), `kurakkan_form` (`possible`, `SL-005`), and `documented_context` (`possible`, `SL-002`). Demonstrates true multi-hop forward chaining from a Sinhala term + contextual `passage` fact to subtype differentiation!

---

## Walkthrough 3 — Quality Assessment: Uncertainty Interval Overlap (`demo4_testing_quality`)

### 1. Initial User Inputs
- Task: `quality`
- Measurement: `Rockwell`, `HRC`, `value = 30`, `uncertainty = 1`
- Requirement: `lower = 30`, `upper = 40`

### 2–3. Facts Asserted (`engine.py:131-146`)
- `f-215`: `(investigation (task "quality") (scope "normal"))`
- `f-220`: `(test-report (parameter "hardness"))`
- `f-221`: `(comparison (comparable "yes") (low 29.0) (high 31.0) (minimum 30.0) (maximum 40.0))`

### 4–10. Step-by-Step Native Execution
- **Step 1**: Conflict set = `['60 STR-GOAL-SEED: f-215,*,f-52', '10 QLT-INTERVAL-OVERLAP: f-221', '-100 STR-INSUFFICIENT-OUTCOME: f-215,*,*,*']`. `STR-GOAL-SEED` fires (`f-222`).
- **Step 2**: `10 QLT-INTERVAL-OVERLAP: f-221` fires because `(low 29.0) < (minimum 30.0)` while `(high 31.0) >= (minimum 30.0)` -> produces `f-223` `(classification-result (code "overlap") (state "insufficient evidence") ...)`. Because a classification was asserted, `-100 STR-INSUFFICIENT-OUTCOME` is suppressed!

### 11–12. Final Conclusion
- `overlap` (`insufficient evidence`, `QLT-INTERVAL-OVERLAP`, `SYS-001`) — mathematically honest quality assessment when measurement uncertainty crosses a specification boundary.
