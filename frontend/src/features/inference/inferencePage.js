import { store } from "@/app/store.js";
import { renderEmpty, renderError, renderLoading } from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { el, stateBadgeClass } from "@/utils/dom.js";
import { renderInferenceGraph } from "@/visualizations/inferenceGraph.js";

let activePlaybackTimer = null;

export function cleanupInferencePlayback() {
  if (activePlaybackTimer) {
    clearInterval(activePlaybackTimer);
    activePlaybackTimer = null;
  }
}

export async function renderInferencePage(container, query = {}) {
  cleanupInferencePlayback();
  const locale = store.locale;
  const investigationId = query.investigationId || null;
  const consultationId = query.consultationId || investigationId || null;

  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  const lookupInput = el("input", {
    type: "text",
    class: "input font-mono text-xs !w-64",
    placeholder: "Consultation ID",
    value: consultationId || "",
    "aria-label": "Consultation ID for trace inspection",
  });

  root.appendChild(
    el("div", { class: "flex flex-wrap items-start justify-between gap-4" }, [
      el("div", { class: "space-y-1.5" }, [
        el("span", { class: "badge badge-bronze" }, "INFERENCE LABORATORY"),
        el(
          "h1",
          { class: "wordmark text-3xl md:text-4xl" },
          t("inference.title", locale),
        ),
        el(
          "p",
          { class: "text-sm text-[var(--text-2)] max-w-2xl" },
          t("inference.subtitle", locale),
        ),
      ]),
      el(
        "form",
        {
          class: "flex items-center gap-2",
          onsubmit: (e) => {
            e.preventDefault();
            if (lookupInput.value.trim()) {
              location.hash = `#/app/inference?consultationId=${encodeURIComponent(lookupInput.value.trim())}`;
            }
          },
        },
        [
          lookupInput,
          el(
            "button",
            { type: "submit", class: "btn btn-primary !py-1.5 text-xs" },
            "Load Trace",
          ),
        ],
      ),
    ]),
  );

  if (!consultationId) {
    const picker = el("div", { class: "card p-5 space-y-3" }, [
      el(
        "h2",
        { class: "font-display text-base font-medium" },
        "Select a Consultation to Inspect",
      ),
      store.consultSessions.length > 0
        ? el(
            "div",
            { class: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3" },
            store.consultSessions.map((s) =>
              el(
                "a",
                {
                  href: `#/app/inference?consultationId=${encodeURIComponent(s.id)}`,
                  class:
                    "p-3 rounded border border-[var(--border)] hover:border-[var(--bronze)] transition text-xs block",
                },
                [
                  el("div", { class: "font-medium capitalize" }, s.label),
                  el(
                    "div",
                    { class: "font-mono text-[11px] text-[var(--text-3)] truncate mt-1" },
                    s.id,
                  ),
                ],
              ),
            ),
          )
        : renderEmpty(
            "No consultation selected",
            "Start a consultation or run a scenario from Evaluation & Demo to inspect its CLIPS trace.",
            el(
              "a",
              { href: "#/app/technical", class: "btn btn-primary !py-1.5 text-xs" },
              "Go to Consultation",
            ),
          ),
    ]);
    root.appendChild(picker);
    refreshIcons(root);
    return;
  }

  const slot = el("div", {}, renderLoading("Loading recorded CLIPS trace..."));
  root.appendChild(slot);

  try {
    let c;
    if (investigationId) {
      const response = await fetch(
        "/api/v1/technical/consultations/" + encodeURIComponent(investigationId),
      );
      if (!response.ok) throw Error("Could not load recorded investigation");
      const recorded = await response.json();
      c = {
        ...recorded,
        case: {
          tool: recorded.request.task,
          scope: recorded.request.scope,
          observations: recorded.request.observations,
        },
      };
    } else c = await apiClient.getConsultation(consultationId);
    slot.innerHTML = "";

    const trace = c.result.trace || [];
    let stepIndex = 0;
    let playbackSpeed = 1;
    let graphControl = null;

    // Strategy & metadata bar
    slot.appendChild(
      el(
        "div",
        {
          class:
            "card p-4 flex flex-wrap items-center justify-between gap-3 text-xs mb-6",
        },
        [
          el("div", { class: "flex flex-wrap items-center gap-2" }, [
            el("span", { class: "badge badge-bronze" }, "Strategy: BREADTH + Salience"),
            el("span", { class: "badge" }, `Session: ${c.id}`),
            el("span", { class: "badge badge-blue" }, `Version: v${c.version}`),
            el("span", { class: "badge" }, `Tool: ${c.case.tool}`),
          ]),
          el(
            "span",
            { class: "font-mono text-[var(--text-3)]" },
            `${trace.length} firing(s) · bounded limit 128`,
          ),
        ],
      ),
    );

    const stepCounter = el("span", { class: "font-mono text-xs text-[var(--text-3)]" });
    const dotsRow = el("div", { class: "flex items-center gap-1" });
    const conflictList = el("div", { class: "space-y-1.5 text-xs" });
    const firedBox = el("div", { class: "text-xs" });
    const graphBox = el("div", {
      class:
        "w-full overflow-x-auto rounded border border-[var(--border)] bg-[var(--surface-2)]",
      style: "min-height: 380px;",
    });
    const playBtn = el(
      "button",
      { type: "button", class: "btn btn-primary !p-2", "aria-label": "Play trace" },
      [el("i", { "data-lucide": "play", class: "w-4 h-4" })],
    );

    const memoryBox = el("pre", { class: "code !p-3 text-[11px]" });
    const updatePlaybackView = (nextIdx) => {
      if (trace.length === 0) return;
      stepIndex = Math.max(0, Math.min(nextIdx, trace.length - 1));
      const step = trace[stepIndex];
      memoryBox.textContent = step.working_memory?.length
        ? step.working_memory.join("\n")
        : "Native memory snapshot unavailable in this older record. Recorded observations\n" +
          JSON.stringify(c.case.observations, null, 2);

      stepCounter.textContent = `Step ${stepIndex + 1} of ${trace.length} · Fired ${step.fired}`;

      dotsRow.innerHTML = "";
      trace.forEach((_, idx) => {
        dotsRow.appendChild(
          el("button", {
            type: "button",
            class: `timeline-dot flex-1 cursor-pointer ${idx === stepIndex ? "active" : idx < stepIndex ? "done" : ""}`,
            "aria-label": `Jump to step ${idx + 1}`,
            onclick: () => {
              cleanupInferencePlayback();
              playBtn.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
              updatePlaybackView(idx);
              refreshIcons(playBtn);
            },
          }),
        );
      });

      conflictList.innerHTML = "";
      const entries = step.conflict_set?.length ? step.conflict_set : step.agenda;
      entries.forEach((entry, idx) => {
        conflictList.appendChild(
          el(
            "div",
            {
              class: `p-2 rounded border font-mono text-[11px] flex items-center justify-between gap-2 ${
                idx === 0
                  ? "border-[var(--bronze)] bg-[rgba(198,155,101,0.1)]"
                  : "border-[var(--border)]"
              }`,
            },
            [
              el("span", { class: "truncate" }, entry),
              idx === 0
                ? el("span", { class: "badge badge-bronze shrink-0" }, "Selected")
                : null,
            ],
          ),
        );
      });

      firedBox.innerHTML = "";
      firedBox.appendChild(
        el(
          "div",
          {
            class:
              "p-3 rounded border border-[var(--emerald)] bg-[rgba(95,138,114,0.1)] space-y-2",
          },
          [
            el("div", { class: "flex items-center justify-between gap-2" }, [
              el(
                "a",
                {
                  href: `#/app/rules?id=${encodeURIComponent(step.fired)}`,
                  class:
                    "font-mono text-sm font-semibold text-[var(--bronze)] hover:underline",
                },
                step.fired,
              ),
              el("span", { class: "badge badge-emerald" }, "Fired"),
            ]),
            el(
              "div",
              { class: "font-mono text-[11px] text-[var(--text-2)] break-all" },
              `Activation: ${step.activation}`,
            ),
            Array.isArray(step.basis) && step.basis.length > 0
              ? el(
                  "div",
                  { class: "font-mono text-[11px] text-[var(--blue)]" },
                  `Premise Fact IDs: ${step.basis.map((id) => `f-${id}`).join(", ")}`,
                )
              : null,
            Array.isArray(step.produced) && step.produced.length > 0
              ? el(
                  "div",
                  { class: "font-mono text-[11px] text-[var(--emerald)]" },
                  `Produced Fact IDs: ${step.produced.map((id) => `f-${id}`).join(", ")}`,
                )
              : null,
          ],
        ),
      );

      graphControl = renderInferenceGraph(graphBox, c, stepIndex);
    };

    playBtn.addEventListener("click", () => {
      if (activePlaybackTimer) {
        cleanupInferencePlayback();
        playBtn.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
      } else {
        if (stepIndex >= trace.length - 1) updatePlaybackView(0);
        activePlaybackTimer = setInterval(() => {
          if (stepIndex >= trace.length - 1) {
            cleanupInferencePlayback();
            playBtn.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
            refreshIcons(playBtn);
            return;
          }
          updatePlaybackView(stepIndex + 1);
        }, 1200 / playbackSpeed);
        playBtn.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
      }
      refreshIcons(playBtn);
    });

    if (trace.length > 0) {
      slot.appendChild(
        el("div", { class: "card p-4 space-y-3 mb-6" }, [
          el("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
            stepCounter,
            el("div", { class: "flex items-center gap-1.5" }, [
              el(
                "button",
                {
                  type: "button",
                  class: "btn !p-2",
                  "aria-label": "Restart",
                  onclick: () => {
                    cleanupInferencePlayback();
                    updatePlaybackView(0);
                  },
                },
                el("i", { "data-lucide": "skip-back", class: "w-4 h-4" }),
              ),
              el(
                "button",
                {
                  type: "button",
                  class: "btn !p-2",
                  "aria-label": "Previous step",
                  onclick: () => {
                    cleanupInferencePlayback();
                    updatePlaybackView(stepIndex - 1);
                  },
                },
                el("i", { "data-lucide": "chevron-left", class: "w-4 h-4" }),
              ),
              playBtn,
              el(
                "button",
                {
                  type: "button",
                  class: "btn !p-2",
                  "aria-label": "Next step",
                  onclick: () => {
                    cleanupInferencePlayback();
                    updatePlaybackView(stepIndex + 1);
                  },
                },
                el("i", { "data-lucide": "chevron-right", class: "w-4 h-4" }),
              ),
              el(
                "button",
                {
                  type: "button",
                  class: "btn !p-2",
                  "aria-label": "Last step",
                  onclick: () => {
                    cleanupInferencePlayback();
                    updatePlaybackView(trace.length - 1);
                  },
                },
                el("i", { "data-lucide": "skip-forward", class: "w-4 h-4" }),
              ),
              el(
                "select",
                {
                  class: "select !w-auto !py-1.5 text-xs",
                  "aria-label": "Playback speed",
                  onchange: (e) => {
                    playbackSpeed = parseFloat(e.target.value);
                  },
                },
                [
                  el("option", { value: "0.5" }, "0.5×"),
                  el("option", { value: "1", selected: true }, "1×"),
                  el("option", { value: "2" }, "2×"),
                  el("option", { value: "4" }, "4×"),
                ],
              ),
            ]),
          ]),
          dotsRow,
        ]),
      );
    }

    // Main 2-column grid: Left (WM + Conflict Set + Fired + Hypotheses) | Right (D3 Graph)
    const mainGrid = el("div", { class: "grid lg:grid-cols-12 gap-6 mb-6" });
    mainGrid.appendChild(
      el("div", { class: "lg:col-span-5 space-y-4" }, [
        el("div", { class: "card p-4 space-y-2" }, [
          el(
            "div",
            {
              class:
                "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
            },
            t("inference.workingMemory", locale),
          ),
          memoryBox,
        ]),
        el("div", { class: "card p-4 space-y-2" }, [
          el(
            "div",
            {
              class:
                "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
            },
            t("inference.conflictSet", locale),
          ),
          conflictList,
        ]),
        el("div", { class: "card p-4 space-y-2" }, [
          el(
            "div",
            {
              class:
                "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
            },
            t("inference.firedRule", locale),
          ),
          firedBox,
        ]),
        el("div", { class: "card p-4 space-y-2" }, [
          el(
            "div",
            {
              class:
                "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
            },
            `Candidate Hypotheses (${c.result.hypotheses.length})`,
          ),
          ...c.result.hypotheses.map((h) =>
            el(
              "div",
              {
                class:
                  "flex items-center justify-between gap-2 text-xs py-1 border-b border-[var(--border)] last:border-0",
              },
              [
                el("span", { class: "font-mono" }, h.code),
                el("span", { class: `badge ${stateBadgeClass(h.state)}` }, h.state),
              ],
            ),
          ),
        ]),
      ]),
    );

    mainGrid.appendChild(
      el("div", { class: "lg:col-span-7 card p-4 space-y-3" }, [
        el("div", { class: "flex items-center justify-between" }, [
          el(
            "span",
            { class: "font-mono text-xs uppercase tracking-wider text-[var(--text-3)]" },
            t("inference.reasoningGraph", locale),
          ),
          el(
            "button",
            {
              type: "button",
              class: "btn !py-1 !px-2.5 text-xs",
              onclick: () => graphControl?.reset(),
            },
            [el("i", { "data-lucide": "maximize-2", class: "w-3 h-3" }), "Reset Zoom"],
          ),
        ]),
        graphBox,
      ]),
    );

    slot.appendChild(mainGrid);

    // Filterable Trace Table
    const prefixSelect = el(
      "select",
      { class: "select !w-auto !py-1 text-xs", "aria-label": "Filter trace by prefix" },
      [
        el("option", { value: "all" }, "All Rules"),
        el("option", { value: "DIA-" }, "DIA- (Diagnosis)"),
        el("option", { value: "QST-" }, "QST- (Questioning)"),
        el("option", { value: "EXP-" }, "EXP- (Explanation)"),
        el("option", { value: "EXT-" }, "EXT- (Extensions)"),
      ],
    );
    const ruleSearch = el("input", {
      type: "search",
      class: "input !w-48 !py-1 font-mono text-xs",
      placeholder: "Filter Rule ID...",
      "aria-label": "Filter trace by Rule ID",
    });
    const tbody = el("tbody");

    const renderTableRows = () => {
      tbody.innerHTML = "";
      const q = ruleSearch.value.trim().toLowerCase();
      trace.forEach((step, idx) => {
        if (prefixSelect.value !== "all" && !step.fired.startsWith(prefixSelect.value))
          return;
        if (q && !step.fired.toLowerCase().includes(q)) return;
        tbody.appendChild(
          el(
            "tr",
            {
              class:
                "border-b border-[var(--border)] hover:bg-[var(--surface-2)] cursor-pointer text-xs",
              onclick: () => {
                cleanupInferencePlayback();
                updatePlaybackView(idx);
              },
            },
            [
              el("td", { class: "p-3 font-mono text-[var(--text-3)]" }, `#${idx + 1}`),
              el(
                "td",
                { class: "p-3 font-mono font-semibold text-[var(--bronze)]" },
                step.fired,
              ),
              el("td", { class: "p-3 font-mono" }, String(step.agenda.length)),
              el(
                "td",
                { class: "p-3 font-mono text-[var(--text-2)] break-all" },
                step.activation,
              ),
            ],
          ),
        );
      });
    };

    prefixSelect.addEventListener("change", renderTableRows);
    ruleSearch.addEventListener("input", renderTableRows);
    renderTableRows();

    slot.appendChild(
      el("div", { class: "card" }, [
        el(
          "div",
          {
            class:
              "p-4 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3",
          },
          [
            el(
              "h2",
              { class: "font-display text-base font-medium" },
              t("inference.traceTable", locale),
            ),
            el("div", { class: "flex flex-wrap gap-2" }, [prefixSelect, ruleSearch]),
          ],
        ),
        el("div", { class: "overflow-x-auto" }, [
          el("table", { class: "w-full text-left" }, [
            el("thead", {}, [
              el(
                "tr",
                {
                  class:
                    "border-b border-[var(--border)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
                },
                [
                  el("th", { class: "p-3 w-16" }, "Step"),
                  el("th", { class: "p-3 w-48" }, "Fired Rule"),
                  el("th", { class: "p-3 w-28" }, "Agenda"),
                  el("th", { class: "p-3" }, "Native Activation"),
                ],
              ),
            ]),
            tbody,
          ]),
        ]),
      ]),
    );

    if (trace.length > 0) updatePlaybackView(0);
    refreshIcons(slot);
  } catch (err) {
    slot.innerHTML = "";
    slot.appendChild(
      renderError("Could not load trace", formatApiError(err), () =>
        renderInferencePage(container, query),
      ),
    );
  }
}
