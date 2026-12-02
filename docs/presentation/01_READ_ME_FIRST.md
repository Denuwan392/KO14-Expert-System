# 01 — Read Me First: Understanding KO14 in 10 Minutes

**Project Title:** KO14: An Explainable Expert System for Tacit Knowledge Acquisition and Representation — A Case Study of Sri Lankan Traditional Blacksmithing  
**Tagline:** *Ancient roots. Living knowledge. Modern reasoning.*  
**Why "KO14"?** It comes from the archaeological site identifier **KO14 / SIT 01** at **Dehigaha-ala-kanda** near Alakolavava, an ancient Sri Lankan iron-production site.

---

## 1. What Problem Does KO14 Solve? (Simple English)

Traditional Sri Lankan blacksmiths (*kammalkaru* / කම්මල්කරුවන්) hold centuries of practical metallurgical skill—like choosing the right steel for an agricultural blade, recognizing heat-treatment behaviour, or knowing specific traditional tool forms like *de-keti* (දෑකැති / sickles). That knowledge is mostly **tacit** (learned by doing, rarely written as formal engineering specs) or scattered across historical books.

Meanwhile, modern metallurgy has strict **explicit scientific rules** (for example, how Rockwell hardness uncertainty overlaps a specification limit, or how flake graphite indicates grey cast iron).

**KO14 bridges both worlds inside one explainable Expert System:**
1. It does **not** use a neural network, LLM, or chatbot. Every conclusion comes from **87 explicit `IF -> THEN` CLIPS production rules** (`backend/expert_system/rules/*.clp`).
2. It treats **historical/indigenous records** separately from **scientific metallurgy** and **system policy**, and never pretends historical terminology is a modern manufacturing recipe or safety certification.
3. Every single conclusion links directly to the exact **CLIPS rule**, **source file + line numbers**, **native working-memory premises**, and **published source reference**.

---

## 2. How the System Works (5-Step Pipeline)

```
[1. User in Browser (6 Domains)]
        │  selects task + Guided/Advanced answers
        ▼
[2. FastAPI REST API (backend/app/api/)]
        │  validates typed JSON inputs (never raw prose into CLIPS)
        ▼
[3. Workflows Service (backend/app/services/workflows.py)]
        │  loads active Knowledge Version from SQLite
        ▼
[4. ClipsEngine (backend/app/inference/engine.py)]
        │  creates a fresh isolated CLIPS environment per call
        │  asserts typed facts -> runs BREADTH + Salience agenda step-by-step
        ▼
[5. Structured Result + Native Trace]
           returns hypotheses, classifications, recommendations,
           next guided question, deferred questions, sources, & step-by-step trace
```

### Why This Architecture Matters for Your Viva
- **Session Isolation (`ClipsEngine.environment`, `engine.py:61`)**: Each consultation creates a fresh `clips.Environment()`. User A's facts never leak into User B's reasoning.
- **No Silent Replay (`base_digest`, `engine.py:62`)**: Saved consultations store their `version` and `base_digest`. If `.clp` files change on disk, old consultations are never silently re-run against changed rules.
- **Finite Typed Inputs (`tasks.json`)**: Users select from finite values (`yes`, `no`, `unknown`, `conflicting`, or controlled terms like `de-keti`, `kurakkan`, `smaller`). Free text is **never** injected into CLIPS code.
- **Inert Knowledge Acquisition**: New statements submitted in **Knowledge Acquisition** stay inert (`draft` -> `submitted`) until CLIPS checks completeness/conflicts (`acquisition.clp`, `validation.clp`) and an authorized reviewer approves them (`Workflows.review`) into an `EXT-<id>` rule.

---

## 3. What Are the 6 Knowledge Bases (Domains)?

