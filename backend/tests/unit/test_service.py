from unittest.mock import Mock

import pytest

from app.inference.engine import ClipsEngine
from app.repositories.store import Conflict
from app.schemas.contracts import Version
from app.services.workflows import Workflows


def test_activation_regression_rejects_missing_projection(candidate, version):
    service = Workflows(Mock(), ClipsEngine())
    bad = Version(id=2, parent=1, entries={}, reason="test missing production")
    with pytest.raises(Conflict, match="Activation regression"):
        service.regression("a" * 32, candidate, version, bad)
