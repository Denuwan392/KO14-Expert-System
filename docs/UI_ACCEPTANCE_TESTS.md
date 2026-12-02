# UI acceptance tests

Browser execution uses local headless Chrome through Playwright, Vite and a temporary SQLite backend. Screenshot evidence is under screenshots/consolidation. Before-desktop records the original entry. After screenshots cover all five requested viewports. Native traces and responsive screenshots use actual API results.

The browser run checks grid card count and horizontal overflow; guided/advanced task entry; explicit unknown deferral; historical classification; competing surface explanations; observation revision; technical memory in the Laboratory; shared-tool route rendering; synthetic scenario launch; language/theme switching; reduced-motion and keyboard operation; JSON export and PDF printing. Console exceptions and failed requests cause failure.

Corrections during acceptance included selecting a disclosed scenario before launching it, waiting for asynchronous evidence changes, adding explicit evidence-control accessible names and registering only existing icons. Responsive three-column investigation panels start at wide desktop widths to avoid cramped tablet layouts.

Automated reasoning acceptance maps A–E, H–J to test_adaptive_paths_revision_and_deferral, test_native_memory_corresponds_to_trace, test_old_database_replay and the technical publication lifecycle. F and G are covered by test_irrelevant_evidence_and_unverified_claim_cannot_publish. Rejection of irrelevant fields is schema validation rather than diagnosis. Scientific depth and translation limitations remain as recorded in REASONING_AUDIT.md.

See screenshots/consolidation/browser-results.json for the actual completed browser checks and MANUAL_UI_TEST_GUIDE.md for reproducible controls. Shared route opening verifies rendering and successful loading. The expanded browser tour also completes a synthetic acquisition, structured editing, submission, authorized approval and append-only rollback. Review rejection/source-registration variants remain API-tested rather than exhaustively browser-tested. The existing three Playwright end-to-end tests also pass.


Reproduce from backend with `KO14_CHROME_PATH="/path/to/chrome" .venv/bin/python -m scripts.browser_acceptance` (use the Windows virtual-environment Python path where applicable). Frontend dependencies must already be installed. Alternatively install Chromium with `npx playwright install chromium` and omit KO14_CHROME_PATH. The runner never points at the owner's existing database. It also runs the existing frontend/e2e/ko14.spec.js suite against the same isolated service.

Print acceptance checks the actual print action and generated print surface through a controlled browser print hook and Chrome PDF rendering. Native operating-system print dialog interaction is outside the automated tour. No formal accessibility or color-contrast certification is claimed.