| Module | File | Focus | Simple Sinhala Summary |
|---|---|---|---|
| **KB1** Materials | `kb1_materials.clp` | Iron/steel identity, cast iron vs steel, surface hardness vs core toughness | යකඩ හා වානේ හඳුනාගැනීම (ලෝහ වර්ග හා සංයුතිය) |
| **KB2** Indigenous | `kb2_indigenous.clp` | Historical Sri Lankan terms (`de-keti`, `kurakkan`, `keti`), locality, oil-quenching claims | දේශීය කම්මල් තාක්ෂණය (ඓතිහාසික වදන් හා පිළිවෙත්) |
| **KB3** Heat Treatment | `kb3_heat_treatment.clp` | Microstructure, martensite, tempering, thermal history, hardness vs toughness | තාප පිරියම් සාක්ෂි (රත් කිරීම, නිවීම හා පදම් කිරීම) |
| **KB4** Testing & Quality | `kb4_testing.clp` | Hardness/tensile methods, scales (`HRC`/`HV`/`HBW`), and uncertainty-aware spec comparison | ලෝහ පරීක්ෂණ වාර්තා (පරීක්ෂණ ක්‍රම සහ ප්‍රමිති සැසඳීම) |
| **KB5** Surface | `kb5_surface.clp` | Corrosion vs mechanical abrasion, moisture/ferrous evidence, roughness specs | මතුපිට සාක්ෂි (මලකඩ කෑම සහ ගෙවී යාම වෙන් කිරීම) |
| **KB6** Failure Analysis | `kb6_failure.clp` | Cracks, elastic vs permanent plastic deformation, prior inspection, process records | නිෂ්පාදන දෝෂ විමර්ශනය (පැලීම් හා විරූපණ හඳුනාගැනීම) |

Plus 4 shared reasoning/meta modules:
- `questioning.clp` — Guided question queue, evidence dependencies, and insufficient-evidence fallback.
- `explanation.clp` — Captures explanation events linking conclusions to premises.
- `acquisition.clp` — Checks new candidate knowledge statements for missing required fields.
- `validation.clp` — Checks new candidates for duplicates, overlaps, subsumption, vague terms, and source eligibility.

---

## 4. Key Concepts Professors Always Ask About

1. **Forward Chaining + BREADTH + Salience**:  
   CLIPS starts from known facts (`technical-input`, `investigation`, `passage`) and fires matching `defrule` productions forward until the agenda is empty (or `limit = 128` firings). Higher **salience** fires first; equal salience uses **BREADTH** conflict resolution.
2. **Cover-and-Differentiate (MOLE-inspired)**:  
   When you report `Corrosion = Yes` in KB5, CLIPS keeps `Abrasion` as a possible alternative (`SUR-COVER-ABRASION`). When you answer `Abrasion = No`, `SUR-CONTRADICT-ABRASION` fires and explicitly **contradicts** abrasion while leaving corrosion possible!
3. **`Unknown` vs `No` (Incomplete Information)**:  
   `No` is negative evidence (can contradict an alternative). `Unknown` means *not yet available*—the engine moves that question to `deferred_questions` (`engine.py:148-154`) and explicitly reports the gap instead of guessing.
4. **Qualitative Uncertainty**:  
   KO14 does **not** invent fake percentages or probabilities. Instead, every finding carries an explicit state: `supported`, `possible`, `contradicted`, or `insufficient evidence` (plus measurement uncertainty intervals `[value - u, value + u]` in KB4).

---

## 5. What to Read Next

1. **[04_DEMONSTRATION_GUIDE.md](./04_DEMONSTRATION_GUIDE.md)** — Exact clicks, inputs, and outputs for all 6 live browser demos.
2. **[08_QUICK_REFERENCE.md](./08_QUICK_REFERENCE.md)** — One-page cheat sheet of files, 15 key rules, and viva commands.
3. **[07_PRESENTATION_SCRIPT.md](./07_PRESENTATION_SCRIPT.md)** — Word-for-word 5–7 minute live demo script.
4. **[06_VIVA_QUESTIONS.md](./06_VIVA_QUESTIONS.md)** — 30+ likely professor questions & exact answers + lecture theory mapping.
