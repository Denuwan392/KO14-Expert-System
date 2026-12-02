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
]
Value = Literal["yes", "no", "unknown", "conflicting"]
Scope = Literal["normal", "synthetic-demo"]
Action = Literal["request_history", "request_inspection", "request_material_record"]


class Contract(BaseModel):
    model_config = ConfigDict(extra="forbid")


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
    category: Literal["evidence_request"] = "evidence_request"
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
    code: str
    text: str
    rule: str
    source: str
    evidence: list[str]
    state: str
    priority: int


class Step(Contract):
    agenda: list[str]
    fired: str
    activation: str
    conflict_set: list[str] = Field(default_factory=list)


class Result(Contract):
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
    case: Case
    result: Result


class Acquisition(Contract):
    id: str
    status: Literal["draft", "submitted", "approved", "rejected"]
    candidate: Candidate
    result: Result
    history: list[Candidate]
    decision: str | None = None


class Version(Contract):
    id: int
    parent: int | None
    entries: dict[str, Candidate]
    reason: str


class Info(Contract):
    name: str
    version: int
    engine: str


class Rule(Contract):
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
