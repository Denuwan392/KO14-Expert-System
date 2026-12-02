# Evaluation

Native checks ran on macOS arm64 with CPython 3.12.0, SQLite 3.42.0, CLIPSPy 1.0.6 (documented CLIPS 6.41 binding), FastAPI 0.165.0, Pydantic 2.14.4, SQLAlchemy 2.0.58, Alembic 1.20.1, Uvicorn 0.55.0, httpx 0.28.1, pytest 9.2.0, Ruff 0.17.6 and mypy 1.20.2. Swagger UI 5.30.2 is bundled with upstream licenses. uv 0.11.14 resolved and locked dependencies.

The evaluation has 18 named synthetic consultation scenarios in tests/fixtures/scenarios.json. They cover unknown identity, unavailable records, conflicting evidence, missing history, shape persistence and recovery, corrosion with and without context, previous damage, wear, multiple observations and an empty case. Additional tests exercise unsupported inputs and claims, duplicate and conflicting candidates, authorization, rejection, missing fields, session isolation, bounded execution, activation under review, exception handling, stale approval and rollback.

The rule coverage test observed all 48 distinct baseline rule IDs in native firing traces. The catalog breaks them into 19 diagnosis/context/referral, 12 questioning, 10 acquisition, six validation and one explanation production. This is firing coverage. Branch and statement coverage percentages were not measured.

The CLI was exercised with scripted stdin and its saved trace read back by consultation ID. The acquisition demo passed the before/after/rollback checks in a temporary database. A separately launched Uvicorn process served health, Swagger HTML, JavaScript, CSS and OpenAPI over loopback and returned a consultation and trace over HTTP. No Docker executable was available. Container startup and installation on Windows/Linux remain unverified.

The software tests assess stated behavior on synthetic evidence. The available sources support local vocabulary, historical context and general material relationships. They do not provide a labelled field dataset or independent validation of repairability, fitness for use or diagnostic accuracy. Different causes can produce similar visible symptoms. This release has no empirical sensitivity, specificity or practitioner accuracy estimate.


## Recorded checks

|Command from backend|Result|
|---|---|
|pytest -q|36 passed. One upstream Starlette warning concerns its httpx TestClient transport.|
|ruff check .|All checks passed.|
|mypy app scripts|No issues in 25 source files.|
|python -m scripts.cli demo|Activated synthetic rule, observed its firing, verified rollback.|
|python -m scripts.export|Regenerated the OpenAPI, catalog, source register and extraction audit. The API contract test compares the exported JSON with the live schema.|

The individual exported CLIPS definitions were rebuilt in a native environment. Approval regression failures, missing source references and unknown evidence states are exercised separately from the named consultation scenarios.


## Phase 2 enhancement

Phase 2 began with all 36 baseline tests passing. The expanded backend suite passes 59 tests, including all baseline scenarios and native production-firing coverage. Ruff and mypy are run with the same pinned environment. The frontend suite passed ten tests. No dependency changes were required.

The new cases test historical classification, crop/size differentiation, mammoty handle alternatives, component questions, compatible actions, equivalent predicates, overlap, subsumption, seven source-use scopes, source rejection, classification publication and rollback, unknown deferral, answer revision and archived-release replay. All cases are synthetic. No practitioner accuracy or field reliability estimate is claimed. The CLI acquisition lifecycle is retained. Source approval documents eligibility and review history; independent domain validation remains open.

## Phase 3 verification

The complete backend suite passed 75 tests. The frontend suite passed 23 tests. Ruff, mypy across 27 application/script files, ESLint and the Vite production build passed. test_native_technical_coverage observed every technical interpretation/question production firing, including interval inside/outside/overlap and incomparable inputs. test_acquisition_modules observed every new module acquisition metarule firing. Existing tests continue to exercise legacy release replay, approval, version pinning and rollback.

Headless Chrome exercised the six workspace synthetic examples against a temporary real backend, checked actual trace content and verified a 390px viewport for horizontal overflow. These checks establish software behavior on synthetic evidence. They provide no field accuracy or independent metallurgical validation. Existing upstream Starlette and Node test-runner warnings remain.

The quality form was exercised in Chrome with the synthetic HRC interval case, and its investigation was restored after page reload. The manual case export includes 17 evidence scenarios plus numerical comparison.


## Consolidation verification

The checkpoint is ko14-pre-consolidation at b72659a. Before changes, all 75 backend and 23 frontend tests passed. After consolidation: 79 backend tests and 24 frontend tests pass. Ruff passes; mypy reports no issues across 28 application/script files; ESLint and the production Vite build pass. All 82 shared productions and all 70 current technical/acquisition productions are observed in native firing coverage. Catalog consistency and OpenAPI equality remain regression checks. Branch coverage and empirical diagnostic accuracy were not measured.

The real Chrome tour is reproducible using python -m scripts.browser_acceptance from backend after frontend installation. Set KO14_CHROME_PATH to the local Chrome executable, or install Playwright Chromium in frontend. The runner launches loopback servers on 18999/5189, uses a temporary SQLite database and cleans up processes. It exercises 31 recorded browser checks, plus the three existing Playwright end-to-end tests. Grid and active layouts pass overflow checks at all five requested sizes. Console exceptions, console errors, failed requests and HTTP error responses are empty in the successful tour. See screenshots/consolidation/browser-results.json. Screenshots are viewport captures; mobile pages intentionally scroll vertically.

A previous end-to-end locator matched both a link and a question label. It was corrected to an exact label; all three tests then passed. Acceptance also corrected missing icons and missing programmatic evidence-control labels. Print verification invokes the visible print action with a controlled print hook and renders the resulting complete report to PDF through Chrome. It does not automate the operating system's print dialog.

The tour completes a synthetic candidate edit, validation, submission, local authorization, approval and append-only rollback through browser controls. Read-only shared pages are also opened; not every possible review rejection/source-registration variant is browser-tested. Those variants remain covered by API regression tests. Keyboard Tab and reduced-motion are exercised, but this is not an exhaustive screen-reader or accessibility audit. Scientific backend prose and several advanced labels remain English in Sinhala mode. No user database, archived release or dummy.html was changed.
