# Frontend Architecture

KO14's frontend is a modular Vanilla ES6+ single-page application built with Vite, Tailwind CSS, GSAP, D3.js, and Lucide.

## Architectural Principles

1. **Zero Backend Logic Duplication**: All diagnostic reasoning, question prioritization, completeness checking, contradiction detection, and rule compilation occur exclusively in the Python FastAPI + CLIPS (`clipspy`) backend.
2. **Hash Routing (`src/app/router.js`)**: Cleanly separates the editorial landing page (`#/`) from the engineering workspace (`#/app`, `#/app/dashboard`, `#/app/*`), supporting query parameters and browser history.
3. **Centralized API Client (`src/services/apiClient.js`)**: All HTTP calls go through a single Fetch wrapper with `AbortController` timeouts, `X-Admin-Key` header injection for review endpoints, and structured `ApiError` parsing (`403`, `404`, `409`, `422`, `503`).
4. **Safe DOM Construction (`src/utils/dom.js`)**: All dynamic views use `el()` with `document.createTextNode`, preventing unsafe HTML injection from free-text fields.
5. **Lifecycle-Managed Motion & Visualizations**: GSAP contexts (`src/animations/gsapController.js`) and playback timers (`cleanupInferencePlayback()`) are cleaned up on every route transition.
