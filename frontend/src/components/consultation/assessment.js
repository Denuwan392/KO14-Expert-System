import { getLocale } from "@/i18n/index.js";
import { findingNarrative } from "@/i18n/bilingual.js";
import {
  allFindings,
  assessmentSummary,
  evidenceText,
  label,
} from "@/utils/assessment.js";
import { el, stateBadgeClass } from "@/utils/dom.js";

export function modeControl(expert, change, locale = getLocale()) {
  return el(
    "div",
    {
      class: "no-print segmented",
      role: "group",
      "aria-label": label("report", locale),
    },
    [false, true].map((value) =>
      el(
        "button",
        {
          type: "button",
          class: `segmented-btn ${expert === value ? "active" : ""}`,
          "aria-pressed": String(expert === value),
          onclick: () => change(value),
        },
        label(value ? "expert" : "user", locale),
      ),
    ),
  );
}
function formatTechnicalSummary(value, locale) {
  const si = locale === "si";
  if (!value || typeof value !== "object") {
    return el("p", { class: "text-xs text-[var(--text-2)]" }, String(value ?? ""));
  }
  const rows = [];
  if (value.rule) {
    rows.push([
      si ? "ක්‍රියාත්මක වූ නීතිය" : "Triggered rule",
      `${value.rule}${value.layer ? ` · ${label(value.layer, locale)}` : ""}`,
    ]);
  }
  if (value.source) {
    rows.push([si ? "මූලාශ්‍රය" : "Source provenance", value.source]);
  }
  if (value.code && value.state) {
    rows.push([
      si ? "නිගමන කරුණ" : "Derived fact",
      `${value.fact_id != null ? `f-${value.fact_id}: ` : ""}${label(value.code, locale)} (${label(value.state, locale)})`,
    ]);
  }
  if (Array.isArray(value.premises) && value.premises.length) {
    rows.push([
      si ? "සපුරාලූ පූර්ව කොන්දේසි (CLIPS කරුණු)" : "Matched conditions (CLIPS premises)",
      el(
        "ul",
        { class: "space-y-1 font-mono text-[11px] text-[var(--text-2)]" },
        value.premises.map((p) => el("li", { class: "break-words" }, p)),
      ),
    ]);
  }
  if (Array.isArray(value.trace) && value.trace.length) {
    rows.push([
      si ? `තර්කන පියවර (${value.trace.length})` : `Inference trace (${value.trace.length} steps)`,
      el(
        "ol",
        { class: "space-y-1.5 text-xs text-[var(--text-2)] list-decimal pl-4" },
        value.trace.map((step) =>
          el(
            "li",
            {},
            `${step.fired} · ${si ? "පදනම" : "basis"} [${(step.basis || []).map((b) => `f-${b}`).join(", ")}] → ${si ? "නව කරුණු" : "produced"} [${(step.produced || []).map((p) => `f-${p}`).join(", ")}]`,
          ),
        ),
      ),
    ]);
  }
  if (Array.isArray(value.working_memory_before_firing)) {
    rows.push([
      si ? "ක්‍රියාත්මක මතක කරුණු" : "Working memory facts",
      el(
        "ul",
        { class: "space-y-1 font-mono text-[11px] text-[var(--text-2)] max-h-48 overflow-y-auto" },
        value.working_memory_before_firing.map((f) => el("li", {}, f)),
      ),
    ]);
  }
  if (!rows.length) {
    return el("pre", { class: "code" }, JSON.stringify(value, null, 2));
  }
  return el(
    "div",
    { class: "space-y-2 rounded bg-[var(--surface-2)] border border-[var(--border)] p-3 text-xs" },
    rows.map(([k, v]) =>
      el("div", { class: "space-y-0.5" }, [
        el("div", { class: "font-medium text-[var(--text-3)]" }, k),
        typeof v === "string"
          ? el("div", { class: "font-mono text-[var(--text)] break-words" }, v)
          : v,
      ]),
    ),
  );
}

