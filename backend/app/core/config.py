import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
KB = ROOT / "knowledge_base"
SHELL = ROOT / "expert_system"


def database_url() -> str:
    return os.getenv("KO14_DATABASE_URL", "sqlite:///ko14.db")
