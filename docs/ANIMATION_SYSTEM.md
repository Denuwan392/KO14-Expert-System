# Animation System

Implemented in `frontend/src/animations/gsapController.js` and `frontend/src/styles/main.css`.

1. **Level 1 — Landing Page Motion**: `initLandingMotion(root)` uses `gsap.context()` + `ScrollTrigger` for masked hero headline reveal, staggered metadata/CTA entrance, and once-only scroll reveals (`.reveal-card`, `.reveal-text`).
2. **Level 2 — Workspace Transitions**: Lightweight CSS `.page-enter` transitions (`0.28s ease-out`) and responsive button/card hover states.
3. **Level 3 — Inference Visualization**: D3.js (`landingGraphs.js`, `inferenceGraph.js`) animates knowledge-flow edges and highlights active fired rules during step-by-step trace playback.
4. **Accessibility & Cleanup**: Checks `prefers-reduced-motion: reduce` before initializing GSAP timelines and reverts the active GSAP context + kills `ScrollTrigger` instances on every route change.
