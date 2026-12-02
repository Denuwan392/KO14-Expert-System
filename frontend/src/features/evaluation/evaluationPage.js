import { renderTechnicalExamples } from "@/features/technical/examples.js";
import { store } from "@/app/store.js";
import { renderError, renderNotice } from "@/components/feedback/states.js";
import { toast } from "@/components/feedback/toast.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { el } from "@/utils/dom.js";

const SCENARIOS = [
  {
    id: "incomplete",
    title: "1. Incomplete Information (Empty Case)",
    desc: "Mammoty with no initial observations.",
    expected:
      "Triggers DIA-QUALITY-001 (limited_assessment) and prioritized CLIPS questions.",
    payload: { tool: "mammoty", scope: "synthetic-demo", observations: {} },
  },
  {
    id: "competing",
    title: "2. Competing Hypotheses (Deformation)",
    desc: "Mammoty with deformation=yes.",
    expected:
      "Asserts permanent_set (possible) and elastic_response (possible), and asks QST-PERSISTENT-001.",
    payload: {
      tool: "mammoty",
      scope: "synthetic-demo",
      observations: { deformation: "yes" },
    },
  },
  {
    id: "contradictory",
    title: "3. Contradictory Observations",
    desc: "Mammoty with deformation=conflicting.",
    expected:
      "Fires QST-CONFLICT-001 (salience 95) requesting clarification for deformation.",
    payload: {
      tool: "mammoty",
      scope: "synthetic-demo",
      observations: { deformation: "conflicting" },
    },
  },
  {
    id: "defect",
    title: "4. Technical Defect & Differentiation",
    desc: "Mammoty with crack=yes, deformation=yes, persistent=yes.",
    expected:
      "Fires DIA-REVIEW-CRACK (salience 100), supports permanent_set, contradicts elastic_response.",
    payload: {
      tool: "mammoty",
      scope: "synthetic-demo",
      observations: { crack: "yes", deformation: "yes", persistent: "yes" },
    },
  },
  {
    id: "post-update",
    title: "5. Post-Update Test Case (Worn Mammoty, No History)",
    desc: "Mammoty in synthetic-demo scope with wear=yes, history_known=no.",
    expected:
      "Baseline emits profile_loss; after approving synthetic.json, EXT-* fires request_material_record.",
    payload: {
      tool: "mammoty",
      scope: "synthetic-demo",
      observations: { wear: "yes", history_known: "no" },
    },
  },
];

const SYNTHETIC_CANDIDATE = {
  statement:
    "Synthetic example: request a material record for a worn mammoty with undocumented history.",
  scope: "synthetic-demo",
  tool: "mammoty",
  conditions: { wear: "yes", history_known: "no" },
  conclusion: "request_material_record",
  source_id: "DEMO-001",
  section: "Synthetic professor exercise, step 3",
  terminology: "Wear means a visibly changed working profile.",
  alternatives: "The original profile may have differed.",
  differentiation: "Compare an earlier dated image.",
  exceptions: "Applies only to a reported worn profile and an undocumented history.",
  confirmed: true,
};

