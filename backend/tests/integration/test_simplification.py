import json
import sqlite3

from alembic.config import Config

from alembic import command
from app.core.config import ROOT
from app.database.runtime import initialize


def test_migration_preserves_old_data_and_exports(tmp_path, monkeypatch):
    path = tmp_path / "old.db"
    monkeypatch.setenv("KO14_DATABASE_URL", f"sqlite:///{path}")
    command.upgrade(Config(str(ROOT / "alembic.ini")), "0001")
    old = {
        "id": "saved",
        "case": {"tool": "mammoty"},
        "result": {"trace": ["original"]},
    }
    with sqlite3.connect(path) as db:
        db.execute(
            "INSERT INTO documents VALUES (?,?,?)",
            ("consultation", "saved", json.dumps(old)),
        )
    initialize()
    initialize()
    backup = path.with_name("old.db.pre-simplification.bak")
    assert backup.exists()
    exported = json.loads(backup.with_suffix(".bak.json").read_text())
    assert exported[0]["payload"] == old
    with sqlite3.connect(path) as db:
        assert (
            json.loads(
                db.execute(
                    "SELECT payload FROM retired_documents WHERE key='saved'"
                ).fetchone()[0]
            )
            == old
        )
        assert not db.execute(
            "SELECT key FROM documents WHERE kind='consultation'"
        ).fetchall()
        assert (
            len(db.execute("SELECT key FROM documents WHERE kind='version'").fetchall())
            == 1
        )
    with sqlite3.connect(backup) as db:
        assert (
            json.loads(
                db.execute(
                    "SELECT payload FROM documents WHERE key='saved'"
                ).fetchone()[0]
            )
            == old
        )


def test_rule_inspection_uses_actual_firing(client):
    row = client.post(
        "/api/v1/consultations",
        json={
            "task": "surface",
            "observations": {"corrosion": "yes", "abrasion": "no"},
        },
    ).json()
    finding = next(
        h for h in row["result"]["hypotheses"] if h["code"] == "abrasion_possible"
    )
    r = client.get(
        "/api/v1/rules/" + finding["rule"],
        params={"consultation_id": row["id"], "fact_id": finding["fact_id"]},
    ).json()
    assert r["firings"] and r["native_premises"] and r["produced_facts"]
    assert f"f-{finding['fact_id']} " in "\n".join(r["produced_facts"])
    path = ROOT.parent / r["path"]
    assert (
        "\n".join(path.read_text().splitlines()[r["start_line"] - 1 : r["end_line"]])
        == r["code"]
    )
    assert r["salience"] == int(r["firings"][0]["activation"].split()[0])
    for removed in ["/api/v1/technical/tasks", "/api/v1/classifications"]:
        assert client.get(removed).status_code == 404
