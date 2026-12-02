import { store } from "@/app/store.js";
import { renderEmpty, renderError, renderLoading } from "@/components/feedback/states.js";
import { toast } from "@/components/feedback/toast.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { debounce, el } from "@/utils/dom.js";

export async function renderRulesPage(container, query = {}) {
  const locale = store.locale;
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  root.appendChild(
    el("div", { class: "space-y-1.5" }, [
      el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("rules.title", locale)),
      el("p", { class: "text-sm text-[var(--text-2)]" }, t("rules.subtitle", locale)),
    ]),
  );

  const slot = el("div", {}, renderLoading("Loading CLIPS rule catalog..."));
  root.appendChild(slot);

  try {
    const rules = await apiClient.listAllRules();
    slot.innerHTML = "";

    const categories = ["all", ...Array.from(new Set(rules.map((r) => r.category))).sort()];
    const sources = ["all", ...Array.from(new Set(rules.map((r) => r.source_id))).sort()];

    const searchInput = el("input", {
      type: "search",
      class: "input text-xs",
      placeholder: "Search rule ID, material, history...",
      value: query.id || query.q || "",
      "aria-label": "Search rules",
    });
    const catSel = el(
      "select",
      { class: "select text-xs", "aria-label": "Filter by rule category" },
      categories.map((c) => el("option", { value: c }, c === "all" ? `All Categories (${rules.length})` : c)),
    );
    const srcSel = el(
      "select",
      { class: "select text-xs", "aria-label": "Filter by rule source" },
      sources.map((s) => el("option", { value: s }, s === "all" ? "All Sources" : s)),
    );

    slot.appendChild(
      el("div", { class: "card p-4 grid sm:grid-cols-3 gap-3 mb-5" }, [
        searchInput,
        catSel,
        srcSel,
      ]),
    );

    const listSlot = el("div", { class: "space-y-4" });
    slot.appendChild(listSlot);

    const renderRulesList = () => {
      listSlot.innerHTML = "";
      const q = searchInput.value.trim().toLowerCase();
      const filtered = rules.filter((r) => {
        if (catSel.value !== "all" && r.category !== catSel.value) return false;
        if (srcSel.value !== "all" && r.source_id !== srcSel.value) return false;
        if (!q) return true;
        return (
          r.id.toLowerCase().includes(q) ||
          r.explanation.toLowerCase().includes(q) ||
          r.conclusion.toLowerCase().includes(q) ||
          r.path.toLowerCase().includes(q) ||
          (r.conditions || []).some((c) => c.toLowerCase().includes(q))
        );
      });

      if (filtered.length === 0) {
        listSlot.appendChild(renderEmpty("No matching CLIPS rules"));
        return;
      }

      filtered.forEach((r) => {
        listSlot.appendChild(
          el("div", { class: "card p-5 space-y-4" }, [
            el("div", { class: "flex flex-wrap items-start justify-between gap-3" }, [
              el("div", { class: "space-y-1.5 min-w-0" }, [
                el("div", { class: "flex flex-wrap items-center gap-2" }, [
                  el("span", { class: "font-mono text-base font-semibold text-[var(--bronze)]" }, r.id),
                  el("span", { class: "badge" }, r.category),
                  el(
                    "a",
                    { href: `#/app/sources?id=${encodeURIComponent(r.source_id)}`, class: "badge badge-blue" },
                    `Source: ${r.source_id}`,
                  ),
                ]),
                el("p", { class: "text-sm text-[var(--text-2)]" }, r.explanation),
              ]),
              el("div", { class: "flex flex-wrap gap-2" }, [
                el(
                  "button",
                  {
                    type: "button",
                    class: "btn !py-1 !px-2.5 text-xs",
                    onclick: () => {
                      navigator.clipboard?.writeText(r.id);
                      toast(`Copied ${r.id}`, "success");
                    },
                  },
                  [el("i", { "data-lucide": "copy", class: "w-3 h-3" }), "Copy ID"],
                ),
                el(
                  "button",
                  {
                    type: "button",
                    class: "btn !py-1 !px-2.5 text-xs",
                    onclick: () => {
                      navigator.clipboard?.writeText(r.path);
                      toast("Relative path copied", "success");
                    },
                  },
                  [el("i", { "data-lucide": "file-code", class: "w-3 h-3" }), "Copy Path"],
                ),
              ]),
            ]),
            el("div", { class: "text-xs space-y-1.5" }, [
              el("div", {}, [
                el("span", { class: "font-mono text-[var(--text-3)] uppercase mr-2" }, "Path:"),
                el("code", { class: "font-mono bg-[var(--surface-2)] px-2 py-0.5 rounded border border-[var(--border)]" }, r.path),
              ]),
              r.locator || r.record_id || r.applicability
                ? el("div", { class: "flex flex-wrap gap-3 text-[var(--text-2)]" }, [
                    r.locator ? el("span", { class: "font-mono text-[11px]" }, `Locator: ${r.locator}`) : null,
                    r.record_id ? el("span", { class: "font-mono text-[11px]" }, `Record: ${r.record_id}`) : null,
                    r.applicability ? el("span", { class: "text-[11px]" }, `Applicability: ${r.applicability}`) : null,
                  ])
                : null,
            ]),
            el("div", { class: "grid md:grid-cols-2 gap-3 text-xs" }, [
              el("div", {}, [
                el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)] mb-1" }, "Conditions"),
                el("pre", { class: "code !p-3 text-[11px]" }, (r.conditions || []).join("\n")),
              ]),
              el("div", {}, [
                el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)] mb-1" }, "Conclusion"),
                el("pre", { class: "code !p-3 text-[11px]" }, r.conclusion),
              ]),
            ]),
            el("details", { class: "border border-[var(--border)] rounded-sm" }, [
              el("summary", { class: "px-3 py-2 text-xs font-mono cursor-pointer hover:bg-[var(--surface-2)]" }, "Inspect CLIPS Production Source"),
              el("pre", { class: "code !border-0 !rounded-none text-[11px]" }, r.code),
            ]),
          ]),
        );
      });
      refreshIcons(listSlot);
    };

    searchInput.addEventListener("input", debounce(renderRulesList, 150));
    catSel.addEventListener("change", renderRulesList);
    srcSel.addEventListener("change", renderRulesList);

    renderRulesList();
  } catch (err) {
    slot.innerHTML = "";
    slot.appendChild(
      renderError("Could not load rule catalog", formatApiError(err), () =>
        renderRulesPage(container, query),
      ),
    );
  }
}
