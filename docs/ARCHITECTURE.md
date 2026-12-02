# Architecture

KO14 is a modular monolith: structured frontend → FastAPI → Workflows → ClipsEngine → canonical knowledge → qualified explanation. One input contract serves six domains. There is no separate implement system or historical replay runtime.

```mermaid
flowchart LR
 Frontend[HTML / vanilla JavaScript / Vite] --> API[api/v1/routes.py]
 API --> Service[services/workflows.py]
 Service --> Engine[inference/engine.py]
 KB[expert_system/rules/*.clp] --> Engine
 Facts[knowledge_base/*/records.json] --> Engine
 Engine --> Result[Findings + native agenda/facts/trace]
 Result --> Frontend
 Service --> Store[repositories/store.py]
 Store --> DB[(SQLite / SQLAlchemy)]
```

The student-facing path is `ConsultationInput` in schemas/contracts.py, `Workflows.consult` or `answer`, then `ClipsEngine.consult` and `evaluate`. Python validates and persists. CLIPS matches and fires the productions. Domain rules generate interpretations; shared rules select evidence and validate candidate knowledge. The native trace and parsed CLP source feed Rule Explorer and the Inference Laboratory.

The ten CLP module files have descriptive names: six domains, questioning, acquisition, validation and explanation. templates/domain.clp is the single template set; facts/domain.clp holds finite vocabulary, dependencies and required-field policy. The manifest defines loading order. One fresh environment is created per run. There are no archived rule-directory loaders or compatibility decoders.

SQLite stores typed current sessions, source records, candidate/review history and version snapshots. A version contains reviewed candidate JSON and approved source grants plus the base-knowledge digest. The digest prevents executing a saved session against changed canonical CLP. Git stores historical implementations. Generated approved CLP is rebuilt deterministically under expert_system/approved/vN and loaded as the same file shown by inspection.

The one-time Alembic 0002 migration creates a raw retired_documents table, preserving pre-refactor aggregates without execution adapters. Before migration, Alembic makes a consistent SQLite backup and JSON export beside an existing database. Current startup does not migrate the owner's data during tests. See README for export/recovery instructions.
