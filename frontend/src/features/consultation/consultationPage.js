import { store } from "@/app/store.js";
import { renderFindingCard } from "@/components/feedback/findingCard.js";
import { renderEmpty, renderError, renderLoading, renderNotice } from "@/components/feedback/states.js";
import { toast } from "@/components/feedback/toast.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import {
  INTENDED_USES,
  OBSERVATION_KEYS,
  OBSERVATION_VALUES,
  SCOPES,
  TOOLS,
  formatObservationKey,
  resolveAnswerKey,
} from "@/utils/domain.js";
import { el, stateBadgeClass } from "@/utils/dom.js";

export async function renderConsultationPage(container, query = {}) {
  const locale = store.locale;
  const activeId = query.id || null;
  let deferredTokens = [];
  let initialObs = {};

  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  const renderStartView = () => {
    root.innerHTML = "";
    root.appendChild(
      el("div", { class: "space-y-2" }, [
        el("span", { class: "badge badge-bronze" }, "MODE A · CONSULTATION"),
        el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("consultation.title", locale)),
        el("p", { class: "text-sm text-[var(--text-2)] max-w-2xl" }, t("consultation.subtitle", locale)),
      ]),
    );

    const grid = el("div", { class: "grid lg:grid-cols-12 gap-6" });

    const toolSel = el(
      "select",
      { id: "cTool", class: "select" },
      TOOLS.map((item) => el("option", { value: item.value }, item.label)),
    );
    const useSel = el(
      "select",
      { id: "cUse", class: "select" },
      INTENDED_USES.map((item) => el("option", { value: item.value }, item.label)),
    );
    const scopeSel = el(
      "select",
      { id: "cScope", class: "select" },
      SCOPES.map((item) => el("option", { value: item.value }, item.label)),
    );

    const errorSlot = el("div");
    const submitBtn = el(
      "button",
      { type: "submit", class: "btn btn-primary" },
      [
        el("i", { "data-lucide": "play", class: "w-4 h-4" }),
        t("consultation.startBtn", locale),
      ],
    );

    const form = el(
      "form",
      {
        class: "card p-6 lg:col-span-8 space-y-5",
        onsubmit: async (e) => {
          e.preventDefault();
          errorSlot.innerHTML = "";
          submitBtn.disabled = true;
          try {
            const created = await apiClient.createConsultation({
              tool: toolSel.value,
              intended_use: useSel.value,
              scope: scopeSel.value,
              observations: initialObs,
            });
            store.recordConsultSession(
              created.id,
              `${created.case.tool} (${created.case.scope ?? "normal"})`,
            );
            location.hash = `#/app/consultation?id=${encodeURIComponent(created.id)}`;
          } catch (err) {
            errorSlot.appendChild(renderError("Could not start consultation", formatApiError(err)));
            submitBtn.disabled = false;
          }
        },
      },
      [
        el("h2", { class: "font-display text-lg font-medium" }, "Start New Consultation Session"),
        el("div", { class: "grid sm:grid-cols-3 gap-4" }, [
          el("div", {}, [
            el("label", { for: "cTool", class: "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1" }, t("consultation.implement", locale)),
            toolSel,
          ]),
          el("div", {}, [
            el("label", { for: "cUse", class: "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1" }, t("consultation.intendedUse", locale)),
            useSel,
          ]),
          el("div", {}, [
            el("label", { for: "cScope", class: "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1" }, t("common.scope", locale)),
            scopeSel,
          ]),
        ]),
        el("div", { class: "space-y-2" }, [
          el("div", { class: "text-xs font-mono uppercase tracking-wider text-[var(--text-3)]" }, "Initial Observations (Optional — leave unset to let CLIPS ask)"),
          el(
            "div",
            { class: "grid sm:grid-cols-2 gap-2" },
            OBSERVATION_KEYS.map((obs) => {
              const sel = el(
                "select",
                {
                  class: "select !w-auto !py-1 !px-2 text-xs",
                  "aria-label": `Initial observation ${obs.label}`,
                  onchange: () => {
                    if (!sel.value) delete initialObs[obs.key];
                    else initialObs[obs.key] = sel.value;
                  },
                },
                [
                  el("option", { value: "" }, "Unset"),
                  ...OBSERVATION_VALUES.map((v) => el("option", { value: v.value }, v.label)),
                ],
              );
              return el("div", { class: "flex items-center justify-between gap-2 p-2.5 border border-[var(--border)] rounded-sm bg-[var(--surface-2)] text-xs" }, [
                el("div", { class: "min-w-0" }, [
                  el("div", { class: "font-medium" }, obs.label),
                  el("div", { class: "font-mono text-[11px] text-[var(--text-3)]" }, obs.key),
                ]),
                sel,
              ]);
            }),
          ),
        ]),
        errorSlot,
        el("div", { class: "flex justify-end" }, submitBtn),
      ],
    );

    const lookupInput = el("input", {
      type: "text",
      class: "input font-mono text-xs",
      placeholder: "Enter 32-char consultation ID",
      "aria-label": "Consultation ID",
    });

    const restoreCard = el("div", { class: "card p-5 lg:col-span-4 space-y-4" }, [
      el("h2", { class: "font-display text-base font-medium" }, "Restore Session"),
      el(
        "form",
        {
          class: "flex gap-2",
          onsubmit: (e) => {
            e.preventDefault();
            if (lookupInput.value.trim()) {
              location.hash = `#/app/consultation?id=${encodeURIComponent(lookupInput.value.trim())}`;
            }
          },
        },
        [
          lookupInput,
          el("button", { type: "submit", class: "btn !py-1.5 text-xs shrink-0" }, "Load"),
        ],
      ),
      store.consultSessions.length > 0
        ? el("div", { class: "space-y-2" }, [
            el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, "Recent Sessions"),
            ...store.consultSessions.map((s) =>
              el(
                "a",
                {
                  href: `#/app/consultation?id=${encodeURIComponent(s.id)}`,
                  class: "block p-2.5 rounded border border-[var(--border)] hover:border-[var(--bronze)] transition text-xs",
                },
                [
                  el("div", { class: "font-medium capitalize" }, s.label),
                  el("div", { class: "font-mono text-[11px] text-[var(--text-3)] truncate" }, s.id),
                ],
              ),
            ),
          ])
        : el("p", { class: "text-xs text-[var(--text-3)]" }, "No recent sessions stored in this browser."),
    ]);

    grid.appendChild(form);
    grid.appendChild(restoreCard);
    root.appendChild(grid);

    // Phase 2: Historical & Functional Catalogue Classifier (POST /api/v1/classifications)
    const termInput = el("input", {
      type: "text",
      id: "clsTerm",
      class: "input text-xs",
      placeholder: "e.g. udalu, mammoty, sickle, kettiya",
      required: true,
    });
    const cropSel = el("select", { id: "clsCrop", class: "select text-xs" }, [
      el("option", { value: "unknown" }, "unknown"),
      el("option", { value: "kurakkan" }, "kurakkan"),
      el("option", { value: "other" }, "other"),
    ]);
    const sizeSel = el("select", { id: "clsSize", class: "select text-xs" }, [
      el("option", { value: "unknown" }, "unknown"),
      el("option", { value: "smaller" }, "smaller"),
      el("option", { value: "other" }, "other"),
    ]);
    const clsResultSlot = el("div", { class: "space-y-2.5" });

    root.appendChild(
      el("div", { class: "card p-5 space-y-4" }, [
        el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
          el("div", {}, [
            el("span", { class: "badge badge-blue mb-1" }, "PHASE 2 · CATALOGUE CLASSIFIER"),
            el("h2", { class: "font-display text-base font-medium" }, "Historical & Functional Profile Classification"),
          ]),
          el("span", { class: "font-mono text-xs text-[var(--text-3)]" }, "POST /api/v1/classifications"),
        ]),
        el(
          "form",
          {
            class: "grid sm:grid-cols-4 gap-3 items-end",
            onsubmit: async (e) => {
              e.preventDefault();
              if (!termInput.value.trim()) return;
              clsResultSlot.innerHTML = "";
              try {
                const res = await apiClient.classifyProfile({
                  term: termInput.value.trim(),
                  crop: cropSel.value,
                  size: sizeSel.value,
                });
                const items = [...(res.classifications || []), ...(res.findings || []), ...(res.recommendations || [])];
                if (items.length === 0) {
                  clsResultSlot.appendChild(renderEmpty("No classification rule matched", res.limitations));
                } else {
                  items.forEach((f) => clsResultSlot.appendChild(renderFindingCard(f, "Classification")));
                }
                clsResultSlot.appendChild(renderNotice("Scope", res.limitations, "amber"));
                refreshIcons(clsResultSlot);
              } catch (err) {
                clsResultSlot.appendChild(renderError("Classification failed", formatApiError(err)));
              }
            },
          },
          [
            el("div", {}, [
              el("label", { for: "clsTerm", class: "block text-xs font-mono uppercase text-[var(--text-3)] mb-1" }, "Term"),
              termInput,
            ]),
            el("div", {}, [
              el("label", { for: "clsCrop", class: "block text-xs font-mono uppercase text-[var(--text-3)] mb-1" }, "Crop"),
              cropSel,
            ]),
            el("div", {}, [
              el("label", { for: "clsSize", class: "block text-xs font-mono uppercase text-[var(--text-3)] mb-1" }, "Size"),
              sizeSel,
            ]),
            el("button", { type: "submit", class: "btn btn-primary !py-2 text-xs" }, "Classify Profile"),
          ],
        ),
        clsResultSlot,
      ]),
    );

    refreshIcons(root);
  };

  const renderActiveConsultation = (c) => {
    root.innerHTML = "";
    store.recordConsultSession(c.id, `${c.case.tool} (${c.case.scope ?? "normal"})`);

    const allQuestions = c.result.questions || [];
    const activeQuestions = allQuestions.filter(
      (q) => !deferredTokens.includes(`${q.code}:${(q.evidence || [])[0] ?? ""}`),
    );
    const currentQuestion = activeQuestions[0] || null;

    // Header
    root.appendChild(
      el("div", { class: "flex flex-wrap items-start justify-between gap-4" }, [
        el("div", { class: "space-y-1.5" }, [
          el("div", { class: "flex flex-wrap items-center gap-2" }, [
            el("span", { class: "badge badge-bronze" }, "MODE A · CONSULTATION"),
            el("span", { class: "badge" }, `v${c.version}`),
            el("span", { class: `badge ${c.case.scope === "synthetic-demo" ? "badge-amber" : ""}` }, `Scope: ${c.case.scope ?? "normal"}`),
          ]),
          el("h1", { class: "wordmark text-3xl" }, t("consultation.title", locale)),
          el("div", { class: "font-mono text-xs text-[var(--text-3)]" }, `Session ${c.id}`),
        ]),
        el("div", { class: "flex flex-wrap gap-2" }, [
          el(
            "a",
            { href: `#/app/consultation/${encodeURIComponent(c.id)}/explanation`, class: "btn !py-1.5 text-xs" },
            [el("i", { "data-lucide": "file-text", class: "w-3.5 h-3.5" }), t("consultation.explanationReport", locale)],
          ),
          el(
            "a",
            { href: `#/app/inference?consultationId=${encodeURIComponent(c.id)}`, class: "btn !py-1.5 text-xs" },
            [el("i", { "data-lucide": "microscope", class: "w-3.5 h-3.5" }), t("consultation.inspectLab", locale)],
          ),
          el(
            "a",
            { href: "#/app/consultation", class: "btn btn-ghost !py-1.5 text-xs" },
            [el("i", { "data-lucide": "rotate-ccw", class: "w-3.5 h-3.5" }), t("consultation.newSession", locale)],
          ),
        ]),
      ]),
    );

    const grid = el("div", { class: "grid lg:grid-cols-12 gap-6" });

    // LEFT COLUMN: Implement, Observations, Missing Evidence
    const obsEntries = Object.entries(c.case.observations || {});
    const leftCol = el("div", { class: "lg:col-span-3 space-y-4 order-2 lg:order-1" }, [
      el("div", { class: "card p-4 space-y-2" }, [
        el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, t("consultation.implement", locale)),
        el("div", { class: "font-display text-lg capitalize" }, c.case.tool),
        el("div", { class: "text-xs text-[var(--text-3)] font-mono" }, `Intended use: ${c.case.intended_use ?? "unknown"}`),
      ]),
      el("div", { class: "card p-4 space-y-2.5" }, [
        el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `${t("consultation.observations", locale)} (${obsEntries.length})`),
        obsEntries.length === 0
          ? el("p", { class: "text-xs text-[var(--text-3)]" }, "No observations recorded yet.")
          : el(
              "div",
              { class: "space-y-1.5 text-xs" },
              obsEntries.map(([k, v]) =>
                el("div", { class: "flex items-center justify-between gap-2 py-1 border-b border-[var(--border)] last:border-0" }, [
                  el("span", { class: "text-[var(--text-2)]" }, formatObservationKey(k)),
                  el("span", { class: `badge ${v === "yes" ? "badge-emerald" : v === "conflicting" ? "badge-red" : v === "unknown" ? "badge-amber" : ""}` }, v),
                ]),
              ),
            ),
      ]),
      el("div", { class: "card p-4 space-y-2.5" }, [
        el("div", { class: "flex items-center justify-between gap-2" }, [
          el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `${t("consultation.missingEvidence", locale)} (${allQuestions.length})`),
          c.result.question_status
            ? el("span", { class: `badge ${c.result.question_status === "complete" ? "badge-emerald" : "badge-amber"}` }, c.result.question_status)
            : null,
        ]),
        allQuestions.length === 0
          ? el("p", { class: "text-xs text-[var(--text-3)]" }, "No pending questions.")
          : el(
              "div",
              { class: "space-y-1.5 text-xs" },
              allQuestions.map((q) =>
                el("div", { class: "flex items-center justify-between gap-2 py-1 border-b border-[var(--border)] last:border-0" }, [
                  el("span", { class: "font-mono text-[var(--text-2)] truncate" }, q.code),
                  el("span", { class: "badge" }, `P${q.priority}`),
                ]),
              ),
            ),
        Array.isArray(c.result.deferred_questions) && c.result.deferred_questions.length > 0
          ? el("div", { class: "pt-2 border-t border-[var(--border)] space-y-1" }, [
              el("div", { class: "font-mono text-[10px] uppercase text-[var(--text-3)]" }, `Backend-Deferred (${c.result.deferred_questions.length})`),
              ...c.result.deferred_questions.map((dq) =>
                el("div", { class: "font-mono text-[11px] text-[var(--text-3)]" }, `${dq.code} (${dq.rule})`),
              ),
            ])
          : null,
      ]),
    ]);

    // CENTER COLUMN: Active Question, Recommendations, Live Trace Summary
    const answerErrorSlot = el("div");
    const submitAnswer = async (question, value) => {
      const key = resolveAnswerKey(question);
      if (!key) {
        toast("Cannot map question code to observation key.", "error");
        return;
      }
      answerErrorSlot.innerHTML = "";
      try {
        const updated = await apiClient.submitAnswers(c.id, {
          observations: { ...(c.case.observations || {}), [key]: value },
        });
        toast(`Recorded ${key}=${value}`, "success");
        renderActiveConsultation(updated);
      } catch (err) {
        answerErrorSlot.appendChild(renderError("Failed to submit answer", formatApiError(err)));
      }
    };

    const questionCard = el("div", { class: "card p-5 space-y-4" }, [
      el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
        el("div", { class: "flex items-center gap-2" }, [
          el("i", { "data-lucide": "help-circle", class: "w-4 h-4 text-[var(--bronze)]" }),
          el("h2", { class: "font-display text-base font-medium" }, t("consultation.activeQuestion", locale)),
        ]),
        deferredTokens.length > 0
          ? el(
              "button",
              {
                type: "button",
                class: "text-xs text-[var(--bronze)] hover:underline bg-transparent border-0 cursor-pointer",
                onclick: () => {
                  deferredTokens = [];
                  renderActiveConsultation(c);
                },
              },
              `Restore ${deferredTokens.length} deferred`,
            )
          : null,
      ]),
      answerErrorSlot,
      currentQuestion
        ? el("div", { class: "space-y-4" }, [
            el("div", { class: "flex flex-wrap items-center gap-2" }, [
              el("span", { class: "badge badge-bronze" }, `Priority ${currentQuestion.priority}`),
              el("span", { class: "badge" }, currentQuestion.rule),
              currentQuestion.code === "clarify_conflict" && currentQuestion.evidence?.[0]
                ? el("span", { class: "badge badge-red" }, `Clarifying: ${formatObservationKey(currentQuestion.evidence[0])}`)
                : null,
            ]),
            el("h3", { class: "font-display text-xl leading-snug" }, currentQuestion.text),
            el("p", { class: "text-xs text-[var(--text-3)]" }, [
              `${t("consultation.whyAsked", locale)}: `,
              el("a", { href: `#/app/rules?id=${encodeURIComponent(currentQuestion.rule)}`, class: "font-mono text-[var(--bronze)] hover:underline" }, currentQuestion.rule),
              ` · ${(currentQuestion.evidence || []).join(", ") || "none"}`,
            ]),
            el("div", { class: "flex flex-wrap gap-2 pt-1" }, [
              ...OBSERVATION_VALUES.map((choice) =>
                el(
                  "button",
                  {
                    type: "button",
                    class: `btn !py-1.5 text-xs ${choice.value === "yes" ? "btn-primary" : ""}`,
                    onclick: () => submitAnswer(currentQuestion, choice.value),
                  },
                  choice.label,
                ),
              ),
              el(
                "button",
                {
                  type: "button",
                  class: "btn btn-ghost !py-1.5 text-xs",
                  onclick: () => {
                    deferredTokens.push(`${currentQuestion.code}:${(currentQuestion.evidence || [])[0] ?? ""}`);
                    renderActiveConsultation(c);
                  },
                },
                t("consultation.deferQuestion", locale),
              ),
            ]),
          ])
        : el("div", { class: "flex items-start gap-2.5 text-sm text-[var(--text-2)]" }, [
            el("i", { "data-lucide": "check-circle-2", class: "w-4 h-4 text-[var(--emerald)] shrink-0 mt-0.5" }),
            el("span", {}, t("consultation.noQuestions", locale)),
          ]),
    ]);

    const recCard = el("div", { class: "card p-5 space-y-3" }, [
      el("h2", { class: "font-display text-base font-medium" }, `${t("consultation.recommendations", locale)} (${c.result.recommendations.length})`),
      c.result.recommendations.length === 0
        ? renderEmpty("No recommendations emitted")
        : el("div", { class: "space-y-2.5" }, c.result.recommendations.map((rec) => renderFindingCard(rec, "Recommendation"))),
    ]);

    const tracePreviewCard = el("div", { class: "card p-5 space-y-3" }, [
      el("div", { class: "flex items-center justify-between" }, [
        el("h2", { class: "font-mono text-xs uppercase tracking-wider text-[var(--text-3)]" }, `CLIPS Trace (${c.result.trace.length} firings)`),
        el("a", { href: `#/app/inference?consultationId=${encodeURIComponent(c.id)}`, class: "font-mono text-xs text-[var(--bronze)] hover:underline" }, "Open Lab →"),
      ]),
      el(
        "div",
        { class: "space-y-1.5 font-mono text-xs" },
        c.result.trace.slice(0, 6).map((step, i) =>
          el("div", { class: "flex items-center justify-between gap-2 py-1 border-b border-[var(--border)] last:border-0" }, [
            el("span", { class: "text-[var(--bronze)]" }, `#${i + 1} ${step.fired}`),
            el("span", { class: "text-[var(--text-3)] truncate" }, `agenda: ${step.agenda.length}`),
          ]),
        ),
      ),
    ]);

    const centerCol = el("div", { class: "lg:col-span-6 space-y-4 order-1 lg:order-2" }, [
      questionCard,
      recCard,
      tracePreviewCard,
    ]);

    // RIGHT COLUMN: Candidate Hypotheses (qualitative states only), Explanations, Limitations
    const supporting = (c.result.explanations || []).filter((e) => e.state === "supported");
    const contradicting = (c.result.explanations || []).filter((e) => e.state === "contradicted");

    const rightCol = el("div", { class: "lg:col-span-3 space-y-4 order-3" }, [
      el("div", { class: "card p-4 space-y-3" }, [
        el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `${t("consultation.hypotheses", locale)} (${c.result.hypotheses.length})`),
        c.result.hypotheses.length === 0
          ? el("p", { class: "text-xs text-[var(--text-3)]" }, "No hypotheses asserted yet.")
          : el(
              "div",
              { class: "space-y-2.5" },
              c.result.hypotheses.map((h) =>
                el("div", { class: "p-3 border border-[var(--border)] rounded-sm bg-[var(--surface-2)] space-y-1.5" }, [
                  el("div", { class: "flex items-center justify-between gap-2 flex-wrap" }, [
                    el("span", { class: "font-mono text-xs font-semibold" }, h.code),
                    el("span", { class: `badge ${stateBadgeClass(h.state)}` }, h.state),
                  ]),
                  el("p", { class: "text-xs text-[var(--text-2)] leading-relaxed" }, h.text),
                  el("a", { href: `#/app/rules?id=${encodeURIComponent(h.rule)}`, class: "font-mono text-[11px] text-[var(--bronze)] hover:underline inline-block" }, h.rule),
                ]),
              ),
            ),
      ]),
      el("div", { class: "card p-4 space-y-2 text-xs" }, [
        el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, "Evidence Summary"),
        el("div", { class: "text-[var(--emerald)] font-medium" }, `Supporting: ${supporting.length}`),
        el("div", { class: "text-[var(--red)] font-medium" }, `Contradicting: ${contradicting.length}`),
      ]),
      Array.isArray(c.result.classifications) && c.result.classifications.length > 0
        ? el("div", { class: "card p-4 space-y-2.5" }, [
            el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]" }, `Classifications (${c.result.classifications.length})`),
            ...c.result.classifications.map((cls) => renderFindingCard(cls, "Classification")),
          ])
        : null,
      renderNotice(t("consultation.limitations", locale), c.result.limitations, "amber"),
    ]);

    grid.appendChild(leftCol);
    grid.appendChild(centerCol);
    grid.appendChild(rightCol);
    root.appendChild(grid);
    refreshIcons(root);
  };

  if (!activeId) {
    renderStartView();
    return;
  }

  root.appendChild(renderLoading("Evaluating consultation in CLIPS..."));
  try {
    const data = await apiClient.getConsultation(activeId);
    renderActiveConsultation(data);
  } catch (err) {
    root.innerHTML = "";
    root.appendChild(
      renderError("Could not load consultation", formatApiError(err), () =>
        renderConsultationPage(container, query),
      ),
    );
  }
}
