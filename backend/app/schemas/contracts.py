"""Public contracts. Free text never becomes shell syntax."""

from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, model_validator

Text = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1200)
]
Tool = Literal["mammoty", "hoe", "trowel"]
Key = Literal[
    "crack",
    "deformation",
    "persistent",
    "prior_damage",
    "corrosion",
    "moisture",
    "wear",
    "material_known",
    "ferrous",
    "use_known",
    "history_known",
    "handle_curve",
    "prior_profile_same",
    "blade_affected",
    "same_tool_reference",
]
Value = Literal["yes", "no", "unknown", "conflicting"]
Scope = Literal["normal", "synthetic-demo"]
Action = Literal[
    "request_history",
    "request_inspection",
    "request_material_record",
    "identity_documented",
    "identity_unresolved",
]


class Contract(BaseModel):
    model_config = ConfigDict(extra="forbid")


class ProfileQuery(Contract):
    term: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)
    ]
    crop: Literal["kurakkan", "other", "unknown"] = "unknown"
    size: Literal["smaller", "other", "unknown"] = "unknown"


class Answers(Contract):
    observations: dict[Key, Value] = Field(
        default_factory=dict, examples=[{"deformation": "yes"}]
    )


class Case(Answers):
    tool: Tool
    intended_use: Literal[
        "soil_preparation", "weeding", "planting", "household", "unknown"
    ] = "unknown"
    scope: Scope = "normal"


class Candidate(Contract):
    technical_task: (
        Literal[
            "materials",
            "indigenous",
            "thermal",
            "testing",
            "quality",
            "surface",
            "failure",
        ]
        | None
    ) = None
    technical_conditions: dict[str, Literal["yes", "no"]] = Field(
        default_factory=dict, max_length=12
    )

    domain_module: Literal[
        "legacy", "materials", "indigenous", "thermal", "testing", "surface", "failure"
    ] = "legacy"
    technical_evidence: dict[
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

    category: Literal["evidence_request", "classification"] = "evidence_request"
    statement: Text
    scope: Scope = "normal"
    tool: Tool | None = None
    conditions: dict[Key, Literal["yes", "no"]] = Field(default_factory=dict)
    conclusion: Action | None = None
    source_id: Text | None = None
    section: Text | None = None
    terminology: Text | None = None
    alternatives: Text | None = None
    differentiation: Text | None = None
    exceptions: Text | None = None
    unless: dict[Key, Literal["yes", "no"]] = Field(default_factory=dict)
    confidence: Literal["qualitative", "unsupported"] = "qualitative"
    confirmed: bool = False

    @model_validator(mode="after")
    def disjoint_conditions(self):
        if self.technical_conditions:
            from app.services.technical import task_catalog

            if (
                not self.technical_task
                or self.domain_module == "legacy"
                or self.category != "evidence_request"
                or self.conditions
                or self.unless
            ):
                raise ValueError(
                    "Technical productions need a selected task, evidence-request category and separate predicates"
                )
            expected = (
                "testing" if self.technical_task == "quality" else self.technical_task
            )
            if self.domain_module != expected:
                raise ValueError("Technical task and module disagree")
            if self.technical_conditions.keys() - set(
                task_catalog()["tasks"][self.technical_task]["fields"]
            ):
                raise ValueError("Unsupported technical predicate")

        if self.conclusion and (
            self.conclusion.startswith("identity_")
            != (self.category == "classification")
        ):
            raise ValueError("Choose an action from the selected production template")
        if self.conditions.keys() & self.unless.keys():
            raise ValueError("Use a single predicate for each observation")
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
    deferred: list[Key] = Field(default_factory=list)
    id: str
    version: int
    case: Case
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


class Version(Contract):
    release: Literal[1, 2] = 2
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
