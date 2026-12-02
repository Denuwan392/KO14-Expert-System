import { getLocale } from "@/i18n/index.js";
import {
  allFindings,
  evidenceStatus,
  evidenceText,
  explainFindingRelation,
  label,
} from "@/utils/assessment.js";
import { el, stateBadgeClass } from "@/utils/dom.js";
import { renderInferenceGraph } from "@/visualizations/inferenceGraph.js";

export function modeControl(expert, change, locale = getLocale()) {
  return el(
    "div",
    {
      class:
        "no-print inline-flex rounded border border-[var(--border)] bg-[var(--surface-2)] p-0.5",
      role: "group",
      "aria-label": label("report", locale),
    },
    ["user", "expert"].map((mode) => {
      const isSelected = expert === (mode === "expert");
      return el(
        "button",
        {
          type: "button",
          class: `px-3 py-1 rounded-sm text-xs font-medium transition cursor-pointer ${
            isSelected
              ? "bg-[var(--bronze)] text-[#101215]"
              : "text-[var(--text-2)] hover:text-[var(--text)] bg-transparent"
          }`,
          "aria-pressed": String(isSelected),
          onclick: () => change(mode === "expert"),
        },
        label(mode, locale),
      );
    }),
  );
}

/** Build a complete print surface independently of the currently selected tab. */
export function printAssessment(c, sources = {}, appendix = false) {
  document.getElementById("ko14-print-report")?.remove();
  const report = assessmentReport(c, sources, appendix, undefined, { tabbed: false });
  report.id = "ko14-print-report";
  report.classList.add("print-surface");
  report.prepend(
    el("h1", {}, label("report")),
    el(
      "p",
      {},
      `KO14 · ${c.id} · Knowledge v${c.version}${c.release ? " · " + c.release : ""}`,
    ),
  );
  if ((c.case?.scope || c.request?.scope) === "synthetic-demo")
    report.prepend(el("p", {}, "Synthetic demonstration · classroom data"));
  if (appendix) {
    report.classList.add("print-appendix");
    report.querySelectorAll("details").forEach((d) => {
      d.open = true;
    });
  } else {
    report.querySelectorAll(".technical-details").forEach((d) => d.remove());
  }
  document.body.append(report);
  document.body.classList.add("printing-assessment");
  window.addEventListener(
    "afterprint",
    () => {
      report.remove();
      document.body.classList.remove("printing-assessment");
    },
    { once: true },
  );
  window.print();
}

export function technical(value, expert = false, locale = getLocale()) {
  return el("details", { class: "technical-details", open: expert }, [
    el("summary", {}, label("technical", locale)),
    el("pre", { class: "code" }, JSON.stringify(value, null, 2)),
  ]);
}

export function findingCard(f, sources = {}, expert = false, locale = getLocale()) {
  const relation = explainFindingRelation(f, locale);
  const evidenceItems = evidenceText(f, locale);

  return el(
    "article",
    { class: "card p-3.5 space-y-2 assessment-finding", "data-code": f.code },
    [
      el("div", { class: "flex flex-wrap gap-2 items-center justify-between" }, [
        el("div", { class: "flex flex-wrap items-center gap-2 min-w-0" }, [
          el(
            "h3",
            { class: "font-display text-sm font-medium text-[var(--text)]" },
            label(f.code, locale),
          ),
          expert && f.layer ? el("span", { class: "badge badge-blue" }, f.layer) : null,
        ]),
        el(
          "span",
          { class: `badge ${stateBadgeClass(f.state)}` },
          label(f.state, locale),
        ),
      ]),
      el("p", { class: "text-xs leading-relaxed text-[var(--text-2)]" }, f.text),
      relation && evidenceItems.length > 0
        ? el("p", { class: "text-xs text-[var(--text-3)]" }, relation)
        : null,
      expert
        ? el(
            "div",
            {
              class:
                "flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-3)]",
            },
            [
              f.rule
                ? el(
                    "a",
                    {
                      href: `#/app/rules?id=${encodeURIComponent(f.rule)}`,
                      class: "text-[var(--bronze)] hover:underline",
                    },
                    f.rule,
                  )
                : null,
              f.fact_id != null ? el("span", {}, `f-${f.fact_id}`) : null,
              f.priority != null ? el("span", {}, `P${f.priority}`) : null,
            ],
          )
        : null,
      f.source
        ? el(
            "a",
            {
              href: `#/app/sources?id=${encodeURIComponent(f.source)}`,
              class: "assessment-source text-xs inline-block",
            },
            `${sources[f.source]?.title || label("sourceUnavailable", locale)} (${f.source})`,
          )
        : null,
      technical(f, expert, locale),
    ],
  );
}