export function renderEvaluationPage(container) {
  const locale = store.locale;
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);
  renderTechnicalExamples(root);

  root.appendChild(
    el("div", { class: "space-y-1.5" }, [
      el("div", { class: "flex items-center gap-2" }, [
        el("span", { class: "badge badge-bronze" }, "DEMONSTRATION"),
        el("span", { class: "badge badge-amber" }, "SYNTHETIC SCENARIOS"),
      ]),
      el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("evaluation.title", locale)),
      el(
        "p",
        { class: "text-sm text-[var(--text-2)] max-w-2xl" },
        t("evaluation.subtitle", locale),
      ),
    ]),
  );

  root.appendChild(
    renderNotice(
      "Synthetic Demonstration Scope",
      "All scenarios execute against the live FastAPI + CLIPS backend in synthetic-demo scope. They verify symbolic reasoning behavior and do not represent empirical accuracy or practitioner validation.",
      "amber",
    ),
  );

  const resultBanner = el("div");
  root.appendChild(resultBanner);

  const grid = el(
    "div",
    { class: "grid md:grid-cols-2 gap-4" },
    SCENARIOS.map((sc) =>
      el("div", { class: "card p-5 space-y-3 text-xs" }, [
        el("div", { class: "flex items-center justify-between gap-2" }, [
          el("h2", { class: "font-display text-base font-medium" }, sc.title),
          el("span", { class: "badge badge-amber shrink-0" }, "synthetic-demo"),
        ]),
        el("p", { class: "text-[var(--text-2)]" }, `${sc.desc} ${sc.expected}`),
        el("pre", { class: "code !p-2.5 text-[11px]" }, JSON.stringify(sc.payload)),
        el(
          "button",
          {
            type: "button",
            class: "btn btn-primary !py-1.5 text-xs",
            onclick: async () => {
              resultBanner.innerHTML = "";
              try {
                const created = await apiClient.createConsultation(sc.payload);
                store.recordConsultSession(created.id, `DEMO: ${sc.title}`);
                toast(`Executed ${sc.id} in CLIPS`, "success");
                resultBanner.appendChild(
                  el(
                    "div",
                    {
                      class:
                        "card border-[var(--emerald)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs",
                    },
                    [
                      el("span", {}, [
                        "Executed in CLIPS · Consultation ",
                        el(
                          "code",
                          { class: "font-mono text-[var(--bronze)]" },
                          created.id,
                        ),
                      ]),
                      el("div", { class: "flex gap-2" }, [
                        el(
                          "a",
                          {
                            href: `#/app/consultation?id=${encodeURIComponent(created.id)}`,
                            class: "btn !py-1.5 text-xs",
                          },
                          "Open Consultation",
                        ),
                        el(
                          "a",
                          {
                            href: `#/app/inference?consultationId=${encodeURIComponent(created.id)}`,
                            class: "btn btn-primary !py-1.5 text-xs",
                          },
                          "Inspect in Inference Lab",
                        ),
                      ]),
                    ],
                  ),
                );
              } catch (err) {
                resultBanner.appendChild(
                  renderError("Scenario failed", formatApiError(err)),
                );
              }
            },
          },
          [el("i", { "data-lucide": "play", class: "w-3.5 h-3.5" }), "Run in Backend"],
        ),
      ]),
    ),
  );
  root.appendChild(grid);

  root.appendChild(
    el("div", { class: "grid md:grid-cols-2 gap-4" }, [
      el("div", { class: "card p-5 space-y-3 text-xs" }, [
        el("div", { class: "flex items-center justify-between" }, [
          el(
            "h2",
            { class: "font-display text-base font-medium" },
            "6. Knowledge-Gap Detection",
          ),
          el("span", { class: "badge badge-amber" }, "synthetic-demo"),
        ]),
        el(
          "p",
          { class: "text-[var(--text-2)]" },
          "Submits a text-only statement to trigger CLIPS completeness findings (ACQ-MISSING-*).",
        ),
        el(
          "button",
          {
            type: "button",
            class: "btn !py-1.5 text-xs",
            onclick: async () => {
              try {
                const acq = await apiClient.startAcquisition({
                  statement:
                    "Synthetic exercise: request a material record for a worn mammoty.",
                  scope: "synthetic-demo",
                });
                store.recordAcqSession(acq.id, `DEMO: Gap detection`);
                location.hash = `#/app/acquisition?id=${encodeURIComponent(acq.id)}`;
              } catch (err) {
                resultBanner.appendChild(
                  renderError("Acquisition failed", formatApiError(err)),
                );
              }
            },
          },
          [
            el("i", { "data-lucide": "flask-conical", class: "w-3.5 h-3.5" }),
            "Launch Gap Detection",
          ],
        ),
      ]),
      el("div", { class: "card p-5 space-y-3 text-xs" }, [
        el("div", { class: "flex items-center justify-between" }, [
          el(
            "h2",
            { class: "font-display text-base font-medium" },
            "7. Professor Demo Candidate (synthetic.json)",
          ),
          el("span", { class: "badge badge-amber" }, "synthetic-demo"),
        ]),
        el(
          "p",
          { class: "text-[var(--text-2)]" },
          "Opens the documented synthetic.json candidate in Acquisition ready to submit, approve in Review, and test in Scenario 5.",
        ),
        el(
          "button",
          {
            type: "button",
            class: "btn btn-primary !py-1.5 text-xs",
            onclick: async () => {
              try {
                const acq = await apiClient.startAcquisition(SYNTHETIC_CANDIDATE);
                store.recordAcqSession(acq.id, `DEMO: synthetic.json`);
                location.hash = `#/app/acquisition?id=${encodeURIComponent(acq.id)}`;
              } catch (err) {
                resultBanner.appendChild(
                  renderError("Acquisition failed", formatApiError(err)),
                );
              }
            },
          },
          [
            el("i", { "data-lucide": "flask-conical", class: "w-3.5 h-3.5" }),
            "Launch Structured Candidate",
          ],
        ),
      ]),
    ]),
  );

  refreshIcons(root);
}
