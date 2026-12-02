import pytest
from fastapi.testclient import TestClient

from app.core.config import KB
from app.main import app
from app.schemas.contracts import Candidate, Version


@pytest.fixture
def version(tmp_path, monkeypatch):
    monkeypatch.setenv("KO14_RULE_OUTPUT", str(tmp_path / "approved"))
    return Version(id=1, parent=None, entries={}, reason="baseline")


@pytest.fixture
def candidate():
    return Candidate.model_validate_json(
        (KB / "candidates/synthetic.json").read_text(encoding="utf-8")
    )


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("KO14_DATABASE_URL", f"sqlite:///{tmp_path / 'test.db'}")
    monkeypatch.setenv("KO14_ADMIN_KEY", "test-reviewer")
    monkeypatch.setenv("KO14_RULE_OUTPUT", str(tmp_path / "approved"))
    with TestClient(app) as c:
        yield c
