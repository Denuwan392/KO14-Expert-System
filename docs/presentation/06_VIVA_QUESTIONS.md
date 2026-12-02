# 06 — Lecture Theory Mapping & 32 Viva Questions and Answers

---

## Part A — Mapping KO14 to Expert Systems Lecture Theory

| Concept | Theoretical Definition | How KO14 Implements It | Exact File & Symbol | Demo Example |
|---|---|---|---|---|
| **Expert System Shell** | Domain-independent inference & working-memory runtime | CLIPS via `clipspy` (`clips.Environment()`) | `backend/app/inference/engine.py:66` (`ClipsEngine.environment`) | Fresh isolated env per request |
| **Knowledge Base** | Declarative facts + `IF->THEN` rules separated from engine | 10 `.clp` rule files + `facts/domain.clp` + `knowledge_base/*.json` | `backend/expert_system/rules/*.clp`, `manifest.json` | 87 rules, 31 records, 28 sources |
| **Inference Engine** | Pattern matcher + agenda executor driving rules over WM | `ClipsEngine.evaluate` stepping `env.run(1)` | `backend/app/inference/engine.py:264` | 9-step trace in Demo 5 |
| **Working Memory** | Dynamic fact store holding case inputs & derived facts | Native CLIPS fact list (`f-1 .. f-N`) | `engine.py:118-146, 272` | `(technical-input (key "corrosion") (value "yes"))` |
| **User Interface** | Structured consultation, lab inspection & acquisition screens | Vanilla JS SPA with 3-stage consultation & Academic View | `frontend/src/features/consultation/consultationPage.js` | Guided buttons + 4-tab Assessment |
| **Domain Knowledge** | Subject-matter facts & rules (metallurgy & history) | `kb1_materials.clp`..`kb6_failure.clp` + `passage` facts | `kb1_materials.clp:63` (`MAT-CAST-IRON-CONTEXT`) | Grey vs spheroidal cast iron |
| **Problem-Solving Knowledge** | Control strategy for questioning, covering, fallback | `questioning.clp` (`STR-*`) + `SUR-COVER-ABRASION` | `questioning.clp:20, 32, 44` | Asking differentiating follow-ups |
| **Metaknowledge** | Knowledge about knowledge (completeness, overlap, source eligibility) | `acquisition.clp` (`ACQ-*`) + `validation.clp` (`VAL-*`) + `predicate_extent` | `engine.py:38`, `validation.clp:119` | Blocking duplicate or vague rules |
| **Production-Rule Representation** | Modular `defrule` LHS patterns -> RHS `assert` actions | Standard CLIPS `(defrule ID ... => (assert ...))` | All 87 rules in `rules/*.clp` | `HIS-SICKLE` (`kb2_indigenous.clp:98`) |
| **Forward Chaining** | Data-driven reasoning from observations to conclusions | CLIPS Rete match -> fire until agenda empty (`limit=128`) | `engine.py:268-288` | `HIS-SICKLE` -> `HIS-KURAKKAN-FORM` |
| **Conflict Set** | Set of all currently satisfied rule activations | Captured via `list(env.activations())` before each firing | `engine.py:268, 276` | Step 1 of Demo 5 (7 activations) |
| **Conflict Resolution** | Selecting which activation fires next | Explicit `salience` + `clips.Strategy.BREADTH` | `engine.py:67` | `60` (`STR-*`) before `20` before `0` |
| **Intelligent Questioning** | Asking only relevant/dependent questions | `STR-GOAL-SEED` + `STR-EVIDENCE-DEPENDENCY` + priority sort | `questioning.clp:20, 32`, `engine.py:352` | Asking `abrasion` after `corrosion` |
| **Cover-and-Differentiate** | Propose candidate explanations covering symptom, then rule out alternatives | `SUR-COVER-ABRASION` + `SUR-CONTRADICT-ABRASION` | `kb5_surface.clp:71, 82` | `corrosion=yes, abrasion=no` |
| **MOLE-Inspired Reasoning** | Simplified/inspired cover-and-differentiate (not full MOLE) | Finite curated dependency policy + explicit contradiction | `kb5_surface.clp`, `questioning.clp` | Explicitly stated as MOLE-inspired |
| **Knowledge Acquisition** | Eliciting new structured rules from domain statements | Draft -> CLIPS checks -> Submit -> Admin Review -> `EXT-*` | `workflows.py:60-115`, `acquisition.clp` | Synthetic candidate exercise |
| **Knowledge Validation** | Checking completeness, duplicates, subsumption, contradiction, source scope | `VAL-*` CLIPS rules + `predicate_extent` in Python | `validation.clp`, `engine.py:38` | `VAL-DUPLICATE` (`validation.clp:119`) |
| **Explanation Facility** | Showing *why* a conclusion was reached and *how* it fired | `EXP-EVIDENCE-001` + `premises` + `Inspect Rule` + Inference Lab | `explanation.clp:5`, `engine.py:285` | Exact `.clp` line + `f-*` premises |
| **Incomplete Information** | Handling `"unknown"` without guessing or failing | Moves `"unknown"` questions to `deferred_questions` | `engine.py:148-154` | `evidence_status.unavailable` |
| **Qualitative Uncertainty** | Expressing confidence without fake probabilities | 4 qualitative states + numeric measurement interval `[v-u, v+u]` | `domain.clp`, `kb4_testing.clp:98` | `QLT-INTERVAL-OVERLAP` |
| **KB Extension** | Safely adding approved rules with version history & rollback | Append-only `Version` records + generated `EXT-*.clp` | `workflows.py:92-145` | Rollback preserves old consultations |

