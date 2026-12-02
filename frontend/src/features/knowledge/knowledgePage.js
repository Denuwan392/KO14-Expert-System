import { store } from "@/app/store.js";
import { renderEmpty, renderError, renderLoading, renderNotice } from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { debounce, el, stateBadgeClass } from "@/utils/dom.js";

export async function renderKnowledgePage(container) {
  const locale = store.locale;
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  root.appendChild(
    el("div", { class: "flex flex-wrap items-start justify-between gap-4" }, [
      el("div", { class: "space-y-1.5" }, [
        el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("knowledge.title", locale)),
        el("p", { class: "text-sm text-[var(--text-2)]" }, t("knowledge.subtitle", locale)),
      ]),
      el("div", { class: "flex gap-2" }, [
        el("button", { type: "button", id: "kbExportBtn", class: "btn !py-1.5 text-xs" }, [
          el("i", { "data-lucide": "download", class: "w-3.5 h-3.5" }),
          t("common.exportJson", locale),
        ]),
        el("a", { href: "#/app/acquisition", class: "btn btn-primary !py-1.5 text-xs" }, [
          el("i", { "data-lucide": "plus", class: "w-3.5 h-3.5" }),
          "New Candidate",
        ]),
      ]),
    ]),
  );

  root.appendChild(renderNotice("Epistemic Distinction", t("knowledge.epistemicNote", locale), "blue"));

  const slot = el("div", {}, renderLoading("Loading knowledge repository..."));
  root.appendChild(slot);

  try {
    const records = await apiClient.listAllKnowledge();
    slot.innerHTML = "";

    const exportBtn = root.querySelector("#kbExportBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ko14-knowledge-records.json";
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const categories = ["all", ...Array.from(new Set(records.map((r) => r.category))).sort()];
    let viewMode = "table";
    let selectedRecord = null;

    const searchInput = el("input", {
      type: "search",
      class: "input text-xs",
      placeholder: "Search ID, conclusion, source...",
      "aria-label": "Search knowledge records",
    });
    const catSel = el(
      "select",
      { class: "select text-xs", "aria-label": "Filter by knowledge category" },
      categories.map((c) => el("option", { value: c }, c === "all" ? `All Categories (${records.length})` : c)),
    );
    const evSel = el("select", { class: "select text-xs", "aria-label": "Filter by evidence status" }, [
      el("option", { value: "all" }, "All Evidence Statuses"),
      el("option", { value: "source-verified" }, "source-verified"),
      el("option", { value: "inferred" }, "inferred"),
      el("option", { value: "synthetic-demo" }, "synthetic-demo"),
    ]);
    const revSel = el("select", { class: "select text-xs", "aria-label": "Filter by review status" }, [
      el("option", { value: "all" }, "All Review Statuses"),
      el("option", { value: "approved" }, "approved"),
      el("option", { value: "pending-review" }, "pending-review"),
      el("option", { value: "rejected" }, "rejected"),
    ]);

    slot.appendChild(
      el("div", { class: "card p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4" }, [
        searchInput,
        catSel,
        evSel,
        revSel,
      ]),
    );

    const tableTab = el("button", { type: "button", class: "tab active" }, "Table view");
    const cardsTab = el("button", { type: "button", class: "tab" }, "Card view");
    slot.appendChild(el("div", { class: "flex items-center gap-1 border-b border-[var(--border)] mb-4" }, [tableTab, cardsTab]));

    const listSlot = el("div", { class: "space-y-4" });
    const detailSlot = el("div", { class: "mt-4" });
    slot.appendChild(listSlot);
    slot.appendChild(detailSlot);

    const renderDetail = (rec) => {
      detailSlot.innerHTML = "";
      if (!rec) return;
      detailSlot.appendChild(
        el("div", { class: "card p-5 space-y-3 text-xs border-[var(--bronze)]" }, [
          el("div", { class: "flex items-center justify-between gap-2" }, [
            el("div", { class: "flex flex-wrap items-center gap-2" }, [
              el("span", { class: "font-mono text-sm font-semibold text-[var(--bronze)]" }, rec.id),
              el("span", { class: "badge" }, rec.category),
              el("span", { class: `badge ${stateBadgeClass(rec.evidence_status)}` }, rec.evidence_status),
              el("span", { class: `badge ${stateBadgeClass(rec.review_status)}` }, rec.review_status),
            ]),
            el("button", { type: "button", class: "btn btn-ghost !p-1", onclick: () => { selectedRecord = null; renderDetail(null); } }, el("i", { "data-lucide": "x", class: "w-4 h-4" })),
          ]),
          el("p", { class: "text-sm text-[var(--text)]" }, rec.explanation),
          el("div", { class: "grid sm:grid-cols-3 gap-3" }, [
            el("div", {}, [
              el("div", { class: "font-mono uppercase text-[var(--text-3)] mb-1" }, "Conditions"),
              el("ul", { class: "list-disc pl-4 space-y-0.5 font-mono" }, rec.conditions.map((c) => el("li", {}, c))),
            ]),
            el("div", {}, [
              el("div", { class: "font-mono uppercase text-[var(--text-3)] mb-1" }, "Constraints & Exceptions"),
              el("ul", { class: "list-disc pl-4 space-y-0.5" }, [...rec.constraints, ...rec.exceptions].map((x) => el("li", {}, x))),
            ]),
            el("div", {}, [
              el("div", { class: "font-mono uppercase text-[var(--text-3)] mb-1" }, "Provenance"),
              el("p", {}, rec.evidence),
              el("div", { class: "mt-1.5 flex flex-wrap gap-2" }, [
                el("a", { href: `#/app/sources?id=${encodeURIComponent(rec.source_id)}`, class: "text-[var(--bronze)] font-mono hover:underline" }, `Source: ${rec.source_id}`),
                rec.rule_id
                  ? el("a", { href: `#/app/rules?id=${encodeURIComponent(rec.rule_id)}`, class: "text-[var(--bronze)] font-mono hover:underline" }, `Rule: ${rec.rule_id}`)
                  : null,
              ]),
            ]),
          ]),
        ]),
      );
      refreshIcons(detailSlot);
    };

    const renderList = () => {
      listSlot.innerHTML = "";
      const q = searchInput.value.trim().toLowerCase();
      const filtered = records.filter((r) => {
        if (catSel.value !== "all" && r.category !== catSel.value) return false;
        if (evSel.value !== "all" && r.evidence_status !== evSel.value) return false;
        if (revSel.value !== "all" && r.review_status !== revSel.value) return false;
        if (!q) return true;
        return (
          r.id.toLowerCase().includes(q) ||
          r.domain.toLowerCase().includes(q) ||
          r.conclusion.toLowerCase().includes(q) ||
          r.explanation.toLowerCase().includes(q) ||
          r.source_id.toLowerCase().includes(q)
        );
      });

      if (filtered.length === 0) {
        listSlot.appendChild(renderEmpty("No matching knowledge records"));
        return;
      }

      if (viewMode === "table") {
        listSlot.appendChild(
          el("div", { class: "card overflow-x-auto" }, [
            el("table", { class: "w-full text-left text-xs" }, [
              el("thead", {}, [
                el("tr", { class: "border-b border-[var(--border)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, [
                  el("th", { class: "p-3" }, "ID"),
                  el("th", { class: "p-3" }, "Conclusion / Explanation"),
                  el("th", { class: "p-3" }, "Category"),
                  el("th", { class: "p-3" }, "Evidence"),
                  el("th", { class: "p-3" }, "Source"),
                  el("th", { class: "p-3" }, "Rule"),
                ]),
              ]),
              el(
                "tbody",
                {},
                filtered.map((rec) =>
                  el(
                    "tr",
                    {
                      class: "border-b border-[var(--border)] hover:bg-[var(--surface-2)] cursor-pointer transition",
                      onclick: () => {
                        selectedRecord = rec;
                        renderDetail(rec);
                      },
                    },
                    [
                      el("td", { class: "p-3 font-mono text-[var(--bronze)] font-medium" }, rec.id),
                      el("td", { class: "p-3" }, [
                        el("div", { class: "font-medium text-[var(--text)]" }, rec.conclusion),
                        el("div", { class: "text-[var(--text-3)] line-clamp-1 mt-0.5" }, rec.explanation),
                      ]),
                      el("td", { class: "p-3" }, el("span", { class: "badge" }, rec.category)),
                      el("td", { class: "p-3" }, el("span", { class: `badge ${stateBadgeClass(rec.evidence_status)}` }, rec.evidence_status)),
                      el("td", { class: "p-3 font-mono" }, rec.source_id),
                      el("td", { class: "p-3 font-mono" }, rec.rule_id || "—"),
                    ],
                  ),
                ),
              ),
            ]),
          ]),
        );
      } else {
        listSlot.appendChild(
          el(
            "div",
            { class: "grid md:grid-cols-2 gap-4" },
            filtered.map((rec) =>
              el(
                "div",
                {
                  class: "card p-4 space-y-2.5 cursor-pointer hover:border-[var(--bronze)] transition text-xs",
                  onclick: () => {
                    selectedRecord = rec;
                    renderDetail(rec);
                  },
                },
                [
                  el("div", { class: "flex flex-wrap items-center gap-2" }, [
                    el("span", { class: "font-mono font-semibold text-[var(--bronze)]" }, rec.id),
                    el("span", { class: "badge" }, rec.category),
                    el("span", { class: `badge ${stateBadgeClass(rec.evidence_status)}` }, rec.evidence_status),
                  ]),
                  el("div", { class: "font-medium text-sm" }, rec.conclusion),
                  el("p", { class: "text-[var(--text-2)] line-clamp-2" }, rec.explanation),
                ],
              ),
            ),
          ),
        );
      }
      if (selectedRecord) renderDetail(selectedRecord);
    };

    tableTab.addEventListener("click", () => {
      viewMode = "table";
      tableTab.classList.add("active");
      cardsTab.classList.remove("active");
      renderList();
    });
    cardsTab.addEventListener("click", () => {
      viewMode = "cards";
      cardsTab.classList.add("active");
      tableTab.classList.remove("active");
      renderList();
    });

    searchInput.addEventListener("input", debounce(renderList, 150));
    catSel.addEventListener("change", renderList);
    evSel.addEventListener("change", renderList);
    revSel.addEventListener("change", renderList);

    renderList();
    refreshIcons(root);
  } catch (err) {
    slot.innerHTML = "";
    slot.appendChild(
      renderError("Could not load knowledge records", formatApiError(err), () =>
        renderKnowledgePage(container),
      ),
    );
  }
}
