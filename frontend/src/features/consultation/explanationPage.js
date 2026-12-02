import { renderFindingCard } from "@/components/feedback/findingCard.js";
import { renderEmpty, renderError, renderLoading, renderNotice } from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { el } from "@/utils/dom.js";

export async function renderExplanationPage(container, consultationId) {
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  if (!consultationId) {
    root.appendChild(renderError("Missing Consultation ID", "No consultation identifier was provided."));
    return;
  }

  root.appendChild(renderLoading("Loading explanation report..."));

  try {
    const c = await apiClient.getConsultation(consultationId);
    root.innerHTML = "";

    const firedRules = Array.from(new Set((c.result.trace || []).map((step) => step.fired)));
    const sourceIds = Array.from(
      new Set(
        [...c.result.hypotheses, ...c.result.recommendations, ...c.result.explanations]
          .map((item) => item.source)
          .filter(Boolean),
      ),
    );

    root.appendChild(
      el("div", { class: "no-print flex flex-wrap items-center justify-between gap-3" }, [
        el("div", { class: "flex items-center gap-3" }, [
          el(
            "a",
            { href: `#/app/consultation?id=${encodeURIComponent(c.id)}`, class: "btn btn-ghost !py-1.5 text-xs" },
            [el("i", { "data-lucide": "arrow-left", class: "w-4 h-4" }), "Back to Consultation"],
          ),
          el("div", {}, [
            el("h1", { class: "wordmark text-2xl" }, "Explanation Report"),
            el("div", { class: "font-mono text-xs text-[var(--text-3)]" }, `Consultation ${c.id} · Knowledge v${c.version}`),
          ]),
        ]),
        el("div", { class: "flex gap-2" }, [
          el(
            "button",
            {
              type: "button",
              class: "btn !py-1.5 text-xs",
              onclick: () => {
                const blob = new Blob([JSON.stringify(c, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `ko14-consultation-${c.id}.json`;
                a.click();
                URL.revokeObjectURL(url);
              },
            },
            [el("i", { "data-lucide": "download", class: "w-3.5 h-3.5" }), "Export JSON"],
          ),
          el(
            "button",
            { type: "button", class: "btn btn-primary !py-1.5 text-xs", onclick: () => window.print() },
            [el("i", { "data-lucide": "printer", class: "w-3.5 h-3.5" }), "Print Report"],
          ),
        ]),
      ]),
    );

    root.appendChild(
      el("div", { class: "card p-5 space-y-3 text-xs" }, [
        el("div", { class: "font-mono uppercase tracking-wider text-[var(--text-3)]" }, "Case Context & Observations"),
        el("div", { class: "flex flex-wrap gap-2" }, [
          el("span", { class: "badge badge-blue" }, `Tool: ${c.case.tool}`),
          el("span", { class: "badge" }, `Intended Use: ${c.case.intended_use ?? "unknown"}`),
          el("span", { class: "badge badge-bronze" }, `Pinned v${c.version}`),
        ]),
        el(
          "div",
          { class: "flex flex-wrap gap-2" },
          Object.entries(c.case.observations || {}).map(([k, v]) =>
            el("code", { class: "px-2 py-1 rounded bg-[var(--surface-2)] border border-[var(--border)] font-mono" }, `${k}=${v}`),
          ),
        ),
      ]),
    );

    root.appendChild(
      el("div", { class: "card p-5 space-y-3" }, [
        el("h2", { class: "font-display text-base font-medium" }, `Conclusions & Recommendations (${c.result.recommendations.length})`),
        c.result.recommendations.length === 0
          ? renderEmpty("No recommendations generated")
          : el("div", { class: "space-y-2.5" }, c.result.recommendations.map((rec) => renderFindingCard(rec))),
      ]),
    );

    root.appendChild(
      el("div", { class: "card p-5 space-y-3" }, [
        el("h2", { class: "font-display text-base font-medium" }, `Hypotheses & Evidence States (${c.result.hypotheses.length})`),
        c.result.hypotheses.length === 0
          ? renderEmpty("No hypotheses generated")
          : el("div", { class: "space-y-2.5" }, c.result.hypotheses.map((h) => renderFindingCard(h))),
      ]),
    );

    if (Array.isArray(c.result.classifications) && c.result.classifications.length > 0) {
      root.appendChild(
        el("div", { class: "card p-5 space-y-3" }, [
          el("h2", { class: "font-display text-base font-medium" }, `Classifications (${c.result.classifications.length})`),
          el("div", { class: "space-y-2.5" }, c.result.classifications.map((cls) => renderFindingCard(cls, "Classification"))),
        ]),
      );
    }

    const rulesBox = el("div", { class: "card p-5 space-y-3" }, [
      el("h2", { class: "font-display text-base font-medium" }, `Actual Fired Rules (${firedRules.length})`),
      ...firedRules.map((ruleId) => {
        const body = el("div", { class: "hidden border-t border-[var(--border)] p-3 text-xs space-y-2" }, "Loading rule...");
        let loaded = false;
        const toggleBtn = el(
          "button",
          {
            type: "button",
            class: "w-full flex items-center justify-between px-3 py-2 text-left text-xs font-mono text-[var(--bronze)] hover:bg-[var(--surface-2)]",
            onclick: async () => {
              const isHidden = body.classList.contains("hidden");
              body.classList.toggle("hidden");
              if (isHidden && !loaded) {
                loaded = true;
                try {
                  const r = await apiClient.getRule(ruleId, c.version);
                  body.innerHTML = "";
                  body.appendChild(el("div", { class: "flex flex-wrap gap-2" }, [
                    el("span", { class: "badge" }, r.category),
                    el("span", { class: "badge badge-bronze" }, `Source: ${r.source_id}`),
                    el("span", { class: "font-mono text-[var(--text-3)]" }, r.path),
                  ]));
                  body.appendChild(el("p", { class: "text-[var(--text-2)]" }, r.explanation));
                  body.appendChild(el("pre", { class: "code text-[11px]" }, r.code));
                } catch (err) {
                  body.textContent = formatApiError(err);
                }
              }
            },
          },
          [el("span", {}, ruleId), el("i", { "data-lucide": "chevron-down", class: "w-4 h-4" })],
        );
        return el("div", { class: "border border-[var(--border)] rounded-sm" }, [toggleBtn, body]);
      }),
    ]);

    const sourcesBox = el("div", { class: "card p-5 space-y-3 text-xs" }, [
      el("h2", { class: "font-display text-base font-medium" }, "Missing Information & Cited Sources"),
      el("div", {}, [
        el("div", { class: "font-semibold mb-1.5" }, `Unresolved Questions (${c.result.questions.length})`),
        c.result.questions.length === 0
          ? el("p", { class: "text-[var(--text-3)]" }, "No unresolved questions remain.")
          : el(
              "ul",
              { class: "list-disc pl-4 space-y-1 text-[var(--text-2)]" },
              c.result.questions.map((q) => el("li", {}, [el("code", { class: "font-mono" }, q.code), `: ${q.text}`])),
            ),
      ]),
      el("div", {}, [
        el("div", { class: "font-semibold mb-1.5" }, `Referenced Sources (${sourceIds.length})`),
        el(
          "div",
          { class: "flex flex-wrap gap-2" },
          sourceIds.map((src) =>
            el("a", { href: `#/app/sources?id=${encodeURIComponent(src)}`, class: "badge badge-bronze" }, src),
          ),
        ),
      ]),
    ]);

    root.appendChild(el("div", { class: "grid lg:grid-cols-2 gap-6" }, [rulesBox, sourcesBox]));
    root.appendChild(renderNotice("Applicable Limitations", c.result.limitations, "amber"));
    refreshIcons(root);
  } catch (err) {
    root.innerHTML = "";
    root.appendChild(
      renderError("Could not load explanation", formatApiError(err), () =>
        renderExplanationPage(container, consultationId),
      ),
    );
  }
}
