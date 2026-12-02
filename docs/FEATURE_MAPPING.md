# Feature Mapping (Viva Reference)

| UI Feature / Route | Frontend File | Backend Service / CLIPS Rule |
|---|---|---|
| Landing Page (`#/`) | `frontend/src/features/landing/landingPage.js` | `GET /api/v1/system/info` |
| Workspace Shell & Nav | `frontend/src/components/layout/appShell.js` | `GET /api/v1/health`, `/system/info` |
| Overview Dashboard (`#/app`) | `frontend/src/features/dashboard/dashboardPage.js` | `routes.py` metadata & list endpoints |
| Expert Consultation (`#/app/consultation`) | `frontend/src/features/consultation/consultationPage.js` | `Workflows.consult`, `Workflows.answer`, `diagnosis/` & `questioning/` `.clp` |
| Explanation Report (`#/app/consultation/:id/explanation`) | `frontend/src/features/consultation/explanationPage.js` | `Workflows.consult`, `routes.rule` |
| Inference Laboratory (`#/app/inference`) | `frontend/src/features/inference/inferencePage.js`, `src/visualizations/inferenceGraph.js` | `ClipsEngine.evaluate` (`Step` trace + `conflict_set`) |
| Knowledge Repository (`#/app/knowledge`) | `frontend/src/features/knowledge/knowledgePage.js` | `routes.knowledge` (`knowledge_base/*.json` + active extensions) |
| Rule Explorer (`#/app/rules`) | `frontend/src/features/rules/rulesPage.js` | `app/domain/catalog.py` + `expert_system/rules/` |
| Knowledge Acquisition (`#/app/acquisition`) | `frontend/src/features/acquisition/acquisitionPage.js` | `Workflows.acquire`, `Workflows.submit`, `acquisition/` & `validation/` `.clp` |
| Knowledge Review (`#/app/review`) | `frontend/src/features/validation/reviewPage.js` | `Workflows.review`, `Workflows.rollback`, `compile_rule` |
| Sources & Evidence (`#/app/sources`) | `frontend/src/features/sources/sourcesPage.js` | `knowledge_base/sources.json` |
| Evaluation & Demo (`#/app/demo` / `#/app/evaluation`) | `frontend/src/features/evaluation/evaluationPage.js` | `POST /consultations`, `POST /acquisitions` (`synthetic-demo`) |
| Methodology (`#/app/methodology`) | `frontend/src/features/methodology/methodologyPage.js` | `docs/KADS_MODEL.md`, `docs/INFERENCE_ENGINE.md` |
