# Frontend-Backend Integration

All API calls target `/api/v1` (proxied by Vite in dev to `http://127.0.0.1:8000` and by Nginx in Docker to `http://backend:8000`).

| Feature | Endpoints Used |
|---|---|
| Header / Status | `GET /api/v1/health`, `GET /api/v1/system/info` |
| Dashboard | `GET /api/v1/system/info`, `/rules`, `/knowledge`, `/sources`, `/knowledge/versions` |
| Consultation & Explanation | `POST /api/v1/consultations`, `GET /api/v1/consultations/{id}`, `POST /api/v1/consultations/{id}/answers`, `GET /api/v1/rules/{id}?version=N` |
| Inference Laboratory | `GET /api/v1/consultations/{id}` (trace, hypotheses, questions, recommendations) |
| Knowledge & Rules | `GET /api/v1/knowledge`, `GET /api/v1/rules` |
| Acquisition | `POST /api/v1/acquisitions`, `GET /api/v1/acquisitions/{id}`, `POST /api/v1/acquisitions/{id}/answers`, `POST /api/v1/acquisitions/{id}/submit` |
| Review & Versions | `GET /api/v1/review/candidates`, `POST /api/v1/review/candidates/{id}/approve`, `POST .../reject`, `GET /api/v1/knowledge/versions`, `POST .../rollback` (with `X-Admin-Key` header) |
| Sources | `GET /api/v1/sources` |
