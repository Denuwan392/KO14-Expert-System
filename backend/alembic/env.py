from sqlalchemy import create_engine

from alembic import context
from app.core.config import database_url
from app.database.runtime import backup_before_migration
from app.models.entities import Base

backup_before_migration()

engine = create_engine(database_url())
with engine.begin() as conn:
    context.configure(connection=conn, target_metadata=Base.metadata)
    with context.begin_transaction():
        context.run_migrations()
engine.dispose()
