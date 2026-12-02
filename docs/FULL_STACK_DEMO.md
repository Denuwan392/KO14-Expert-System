# Full-Stack Professor Demonstration Walkthrough

## 1. Start Backend & Frontend
Terminal 1:
```sh
cd backend
export KO14_ADMIN_KEY="ko14-dev-admin"
uv run --frozen uvicorn app.main:app --host 127.0.0.1 --port 8000
```
Terminal 2:
```sh
cd frontend
npm run dev
```
Open `http://localhost:5173`.

## 2. Walkthrough Steps
1. **Landing Page (`#/`)**: Inspect the KO14 / SIT 01 origin, animated knowledge-flow graph, and click **Enter Workspace**.
2. **Expert Consultation (`#/app/consultation`)**: Select `mammoty`, set `deformation=yes`, and start. Observe CLIPS asserting both `permanent_set` (`possible`) and `elastic_response` (`possible`) and asking `QST-PERSISTENT-001`. Answer `Yes` or `Unknown`.
3. **Explanation Report (`#/app/consultation/:id/explanation`)**: Expand fired rules (`DIA-DEFORM-001`, `DIA-PERMANENT-SET-YES`), inspect source links (`SCI-003`), or print/export JSON.
4. **Inference Laboratory (`#/app/inference`)**: Step through the recorded `Step` trace, compare `Conflict Set / Agenda` vs `Executed Rule Firing`, and inspect the D3 reasoning graph.
5. **Rule Explorer (`#/app/rules`)**: Search `QST-MATERIAL-KNOWN-001` to inspect its relative path (`expert_system/rules/questioning/rules.clp`) and CLIPS code.
6. **Acquisition & Review (`#/app/evaluation` → `#/app/acquisition` → `#/app/review`)**: Launch Scenario 7 (`synthetic.json`), submit it, enter `ko14-dev-admin` in Knowledge Review, approve with a reason, and re-run Scenario 5 to observe the new `EXT-*` rule firing. Roll back to version `1` afterward.
