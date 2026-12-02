# KO14 — Indigenous Engineering Intelligence

**Ancient roots. Living knowledge. Modern reasoning.**

Academic title: **KO14: An Explainable Expert System for Tacit Knowledge Acquisition and Representation — A Case Study of Sri Lankan Traditional Blacksmithing**. KO14 takes its name from Dehigaha-ala-kanda at Alakolavava (SIT 01 / KO14), recorded in SL-001 Figure 7-9.

An explainable undergraduate Expert System for documented Sri Lankan indigenous technology and metallurgical evidence. One CLIPS engine serves six domains: Materials, Indigenous Technology, Heat-Treatment Science, Testing and Quality, Surface Engineering, and Failure Analysis. It provides preliminary interpretations of existing reports, not processing recipes or safety certification.

The current base has **87 productions, 31 contextual records and 28 registered sources**. Contextual facts and rule metadata are counted separately. There is no chatbot, paid AI dependency or separate historical runtime.

## Run

Python 3.12 and Node are required. From the repository root:

```sh
cd backend
uv sync --frozen --python 3.12
uv run uvicorn app.main:app --host 127.0.0.1 --port 8000
```

In a second terminal:

```sh
cd frontend
npm ci
npm run dev
```

Open the Vite URL (normally http://127.0.0.1:5173) and backend Swagger at http://127.0.0.1:8000/docs. Initial installation requires network access or cached dependencies; inference and bundled Swagger work offline. macOS/Linux shells and Windows PowerShell can use these uv/npm commands. The verified platform is macOS arm64. Docker configuration remains available but was not reverified in this refactor.

Set `KO14_ADMIN_KEY` in the backend process environment to enable authorized review. It has no application default. POSIX: `export KO14_ADMIN_KEY='your-private-key'`; PowerShell: `$env:KO14_ADMIN_KEY='your-private-key'`. Keep credentials out of Git. `KO14_DATABASE_URL` selects SQLite; the default is backend/ko14.db when launched from backend. `KO14_RULE_OUTPUT` optionally selects the directory for reproducible approved-rule files.

## Existing data and recovery

Recovery tag: **ko14-pre-simplification**. Old code lives in Git rather than active release directories. The first upgrade of an existing pre-refactor database makes `ko14.db.pre-simplification.bak` and its `.bak.json` export before Alembic 0002 moves old non-source aggregates into `retired_documents`. Original payloads remain intact; they are not silently replayed through changed rules. New sessions and reviewed extensions use the simplified schema. Old candidates need structured review before re-entry. Browser history caches use a new key; old localStorage data is not deleted.

Tests use disposable databases and never upgrade the owner's database. Before starting the new application with an existing database, inspect/retain the backup location and available disk space. A conflicting pre-existing backup stops migration. To recover an earlier runtime, use the Git tag and a separate copy of the SQLite backup; do not overwrite newer data.

Export stored payloads without modifying the database:

```sh
cd backend
uv run python -m scripts.export_data --output ../exports/ko14-data.json
```

Create the exports directory first. The output must not already exist. SQLite backup and exports may contain user observations; generated backups, databases, approved CLP and exports are Git-ignored. Approved CLP is reproducible from canonical versioned candidate JSON.

## Inspect and demonstrate

Start at Expert Consultation, choose a domain, then **Investigate**. Every finding has **Inspect Rule**, which opens actual CLIPS source, computed lines, salience, premises and produced facts. **Copy VS Code Command** opens that exact production from a repository-root terminal. The Inference Laboratory shows native matching and firing in eight understandable steps.

Use [VIVA_CODE_MAP](docs/VIVA_CODE_MAP.md) for code locations, [PROFESSOR_DEMO](docs/PROFESSOR_DEMO.md) for the short demonstration, and [MANUAL_TEST_CASES](docs/MANUAL_TEST_CASES.md) for exact inputs. Architecture, knowledge limits, inference and acquisition have separate concise documents in docs. [SIMPLIFICATION_REPORT](docs/SIMPLIFICATION_REPORT.md) records actual reductions and retirements.

## Verify

```sh
cd backend
uv run pytest -q
uv run ruff check .
uv run mypy app scripts
uv run python -m scripts.export
uv run python -m scripts.cli demo
```

```sh
cd frontend
npm test
npm run lint
npm run build
```

Run the real browser tour from backend with `uv run python -m scripts.browser_acceptance`. Install Playwright Chromium (`npx playwright install chromium` in frontend), or set `KO14_CHROME_PATH` to a system Chrome executable. The runner starts isolated services on ports 18999/5189, exercises all six domains, rule/editor inspection, review/rollback and five responsive sizes, then runs the existing three Playwright tests. Close conflicting processes on those ports first.

Unknown remains distinct from No. Synthetic tests establish software behavior, not field accuracy or practitioner validation. Scientific prose and several advanced labels remain English in Sinhala mode. No new interviews or source evidence were invented.
