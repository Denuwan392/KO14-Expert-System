"""Public contracts. Free text never becomes shell syntax."""

from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, model_validator

Text = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1200)
]
Scope = Literal["normal", "synthetic-demo"]
Task = Literal[
    "materials", "indigenous", "thermal", "testing", "quality", "surface", "failure"
]
Answer = Literal["yes", "no", "unknown", "conflicting"]
Action = Literal["request_history", "request_inspection", "request_material_record"]


class Contract(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Measurement(Contract):
    parameter: Literal[
        "hardness", "tensile_strength", "impact_energy", "Ra", "Rq", "carbon"
    ]
    method: Literal[
        "Rockwell",
        "Vickers",
        "Brinell",
        "tensile",
        "impact",
        "profilometry",
        "chemical",
    ]
    unit: Literal["HRC", "HRBW", "HV", "HBW", "MPa", "J", "um", "mass_percent"]
    value: float = Field(allow_inf_nan=False)
    uncertainty: float = Field(ge=0, allow_inf_nan=False)
    report_id: str = Field(min_length=1, max_length=120)
    conditions: str = Field(min_length=1, max_length=120)

    @model_validator(mode="after")
    def coherent(self):
        allowed = {
            "hardness": {
                "Rockwell": {"HRC", "HRBW"},
                "Vickers": {"HV"},
                "Brinell": {"HBW"},
            },
            "tensile_strength": {"tensile": {"MPa"}},
            "impact_energy": {"impact": {"J"}},
            "Ra": {"profilometry": {"um"}},
            "Rq": {"profilometry": {"um"}},
            "carbon": {"chemical": {"mass_percent"}},
        }
        if self.unit not in allowed[self.parameter].get(self.method, set()):
            raise ValueError("Parameter, test method and unit are incompatible")
        return self


class Requirement(Measurement):
    lower: float = Field(allow_inf_nan=False)
    upper: float = Field(allow_inf_nan=False)
    specification_id: str = Field(min_length=1, max_length=120)

    @model_validator(mode="after")
    def ordered(self):
        if self.lower > self.upper:
            raise ValueError("Requirement bounds must be ordered")
        return self


class ConsultationInput(Contract):
    scope: Literal["normal", "synthetic-demo"] = "normal"
    term: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)
    ] = "unknown"
    crop: Literal["kurakkan", "other", "unknown"] | None = None
    size: Literal["smaller", "other", "unknown"] | None = None
    measurement: Measurement | None = None
    requirement: Requirement | None = None
    task: Task
    observations: dict[str, Answer] = Field(default_factory=dict, max_length=20)
    component: Literal["agricultural", "industrial", "historical"] = "industrial"

    @model_validator(mode="after")
    def known_fields(self):
        from app.domain.catalog import task_catalog

        permitted = set(task_catalog()["tasks"][self.task]["fields"])
        if self.observations.keys() - permitted:
            raise ValueError("Observation is outside the selected task vocabulary")
        return self


class Candidate(Contract):
    statement: Text
    task: Task | None = None
    conditions: dict[str, Literal["yes", "no"]] = Field(
        default_factory=dict, max_length=12
    )
    unless: dict[str, Literal["yes", "no"]] = Field(default_factory=dict, max_length=12)
    conclusion: Action | None = None
    scope: Scope = "normal"
    evidence: dict[
        Literal[
            "material_identity",
            "property",
            "method",
            "unit",
            "specification",
            "period",
            "locality",
            "claim_evidence",
        ],
        Text,
    ] = Field(default_factory=dict)
    source_id: Text | None = None
    section: Text | None = None
    terminology: Text | None = None
    alternatives: Text | None = None
    differentiation: Text | None = None
    exceptions: Text | None = None
    confidence: Literal["qualitative", "unsupported"] = "qualitative"
    confirmed: bool = False

    @model_validator(mode="after")
    def permitted_predicates(self):
        from app.domain.catalog import task_catalog

        if self.conditions.keys() & self.unless.keys():
            raise ValueError("Use a single predicate for each observation")
        if (self.conditions or self.unless) and (
            not self.task
            or (self.conditions.keys() | self.unless.keys())
            - set(task_catalog()["tasks"][self.task]["fields"])
        ):
            raise ValueError("Select a task and supported observation predicates")
        return self