export function technical(value, expert = false, locale = getLocale()) {
  return el("details", { class: "technical-details", open: expert }, [
    el("summary", {}, label("technical", locale)),
    formatTechnicalSummary(value, locale),
  ]);
}
export function findingCard(
  f,
  sources = {},
  expert = false,
  locale = getLocale(),
  context = {},
) {
  const query = new URLSearchParams({ id: f.rule });
  if (context.consultationId) query.set("consultationId", context.consultationId);
  if (context.version != null) query.set("version", context.version);
  if (f.fact_id != null) query.set("factId", f.fact_id);
  return el(
    "article",
    { class: "card p-3.5 space-y-2 assessment-finding", "data-code": f.code },
    [
      el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
        el("h3", { class: "font-display text-sm" }, label(f.code, locale)),
        el(
          "span",
          { class: `badge ${stateBadgeClass(f.state)}` },
          label(f.state, locale),
        ),
      ]),
      el("p", { class: "text-sm text-[var(--text-2)]" }, findingNarrative(f, locale)),
      evidenceText(f, locale).length
        ? el(
            "p",
            { class: "text-xs text-[var(--text-2)]" },
            label("evidenceBasis", locale) + ": " + evidenceText(f, locale).join("; "),
          )
        : null,
      el(
        "a",
        { class: "assessment-source text-xs inline-block", href: "#/app/rules?" + query },
        locale === "si" ? "නීතිය පරීක්ෂා කරන්න (Inspect Rule)" : "Inspect Rule",
      ),
      f.source
        ? el(
            "a",
            {
              class: "assessment-source text-xs block",
              href: `#/app/sources?id=${encodeURIComponent(f.source)}`,
            },
            `${sources[f.source]?.title || f.source} (${f.source})`,
          )
        : null,
      technical(f, expert, locale),
    ],
  );
}
export function missingEvidence(c, locale = getLocale()) {
  const r = c.result;
  return el("section", { class: "space-y-2" }, [
    el("h2", {}, label("missing", locale)),
    el("p", {}, r.questions.length ? label("open", locale) : label("queueDone", locale)),
    ...[
      ["pending", r.questions],
      ["deferredQuestions", r.deferred_questions || []],
    ].map(([key, qs]) =>
      el("div", {}, [
        el("h3", {}, label(key, locale)),
        ...qs.map((q) => el("p", {}, q.text)),
      ]),
    ),
    el("h3", {}, label("unresolved", locale)),
    el(
      "p",
      {},
      Object.entries(c.request.observations)
        .filter(([, v]) => ["unknown", "conflicting"].includes(v))
        .map(([k]) => label(k, locale))
        .join(", ") || label("none", locale),
    ),
    technical(r.evidence_status || {}, false, locale),
  ]);
}
export function assessmentReport(c, sources = {}, expert = false, locale = getLocale()) {
  const r = c.result,
    context = { consultationId: c.id, version: c.version };
  const section = (title, items) =>
    el("section", { class: "assessment-section space-y-3" }, [
      el("h2", { class: "text-lg" }, label(title, locale)),
      ...items,
    ]);
  const cards = (items) =>
    items.map((f) => findingCard(f, sources, expert, locale, context));
  const findings = [...r.hypotheses, ...r.classifications];
  return el("div", { class: "assessment-report space-y-4" }, [
    section("summary", [el("p", {}, assessmentSummary(r))]),
    section("primary", cards(findings.filter((f) => f.state === "supported"))),
    section("alternatives", cards(findings.filter((f) => f.state !== "supported"))),
    section("actions", cards(r.recommendations)),
    section(
      "observations",
      Object.entries(c.request.observations).map(([k, v]) =>
        el("p", {}, `${label(k, locale)}: ${label(v, locale)}`),
      ),
    ),
    missingEvidence(c, locale),
    section(
      "sources",
      [
        ...new Set(
          allFindings(r)
            .map((f) => f.source)
            .filter(Boolean),
        ),
      ].map((id) =>
        el(
          "a",
          { class: "assessment-source block", href: `#/app/sources?id=${id}` },
          `${sources[id]?.title || id} (${id})`,
        ),
      ),
    ),
    section("limitations", [el("p", {}, r.limitations)]),
    technical({ version: c.version, trace: r.trace }, expert, locale),
  ]);
}
export function printAssessment(c, sources = {}, appendix = false) {
  document.getElementById("ko14-print-report")?.remove();
  const report = assessmentReport(c, sources, appendix);
  report.id = "ko14-print-report";
  report.classList.add("print-surface");
  report.prepend(
    el("h1", {}, label("report")),
    el("p", {}, `KO14 · ${c.id} · Knowledge v${c.version}`),
  );
  if (c.request.scope === "synthetic-demo")
    report.prepend(el("p", {}, "Synthetic demonstration · classroom data"));
  if (appendix) {
    report.classList.add("print-appendix");
    report.querySelectorAll("details").forEach((d) => {
      d.open = true;
    });
  } else report.querySelectorAll(".technical-details").forEach((d) => d.remove());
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
