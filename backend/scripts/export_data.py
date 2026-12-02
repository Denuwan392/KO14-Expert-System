"""Offline, read-only export of current and retired JSON payloads."""

import argparse
import json
import sqlite3
from pathlib import Path

from sqlalchemy.engine import make_url

from app.core.config import database_url


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    path = Path(make_url(database_url()).database or "").resolve()
    with sqlite3.connect(path.as_uri() + "?mode=ro", uri=True) as db:
        tables = {
            r[0]
            for r in db.execute("SELECT name FROM sqlite_master WHERE type='table'")
        }
        data = {
            table: [
                {"kind": r[0], "key": r[1], "payload": json.loads(r[2])}
                for r in db.execute(
                    f"SELECT kind,key,payload FROM {table} ORDER BY kind,key"
                )
            ]
            for table in ["documents", "retired_documents"]
            if table in tables
        }
    with args.output.open("x") as output:
        json.dump(data, output, indent=2, ensure_ascii=False)
    print(args.output)


if __name__ == "__main__":
    main()