class Decision(Contract):
    reason: Text


class Source(Contract):
    id: str
    title: str
    author: str
    year: int | None
    url: str | None
    access: str
    section: str


class Record(Contract):
    id: str
    category: str
    domain: str
    conditions: list[str]
    conclusion: str
    alternatives: list[str]
    constraints: list[str]
    exceptions: list[str]
    source_id: str
    section: str
    evidence: str
    knowledge_type: str
    evidence_status: Literal["source-verified", "inferred", "synthetic-demo"]
    review_status: Literal["pending-review", "approved", "rejected"]
    version: int
    explanation: str
    rule_id: str | None
    path: str | None


class Finding(Contract):
    layer: str | None = None
    fact_id: int | None = None
    premises: list[str] = Field(default_factory=list)
    code: str
    text: str
    rule: str
    source: str
    evidence: list[str]
    state: str
    priority: int


class Step(Contract):
    working_memory: list[str] = Field(default_factory=list)
    basis: list[int] = Field(default_factory=list)
    produced: list[int] = Field(default_factory=list)
    agenda: list[str]
    fired: str
    activation: str
    conflict_set: list[str] = Field(default_factory=list)


class Result(Contract):
    working_memory: list[str] = Field(default_factory=list)
    evidence_status: dict[str, list[str]] = Field(default_factory=dict)
    stopping_reason: str | None = None
    version: int | None = None
    classifications: list[Finding] = Field(default_factory=list)
    deferred_questions: list[Finding] = Field(default_factory=list)
    question_status: Literal["open", "deferred", "complete"] = "complete"
    hypotheses: list[Finding]
    questions: list[Finding]
    recommendations: list[Finding]
    findings: list[Finding]
    explanations: list[Finding]
    trace: list[Step]
    limitations: str = "Reported observations only. Material grade, repairability and fitness for use require independent inspection."


class Consultation(Contract):
    id: str
    version: int
    request: ConsultationInput
    result: Result


class Acquisition(Contract):
    id: str
    status: Literal["draft", "submitted", "approved", "rejected"]
    candidate: Candidate
    result: Result
    history: list[Candidate]
    decision: str | None = None


Use = Literal[
    "historical_description",
    "indigenous_terminology",
    "contemporary_documented_practice",
    "scientific_principle",
    "operational_engineering_guidance",
    "methodological_knowledge",
    "synthetic_demonstration",
]


class SourceProposal(Contract):
    source: Source
    use: Use
    passage_summary: Text
    limitation: Text

    @model_validator(mode="after")
    def citation(self):
        import re

        if not re.fullmatch(r"REF-[A-Z0-9-]{1,40}", self.source.id):
            raise ValueError("New sources require a REF- identifier")
        if not all(
            v and v.strip() and len(v) <= 1200
            for v in (
                self.source.title,
                self.source.author,
                self.source.section,
                self.source.access,
                self.source.url,
            )
        ):
            raise ValueError(
                "Provide bibliographic metadata, a URL and a passage locator"
            )
        return self


class SourceReview(SourceProposal):
    status: Literal["pending", "approved", "rejected"] = "pending"
    reason: str | None = None


def current_digest() -> str:
    from app.domain.catalog import base_digest

    return base_digest()


class Version(Contract):
    base_digest: str = Field(default_factory=current_digest)
    grants: dict[str, SourceReview] = Field(default_factory=dict)
    id: int
    parent: int | None
    entries: dict[str, Candidate]
    reason: str


class Info(Contract):
    name: str
    version: int
    engine: str


class Rule(Contract):
    title: str
    start_line: int
    end_line: int
    salience: int
    consequences: list[str]
    tests: list[str] = Field(default_factory=list)
    firings: list[Step] = Field(default_factory=list)
    native_premises: list[str] = Field(default_factory=list)
    produced_facts: list[str] = Field(default_factory=list)

    locator: str | None = None
    record_id: str | None = None
    applicability: str | None = None
    id: str
    category: str
    path: str
    conditions: list[str]
    conclusion: str
    source_id: str
    explanation: str
    code: str


class FieldError(Contract):
    field: list[str | int]
    message: str


class ErrorResponse(Contract):
    error: str
    detail: str | list[FieldError]
