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


class Store:
    def __init__(self, db: Session):
        self.db = db

    def get(self, kind: str, key: str, model: type[T]) -> T:
        row = self.db.get(Document, (kind, key))
        if row is None:
            raise Missing(f"Unknown {kind} identifier")
        return model.model_validate(row.payload)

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
        return [model.model_validate(row.payload) for row in self.db.scalars(query)]
