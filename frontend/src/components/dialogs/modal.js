import { $, el } from "@/utils/dom.js";
import { refreshIcons } from "@/components/layout/icons.js";

export function openConfirmModal({
  title,
  description,
  requireReason = false,
  confirmLabel = "Confirm",
  confirmClass = "btn-primary",
  onConfirm,
}) {
  const root = $("#modalRoot");
  if (!root) return;
  root.innerHTML = "";

  let reasonInput = null;

  const close = () => {
    window.removeEventListener("keydown", onKey);
    root.innerHTML = "";
  };

  const onKey = (e) => {
    if (e.key === "Escape") close();
  };
  window.addEventListener("keydown", onKey);

  const confirmBtn = el(
    "button",
    {
      type: "button",
      class: `btn ${confirmClass} !py-1.5 text-xs`,
      disabled: requireReason,
      onclick: async () => {
        const reason = reasonInput ? reasonInput.value.trim() : "";
        if (requireReason && !reason) return;
        confirmBtn.disabled = true;
        try {
          await onConfirm(reason);
          close();
        } catch {
          confirmBtn.disabled = false;
        }
      },
    },
    confirmLabel,
  );

  if (requireReason) {
    reasonInput = el("textarea", {
      class: "textarea mt-2",
      rows: "3",
      placeholder: "Enter documented review justification...",
      "aria-label": "Reviewer reason",
      oninput: () => {
        confirmBtn.disabled = !reasonInput.value.trim();
      },
    });
  }

  const dialog = el(
    "div",
    {
      class: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "ko14-dialog-title",
    },
    [
      el("div", { class: "card w-full max-w-lg shadow-2xl page-enter" }, [
        el(
          "div",
          {
            class:
              "flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)]",
          },
          [
            el(
              "h2",
              { id: "ko14-dialog-title", class: "font-display text-base font-medium" },
              title,
            ),
            el(
              "button",
              {
                type: "button",
                class: "btn btn-ghost !p-1",
                "aria-label": "Close dialog",
                onclick: close,
              },
              el("i", { "data-lucide": "x", class: "w-4 h-4" }),
            ),
          ],
        ),
        el("div", { class: "p-5 space-y-3 text-sm" }, [
          el("p", { class: "text-[var(--text-2)] leading-relaxed" }, description),
          requireReason
            ? el("div", {}, [
                el(
                  "label",
                  { class: "font-mono text-xs text-[var(--text-3)] uppercase tracking-wider" },
                  "Reviewer Reason (Required)",
                ),
                reasonInput,
              ])
            : null,
        ]),
        el(
          "div",
          {
            class:
              "flex items-center justify-end gap-2 px-5 py-3.5 border-t border-[var(--border)]",
          },
          [
            el(
              "button",
              { type: "button", class: "btn btn-ghost !py-1.5 text-xs", onclick: close },
              "Cancel",
            ),
            confirmBtn,
          ],
        ),
      ]),
    ],
  );

  root.appendChild(dialog);
  refreshIcons(dialog);
  if (reasonInput) reasonInput.focus();
}
