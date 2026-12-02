# Backend entry points

Run the installation and server commands in the [repository README](../README.md) from this directory. `uv.lock` pins transitive dependencies and their hashes. `app.main:app` is the ASGI entry point. `python -m scripts.cli` runs the console and `python -m scripts.export` rebuilds the reference documents. The migration can be applied explicitly with `alembic upgrade head`. Startup also migrates and seeds the database. The local administrator key enables review, rejection and rollback.

The project uses single-process local development defaults. Both approval and rollback serialize SQLite writers before reading the current version. Start one worker for the demonstration.

