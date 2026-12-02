# KO14 — Indigenous Engineering Intelligence

**Ancient roots. Living knowledge. Modern reasoning.**

**KO14: An Explainable Expert System for Tacit Knowledge Acquisition and Representation — A Case Study of Sri Lankan Traditional Blacksmithing**

A local FastAPI backend uses CLIPS to assess reports about mammoties, hoes and trowels and to help knowledge engineers turn statements into reviewable evidence-request rules. The starting collection contains 15 literature-derived facts and 48 hand-authored production rules. The acquisition demonstration uses a separate, temporary database.

## Run locally

From the repository root, with Python 3.12 and uv available:

```sh
cd backend
uv sync --frozen --python 3.12
uv run --frozen alembic upgrade head
uv run --frozen uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Open [Swagger UI](http://127.0.0.1:8000/docs). Swagger assets and all inference data ship locally. The initial dependency installation needs network access or a populated uv cache. macOS and Linux shells and Windows PowerShell can use the same commands. On Windows use the CPython 3.12 distribution matching your architecture. Installation and native execution were exercised on macOS arm64.

In a second terminal in `backend`:

```sh
uv run --frozen python -m scripts.cli consult
uv run --frozen python -m scripts.cli demo
uv run --frozen pytest -q
uv run --frozen ruff check .
uv run --frozen mypy app scripts
```

For review, set `KO14_ADMIN_KEY` in the server's environment before startup. POSIX shells use `export KO14_ADMIN_KEY='your-private-value'`; PowerShell uses `$env:KO14_ADMIN_KEY='your-private-value'`. Send it through Swagger's Authorize control. The bundled demo handles its own isolated simulated review. The default database is `backend/ko14.db` when started in `backend`. Override it with `KO14_DATABASE_URL`. The sample environment file documents variables. Values come from the process environment.

## Docker

Run `docker compose up --build` from the repository root. Compose binds the API to loopback and persists SQLite in the named volume `ko14-data`. The server applies Alembic migrations on startup. Docker and Compose were unavailable on the development host.

## Inspect the assignment

- [Professor demonstration](docs/PROFESSOR_DEMO.md) provides a complete walkthrough and expected changes in the agenda.
- [Project walkthrough](docs/PROJECT_WALKTHROUGH.md) maps individual files, assignment criteria, rules, tests and demonstrations.
- [Rule catalog](docs/RULE_CATALOG.md) contains the actual productions. [Source register](docs/SOURCE_REGISTER.md) records access and citation scope.
- [Evaluation](docs/EVALUATION.md) reports executed checks and limits.
- [Frontend handoff](docs/FRONTEND_HANDOFF.md) and [OpenAPI contract](docs/openapi.json) describe integration.

## Troubleshooting

Run commands from `backend` so Python can import `app`. A 403 on review means the running server has no matching admin key. A 409 on submission means the acquisition questions need resolution or the draft already changed state. A SQLite open error commonly indicates a missing parent directory or insufficient filesystem permissions. If uv cannot locate a compatible interpreter, pass its full path after `--python`. A binary wheel or a supported local build toolchain is required for CLIPSPy. Keep the source tree and database together when archiving a project release.


## Technical investigations

Open the Expert Consultation workspace at #/app/technical for material evidence, indigenous technology, treatment records, laboratory results, surface evidence and failure investigation. Testing also offers documented quality comparison. The legacy implement and historical catalogue tools remain linked from that workspace. See docs/PHASE3_REPORT.md and docs/MANUAL_TEST_CASES.md for the implemented scope and synthetic acceptance cases.
