import { $, el } from "@/utils/dom.js";

export function toast(message, type = "info") {
  const container = $("#toasts");
  if (!container) return;
  const borders = {
    info: "border-[var(--bronze)]",
    success: "border-[var(--emerald)]",
    error: "border-[var(--red)]",
    warning: "border-[var(--amber)]",
  };
  const item = el(
    "div",
    {
      class: `card ${borders[type] || borders.info} px-4 py-3 text-sm flex items-center gap-3 min-w-[260px] max-w-sm page-enter shadow-lg`,
      role: "status",
    },
    [el("span", { class: "text-[var(--text)]" }, message)],
  );
  container.appendChild(item);
  setTimeout(() => {
    item.style.opacity = "0";
    item.style.transition = "opacity 0.25s";
    setTimeout(() => item.remove(), 250);
  }, 3200);
}
