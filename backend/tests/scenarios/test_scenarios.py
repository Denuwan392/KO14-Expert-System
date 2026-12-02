import json

import pytest

from app.core.config import ROOT
from app.inference.engine import ClipsEngine
from app.schemas.contracts import Case


@pytest.mark.parametrize(
    "scenario",
    json.loads((ROOT / "tests/fixtures/scenarios.json").read_text(encoding="utf-8")),
    ids=lambda r: r["id"],
)
def test_synthetic_case(scenario, version):
    result = ClipsEngine().consult(
        Case(tool="mammoty", observations=scenario["observations"]), version
    )
    found = [
        f for f in getattr(result, scenario["collection"]) if f.code == scenario["code"]
    ]
    assert found
    assert found[0].state == scenario.get("state", found[0].state)
    assert found[0].rule in {s.fired for s in result.trace}
