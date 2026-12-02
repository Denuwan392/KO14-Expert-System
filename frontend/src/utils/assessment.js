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
