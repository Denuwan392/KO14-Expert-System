# Architecture

```mermaid
flowchart LR
  Swagger --> API
  API --> Services
  CLI --> Services
  Services --> Adapter --> CLIPS
  Services --> Repository --> SQLite
  Manifest --> CLIPS
  ReviewedJSON --> Compiler --> CLIPS
  CLIPS --> Results --> Services
```

Requests enter `app/api/v1/routes.py` through Pydantic contracts. A request-scoped dependency injects a repository and inference adapter into `Workflows`. Services enforce workflow transitions. The `Inference` protocol accepts typed cases and candidates. The adapter owns the native environment for one evaluation only.

SQLite uses a composite primary key (aggregate kind, identifier) and a JSON payload. The repository reconstructs a typed aggregate at the boundary. Source and knowledge aggregates index seed material. An acquisition aggregate keeps the current candidate, earlier interpretations and the final review decision. Consultation aggregates store the current answers, result, complete latest trace and pinned version. Additional answer aggregates record updates. Scenario aggregates store the synthetic assessment fixtures.

Versions form an append-only sequence of approved structured candidate snapshots. Rollback creates a new head containing the selected historical snapshot. A write begins with SQLite `BEGIN IMMEDIATE` before selecting a version or draft. State changes and approvals commit in one transaction. The CLI demo deliberately uses a temporary store. Recorded traces preserve the latest evaluation per consultation. For long-term reproduction across software releases, archive the application release as well as its SQLite database.

```mermaid
flowchart TD
  Literature --> Extraction --> StructuredRecords --> SQLite
  StructuredRecords --> CuratedRules --> Manifest
  Statement --> Candidate --> Review --> Version
  Version --> RestrictedCompiler --> Environment
  Manifest --> Environment --> Trace
```

