"""Professor console. All judgments come from the same service used by HTTP."""

import argparse
import json
import os
import tempfile
from pathlib import Path

from app.core.config import KB
from app.database.runtime import initialize, transaction
from app.domain.catalog import sources
from app.inference.engine import ClipsEngine
from app.schemas.contracts import Answers, Candidate, Case
from app.services.workflows import Workflows


def consultation() -> None:
    tool = input("Implement (mammoty / hoe / trowel): ").strip()
    case = Case.model_validate({"tool": tool})
    with transaction() as store:
        row = Workflows(store, ClipsEngine()).consult(case)
    asked = set()
    while True:
        pending = [
            q for q in row.result.questions if (q.code, tuple(q.evidence)) not in asked
        ]
        if not pending:
            break
        question = pending[0]
        value = input(f"{question.text} [yes/no/unknown/conflicting/done] ").strip()
        if value == "done":
            break
        if value not in {"yes", "no", "unknown", "conflicting"}:
            print("Enter one of the displayed options.")
            continue
        asked.add((question.code, tuple(question.evidence)))
        key = (
            question.evidence[0]
            if question.code == "clarify_conflict"
            else question.code
        )
        answers = Answers.model_validate({"observations": {key: value}})
        with transaction() as store:
            row = Workflows(store, ClipsEngine()).answer(row.id, answers)
    print(row.model_dump_json(indent=2))


def synthetic_demo() -> None:
    # Isolate the demonstration from the configured database, including its active version.
    with tempfile.TemporaryDirectory() as tmp:
        os.environ["KO14_DATABASE_URL"] = f"sqlite:///{Path(tmp) / 'demo.db'}"
        initialize()
        with transaction() as store:
            service = Workflows(store, ClipsEngine())
            c = Candidate.model_validate_json(
                (KB / "candidates/synthetic.json").read_text(encoding="utf-8")
            )
            case = Case(
                tool="mammoty", scope="synthetic-demo", observations=dict(c.conditions)
            )
            baseline = service.consult(case)
            draft = service.acquire(Candidate(statement=c.statement, scope=c.scope))
            print(
                "Synthetic demo. Baseline recommendations:",
                [f.code for f in baseline.result.recommendations],
            )
            print("Clarifications:", [f.text for f in draft.result.findings])
            service.acquire(c, draft.id)
            service.submit(draft.id)
            service.review(
                draft.id, True, "Simulated local reviewer exercising the workflow"
            )
            active = service.consult(case)
            print("Activated version", active.version)
            print(active.result.model_dump_json(indent=2))
            assert any(t.fired == "EXT-" + draft.id for t in active.result.trace)
            service.rollback(baseline.version, "Synthetic demonstration finished")
            assert all(
                t.fired != "EXT-" + draft.id for t in service.consult(case).result.trace
            )
            print("Rollback verified in isolated database.")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "command", choices=["consult", "demo", "sources", "trace", "export"]
    )
    parser.add_argument("id", nargs="?")
    args = parser.parse_args()
    if args.command == "demo":
        synthetic_demo()
    elif args.command == "export":
        from scripts.export import export

        export()
    elif args.command == "sources":
        for s in sources().values():
            print(s.id, s.title, s.access, s.section, sep=" | ")
    else:
        initialize()
        if args.command == "consult":
            consultation()
        else:
            from app.schemas.contracts import Consultation

            with transaction(False) as store:
                row = store.get("consultation", args.id or "", Consultation)
                print(json.dumps([s.model_dump() for s in row.result.trace], indent=2))


if __name__ == "__main__":
    main()
