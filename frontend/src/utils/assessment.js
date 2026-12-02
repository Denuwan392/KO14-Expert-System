import { t, getLocale } from "@/i18n/index.js";

export function label(key, locale = getLocale()) {
  const value = t(`assessment.${key}`, locale);
  return value.startsWith("assessment.")
    ? String(key ?? "")
        .replaceAll("_", " ")
        .replace(/^./, (c) => c.toUpperCase())
    : value;
}

export function evidenceText(f, locale = getLocale()) {
  return (f.evidence || []).flatMap((value) => {
    const match = /^([a-z_]+)=(yes|no|unknown|conflicting)$/.exec(value);
    return match ? [`${label(match[1], locale)} — ${label(match[2], locale)}`] : [];
  });
}

export function evidenceStatus(c) {
  const result = c.result || {};
  const pending = result.questions || [];
  const deferred = result.deferred_questions || [];
  const obsEntries = Object.entries(c.case?.observations || {});

  const answered = obsEntries
    .filter(([, v]) => v === "yes" || v === "no")
    .map(([k, v]) => ({ key: k, value: v }));

  const unavailable = obsEntries
    .filter(([k, v]) => v === "no" && (k.endsWith("_known") || k === "same_tool_reference"))
    .map(([k]) => k);

  const unknown = obsEntries
    .filter(([, v]) => v === "unknown" || v === "conflicting")
    .map(([k]) => k);

  return {
    answered,
    unavailable,
    pending,
    deferred,
    unresolved: [
      ...new Set(
        [
          ...unknown,
          ...unavailable,
          ...pending.map((q) =>
            q.code === "clarify_conflict" ? q.evidence?.[0] : q.code,
          ),
          ...deferred.map((q) =>
            q.code === "clarify_conflict" ? q.evidence?.[0] : q.code,
          ),
        ].filter(Boolean),
      ),
    ],
  };
}

export function allFindings(result) {
  return [
    "hypotheses",
    "classifications",
    "recommendations",
    "questions",
    "deferred_questions",
    "explanations",
  ].flatMap((k) => result[k] || []);
}

export function downloadText(text, name, type = "text/plain;charset=utf-8") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function questionReason(question, locale = getLocale()) {
  const reason = {
    persistent: "whyPersistent",
    prior_profile_same: "whyProfile",
    material_known: "whyMaterial",
    ferrous: "whyMaterial",
    blade_affected: "whyBlade",
    moisture: "whyCorrosion",
  };
  return label(reason[question.code] || "whyDefault", locale);
}

/**
 * Produces a concise, non-repetitive explanation linking the finding's actual
 * observation evidence to its qualitative conclusion.
 */
export function explainFindingRelation(f, locale = getLocale()) {
  const ev = evidenceText(f, locale);
  if (ev.length === 0) return "";
  return `${label("evidenceBasis", locale)}: ${ev.join("; ")}.`;
}