---

## Part B — 32 Likely Viva Questions & Concise Answers

1. **Why did you choose this domain?**  
   Sri Lankan traditional blacksmithing (*kammalkaru* craft) has rich historical/tacit knowledge that is poorly formalized, while modern metallurgy relies on strict explicit evidence. Combining them makes an ideal explainable Expert System case study.
2. **What is the local Sri Lankan relevance?**  
   The name KO14 comes from archaeological site **KO14 / SIT 01** at Dehigaha-ala-kanda (Alakolavava). KB2 encodes documented Sinhala blacksmithing terms (*de-keti*, *udalu*, *gal-torapanaya*, *yakede*, *yapas*, *yabora*) from Coomaraswamy (1908) and Sri Lankan archaeometallurgy (`SL-001`..`SL-013`).
3. **Why is this an Expert System and not a normal web app?**  
   Domain decisions are not hardcoded `if/else` statements in Python or JavaScript; they are declarative CLIPS `defrule` productions evaluated by a Rete inference engine (`clipspy`) with conflict-set resolution and working-memory tracing.
4. **Why did you choose CLIPS?**  
   CLIPS is a mature, deterministic, industry-standard production-rule shell supporting `deftemplate`, `salience`, `BREADTH` conflict resolution, and fast Python embedding via `clipspy`.
5. **Where is your knowledge base?**  
   In `backend/expert_system/rules/*.clp` (87 executable productions), `backend/expert_system/templates/domain.clp`, `backend/expert_system/facts/domain.clp`, and contextual records/sources in `backend/knowledge_base/`.
6. **Where is your inference engine?**  
   `ClipsEngine` in `backend/app/inference/engine.py` wraps native `clips.Environment()` and executes `env.run(1)` step-by-step in `ClipsEngine.evaluate` (`engine.py:264`).
7. **Show me an actual production rule.**  
   Open `SUR-CONTRADICT-ABRASION` at `backend/expert_system/rules/kb5_surface.clp:82-87` or `HIS-KURAKKAN-FORM` at `backend/expert_system/rules/kb2_indigenous.clp:196-205`.
8. **How are rules triggered?**  
   When `ClipsEngine.consult` asserts `investigation`, `technical-input`, `profile-query`, and `comparison` facts, CLIPS's Rete network matches rule LHS patterns against working memory and places satisfied rules on the agenda.
9. **How is the conflict set formed?**  
   `list(env.activations())` (`engine.py:268`) captures every rule activation currently satisfied by working memory before each `env.run(1)` step.
10. **How is a rule selected from the conflict set?**  
    First by highest explicit `salience` (e.g., `60` -> `20` -> `10` -> `0` -> `-5` -> `-100`), and among equal-salience activations by CLIPS `BREADTH` strategy (`engine.py:67`).
11. **Does your system use forward or backward chaining?**  
    **Forward chaining** (data-driven): observations enter working memory and fire rules forward to derive hypotheses, questions, classifications, and recommendations.
12. **How does it handle unknown information?**  
    `"unknown"` is distinct from `"no"`. `ClipsEngine.consult` (`engine.py:148-154`) moves questions whose field is `"unknown"` into `deferred_questions` and reports explicit evidence gaps rather than guessing.
13. **How does it acquire knowledge?**  
    Through a 4-stage gated pipeline (`Workflows.acquire` -> `submit` -> `review` in `workflows.py:60-115`): statements start as inert drafts, are checked by `acquisition.clp` and `validation.clp`, and only become executable `EXT-*.clp` rules after admin approval and native regression checks.
