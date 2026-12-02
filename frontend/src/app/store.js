import { getLocale } from "@/i18n/index.js";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const store = {
  theme: localStorage.getItem("ko14-theme") === "light" ? "light" : "dark",
  locale: getLocale(),
  adminKey: sessionStorage.getItem("ko14_admin_key") ?? "",
  backendOnline: false,
  systemInfo: null,
  consultSessions: readJson("ko14_consultations", []),
  acqSessions: readJson("ko14_acquisitions", []),
  listeners: new Set(),

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  },

  emit() {
    for (const fn of this.listeners) fn(this);
  },

  setTheme(theme) {
    this.theme = theme === "light" ? "light" : "dark";
    localStorage.setItem("ko14-theme", this.theme);
    document.documentElement.setAttribute("data-theme", this.theme);
    document.documentElement.classList.toggle("dark", this.theme === "dark");
    this.emit();
  },

  toggleTheme() {
    this.setTheme(this.theme === "dark" ? "light" : "dark");
  },

  setLocale(locale) {
    this.locale = locale === "si" ? "si" : "en";
    localStorage.setItem("ko14_locale", this.locale);
    this.emit();
  },

  toggleLocale() {
    this.setLocale(this.locale === "en" ? "si" : "en");
  },

  setAdminKey(key) {
    this.adminKey = String(key || "").trim();
    if (this.adminKey) {
      sessionStorage.setItem("ko14_admin_key", this.adminKey);
    } else {
      sessionStorage.removeItem("ko14_admin_key");
    }
    this.emit();
  },

  recordConsultSession(id, label) {
    const next = [
      { id, label, updatedAt: new Date().toISOString() },
      ...this.consultSessions.filter((s) => s.id !== id),
    ].slice(0, 12);
    this.consultSessions = next;
    localStorage.setItem("ko14_consultations", JSON.stringify(next));
  },

  recordAcqSession(id, label) {
    const next = [
      { id, label, updatedAt: new Date().toISOString() },
      ...this.acqSessions.filter((s) => s.id !== id),
    ].slice(0, 12);
    this.acqSessions = next;
    localStorage.setItem("ko14_acquisitions", JSON.stringify(next));
  },
};
