# 07 — 5-to-7 Minute Live Presentation & Demonstration Script

**Goal:** Show confidence, clarity, and mastery of **Expert Systems theory + real CLIPS execution** without rushing through all 10 pages.

---

## Minute 0:00–1:00 — Introduction & Architecture
- **Screen**: Landing page (`http://localhost:5173/#/`) -> click **Enter Workspace**.
- **Say**:
  > "Our project is **KO14**, named after archaeological site **KO14 / SIT 01** at Dehigaha-ala-kanda near Alakolavava. It is an explainable Expert System bridging **Sri Lankan traditional blacksmithing knowledge** and **modern metallurgical principles**. Unlike a chatbot or LLM, every conclusion comes from **87 explicit CLIPS production rules** executed in an isolated `clipspy` environment per session."
- **Concept highlighted**: Expert System shell, declarative KB, session isolation.

---

## Minute 1:00–2:30 — Demo 1: Surface Engineering (Cover-and-Differentiate)
- **Click**: **Expert Consultation** → **Surface Engineering and Maintenance (KB5)** → **Investigate** → set `Corrosion = Yes` → **Start investigation**.
- **Click**: Answer `Abrasion` → **No** → **Finish with available evidence** → toggle **Expert / Academic View**.
- **Result shown**: `Corrosion possible` (`POSSIBLE`, `SUR-CORROSION`, `SCI-002`) and `Abrasion possible` (`CONTRADICTED`, `SUR-CONTRADICT-ABRASION`, `SYS-001`).
- **Say**:
  > "This demonstrates **MOLE-inspired cover-and-differentiate reasoning**. When corrosion is reported, CLIPS covers mechanical abrasion as a possible alternative (`SUR-COVER-ABRASION`). When we explicitly report `Abrasion = No`, `SUR-CONTRADICT-ABRASION` fires and contradicts abrasion while keeping corrosion possible. Notice there are no fake probabilities—only qualitative states (`possible`, `contradicted`)."
- **Click**: **Inspect Rule** on `Abrasion possible` → show `SUR-CONTRADICT-ABRASION` (`kb5_surface.clp:82-87`) and its native premise facts. (Backup screenshot: `screenshots/demo5_surface.png`).

---

## Minute 2:30–4:00 — Demo 2: Indigenous Technology & Inference Lab
- **Click**: **Expert Consultation** → **Indigenous Blacksmithing Technology (KB2)** → **Investigate** → `Supporting published source available = Yes`, `Published term = de-keti` → **Start investigation**.
- **Click**: `Historical period = Yes` → `Locality = Yes` → `Crop = Kurakkan` → `Smaller form = Smaller`.
- **Result shown**: `Sickle` (`SUPPORTED`, `HIS-SICKLE`, `SL-005`) and `Small-grain sickle classification` (`POSSIBLE`, `HIS-KURAKKAN-FORM`, `SL-005`).
- **Click**: **Open Inference Laboratory** → step through **Step 3 (`HIS-SICKLE`)** and **Step 5 (`HIS-KURAKKAN-FORM`)**.
- **Say**:
  > "Here we see **forward chaining** on indigenous Sri Lankan knowledge grounded in Coomaraswamy's *Mediaeval Sinhalese Art* (`SL-005`). `HIS-SICKLE` maps *de-keti* to sickle and asserts a `hypothesis` fact, which then chains into `HIS-KURAKKAN-FORM` when `kurakkan` and `smaller` are matched. In the Inference Laboratory, we can inspect the exact **native CLIPS conflict set** and `BREADTH + Salience` selection at every step."
- **Backup screenshot**: `screenshots/demo2_indigenous.png`. **VS Code**: `code -g backend/expert_system/rules/kb2_indigenous.clp:196`.

---

## Minute 4:00–5:15 — Demo 3: Quality Assessment with Uncertainty Overlap
- **Click**: **Expert Consultation** → **Metallurgical Testing and Quality Assessment (KB4)** → **Investigate** → `Investigation objective = Compare a documented requirement` → **Start investigation**.
- **Enter** under *Advanced: existing laboratory result and requirement*: `Measured property = hardness`, `Test method = Rockwell`, `Measurement unit = HRC`, `Reported value = 30`, `Reported uncertainty = 1`, `Measurement conditions = Ambient 23C`, `Laboratory report identifier = LAB-HRC-001`, `Applicable specification identifier = SPEC-HARDNESS-30-40`, `Requirement lower bound = 30`, `Requirement upper bound = 40` → **Interpret recorded measurement** → **Finish with available evidence**.
- **Result shown**: `overlap` (`INSUFFICIENT EVIDENCE`, `QLT-INTERVAL-OVERLAP`, `SYS-001`).
- **Say**:
  > "Because `30 ± 1` gives `[29.0, 31.0]` against a `[30, 40]` specification, the uncertainty interval crosses the lower boundary. Instead of falsely passing or failing, `QLT-INTERVAL-OVERLAP` flags `insufficient evidence`."
- **Backup screenshot**: `screenshots/demo4_testing_quality.png`. **VS Code**: `code -g backend/expert_system/rules/kb4_testing.clp:98`.

---

## Minute 5:15–6:15 — Demo 4: Controlled Knowledge Acquisition (Walkthrough)
- **Click**: **Knowledge Acquisition** (sidebar).
- **Say**:
  > "To extend the knowledge base safely, statements enter as inert drafts. CLIPS runs `acquisition.clp` and `validation.clp`—checking for missing fields, duplicate conditions, subsumption, and source eligibility. Only an authorized reviewer can approve a candidate into an `EXT-*` rule, and every approval creates an append-only version with rollback support so older consultations never silently break."

---

## Minute 6:15–6:45 — Closing Summary
- **Say**:
  > "In summary, KO14 combines **87 auditable CLIPS rules**, **28 registered sources**, **MOLE-inspired cover-and-differentiate reasoning**, **Sinhala/English accessibility**, and **strict epistemic boundaries**—with zero black-box guessing. Thank you, I am ready for your questions."