function section(titleKey, children, locale) {
  return el("section", { class: "space-y-3" }, [
    el(
      "h2",
      { class: "font-display text-base font-medium text-[var(--text)]" },
      label(titleKey, locale),
    ),
    ...children,
  ]);
}

export function missingEvidence(c, locale = getLocale()) {
  const { answered, unavailable, pending, deferred, unresolved } = evidenceStatus(c);
  return section(
    "missing",
    [
      el(
        "p",
        { class: "text-xs text-[var(--text-2)]" },
        pending.length ? label("open", locale) : label("queueDone", locale),
      ),
      el("div", { class: "grid sm:grid-cols-2 gap-3 text-xs" }, [
        el(
          "div",
          {
            class:
              "p-3 rounded border border-[var(--border)] bg-[var(--surface-2)] space-y-1.5",
          },
          [
            el(
              "h3",
              { class: "font-medium text-[var(--text)]" },
              `${label("answeredQuestions", locale)} (${answered.length})`,
            ),
            el(
              "p",
              { class: "text-[var(--text-3)]" },
              answered.length
                ? answered
                    .map((a) => `${label(a.key, locale)}: ${label(a.value, locale)}`)
                    .join(" · ")
                : label("none", locale),
            ),
          ],
        ),
        el(
          "div",
          {
            class:
              "p-3 rounded border border-[var(--border)] bg-[var(--surface-2)] space-y-1.5",
          },
          [
            el(
              "h3",
              { class: "font-medium text-[var(--text)]" },
              `${label("unavailableEvidence", locale)} (${unavailable.length})`,
            ),
            el(
              "p",
              { class: "text-[var(--text-3)]" },
              unavailable.length
                ? unavailable.map((k) => label(k, locale)).join(" · ")
                : label("none", locale),
            ),
          ],
        ),
      ]),
      ...[
        ["pending", pending.map((q) => q.text)],
        ["deferredQuestions", deferred.map((q) => q.text)],
        ["unresolved", unresolved.map((k) => label(k, locale))],
      ].map(([titleKey, items]) =>
        el("div", { class: "space-y-1.5 text-xs" }, [
          el("h3", { class: "font-medium text-[var(--text)]" }, label(titleKey, locale)),
          items.length
            ? el(
                "ul",
                { class: "list-disc pl-5 space-y-0.5 text-[var(--text-2)]" },
                items.map((text) => el("li", {}, text)),
              )
            : el("p", { class: "text-[var(--text-3)]" }, label("none", locale)),
        ]),
      ),
    ],
    locale,
  );
}

