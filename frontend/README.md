# KO14 frontend

One HTML/vanilla JavaScript interface uses Vite, Tailwind, the existing graphite/bronze tokens, local fonts and Lucide icons. GSAP and D3 remain for the established landing page; native inference inspection uses readable fact/activation panels with progressive disclosure.

Run `npm ci`, `npm run dev`, `npm test`, `npm run lint` and `npm run build` from this directory. See the root README for backend setup, current API, data recovery and isolated browser acceptance. The only consultation route is `#/app/consultation`, optionally with `?id=...`. It contains the six-domain entry, Guided/Advanced evidence workspace and tabbed assessment. There is no separate explanation or historical form route.

Rule Explorer accepts id, consultationId, factId and version query parameters. Every finding links to actual production/source context. Inference Laboratory accepts consultationId and displays the native eight-step inspection sequence. Knowledge Repository, Acquisition, Review, Sources, Evaluation and Methodology remain sidebar workspaces. English/Sinhala and light/dark preferences are retained; advanced scientific prose has documented English fallbacks.

Configure VITE_API_BASE_URL only when an origin override is needed; otherwise the local proxy forwards /api to the backend. Administrator keys are kept in sessionStorage and sent only for authorized review operations. Never embed credentials into the build. Follow docs/UI_UX_GUIDELINES.md and AGENTS.md before changing the frontend.
