from typing import TypeVar

from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.entities import Document

T = TypeVar("T", bound=BaseModel)


class Missing(LookupError):
    pass


class Conflict(ValueError):
    pass


def decode[T: BaseModel](row: Document, model: type[T]) -> T:
    payload = row.payload
    if row.kind == "version" and "release" not in payload:
        payload = {**payload, "release": 1}
    return model.model_validate(payload)


class Store:
    def __init__(self, db: Session):
        self.db = db

    def get(self, kind: str, key: str, model: type[T]) -> T:
        row = self.db.get(Document, (kind, key))
        if row is None:
            raise Missing(f"Unknown {kind} identifier")
        return decode(row, model)

    def put(self, kind: str, key: str, value: BaseModel) -> None:
        self.db.merge(
            Document(kind=kind, key=key, payload=value.model_dump(mode="json"))
        )
        self.db.flush()

    def list(
        self, kind: str, model: type[T], offset: int = 0, limit: int = 100
    ) -> list[T]:
        query = (
            select(Document)
            .where(Document.kind == kind)
            .order_by(Document.key)
            .offset(offset)
            .limit(limit)
        )
        return [decode(row, model) for row in self.db.scalars(query)]
