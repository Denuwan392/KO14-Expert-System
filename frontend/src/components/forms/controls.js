import { el } from "@/utils/dom.js";

/**
 * Standardized page header matching UI_UX_GUIDELINES.md typography (28-32px title).
 */
export function pageHeader({ title, subtitle = "", badges = [], actions = [] }) {
  return el("header", { class: "flex flex-wrap items-start justify-between gap-4" }, [
    el("div", { class: "space-y-1.5 min-w-0" }, [
      badges.length
        ? el("div", { class: "flex flex-wrap items-center gap-2" }, badges)
        : null,
      el("h1", { class: "wordmark text-3xl leading-tight" }, title),
      subtitle
        ? el("p", { class: "text-sm text-[var(--text-2)] max-w-2xl leading-relaxed" }, subtitle)
        : null,
    ]),
    actions.length
      ? el("div", { class: "flex flex-wrap items-center gap-2" }, actions)
      : null,
  ]);
}

/**
 * Standardized section header (18-20px heading).
 */
export function sectionHeader(title, rightEl = null) {
  return el("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
    el("h2", { class: "font-display text-lg font-medium" }, title),
    rightEl,
  ]);
}

/**
 * Accessible segmented control with aria-pressed state.
 */
export function segmentedControl({ options, value, onChange, ariaLabel }) {
  return el(
    "div",
    {
      class: "segmented",
      role: "group",
      "aria-label": ariaLabel,
    },
    options.map((opt) => {
      const active = opt.value === value;
      return el(
        "button",
        {
          type: "button",
          class: `segmented-btn ${active ? "active" : ""}`,
          "aria-pressed": String(active),
          onclick: () => onChange(opt.value),
        },
        opt.label,
      );
    }),
  );
}

/**
 * Labeled form field with optional helper text.
 */
export function formField(labelText, controlEl, hintText = "") {
  return el("label", { class: "form-field" }, [
    el("span", { class: "form-label" }, labelText),
    controlEl,
    hintText ? el("span", { class: "form-hint" }, hintText) : null,
  ]);
}
