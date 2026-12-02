from typing import get_args

from app.domain.catalog import rules
from app.inference.engine import ClipsEngine
from app.schemas.contracts import Candidate, Case, Key


def test_every_production_fires(candidate, version):
    e = ClipsEngine()
    runs = []
    for tool in ["mammoty", "hoe", "trowel"]:
        for v in ["yes", "no", "unknown", "conflicting"]:
            observations = dict.fromkeys(get_args(Key), "yes")
            observations["persistent"] = v
            observations["material_known"] = v
            runs.append(e.consult(Case(tool=tool, observations=observations), version))
        runs.append(
            e.consult(
                Case(
                    tool=tool,
                    observations={
                        "deformation": "yes",
                        "corrosion": "yes",
                        "crack": "yes",
                    },
                ),
                version,
            )
        )
        runs.append(e.consult(Case(tool=tool), version))
    runs.append(
        e.acquire(
            Candidate(statement="Synthetic 100% claim", confidence="unsupported"),
            version,
        )
    )
    runs.append(
        e.acquire(
            Candidate(statement="Unverified", source_id="missing", terminology="weak"),
            version,
        )
    )
    version.entries["a" * 32] = candidate
    runs.append(e.acquire(candidate, version))
    runs.append(
        e.acquire(
            candidate.model_copy(update={"conclusion": "request_inspection"}), version
        )
    )
    from tests.fixtures.phase2 import phase2_runs

    runs.extend(phase2_runs(e, candidate, version))

    fired = {step.fired for run in runs for step in run.trace}
    assert set(rules()) == fired
