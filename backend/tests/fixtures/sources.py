from app.schemas.contracts import Source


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