export function assessmentReport(
  c,
  sources = {},
  expert = false,
  locale = getLocale(),
  { tabbed = true, activeTab = "overview", onTabChange } = {},
) {
  const r = c.result || {};
  const findings = [...(r.hypotheses || []), ...(r.classifications || [])];
  const supported = findings.filter((f) => f.state === "supported");
  const others = findings.filter((f) => f.state !== "supported");
  const recommendations = r.recommendations || [];
  const { answered, deferred, unavailable, unresolved } = evidenceStatus(c);

  const sourceIds = [
    ...new Set(
      allFindings(r)
        .map((f) => f.source)
        .filter(Boolean),
    ),
  ];

  const cards = (items) =>
    items.length
      ? items.map((f) =>
          el("div", { class: "space-y-2" }, [
            findingCard(f, sources, expert, locale),
            ...(r.explanations || [])
              .filter(
                (e) =>
                  e.code === f.code &&
                  e.rule !== f.rule &&
                  ["supporting_evidence", "contradicting_evidence"].includes(e.layer),
              )
              .map((e) => findingCard(e, sources, expert, locale)),
          ]),
        )
      : [el("p", { class: "text-xs text-[var(--text-3)]" }, label("none", locale))];

  const overviewPanel = el("div", { class: "grid lg:grid-cols-12 gap-5" }, [
    el("div", { class: "lg:col-span-7 space-y-5" }, [
      el("div", { class: "card p-4 space-y-2 border-l-2 border-l-[var(--bronze)]" }, [
        el(
          "div",
          {
            class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
          },
          label("summary", locale),
        ),
        el(
          "p",
          { class: "text-sm font-medium text-[var(--text)]" },
          supported.length
            ? supported.map((f) => label(f.code, locale)).join(" · ")
            : label("noSupported", locale),
        ),
        el("p", { class: "text-xs text-[var(--text-2)]" }, label("uncertain", locale)),
      ]),
      section("primary", cards(supported), locale),
      section("alternatives", cards(others), locale),
    ]),
    el("div", { class: "lg:col-span-5 space-y-5" }, [
      section("actions", cards(recommendations), locale),
      el("div", { class: "card p-4 space-y-2 text-xs" }, [
        el(
          "div",
          {
            class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
          },
          "Evidence Completeness",
        ),
        el("div", { class: "grid grid-cols-2 gap-2" }, [
          el("div", { class: "p-2 rounded bg-[var(--surface-2)]" }, [
            el(
              "div",
              { class: "font-mono text-base font-medium" },
              String(answered.length),
            ),
            el(
              "div",
              { class: "text-[11px] text-[var(--text-3)]" },
              label("answeredQuestions", locale),
            ),
          ]),
          el("div", { class: "p-2 rounded bg-[var(--surface-2)]" }, [
            el(
              "div",
              { class: "font-mono text-base font-medium text-[var(--amber)]" },
              String(deferred.length),
            ),
            el(
              "div",
              { class: "text-[11px] text-[var(--text-3)]" },
              label("deferredQuestions", locale),
            ),
          ]),
          el("div", { class: "p-2 rounded bg-[var(--surface-2)]" }, [
            el(
              "div",
              { class: "font-mono text-base font-medium" },
              String(unavailable.length),
            ),
            el(
              "div",
              { class: "text-[11px] text-[var(--text-3)]" },
              label("unavailableEvidence", locale),
            ),
          ]),
          el("div", { class: "p-2 rounded bg-[var(--surface-2)]" }, [
            el(
              "div",
              { class: "font-mono text-base font-medium text-[var(--red)]" },
              String(unresolved.length),
            ),
            el(
              "div",
              { class: "text-[11px] text-[var(--text-3)]" },
              label("unresolved", locale),
            ),
          ]),
        ]),
      ]),
      el(
        "div",
        { class: "card p-4 space-y-1.5 text-xs border-l-2 border-l-[var(--amber)]" },
        [
          el(
            "div",
            { class: "font-semibold text-[var(--amber)]" },
            label("limitations", locale),
          ),
          el("p", { class: "text-[var(--text-2)] leading-relaxed" }, r.limitations),
        ],
      ),
    ]),
  ]);

  const evidencePanel = el("div", { class: "grid lg:grid-cols-12 gap-5" }, [
    el("div", { class: "lg:col-span-5 card p-4" }, [
      section(
        "observations",
        [
          Object.entries(c.case?.observations || {}).length === 0
            ? el("p", { class: "text-xs text-[var(--text-3)]" }, label("none", locale))
            : el(
                "dl",
                { class: "observation-list text-xs" },
                Object.entries(c.case?.observations || {}).map(([k, v]) =>
                  el("div", {}, [
                    el("dt", {}, label(k, locale)),
                    el("dd", {}, label(v, locale)),
                  ]),
                ),
              ),
        ],
        locale,
      ),
    ]),
    el("div", { class: "lg:col-span-7 card p-4" }, [missingEvidence(c, locale)]),
  ]);

  const graphHost = el("div", {
    class:
      "w-full overflow-x-auto rounded border border-[var(--border)] bg-[var(--surface-2)]",
    style: "min-height: 300px;",
  });
  const reasoningPanel = el("div", { class: "space-y-4" }, [
    el("div", { class: "card p-4 space-y-3" }, [
      el("div", { class: "flex items-center justify-between gap-2" }, [
        el(
          "span",
          { class: "font-mono text-xs uppercase tracking-wider text-[var(--text-3)]" },
          "Fact-to-Rule-to-Fact Reasoning Graph",
        ),
        el(
          "a",
          {
            href: `#/app/inference?consultationId=${encodeURIComponent(c.id)}`,
            class: "btn !py-1 text-xs",
          },
          label("lab", locale),
        ),
      ]),
      graphHost,
    ]),
    technical(
      {
        consultation: c.id,
        knowledge_version: c.version,
        observations: c.case?.observations,
        explanations: r.explanations,
        trace: r.trace,
      },
      expert,
      locale,
    ),
  ]);

  const sourcesPanel = el("div", { class: "card p-4" }, [
    section(
      "sources",
      sourceIds.length
        ? sourceIds.map((id) =>
            el(
              "p",
              { class: "text-xs py-1.5 border-b border-[var(--border)] last:border-0" },
              el(
                "a",
                {
                  class: "assessment-source",
                  href: `#/app/sources?id=${encodeURIComponent(id)}`,
                },
                `${sources[id]?.title || label("sourceUnavailable", locale)} (${id})`,
              ),
            ),
          )
        : [el("p", { class: "text-xs text-[var(--text-3)]" }, label("none", locale))],
      locale,
    ),
  ]);

  if (!tabbed) {
    renderInferenceGraph(graphHost, c, 0);
    return el(
      "div",
      { class: `assessment-report space-y-6 ${expert ? "academic-view" : ""}` },
      [overviewPanel, evidencePanel, reasoningPanel, sourcesPanel],
    );
  }

  let currentTab = activeTab;
  const tabDefs = [
    { id: "overview", label: label("tabOverview", locale), panel: overviewPanel },
    { id: "evidence", label: label("tabEvidence", locale), panel: evidencePanel },
    { id: "reasoning", label: label("tabReasoning", locale), panel: reasoningPanel },
    {
      id: "sources",
      label: `${label("tabSources", locale)} (${sourceIds.length})`,
      panel: sourcesPanel,
    },
  ];

  const tabBar = el("div", {
    class: "no-print flex flex-wrap gap-1 border-b border-[var(--border)]",
    role: "tablist",
  });
  const panelHost = el(
    "div",
    { class: "pt-4" },
    tabDefs.map((td) => td.panel),
  );
  let graphRendered = false;

  const syncTabs = () => {
    tabBar.innerHTML = "";
    tabDefs.forEach((td) => {
      const active = currentTab === td.id;
      td.panel.classList.toggle("hidden", !active);
      tabBar.appendChild(
        el(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": String(active),
            class: `tab ${active ? "active" : ""}`,
            onclick: () => {
              currentTab = td.id;
              onTabChange?.(td.id);
              syncTabs();
            },
          },
          td.label,
        ),
      );
    });
    if (currentTab === "reasoning" && !graphRendered) {
      graphRendered = true;
      renderInferenceGraph(graphHost, c, 0);
    }
  };

  syncTabs();

  return el(
    "div",
    { class: `assessment-report space-y-2 ${expert ? "academic-view" : ""}` },
    [tabBar, panelHost],
  );
}
