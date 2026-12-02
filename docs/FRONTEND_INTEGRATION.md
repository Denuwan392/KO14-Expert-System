# Frontend-Backend Integration

All API calls target `/api/v1` (proxied by Vite in dev to `http://127.0.0.1:8000` and by Nginx in Docker to `http://backend:8000`).

| Feature | Endpoints Used |
|---|---|
| Header / Status | `GET /api/v1/health`, `GET /api/v1/system/info` |
| Dashboard | `GET /api/v1/system/info`, `/rules`, `/knowledge`, `/sources`, `/knowledge/versions` |
| Consultation & Explanation | `POST /api/v1/consultations`, `GET /api/v1/consultations/{id}`, `POST /api/v1/consultations/{id}/answers`, `GET /api/v1/rules/{id}?version=N` |
| Catalogue Classification | `POST /api/v1/classifications` (`term`, `crop`, `size`) |
| Inference Laboratory | `GET /api/v1/consultations/{id}` (`Step.basis`, `Step.produced`, `Finding.fact_id`, `Finding.layer`, `Finding.premises`) |
| Knowledge & Rules | `GET /api/v1/knowledge`, `GET /api/v1/rules` (`locator`, `record_id`, `applicability`) |
| Acquisition | `POST /api/v1/acquisitions`, `GET /api/v1/acquisitions/{id}`, `POST /api/v1/acquisitions/{id}/answers`, `POST /api/v1/acquisitions/{id}/submit` (`evidence_request` & `classification`) |
| Review, Source Eligibility & Versions | `GET /api/v1/review/candidates`, `POST .../approve`, `POST .../reject`, `POST /api/v1/review/sources`, `GET /api/v1/review/sources/{id}`, `POST .../approve`, `POST .../reject`, `GET /api/v1/knowledge/versions`, `POST .../rollback` |
| Sources | `GET /api/v1/sources` |
