import { store } from "@/app/store.js";
import { renderEmpty, renderError, renderLoading } from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { debounce, el } from "@/utils/dom.js";

function categorizeSource(id) {
  if (id.startsWith("SL-")) return "Sri Lankan Indigenous & Historical";
  if (id.startsWith("SCI-")) return "Scientific & Engineering";
  if (id.startsWith("KE-") || id.startsWith("SYS-")) return "Knowledge Engineering & Policy";
  if (id.startsWith("DEMO-")) return "Synthetic Demonstration";
  return "Technology & Tooling";
}

export async function renderSourcesPage(container, query = {}) {
  const locale = store.locale;
  const focusId = query.id || null;

  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  root.appendChild(
    el("div", { class: "space-y-1.5" }, [
      el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("sources.title", locale)),
      el("p", { class: "text-sm text-[var(--text-2)]" }, t("sources.subtitle", locale)),
    ]),
  );

  const slot = el("div", {}, renderLoading("Loading source registry..."));
  root.appendChild(slot);

  try {
    const [sources, knowledge, rules] = await Promise.all([
      apiClient.listAllSources(),
      apiClient.listAllKnowledge(),
      apiClient.listAllRules(),
    ]);
    slot.innerHTML = "";

    const searchInput = el("input", {
      type: "search",
      class: "input text-xs",
      placeholder: "Search source ID, title, author...",
      "aria-label": "Search sources",
    });
    const catSel = el("select", { class: "select text-xs", "aria-label": "Filter by source category" }, [
      el("option", { value: "all" }, `All Categories (${sources.length})`),
      el("option", { value: "Sri Lankan Indigenous & Historical" }, "Sri Lankan Indigenous & Historical"),
      el("option", { value: "Scientific & Engineering" }, "Scientific & Engineering"),
      el("option", { value: "Knowledge Engineering & Policy" }, "Knowledge Engineering & Policy"),
      el("option", { value: "Synthetic Demonstration" }, "Synthetic Demonstration"),
      el("option", { value: "Technology & Tooling" }, "Technology & Tooling"),
    ]);

    slot.appendChild(el("div", { class: "card p-4 grid sm:grid-cols-2 gap-3 mb-5" }, [searchInput, catSel]));

    const listSlot = el("div", { class: "space-y-4" });
    slot.appendChild(listSlot);

    const renderList = () => {
      listSlot.innerHTML = "";
      const q = searchInput.value.trim().toLowerCase();
      const filtered = sources.filter((s) => {
        const cat = categorizeSource(s.id);
        if (catSel.value !== "all" && cat !== catSel.value) return false;
        if (!q) return true;
        return (
          s.id.toLowerCase().includes(q) ||
          s.title.toLowerCase().includes(q) ||
          s.author.toLowerCase().includes(q)
        );
      });

      if (filtered.length === 0) {
        listSlot.appendChild(renderEmpty("No matching sources"));
        return;
      }

      filtered.forEach((src) => {
        const linkedKb = knowledge.filter((k) => k.source_id === src.id);
        const linkedRules = rules.filter((r) => r.source_id === src.id);
        const isFocused = focusId === src.id;

        listSlot.appendChild(
          el(
            "div",
            {
              class: `card p-5 space-y-2.5 text-xs ${isFocused ? "border-[var(--bronze)]" : ""}`,
            },
            [
              el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
                el("div", { class: "flex flex-wrap items-center gap-2" }, [
                  el("span", { class: "font-mono text-sm font-semibold text-[var(--bronze)]" }, src.id),
                  el("span", { class: "badge" }, categorizeSource(src.id)),
                  src.year ? el("span", { class: "badge" }, String(src.year)) : null,
                ]),
                src.url
                  ? el(
                      "a",
                      {
                        href: src.url,
                        target: "_blank",
                        rel: "noreferrer",
                        class: "inline-flex items-center gap-1 text-[var(--bronze)] hover:underline",
                      },
                      ["Reference URL", el("i", { "data-lucide": "external-link", class: "w-3 h-3" })],
                    )
                  : null,
              ]),
              el("div", { class: "text-sm font-medium text-[var(--text)]" }, src.title),
              el("div", { class: "text-[var(--text-2)]" }, `Author: ${src.author} · Section: ${src.section}`),
              el("div", { class: "text-[var(--text-3)]" }, `Access / Limitation: ${src.access}`),
              linkedKb.length > 0 || linkedRules.length > 0
                ? el("div", { class: "flex flex-wrap gap-1.5 pt-1" }, [
                    ...linkedKb.map((k) => el("span", { class: "badge badge-blue" }, `KB: ${k.id}`)),
                    ...linkedRules.map((r) =>
                      el("a", { href: `#/app/rules?id=${encodeURIComponent(r.id)}`, class: "badge hover:border-[var(--bronze)]" }, `Rule: ${r.id}`),
                    ),
                  ])
                : null,
            ],
          ),
        );
      });
      refreshIcons(listSlot);
    };

    searchInput.addEventListener("input", debounce(renderList, 150));
    catSel.addEventListener("change", renderList);
    renderList();
  } catch (err) {
    slot.innerHTML = "";
    slot.appendChild(
      renderError("Could not load sources", formatApiError(err), () =>
        renderSourcesPage(container, query),
      ),
    );
  }
}
