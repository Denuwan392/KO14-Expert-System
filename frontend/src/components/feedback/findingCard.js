import { el, stateBadgeClass } from "@/utils/dom.js";

export function renderFindingCard(finding, kindLabel = null) {
  return el("div", { class: "card p-3.5 bg-[var(--surface-2)] space-y-2" }, [
    el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
      el("div", { class: "flex flex-wrap items-center gap-2" }, [
        kindLabel ? el("span", { class: "badge" }, kindLabel) : null,
        finding.layer ? el("span", { class: "badge badge-blue" }, finding.layer) : null,
        el("span", { class: "font-mono text-xs font-semibold text-[var(--text)]" }, finding.code),
        el("span", { class: `badge ${stateBadgeClass(finding.state)}` }, finding.state),
      ]),
      el(
        "span",
        { class: "font-mono text-[11px] text-[var(--text-3)]" },
        [
          finding.fact_id != null ? `f-${finding.fact_id} · ` : "",
          `priority ${finding.priority}`,
        ].join(""),
      ),
    ]),
    el("p", { class: "text-sm leading-relaxed text-[var(--text-2)]" }, finding.text),
    el("div", { class: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-3)]" }, [
      el("span", {}, [
        "Rule: ",
        el(
          "a",
          {
            href: `#/app/rules?id=${encodeURIComponent(finding.rule)}`,
            class: "font-mono text-[var(--bronze)] hover:underline",
          },
          finding.rule,
        ),
      ]),
      finding.source
        ? el("span", {}, [
            "Source: ",
            el(
              "a",
              {
                href: `#/app/sources?id=${encodeURIComponent(finding.source)}`,
                class: "font-mono text-[var(--bronze)] hover:underline",
              },
              finding.source,
            ),
          ])
        : null,
      Array.isArray(finding.premises) && finding.premises.length > 0
        ? el("span", { class: "font-mono text-[11px]" }, `Premises: ${finding.premises.join(", ")}`)
        : null,
      Array.isArray(finding.evidence) && finding.evidence.length > 0
        ? el(
            "span",
            { class: "flex flex-wrap items-center gap-1" },
            [
              "Evidence: ",
              ...finding.evidence.map((ev) =>
                el(
                  "code",
                  {
                    class:
                      "px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-2)]",
                  },
                  ev,
                ),
              ),
            ],
          )
        : null,
    ]),
  ]);
}
