import { t, getLocale } from "@/i18n/index.js";
import { pageHeader } from "@/components/forms/controls.js";
import { el, debounce } from "@/utils/dom.js";
import { apiClient, request, formatApiError } from "@/services/apiClient.js";
import { technical } from "@/components/consultation/assessment.js";
import { toast } from "@/components/feedback/toast.js";

export async function renderRulesPage(container, query = {}) {
  const root = el("div", { class: "space-y-6 page-enter" });
  container.replaceChildren(root);
  root.append(
    pageHeader({
      title: t("rules.title", getLocale()),
      subtitle: "Inspect executable CLIPS productions, exact source line ranges, premises, and produced facts.",
    }),
  );
  const content = el("div", { class: "space-y-4" });
  root.append(content);
  try {
    const sources = Object.fromEntries(
      (await apiClient.listAllSources()).map((s) => [s.id, s]),
    );
    const parameters = new URLSearchParams();
    if (query.version) parameters.set("version", query.version);
    if (query.consultationId) parameters.set("consultation_id", query.consultationId);
    if (query.factId) parameters.set("fact_id", query.factId);
    const rules = query.id
      ? [await request(`/rules/${encodeURIComponent(query.id)}?${parameters}`)]
      : await apiClient.listAllRules();
    const search = el("input", {
      type: "search",
      class: "input max-w-md",
      "aria-label": "Search rules",
      placeholder: "Search production, purpose or file",
      value: query.q || "",
    });
    const list = el("div", { class: "space-y-4" });
    content.append(
      el("div", { class: "card p-4 flex flex-wrap items-center justify-between gap-3" }, [
        search,
        query.id
          ? el("a", { class: "btn btn-ghost text-xs", href: "#/app/rules" }, "← All productions")
          : el("span", { class: "meta-text" }, `${rules.length} productions`),
      ]),
      list,
    );
    const copy = async (value) => {
      try {
        await navigator.clipboard.writeText(value);
        toast("Copied", "success");
      } catch {
        toast("Clipboard unavailable. Select and copy the displayed value.", "error");
      }
    };
    const draw = () => {
      const needle = search.value.toLowerCase();
      list.replaceChildren();
      for (const r of rules.filter((r) =>
        [r.id, r.title, r.path].join(" ").toLowerCase().includes(needle),
      )) {
        list.append(
          el("article", { class: "card p-5 space-y-3", "data-rule": r.id }, [
            el("h2", { class: "text-lg font-display" }, r.title),
            el(
              "p",
              { class: "font-mono text-sm text-[var(--bronze)]" },
              `${r.id} · Salience ${r.salience}`,
            ),
            el(
              "p",
              { class: "meta-text break-all" },
              `${r.path}:${r.start_line}–${r.end_line}`,
            ),
            el("div", { class: "flex flex-wrap gap-2" }, [
              el(
                "button",
                { class: "btn", onclick: () => copy(r.path) },
                "Copy File Path",
              ),
              el(
                "button",
                {
                  class: "btn",
                  onclick: () =>
                    copy(
                      `code -g ${r.path.includes(" ") ? JSON.stringify(r.path) : r.path}:${r.start_line}`,
                    ),
                },
                "Copy VS Code Command",
              ),
            ]),
            el(
              "a",
              {
                class: "assessment-source text-sm inline-block",
                href: `#/app/sources?id=${encodeURIComponent(r.source_id)}`,
              },
              `${sources[r.source_id]?.title || r.source_id} (${r.source_id})`,
            ),
            el(
              "p",
              { class: "text-xs text-[var(--text-2)]" },
              r.locator || sources[r.source_id]?.section || "Reviewed candidate passage",
            ),
            el("div", { class: "grid md:grid-cols-2 gap-3" }, [
              el("section", { class: "space-y-1.5" }, [
                el("h3", { class: "font-display text-sm font-medium text-[var(--text-2)]" }, "Rule conditions"),
                el("pre", { class: "code" }, r.conditions.join("\n")),
              ]),
              el("section", { class: "space-y-1.5" }, [
                el("h3", { class: "font-display text-sm font-medium text-[var(--text-2)]" }, "Rule consequences"),
                el("pre", { class: "code" }, r.consequences.join("\n")),
              ]),
            ]),
            el("details", { class: "technical-details", open: Boolean(query.id) }, [
              el("summary", {}, "Actual CLIPS source"),
              el("pre", { class: "code", "data-source": r.id }, r.code),
            ]),
            el("p", { class: "meta-text break-all" }, "Related test: " + r.tests.join(", ")),
            query.consultationId
              ? el("section", { class: "space-y-2 pt-2 border-t border-[var(--border)]" }, [
                  el("h3", { class: "font-display text-sm font-medium text-[var(--text-2)]" }, "Actual firing context"),
                  el(
                    "pre",
                    { class: "code" },
                    r.native_premises.join("\n") || "No premise facts for this selection",
                  ),
                  el("h3", { class: "font-display text-sm font-medium text-[var(--text-2)]" }, "Produced facts"),
                  el(
                    "pre",
                    { class: "code" },
                    r.produced_facts.join("\n") || "No new facts",
                  ),
                  technical(r.firings),
                ])
              : el(
                  "p",
                  { class: "text-xs text-[var(--text-3)]" },
                  "Open Inspect Rule from a consultation finding to see its native premises and produced facts.",
                ),
          ]),
        );
      }
      if (!list.children.length) list.append(el("p", { class: "text-sm text-[var(--text-2)]" }, "No matching production."));
    };
    search.addEventListener("input", debounce(draw, 150));
    draw();
  } catch (e) {
    content.replaceChildren(el("p", { role: "alert" }, formatApiError(e)));
  }
}