14. **Can it validate new knowledge?**  
    Yes. `validation.clp` + `predicate_extent()` (`engine.py:38`) detect missing metadata, duplicate rules, broader/narrower subsumption, intersection overlaps, vague terms, causal overclaiming, and ineligible sources.
15. **Can it learn automatically?**  
    No—intentionally. Unsupervised automatic rule addition risks unsafe or fabricated metallurgy. Human reviewer authorization is mandatory.
16. **How is indigenous knowledge verified?**  
    Every indigenous term and claim is tied to a registered source (`SL-001`..`SL-013`) via `rule-provenance` and `passage` facts, and source eligibility is enforced per scope (`normal` vs `synthetic-demo`).
17. **How is your system different from a chatbot or LLM?**  
    100% deterministic, zero hallucinated rules, finite typed input contracts (no user prose injected into CLIPS), full native working-memory trace, and exact `.clp` line-level auditability.
18. **What are its limitations?**  
    Finite curated question policy; MOLE-inspired rather than full MOLE; source verification is not live blacksmith field validation; no processing recipes, safety certifications, or probabilities.
19. **How did you evaluate the system?**  
    54 backend tests (including `test_coverage.py` proving all 87 rules fire natively, compiler safety, rollback, and data preservation), 19 frontend unit tests, 3 Playwright E2E tests, and 31 browser acceptance checks.
20. **Have you validated it with actual blacksmiths?**  
    No. As documented in `AGENTS.md` and UI disclaimers, we never invent practitioner interviews; historical/indigenous claims are grounded strictly in published academic sources (`SL-*`).
21. **What is the difference between salience and question priority?**  
    Salience orders **rule execution** in CLIPS; question priority (`(-f.priority, f.code)`) orders **which pending question the UI shows first**.
22. **Why is `base_digest` stored on knowledge versions?**  
    To guarantee reproducibility (`engine.py:62`): KO14 refuses to silently replay an old saved consultation if the underlying `.clp` files have changed.
23. **How do you prevent SQLite/CLIPS injection?**  
    User inputs are validated by Pydantic schemas into finite enums/numbers (`tasks.json`); raw user prose is never formatted into CLIPS rule code during consultation.
24. **What happens during version rollback?**  
    Rollback is **append-only** (`workflows.py`): it appends a new version head pointing to the target state, while older consultations keep their original `version` ID and remain inspectable.
25. **How does KB4 handle measurement uncertainty?**  
    `engine.py:142-145` computes `[value - uncertainty, value + uncertainty]` and asserts a `comparison` fact; `QLT-INTERVAL-OVERLAP` (`kb4_testing.clp:98`) flags boundary crossings as `insufficient evidence`.
26. **Why does `STR-INSUFFICIENT-OUTCOME` have salience `-100`?**  
    So it only fires as a last-resort fallback if no domain hypothesis, classification, or recommendation was produced.
27. **Why does `EXP-EVIDENCE-001` have salience `-5`?**  
    So it runs *after* domain hypotheses (`salience 20` or `0`) are asserted, logging `explanation-event` facts without interfering with domain inference.
28. **What is the difference between `User View` and `Expert / Academic View`?**  
    `User View` hides raw JSON/fact internals behind an expandable toggle for readability; `Expert / Academic View` expands all technical reasoning details (`fact_id`, `premises`, `rule`, `source`) for viva inspection.
29. **How does KO14 handle Sinhala localization?**  
    Both `tasks.json` and `frontend/src/i18n/si.js` provide Sinhala labels for domains, UI controls, and qualitative states, while keeping canonical CLIPS symbols (`yes`, `no`, `unknown`) unchanged internally.
30. **What is `predicate_extent` in `engine.py`?**  
    A set-comparison function (`engine.py:38-55`) comparing a candidate's conditions+exceptions against active `EXT-*` rules to classify `equal`, `broader`, `narrower`, or `intersection` relationships for `validation.clp`.
31. **Why are `normal` and `synthetic-demo` scopes separated?**  
    So classroom/synthetic demonstration rules (`DEMO-001`) can be tested in Acquisition/Evaluation without contaminating `normal` engineering consultations (`eligible-source` check in `engine.py:99-113`).
32. **Where does KO14 store its persistent state?**  
    In SQLite (`Document` table with `kind` = `version`, `consultation`, `acquisition`, `source_proposal`) via SQLAlchemy, with automatic backups and no destructive migrations.
