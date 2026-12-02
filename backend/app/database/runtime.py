import json
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from functools import lru_cache
from pathlib import Path

from alembic.config import Config
from sqlalchemy import Engine, create_engine, text
from sqlalchemy.orm import Session

from alembic import command
from app.core.config import ROOT, database_url
from app.domain.catalog import records, sources
from app.models.entities import Document
from app.repositories.store import Store
from app.schemas.contracts import Version


@lru_cache
def engine(url: str) -> Engine:
    return create_engine(url, connect_args={"check_same_thread": False, "timeout": 15})


@contextmanager
def transaction(write: bool = True) -> Iterator[Store]:
    with Session(engine(database_url())) as db, db.begin():
        if write:
            db.execute(text("BEGIN IMMEDIATE"))
        yield Store(db)


def backup_before_migration() -> None:
    """Back up existing SQLite data before the one-time schema retirement."""
    from sqlalchemy.engine import make_url

    url = make_url(database_url())
    path = Path(url.database or "")
    if url.drivername != "sqlite" or not path.is_file():
        return
    with sqlite3.connect(path) as db:
        if not db.execute(
            "SELECT name FROM sqlite_master WHERE type='table' AND name='documents'"
        ).fetchone():
            return
        revision = db.execute("SELECT version_num FROM alembic_version").fetchone()
        if revision and revision[0] != "0001":
            return
        destination = path.with_name(path.name + ".pre-simplification.bak")
        if destination.exists():
            raise RuntimeError(
                f"Recovery backup already exists: {destination}. Inspect it before migrating this database."
            )
        with sqlite3.connect(destination) as backup:
            db.backup(backup)
        rows = [
            {"kind": r[0], "key": r[1], "payload": json.loads(r[2])}
            for r in db.execute(
                "SELECT kind,key,payload FROM documents ORDER BY kind,key"
            )
        ]
        destination.with_suffix(destination.suffix + ".json").write_text(
            json.dumps(rows, indent=2, ensure_ascii=False) + "\n"
        )


def initialize() -> None:
    command.upgrade(Config(str(ROOT / "alembic.ini")), "head")
    with transaction() as store:
        for source in sources().values():
            store.put("source", source.id, source)
        for row in records().values():
            store.put("knowledge", row.id, row)
        if store.db.get(Document, ("version", "00000001")) is None:
            store.put(
                "version",
                "00000001",
                Version(
                    id=1,
                    parent=None,
                    entries={},
                    reason="Reviewed simplified knowledge base",
                ),
            )
