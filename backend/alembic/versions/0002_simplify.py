"""Retain pre-simplification data without keeping its execution adapters."""

import sqlalchemy as sa

from alembic import op

revision = "0002"
down_revision = "0001"


def upgrade() -> None:
    op.create_table(
        "retired_documents",
        sa.Column("kind", sa.String(32), primary_key=True),
        sa.Column("key", sa.String(128), primary_key=True),
        sa.Column("payload", sa.JSON(), nullable=False),
    )
    # Source bibliography is reusable; other old aggregate schemas are preserved raw.
    op.execute(
        "INSERT INTO retired_documents SELECT kind, key, payload FROM documents WHERE kind != 'source'"
    )
    op.execute("DELETE FROM documents WHERE kind != 'source'")


def downgrade() -> None:
    raise RuntimeError(
        "Restore the automatically created pre-simplification SQLite backup and matching Git tag instead of overwriting new data."
    )
