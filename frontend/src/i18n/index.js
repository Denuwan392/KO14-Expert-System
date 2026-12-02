import en from "./en.json";
import si from "./si.json";

const DICTIONARIES = { en, si };

export function getLocale() {
  const saved = localStorage.getItem("ko14_locale");
  return saved === "si" ? "si" : "en";
}

export function t(path, locale = getLocale()) {
  const parts = path.split(".");
  let current = DICTIONARIES[locale] ?? DICTIONARIES.en;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = current[part];
    } else {
      current = null;
      break;
    }
  }
  if (typeof current === "string") return current;

  let fallback = DICTIONARIES.en;
  for (const part of parts) {
    if (fallback && typeof fallback === "object" && part in fallback) {
      fallback = fallback[part];
    } else {
      return path;
    }
  }
  return typeof fallback === "string" ? fallback : path;
}
