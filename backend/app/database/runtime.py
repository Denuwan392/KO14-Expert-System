import json
from collections.abc import Iterator
from contextlib import contextmanager
from functools import lru_cache

from alembic.config import Config
from sqlalchemy import Engine, create_engine, select, text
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
                    id=1, parent=None, entries={}, reason="Baseline production rules"
                ),
            )
        else:
            old_versions = list(
                store.db.scalars(
                    select(Document)
                    .where(Document.kind == "version")
                    .order_by(Document.key)
                )
            )
            if "release" not in old_versions[-1].payload:
                head = Version.model_validate(old_versions[-1].payload)
                new = Version(
                    id=head.id + 1,
                    parent=head.id,
                    entries=head.entries,
                    reason="Phase 2 domain release",
                )
                store.put("version", f"{new.id:08}", new)
        for row in json.loads(
            (ROOT / "tests/fixtures/scenarios.json").read_text(encoding="utf-8")
        ):
            store.db.merge(Document(kind="scenario", key=row["id"], payload=row))
