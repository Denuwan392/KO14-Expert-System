"""Synthetic evidence sets shared by the native firing audit and semantic tests."""

from app.schemas.contracts import Case, ProfileQuery, Source, SourceReview

TERMS = {
    "de-keti": "sickle",
    "udalu": "mammoty",
    "gal-torapanaya": "boring_instrument",
    "yamanno": "smelter",
    "lokuru": "foundry_worker",
    "yapas": "ore",
    "yabora": "slag",
    "siyadoris collection": "collection_material",
    "udalu gaanawa": "weeding_task",
}


def source_payload(use="scientific_principle"):
    # Software fixture only, no claim of genuine expert/source validation.
    return {
        "source": Source(
            id="REF-FIXTURE",
            title="Synthetic test citation",
            author="Test fixture",
            year=None,
            url="https://example.invalid/fixture",
            access="Synthetic review test",
            section="Fixture section 2",
        ).model_dump(),
        "use": use,
        "passage_summary": "Synthetic passage used only to exercise access scope.",
        "limitation": "Test database only.",
    }


def phase2_runs(e, c, v):
    for value in ["unknown", "no"]:
        yield e.consult(
            Case.model_validate(
                {
                    "tool": "hoe",
                    "observations": {"wear": "yes", "same_tool_reference": value},
                }
            ),
            v,
        )
    for term in TERMS:
        yield e.classify(ProfileQuery(term=term), v)
    yield e.classify(ProfileQuery(term="de-keti", crop="kurakkan", size="smaller"), v)
    for prior in ["unknown", "yes", "no"]:
        yield e.consult(
            Case.model_validate(
                {
                    "tool": "mammoty",
                    "intended_use": "soil_preparation",
                    "observations": {
                        "handle_curve": "yes",
                        "prior_profile_same": prior,
                        "crack": "yes",
                    },
                }
            ),
            v,
        )
    v = v.model_copy(deep=True)
    v.entries = {"a" * 32: c}
    for patch in [
        {"conditions": {"wear": "yes"}, "unless": {"history_known": "yes"}},
        {"conditions": {"wear": "yes"}},
        {"conditions": {"wear": "yes", "prior_damage": "yes"}},
        {
            "statement": "Caused by an unsupported cause",
            "differentiation": c.alternatives,
            "exceptions": "Except when previously repaired",
        },
    ]:
        yield e.acquire(c.model_copy(update=patch), v)
    v.entries = {
        "b" * 32: c.model_copy(
            update={
                "category": "classification",
                "conditions": {"material_known": "yes"},
                "conclusion": "identity_documented",
            }
        )
    }
    yield e.acquire(
        c.model_copy(
            update={
                "category": "classification",
                "conditions": {"material_known": "yes"},
                "conclusion": "identity_unresolved",
            }
        ),
        v,
    )
    v.grants = {
        "REF-FIXTURE": SourceReview(
            **source_payload(), status="approved", reason="test"
        )
    }
    yield e.acquire(
        c.model_copy(
            update={
                "source_id": "REF-FIXTURE",
                "section": "different",
                "scope": "normal",
            }
        ),
        v,
    )
