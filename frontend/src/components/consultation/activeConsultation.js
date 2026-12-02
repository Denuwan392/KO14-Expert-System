import { assessmentReport, findingCard, modeControl, technical } from "./assessment.js";
import { renderNotice } from "@/components/feedback/states.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { evidenceStatus, label, questionReason } from "@/utils/assessment.js";
import { el, stateBadgeClass } from "@/utils/dom.js";
import { OBSERVATION_VALUES, resolveAnswerKey } from "@/utils/domain.js";

export function activeConsultation(
  c,
  sources = {},
  {
    expert = false,
    activeTab = "overview",
    onTabChange,
    onMode,
    onUpdate,
    locale,
  } = {},
) {
  const r = c.result || {};
  const question = r.questions?.[0] || null;
  const isCompleted = !question;
  const error = el("p", { role: "alert", class: "text-xs text-[var(--red)]" });
  const controls = [];

  const submitObservation = async (key, value) => {
    controls.forEach((b) => {
      b.disabled = true;
    });
    try {
      const updated = await apiClient.submitAnswers(c.id, {
        observations: { ...(c.case?.observations || {}), [key]: value },
      });
      onUpdate(updated);
    } catch (err) {
      error.textContent = formatApiError(err);
      controls.forEach((b) => {
        b.disabled = false;
      });
    }
  };

  const answerQuestion = async (value) => {
    if (!question) return;
    const key = resolveAnswerKey(question);
    if (!key) return;
    await submitObservation(key, value);
  };

  const headerBar = el("div", { class: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]" }, [
    el("div", { class: "space-y-1" }, [
      el("div", { class: "flex flex-wrap items-center gap-2" }, [
        el("span", { class: `badge ${isCompleted ? "badge-emerald" : "badge-bronze"}` }, isCompleted ? "STAGE C · ASSESSMENT COMPLETE" : "STAGE B · ACTIVE CONSULTATION"),
        r.question_status
          ? el("span", { class: `badge ${r.question_status === "complete" ? "badge-emerald" : "badge-amber"}` }, label(r.question_status, locale))
          : null,
        el("span", { class: "badge" }, `v${c.version}`),
        el("span", { class: "badge badge-blue" }, label(c.case?.tool, locale)),
      ]),
      el("h1", { class: "wordmark text-2xl md:text-3xl" }, label("report", locale)),
    ]),
    el("div", { class: "no-print flex flex-wrap items-center gap-2" }, [
      modeControl(expert, onMode, locale),
      el("a", { class: "btn !py-1.5 text-xs", href: `#/app/consultation/${encodeURIComponent(c.id)}/explanation` }, label("report", locale)),
      el("a", { class: "btn !py-1.5 text-xs", href: `#/app/inference?consultationId=${encodeURIComponent(c.id)}` }, label("lab", locale)),
      el("a", { class: "btn btn-ghost !py-1.5 text-xs", href: "#/app/consultation" }, "+ " + label("question", locale)),
    ]),
  ]);

  // STAGE C: Completed Assessment — Compact Tabbed Dashboard (no empty next-question box)
  if (isCompleted) {
    return el("div", { class: "space-y-4 consultation-update" }, [
      headerBar,
      assessmentReport(c, sources, expert, locale, {
        tabbed: true,
        activeTab,
        onTabChange,
      }),
    ]);
  }

  // STAGE B: Active Consultation — 3-Column Engineering Workspace
  const { pending, deferred } = evidenceStatus(c);
  const obsEntries = Object.entries(c.case?.observations || {});

  const leftCol = el("div", { class: "lg:col-span-3 space-y-4 order-2 lg:order-1" }, [
    el("div", { class: "card p-4 space-y-1.5 text-xs" }, [
      el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, "Session Context"),
      el("div", { class: "font-display text-base font-medium" }, label(c.case?.tool, locale)),
      el("div", { class: "text-[var(--text-3)] font-mono" }, `Task: ${c.case?.intended_use ?? "unknown"}`),
      el("div", { class: "text-[var(--text-3)] font-mono truncate" }, `ID: ${c.id}`),
    ]),
    el("div", { class: "card p-4 space-y-2.5 text-xs" }, [
      el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `${label("observations", locale)} (${obsEntries.length})`),
      obsEntries.length === 0
        ? el("p", { class: "text-[var(--text-3)]" }, label("none", locale))
        : el(
            "div",
            { class: "space-y-1.5" },
            obsEntries.map(([k, v]) => {
              const revSel = el(
                "select",
                {
                  class: "select !w-auto !py-0.5 !px-1.5 text-[11px]",
                  "aria-label": `Revise ${k}`,
                  onchange: () => submitObservation(k, revSel.value),
                },
                OBSERVATION_VALUES.map((opt) =>
                  el("option", { value: opt.value, selected: opt.value === v }, label(opt.value, locale)),
                ),
              );
              return el("div", { class: "flex items-center justify-between gap-2 py-1 border-b border-[var(--border)] last:border-0" }, [
                el("span", { class: "text-[var(--text-2)] truncate" }, label(k, locale)),
                revSel,
              ]);
            }),
          ),
    ]),
    el("div", { class: "card p-4 space-y-2 text-xs" }, [
      el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `${label("missing", locale)} (${pending.length + deferred.length})`),
      ...pending.map((q) => el("div", { class: "flex justify-between gap-2 text-[var(--text-2)]" }, [el("span", { class: "truncate" }, label(q.code, locale)), el("span", { class: "badge" }, `P${q.priority}`)])),
      ...deferred.map((q) => el("div", { class: "flex justify-between gap-2 text-[var(--amber)]" }, [el("span", { class: "truncate" }, label(q.code, locale)), el("span", { class: "badge badge-amber" }, "deferred")])),
    ]),
  ]);

  const centerCol = el("div", { class: "lg:col-span-6 space-y-4 order-1 lg:order-2" }, [
    el("section", { class: "card p-5 space-y-4 consultation-update border-t-2 border-t-[var(--bronze)]", "aria-live": "polite" }, [
      el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
        el("span", { class: "font-mono text-xs uppercase tracking-wider text-[var(--bronze)]" }, label("question", locale)),
        el("div", { class: "flex items-center gap-2" }, [
          el("span", { class: "badge badge-bronze" }, `P${question.priority}`),
          expert ? el("span", { class: "badge" }, question.rule) : null,
        ]),
      ]),
      el("h2", { class: "font-display text-xl leading-snug" }, question.text),
      el("div", { class: "p-3 rounded bg-[var(--surface-2)] text-xs text-[var(--text-2)]" }, [
        el("span", { class: "font-semibold text-[var(--text)]" }, `${label("why", locale)}: `),
        questionReason(question, locale),
      ]),
      technical(question, expert, locale),
      el("div", { class: "flex flex-wrap gap-2 pt-1" }, [
        ...OBSERVATION_VALUES.map((choice) => {
          const button = el(
            "button",
            {
              type: "button",
              class: `btn !py-1.5 text-xs ${choice.value === "yes" ? "btn-primary" : ""}`,
              onclick: () => answerQuestion(choice.value),
            },
            label(choice.value, locale),
          );
          controls.push(button);
          return button;
        }),
        el(
          "button",
          {
            type: "button",
            class: "btn btn-ghost !py-1.5 text-xs",
            onclick: () => answerQuestion("unknown"),
          },
          label("defer", locale),
        ),
      ]),
      error,
    ]),
    (r.recommendations || []).length > 0
      ? el("div", { class: "card p-4 space-y-2.5" }, [
          el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, label("actions", locale)),
          ...r.recommendations.map((rec) => findingCard(rec, sources, expert, locale)),
        ])
      : null,
  ]);

  const hypotheses = [...(r.hypotheses || []), ...(r.classifications || [])];
  const rightCol = el("div", { class: "lg:col-span-3 space-y-4 order-3" }, [
    el("div", { class: "card p-4 space-y-2.5" }, [
      el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `Candidate Hypotheses (${hypotheses.length})`),
      hypotheses.length === 0
        ? el("p", { class: "text-xs text-[var(--text-3)]" }, label("none", locale))
        : el(
            "div",
            { class: "space-y-2" },
            hypotheses.map((h) =>
              el("div", { class: "p-2.5 rounded border border-[var(--border)] bg-[var(--surface-2)] space-y-1", "data-code": h.code }, [
                el("div", { class: "flex items-center justify-between gap-2" }, [
                  el("span", { class: "font-display text-xs font-medium" }, label(h.code, locale)),
                  el("span", { class: `badge ${stateBadgeClass(h.state)}` }, label(h.state, locale)),
                ]),
                el("p", { class: "text-[11px] text-[var(--text-3)] leading-relaxed" }, h.text),
              ]),
            ),
          ),
    ]),
    renderNotice(label("limitations", locale), r.limitations, "amber"),
  ]);

  return el("div", { class: "space-y-5" }, [
    headerBar,
    el("div", { class: "grid lg:grid-cols-12 gap-5 items-start" }, [leftCol, centerCol, rightCol]),
  ]);
}
