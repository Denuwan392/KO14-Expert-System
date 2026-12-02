import { el, stateBadgeClass } from "@/utils/dom.js";
import { label, evidenceText, evidenceStatus, allFindings } from "@/utils/assessment.js";
import { getLocale } from "@/i18n/index.js";

export function modeControl(expert, change, locale = getLocale()) {
  return el(
    "div",
    {
      class: "no-print flex flex-wrap gap-2",
      role: "group",
      "aria-label": label("report", locale),
    },
    ["user", "expert"].map((mode) =>
      el(
        "button",
        {
          type: "button",
          class: `btn ${expert === (mode === "expert") ? "btn-primary" : ""}`,
          "aria-pressed": String(expert === (mode === "expert")),
          onclick: () => change(mode === "expert"),
        },
        label(mode, locale),
      ),
    ),
  );
}
export function technical(value, expert = false, locale = getLocale()) {
  return el("details", { class: "technical-details", open: expert }, [
    el("summary", {}, label("technical", locale)),
    el("pre", { class: "code" }, JSON.stringify(value, null, 2)),
  ]);
}
export function findingCard(f, sources = {}, expert = false, locale = getLocale()) {
  return el(
    "article",
    { class: "card p-4 space-y-3 assessment-finding", "data-code": f.code },
    [
      el("div", { class: "flex flex-wrap gap-3 items-center justify-between" }, [
        el("h3", { class: "font-display font-medium" }, label(f.code, locale)),
        el(
          "span",
          { class: `badge ${stateBadgeClass(f.state)}` },
          label(f.state, locale),
        ),
      ]),
      el("p", { class: "text-sm leading-relaxed" }, f.text),
      ["supported", "contradicted", "possible"].includes(f.state)
        ? el(
            "p",
            { class: "text-sm" },
            label(
              {
                supported: "supportContext",
                contradicted: "contradictContext",
                possible: "possibleContext",
              }[f.state],
              locale,
            ),
          )
        : null,
      ...evidenceText(f, locale).map((text) =>
        el(
          "p",
          { class: "text-sm text-[var(--text-2)]" },
          `${label("evidenceBasis", locale)} · ${text}`,
        ),
      ),
      f.source
        ? el(
            "a",
            {
              href: `#/app/sources?id=${encodeURIComponent(f.source)}`,
              class: "assessment-source",
            },
            `${sources[f.source]?.title || label("sourceUnavailable", locale)} (${f.source})`,
          )
        : null,
      technical(f, expert, locale),
    ],
  );
}
function section(title, children, locale) {
  return el("section", { class: "assessment-section space-y-3" }, [
    el("h2", { class: "font-display text-xl" }, label(title, locale)),
    ...children,
  ]);
}
export function missingEvidence(c, locale = getLocale()) {
  const { pending, deferred, unresolved } = evidenceStatus(c);
  return section(
    "missing",
    [
      el("p", {}, pending.length ? label("open", locale) : label("queueDone", locale)),
      ...[
        ["pending", pending.map((q) => q.text)],
        ["deferredQuestions", deferred.map((q) => q.text)],
        ["unresolved", unresolved.map((k) => label(k, locale))],
      ].map(([title, items]) =>
        el("div", { class: "space-y-2" }, [
          el("h3", { class: "font-medium" }, label(title, locale)),
          items.length
            ? el(
                "ul",
                { class: "list-disc pl-5 space-y-1" },
                items.map((text) => el("li", {}, text)),
              )
            : el("p", {}, label("none", locale)),
        ]),
      ),
    ],
    locale,
  );
}
export function assessmentReport(c, sources = {}, expert = false, locale = getLocale()) {
  const r = c.result,
    findings = [...(r.hypotheses || []), ...(r.classifications || [])];
  const supported = findings.filter((f) => f.state === "supported");
  const others = findings.filter((f) => f.state !== "supported");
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
      : [el("p", {}, label("none", locale))];
  return el(
    "div",
    { class: `assessment-report space-y-8 ${expert ? "academic-view" : ""}` },
    [
      section(
        "summary",
        [
          el(
            "p",
            {},
            supported.length
              ? supported.map((f) => label(f.code, locale)).join(" · ")
              : label("noSupported", locale),
          ),
          el("p", { class: "text-[var(--text-2)]" }, label("uncertain", locale)),
        ],
        locale,
      ),
      section("primary", cards(supported), locale),
      section("alternatives", cards(others), locale),
      section("actions", cards(r.recommendations || []), locale),
      section(
        "observations",
        [
          el(
            "dl",
            { class: "observation-list" },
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
      missingEvidence(c, locale),
      section(
        "sources",
        sourceIds.map((id) =>
          el(
            "p",
            {},
            el(
              "a",
              {
                class: "assessment-source",
                href: `#/app/sources?id=${encodeURIComponent(id)}`,
              },
              `${sources[id]?.title || label("sourceUnavailable", locale)} (${id})`,
            ),
          ),
        ),
        locale,
      ),
      section("limitations", [el("p", {}, r.limitations)], locale),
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
    ],
  );
}
