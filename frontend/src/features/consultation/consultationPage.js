import { activeConsultation } from "@/components/consultation/activeConsultation.js";
import { findingCard, modeControl } from "@/components/consultation/assessment.js";
import { label } from "@/utils/assessment.js";
import { store } from "@/app/store.js";
import {
  renderEmpty,
  renderError,
  renderLoading,
  renderNotice,
} from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import {
  INTENDED_USES,
  OBSERVATION_KEYS,
  OBSERVATION_VALUES,
  SCOPES,
  TOOLS,
} from "@/utils/domain.js";
import { el } from "@/utils/dom.js";

export async function renderConsultationPage(container, query = {}) {
  const locale = store.locale;
  const activeId = query.id || null;
  let initialObs = {};

  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  const renderStartView = () => {
    root.innerHTML = "";
    root.appendChild(
      el("div", { class: "space-y-2" }, [
        el("span", { class: "badge badge-bronze" }, "MODE A · CONSULTATION"),
        el(
          "h1",
          { class: "wordmark text-3xl md:text-4xl" },
          t("consultation.title", locale),
        ),
        el(
          "p",
          { class: "text-sm text-[var(--text-2)] max-w-2xl" },
          t("consultation.subtitle", locale),
        ),
      ]),
    );

    root.appendChild(
      el(
        "a",
        { href: "#/app/technical", class: "btn btn-primary" },
        "Explore materials, technology and testing workspaces",
      ),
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
    const submitBtn = el("button", { type: "submit", class: "btn btn-primary" }, [
      el("i", { "data-lucide": "play", class: "w-4 h-4" }),
      t("consultation.startBtn", locale),
    ]);

    let startMode = "guided";
    const advSection = el("div", { class: "hidden space-y-2" }, [
      el(
        "div",
        { class: "text-xs font-mono uppercase tracking-wider text-[var(--text-3)]" },
        "Initial Observations (Optional — leave unset to let CLIPS ask)",
      ),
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
          return el(
            "div",
            {
              class:
                "flex items-center justify-between gap-2 p-2 border border-[var(--border)] rounded-sm bg-[var(--surface-2)] text-xs",
            },
            [el("div", { class: "min-w-0 font-medium" }, label(obs.key, locale)), sel],
          );
        }),
      ),
    ]);

    const modeTabs = el("div", {
      class:
        "inline-flex rounded border border-[var(--border)] bg-[var(--surface-2)] p-0.5",
    });
    const renderModeTabs = () => {
      modeTabs.innerHTML = "";
      [
        ["guided", label("guidedMode", locale)],
        ["advanced", label("advancedMode", locale)],
      ].forEach(([id, title]) => {
        const active = startMode === id;
        modeTabs.appendChild(
          el(
            "button",
            {
              type: "button",
              class: `px-3 py-1 rounded-sm text-xs font-medium transition ${active ? "bg-[var(--bronze)] text-[#101215]" : "text-[var(--text-2)]"}`,
              onclick: () => {
                startMode = id;
                advSection.classList.toggle("hidden", startMode === "guided");
                renderModeTabs();
              },
            },
            title,
          ),
        );
      });
    };
    renderModeTabs();

    const form = el(
      "form",
      {
        class: "card p-6 lg:col-span-8 space-y-4",
        onsubmit: async (e) => {
          e.preventDefault();
          errorSlot.innerHTML = "";
          submitBtn.disabled = true;
          try {
            const created = await apiClient.createConsultation({
              tool: toolSel.value,
              intended_use: useSel.value,
              scope: scopeSel.value,
              observations: startMode === "guided" ? {} : initialObs,
            });
            store.recordConsultSession(
              created.id,
              `${created.case.tool} (${created.case.scope ?? "normal"})`,
            );
            location.hash = `#/app/consultation?id=${encodeURIComponent(created.id)}`;
          } catch (err) {
            errorSlot.appendChild(
              renderError("Could not start consultation", formatApiError(err)),
            );
            submitBtn.disabled = false;
          }
        },
      },
      [
        el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
          el(
            "h2",
            { class: "font-display text-lg font-medium" },
            "Start New Consultation Session",
          ),
          modeTabs,
        ]),
        el("div", { class: "grid sm:grid-cols-3 gap-4" }, [
          el("div", {}, [
            el(
              "label",
              {
                for: "cTool",
                class:
                  "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1",
              },
              t("consultation.implement", locale),
            ),
            toolSel,
          ]),
          el("div", {}, [
            el(
              "label",
              {
                for: "cUse",
                class:
                  "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1",
              },
              t("consultation.intendedUse", locale),
            ),
            useSel,
          ]),
          el("div", {}, [
            el(
              "label",
              {
                for: "cScope",
                class:
                  "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1",
              },
              t("common.scope", locale),
            ),
            scopeSel,
          ]),
        ]),
        advSection,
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
            el(
              "div",
              {
                class:
                  "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)]",
              },
              "Recent Sessions",
            ),
            ...store.consultSessions.map((s) =>
              el(
                "a",
                {
                  href: `#/app/consultation?id=${encodeURIComponent(s.id)}`,
                  class:
                    "block p-2.5 rounded border border-[var(--border)] hover:border-[var(--bronze)] transition text-xs",
                },
                [
                  el("div", { class: "font-medium capitalize" }, s.label),
                  el(
                    "div",
                    { class: "font-mono text-[11px] text-[var(--text-3)] truncate" },
                    s.id,
                  ),
                ],
              ),
            ),
          ])
        : el(
            "p",
            { class: "text-xs text-[var(--text-3)]" },
            "No recent sessions stored in this browser.",
          ),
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
            el(
              "span",
              { class: "badge badge-blue mb-1" },
              "PHASE 2 · CATALOGUE CLASSIFIER",
            ),
            el(
              "h2",
              { class: "font-display text-base font-medium" },
              "Historical & Functional Profile Classification",
            ),
          ]),
          el(
            "span",
            { class: "font-mono text-xs text-[var(--text-3)]" },
            "POST /api/v1/classifications",
          ),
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
                const items = [
                  ...(res.hypotheses || []),
                  ...(res.questions || []),
                  ...(res.classifications || []),
                  ...(res.findings || []),
                  ...(res.recommendations || []),
                ];
                if (items.length === 0) {
                  clsResultSlot.appendChild(
                    renderEmpty("No classification rule matched", res.limitations),
                  );
                } else {
                  const sources = await apiClient.listAllSources().catch(() => []);
                  const index = Object.fromEntries(sources.map((s) => [s.id, s]));
                  const draw = (expert = false) => {
                    clsResultSlot.replaceChildren(
                      modeControl(expert, draw, locale),
                      ...items.map((f) => findingCard(f, index, expert, locale)),
                      renderNotice(
                        label("limitations", locale),
                        res.limitations,
                        "amber",
                      ),
                    );
                  };
                  draw();
                }
                clsResultSlot.appendChild(
                  renderNotice("Scope", res.limitations, "amber"),
                );
                refreshIcons(clsResultSlot);
              } catch (err) {
                clsResultSlot.appendChild(
                  renderError("Classification failed", formatApiError(err)),
                );
              }
            },
          },
          [
            el("div", {}, [
              el(
                "label",
                {
                  for: "clsTerm",
                  class: "block text-xs font-mono uppercase text-[var(--text-3)] mb-1",
                },
                "Term",
              ),
              termInput,
            ]),
            el("div", {}, [
              el(
                "label",
                {
                  for: "clsCrop",
                  class: "block text-xs font-mono uppercase text-[var(--text-3)] mb-1",
                },
                "Crop",
              ),
              cropSel,
            ]),
            el("div", {}, [
              el(
                "label",
                {
                  for: "clsSize",
                  class: "block text-xs font-mono uppercase text-[var(--text-3)] mb-1",
                },
                "Size",
              ),
              sizeSel,
            ]),
            el(
              "button",
              { type: "submit", class: "btn btn-primary !py-2 text-xs" },
              "Classify Profile",
            ),
          ],
        ),
        clsResultSlot,
      ]),
    );

    refreshIcons(root);
  };

  let expert = false;
  let activeTab = "overview";
  let currentCase;
  let sourceIndex = {};
  const renderActiveConsultation = (c) => {
    currentCase = c;
    store.recordConsultSession(c.id, c.case.tool);
    root.replaceChildren(
      activeConsultation(c, sourceIndex, {
        locale,
        expert,
        activeTab,
        onTabChange: (tab) => {
          activeTab = tab;
        },
        onUpdate: renderActiveConsultation,
        onMode: (value) => {
          expert = value;
          renderActiveConsultation(currentCase);
        },
      }),
    );
  };

  if (!activeId) {
    renderStartView();
    return;
  }

  root.appendChild(renderLoading("Evaluating consultation in CLIPS..."));
  try {
    const data = await apiClient.getConsultation(activeId);
    const sources = await apiClient.listAllSources().catch(() => []);
    sourceIndex = Object.fromEntries(sources.map((source) => [source.id, source]));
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
