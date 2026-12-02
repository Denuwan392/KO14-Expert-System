export const TOOLS = [
  { value: "mammoty", label: "Mammoty (Udalu / උදැල්ල)" },
  { value: "hoe", label: "Hoe (කොටන උදැල්ල)" },
  { value: "trowel", label: "Trowel (මේසන් හැන්ද)" },
];

export const INTENDED_USES = [
  { value: "unknown", label: "Unknown / Not documented" },
  { value: "soil_preparation", label: "Soil preparation" },
  { value: "weeding", label: "Weeding" },
  { value: "planting", label: "Planting" },
  { value: "household", label: "Household" },
];

export const OBSERVATION_KEYS = [
  { key: "crack", label: "Visible crack", desc: "Visible fracture or split on blade or tang" },
  { key: "deformation", label: "Repeated shape change", desc: "Bending or distortion during use" },
  { key: "persistent", label: "Persistent after unloading", desc: "Shape change remains after load removal" },
  { key: "prior_damage", label: "Prior damage", desc: "Damage present before current bending" },
  { key: "corrosion", label: "Surface corrosion", desc: "Visible rust, pitting, or oxidation" },
  { key: "moisture", label: "Damp exposure", desc: "History of moisture or wet storage" },
  { key: "wear", label: "Working profile wear", desc: "Visibly worn cutting edge or profile" },
  { key: "material_known", label: "Material record known", desc: "Material identity supported by a record" },
  { key: "ferrous", label: "Ferrous material", desc: "Record identifies iron or steel" },
  { key: "use_known", label: "Intended use documented", desc: "Intended implement use is documented" },
  { key: "history_known", label: "Repair history known", desc: "Record of previous repairs or damage" },
  { key: "handle_curve", label: "Curved handle profile", desc: "Handle shows intentional curvature" },
  { key: "prior_profile_same", label: "Prior profile matches", desc: "Working profile matches earlier reference" },
  { key: "blade_affected", label: "Blade area affected", desc: "Reported issue affects the working blade" },
  { key: "same_tool_reference", label: "Same-tool comparator", desc: "Comparison uses the same tool design" },
];

export const OBSERVATION_VALUES = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unknown", label: "Unknown" },
  { value: "conflicting", label: "Conflicting" },
];

export const CANDIDATE_CATEGORIES = [
  { value: "evidence_request", label: "evidence_request — Evidence-gathering production" },
  { value: "classification", label: "classification — Material-document availability" },
];

export const ACTION_CODES = [
  { value: "request_history", category: "evidence_request", label: "request_history — Dated account of use & repairs" },
  { value: "request_inspection", category: "evidence_request", label: "request_inspection — Independent physical inspection" },
  { value: "request_material_record", category: "evidence_request", label: "request_material_record — Implement material record" },
  { value: "identity_documented", category: "classification", label: "identity_documented — Material documentation reported" },
  { value: "identity_unresolved", category: "classification", label: "identity_unresolved — Material documentation absent" },
];

export const SOURCE_USES = [
  "historical_description",
  "indigenous_terminology",
  "contemporary_documented_practice",
  "scientific_principle",
  "operational_engineering_guidance",
  "methodological_knowledge",
  "synthetic_demonstration",
];

export const SCOPES = [
  { value: "normal", label: "normal (Production baseline)" },
  { value: "synthetic-demo", label: "synthetic-demo (Isolated exercise)" },
];

export const VALID_OBSERVATION_KEYS = new Set(OBSERVATION_KEYS.map((o) => o.key));

export function formatObservationKey(key) {
  const found = OBSERVATION_KEYS.find((item) => item.key === key);
  return found ? found.label : key;
}

export function resolveAnswerKey(question) {
  if (
    question.code === "clarify_conflict" &&
    Array.isArray(question.evidence) &&
    question.evidence.length > 0 &&
    VALID_OBSERVATION_KEYS.has(question.evidence[0])
  ) {
    return question.evidence[0];
  }
  if (VALID_OBSERVATION_KEYS.has(question.code)) {
    return question.code;
  }
  return null;
}
