import json
import sqlite3

from app.database.runtime import initialize, transaction
from app.inference.engine import ClipsEngine
from app.schemas.contracts import Case, Consultation
from app.services.workflows import Workflows


def test_old_database_replay(tmp_path, monkeypatch):
    path = tmp_path / "legacy.db"
    monkeypatch.setenv("KO14_DATABASE_URL", f"sqlite:///{path}")
    initialize()
    with transaction() as store:
        head = Workflows(store, ClipsEngine()).current()
        old = head.model_copy(update={"release": 1})
        row = Consultation(
            id="legacy-session",
            version=1,
            case=Case(
                tool="mammoty", observations={"deformation": "yes", "persistent": "yes"}
            ),
            result=ClipsEngine().consult(
                Case(
                    tool="mammoty",
                    observations={"deformation": "yes", "persistent": "yes"},
                ),
                old,
            ),
        )
        store.put("consultation", row.id, row)
    with sqlite3.connect(path) as db:
        payload = json.loads(
            db.execute("select payload from documents where kind='version'").fetchone()[
                0
            ]
        )
        payload.pop("release")
        payload.pop("grants")
        db.execute(
            "update documents set payload=? where kind='version'",
            (json.dumps(payload),),
        )
    initialize()
    initialize()
    with transaction(False) as store:
        service = Workflows(store, ClipsEngine())
        assert service.current().id == 2
        assert service.version(1).release == 1
        replay = ClipsEngine().consult(row.case, service.version(1))
        assert [t.fired for t in replay.trace] == [t.fired for t in row.result.trace]
        assert not any(h.code == "plastic_behaviour" for h in replay.hypotheses)
        assert store.get("consultation", row.id, Consultation).result == row.result
