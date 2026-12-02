# KO14 Frontend — Indigenous Engineering Intelligence

Vanilla ES6+ modular web interface for the KO14 FastAPI + CLIPS Expert System backend.

## Technology Stack

- HTML5 & Vanilla JavaScript (ES6+ modules)
- Vite `6.4.x`
- Tailwind CSS `3.4.x` (local PostCSS build, no runtime CDN)
- GSAP `3.12.x` + ScrollTrigger (lifecycle-managed motion)
- D3.js `7.9.x` (knowledge flow & trace reasoning graphs)
- Lucide `0.475.x` (local bundled icons)
- Fontsource local fonts: Space Grotesk, Inter, JetBrains Mono, Noto Sans Sinhala
- Vitest `3.x` + jsdom, ESLint `9.x`, Prettier `3.x`, Playwright `1.50.x`

## Directory Structure

```text
frontend/
  src/
    app/            # router.js, store.js
    animations/     # gsapController.js
    components/     # dialogs/, feedback/, layout/
    features/       # landing, dashboard, consultation, inference, knowledge, rules, acquisition, review, sources, evaluation, methodology
    i18n/           # en.json, si.json, index.js
    services/       # apiClient.js
    styles/         # tokens.css, main.css
    tests/          # Vitest unit & component tests
    utils/          # dom.js, domain.js
    visualizations/ # landingGraphs.js, inferenceGraph.js
  e2e/              # Playwright E2E specs
```

## Setup & Commands

```sh
cd frontend
npm install
npm run dev        # http://localhost:5173 (proxies /api -> http://127.0.0.1:8000)
npm run lint       # ESLint check
npm test           # Vitest unit/component tests
npm run build      # Production build to dist/
```

## Environment

See `.env.example`. Leave `VITE_API_BASE_URL` empty to use the Vite dev proxy or Nginx reverse proxy under `/api/v1`.

## Routes

- `#/` — Editorial Landing Page
- `#/app` / `#/app/dashboard` — Overview Dashboard
- `#/app/consultation` — Expert Consultation (3-column workspace)
- `#/app/consultation/:id/explanation` — Printable Explanation Report
- `#/app/inference` — Inference Laboratory (playback + D3 reasoning graph)
- `#/app/knowledge` — Knowledge Repository (table/card views + filters)
- `#/app/rules` — Rule Explorer (CLIPS source + relative paths)
- `#/app/acquisition` — Knowledge Acquisition Studio (3-panel + 6-stage pipeline)
- `#/app/review` — Knowledge Review & Version Control (`X-Admin-Key`)
- `#/app/sources` — Sources & Evidence Registry
- `#/app/evaluation` — Evaluation & Synthetic Demonstration
- `#/app/methodology` — Project Methodology & Heritage

## Troubleshooting

- **Backend Offline**: Ensure FastAPI is running on `127.0.0.1:8000` (`uvicorn app.main:app --host 127.0.0.1 --port 8000`).
- **403 on Review**: Set `KO14_ADMIN_KEY` on the backend and enter the matching key in `#/app/review`.
