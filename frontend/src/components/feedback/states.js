import { el } from "@/utils/dom.js";

export function renderLoading(message = "Loading from backend...") {
  return el(
    "div",
    {
      class:
        "card p-8 flex items-center justify-center gap-3 text-sm text-[var(--text-2)]",
      role: "status",
    },
    [
      el("span", {
        class: "w-2 h-2 rounded-full bg-[var(--bronze)] animate-pulse",
      }),
      el("span", {}, message),
    ],
  );
}

export function renderEmpty(title, description = "", actionEl = null) {
  return el(
    "div",
    {
      class:
        "border border-dashed border-[var(--border)] rounded p-8 text-center space-y-2",
    },
    [
      el("p", { class: "text-sm font-medium text-[var(--text)]" }, title),
      description
        ? el("p", { class: "text-xs text-[var(--text-3)] max-w-md mx-auto" }, description)
        : null,
      actionEl ? el("div", { class: "pt-2" }, actionEl) : null,
    ],
  );
}

export function renderError(title, message, onRetry = null) {
  return el(
    "div",
    {
      class:
        "card border-[var(--red)] bg-[rgba(184,103,92,0.08)] p-4 flex flex-wrap items-start justify-between gap-3 text-sm",
      role: "alert",
    },
    [
      el("div", { class: "space-y-1 min-w-0 flex-1" }, [
        el("div", { class: "font-semibold text-[var(--red)]" }, title),
        el("div", { class: "text-xs text-[var(--text-2)]" }, message),
      ]),
      onRetry
        ? el(
            "button",
            {
              class: "btn !py-1.5 !px-3 text-xs",
              type: "button",
              onclick: onRetry,
            },
            "Retry",
          )
        : null,
    ],
  );
}

export function renderNotice(title, message, tone = "amber") {
  const toneColor =
    tone === "emerald"
      ? "var(--emerald)"
      : tone === "blue"
        ? "var(--blue)"
        : tone === "red"
          ? "var(--red)"
          : "var(--amber)";
  return el(
    "div",
    {
      class: "card p-3.5 text-xs flex items-start gap-2.5",
      style: `border-left: 3px solid ${toneColor}`,
      role: "status",
    },
    [
      el("i", {
        "data-lucide": "alert-triangle",
        class: "w-4 h-4 shrink-0 mt-0.5",
        style: `color: ${toneColor}`,
      }),
      el("div", { class: "space-y-0.5 min-w-0" }, [
        title ? el("div", { class: "font-semibold text-[var(--text)]" }, title) : null,
        el("div", { class: "text-[var(--text-2)] leading-relaxed" }, message),
      ]),
    ],
  );
}
