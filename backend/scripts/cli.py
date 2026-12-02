"""Small professor console using the same consultation and review service as HTTP."""

import argparse
import json
import os
import tempfile
from pathlib import Path
from typing import cast

from app.core.config import KB
from app.database.runtime import initialize, transaction
from app.domain.catalog import rules, sources, task_catalog
from app.inference.engine import ClipsEngine
from app.schemas.contracts import Answer, Candidate, Consultation, ConsultationInput
from app.services.workflows import Workflows


def consultation() -> None:
    print("Tasks:", ", ".join(task_catalog()["tasks"]))
    payload = ConsultationInput.model_validate(
        {"task": input("Investigation task: ").strip()}
    )
    with transaction() as store:
        row = Workflows(store, ClipsEngine()).consult(payload)
    while row.result.questions:
        q = row.result.questions[0]
        choices = (
            ["kurakkan", "other", "unknown"]
            if q.code == "crop"
            else ["smaller", "other", "unknown"]
            if q.code == "size"
            else ["yes", "no", "unknown", "conflicting"]
        )
        value = input(q.text + " [" + "/".join(choices) + "/done]: ").strip()
        if value == "done":
            break
        if value not in choices:
            continue
        if q.code in {"crop", "size"}:
            setattr(payload, q.code, value)
        else:
            payload.observations[q.code] = cast(Answer, value)
        with transaction() as store:
            row = Workflows(store, ClipsEngine()).answer(row.id, payload)
    print(row.model_dump_json(indent=2))


def synthetic_demo() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        os.environ["KO14_DATABASE_URL"] = f"sqlite:///{Path(tmp) / 'demo.db'}"
        os.environ["KO14_RULE_OUTPUT"] = str(Path(tmp) / "approved")
        initialize()
        with transaction() as store:
            s = Workflows(store, ClipsEngine())
            c = Candidate.model_validate_json(
                (KB / "candidates/synthetic.json").read_text()
            )
            payload = ConsultationInput.model_validate(
                {"task": c.task, "scope": c.scope, "observations": c.conditions}
            )
            before = s.consult(payload)
            a = s.acquire(c)
            s.submit(a.id)
            s.review(a.id, True, "Synthetic classroom review")
            active = s.consult(payload)
            assert any(t.fired == "EXT-" + a.id for t in active.result.trace)
            s.rollback(before.version, "Restore synthetic demonstration baseline")
            assert not any(
                t.fired == "EXT-" + a.id for t in s.consult(payload).result.trace
            )
            print(
                "Synthetic acquisition, native activation, version pinning and rollback passed."
            )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "command", choices=["consult", "demo", "sources", "trace", "rule", "export"]
    )
    parser.add_argument("id", nargs="?")
    args = parser.parse_args()
    if args.command == "demo":
        synthetic_demo()
    elif args.command == "sources":
        for source in sources().values():
            print(source.id, source.title, source.section, sep=" | ")
    elif args.command == "export":
        from scripts.export import export

        export()
    else:
        initialize()
        if args.command == "consult":
            consultation()
        else:
            with transaction(False) as store:
                if args.command == "trace":
                    print(
                        json.dumps(
                            store.get(
                                "consultation", args.id or "", Consultation
                            ).result.model_dump()["trace"],
                            indent=2,
                        )
                    )
                else:
                    r = rules(Workflows(store, ClipsEngine()).current())[args.id or ""]
                    print(f"{r.path}:{r.start_line}–{r.end_line}\n{r.code}")


if __name__ == "__main__":
    main()
