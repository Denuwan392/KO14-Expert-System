import { store } from "@/app/store.js";
import { renderFindingCard } from "@/components/feedback/findingCard.js";
import {
  renderError,
  renderLoading,
  renderNotice,
} from "@/components/feedback/states.js";
import { toast } from "@/components/feedback/toast.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import {
  ACTION_CODES,
  CANDIDATE_CATEGORIES,
  OBSERVATION_KEYS,
  SCOPES,
  TOOLS,
} from "@/utils/domain.js";
import { el, stateBadgeClass } from "@/utils/dom.js";

function renderPipeline(acq) {
  const hasFindings = (acq.result?.findings || []).length > 0;
  const stages = [
    { label: "Statement", status: "done" },
    { label: "Clarification", status: hasFindings ? "active" : "done" },
    {
      label: "Structured",
      status: acq.candidate.confirmed && !hasFindings ? "done" : "active",
    },
    {
      label: "Candidate Rule",
      status: acq.status !== "draft" ? "done" : hasFindings ? "pending" : "active",
    },
    {
      label: "Review",
      status:
        acq.status === "submitted"
          ? "active"
          : acq.status === "approved"
            ? "done"
            : "pending",
    },
    { label: "Approved", status: acq.status === "approved" ? "done" : "pending" },
  ];

  return el("div", { class: "card p-4" }, [
    el(
      "div",
      { class: "flex items-center justify-between gap-2 overflow-x-auto" },
      stages.flatMap((s, i) => [
        el("div", { class: "flex items-center gap-2 shrink-0" }, [
          el(
            "div",
            {
              class: `w-7 h-7 rounded-sm flex items-center justify-center text-xs font-mono border ${
                s.status === "done"
                  ? "bg-[var(--emerald)] border-[var(--emerald)] text-[#101215]"
                  : s.status === "active"
                    ? "bg-[var(--bronze)] border-[var(--bronze)] text-[#101215]"
                    : "border-[var(--border)] text-[var(--text-3)]"
              }`,
            },
            s.status === "done" ? "✓" : String(i + 1),
          ),
          el(
            "span",
            {
              class: `text-xs font-mono uppercase tracking-wider ${
                s.status === "active" ? "text-[var(--bronze)]" : "text-[var(--text-3)]"
              }`,
            },
            s.label,
          ),
        ]),
        i < stages.length - 1
          ? el("div", {
              class: `w-6 h-px shrink-0 ${s.status === "done" ? "bg-[var(--emerald)]" : "bg-[var(--border)]"}`,
            })
          : null,
      ]),
    ),
  ]);
}

export async function renderAcquisitionPage(container, query = {}) {
  const locale = store.locale;
  const activeId = query.id || null;

  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  const renderStart = () => {
    root.innerHTML = "";
    root.appendChild(
      el("div", { class: "space-y-1.5" }, [
        el("span", { class: "badge badge-emerald" }, "MODE B · ACQUISITION"),
        el(
          "h1",
          { class: "wordmark text-3xl md:text-4xl" },
          t("acquisition.title", locale),
        ),
        el(
          "p",
          { class: "text-sm text-[var(--text-2)] max-w-2xl" },
          t("acquisition.subtitle", locale),
        ),
      ]),
    );
    root.appendChild(
      renderNotice(
        "Controlled Extension Policy",
        "Executable extensions require a source eligible for the selected use and knowledge version. Use synthetic-demo scope with DEMO-001 for classroom exercises. Eligibility does not establish independent expert validation.",
        "blue",
      ),
    );

    const stmtInput = el("textarea", {
      id: "acqStatement",
      class: "textarea",
      rows: "4",
      required: true,
      placeholder:
        "Enter knowledge statement (e.g. Synthetic example: request a material record for a worn mammoty...)",
    });
    const scopeSel = el(
      "select",
      { id: "acqScope", class: "select" },
      SCOPES.map((s) =>
        el("option", { value: s.value, selected: s.value === "synthetic-demo" }, s.label),
      ),
    );
    const errSlot = el("div");
    const btn = el(
      "button",
      { type: "submit", class: "btn btn-primary" },
      t("acquisition.analyzeBtn", locale),
    );

    const lookupInput = el("input", {
      type: "text",
      class: "input font-mono text-xs",
      placeholder: "Acquisition ID",
      "aria-label": "Acquisition ID",
    });

    const grid = el("div", { class: "grid lg:grid-cols-12 gap-6" }, [
      el(
        "form",
        {
          class: "card p-6 lg:col-span-8 space-y-4",
          onsubmit: async (e) => {
            e.preventDefault();
            if (!stmtInput.value.trim()) return;
            errSlot.innerHTML = "";
            btn.disabled = true;
            try {
              const created = await apiClient.startAcquisition({
                statement: stmtInput.value.trim(),
                scope: scopeSel.value,
              });
              store.recordAcqSession(
                created.id,
                `${created.status}: ${created.candidate.statement.slice(0, 36)}`,
              );
              location.hash = `#/app/acquisition?id=${encodeURIComponent(created.id)}`;
            } catch (err) {
              errSlot.appendChild(
                renderError("Could not start acquisition", formatApiError(err)),
              );
              btn.disabled = false;
            }
          },
        },
        [
          el(
            "h2",
            { class: "font-display text-lg font-medium" },
            "Start Acquisition Session",
          ),
          el("div", {}, [
            el(
              "label",
              {
                for: "acqStatement",
                class:
                  "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1",
              },
              "Knowledge Statement",
            ),
            stmtInput,
          ]),
          el("div", {}, [
            el(
              "label",
              {
                for: "acqScope",
                class:
                  "block text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-1",
              },
              t("common.scope", locale),
            ),
            scopeSel,
          ]),
          errSlot,
          el("div", { class: "flex justify-end" }, btn),
        ],
      ),
      el("div", { class: "card p-5 lg:col-span-4 space-y-4" }, [
        el("h2", { class: "font-display text-base font-medium" }, "Resume Draft"),
        el(
          "form",
          {
            class: "flex gap-2",
            onsubmit: (e) => {
              e.preventDefault();
              if (lookupInput.value.trim()) {
                location.hash = `#/app/acquisition?id=${encodeURIComponent(lookupInput.value.trim())}`;
              }
            },
          },
          [
            lookupInput,
            el(
              "button",
              { type: "submit", class: "btn !py-1.5 text-xs shrink-0" },
              "Load",
            ),
          ],
        ),
        store.acqSessions.length > 0
          ? el(
              "div",
              { class: "space-y-2" },
              store.acqSessions.map((s) =>
                el(
                  "a",
                  {
                    href: `#/app/acquisition?id=${encodeURIComponent(s.id)}`,
                    class:
                      "block p-2.5 rounded border border-[var(--border)] hover:border-[var(--bronze)] text-xs",
                  },
                  [
                    el("div", { class: "font-medium truncate" }, s.label),
                    el(
                      "div",
                      { class: "font-mono text-[11px] text-[var(--text-3)] truncate" },
                      s.id,
                    ),
                  ],
                ),
              ),
            )
          : null,
      ]),
    ]);
    root.appendChild(grid);
    refreshIcons(root);
  };

  const renderActive = (acq) => {
    root.innerHTML = "";
    store.recordAcqSession(
      acq.id,
      `${acq.status}: ${acq.candidate.statement.slice(0, 36)}`,
    );

    const draft = {
      ...acq.candidate,
      conditions: { ...(acq.candidate.conditions || {}) },
      unless: { ...(acq.candidate.unless || {}) },
    };

    root.appendChild(
      el("div", { class: "flex flex-wrap items-start justify-between gap-4" }, [
        el("div", { class: "space-y-1.5" }, [
          el("div", { class: "flex flex-wrap items-center gap-2" }, [
            el("span", { class: "badge badge-emerald" }, "MODE B · ACQUISITION"),
            el("span", { class: `badge ${stateBadgeClass(acq.status)}` }, acq.status),
            el(
              "span",
              { class: `badge ${draft.scope === "synthetic-demo" ? "badge-amber" : ""}` },
              draft.scope || "normal",
            ),
          ]),
          el("h1", { class: "wordmark text-3xl" }, t("acquisition.title", locale)),
          el(
            "div",
            { class: "font-mono text-xs text-[var(--text-3)]" },
            `Draft ${acq.id} · Revisions: ${acq.history.length}`,
          ),
        ]),
        el("a", { href: "#/app/acquisition", class: "btn btn-ghost !py-1.5 text-xs" }, [
          el("i", { "data-lucide": "rotate-ccw", class: "w-3.5 h-3.5" }),
          "New Acquisition",
        ]),
      ]),
    );

    root.appendChild(renderPipeline(acq));

    const errSlot = el("div");
    root.appendChild(errSlot);

    if (acq.status === "submitted") {
      root.appendChild(
        renderNotice(
          "Submitted for Review",
          "This candidate is in the review queue. Approve or reject it in Knowledge Review.",
          "emerald",
        ),
      );
    }

    const stmtField = el("textarea", {
      class: "textarea",
      rows: "3",
      value: draft.statement,
      oninput: (e) => {
        draft.statement = e.target.value;
      },
    });
    const srcField = el("input", {
      class: "input font-mono text-xs",
      value: draft.source_id || "",
      placeholder: "DEMO-001, SCI-002, SCI-003",
      oninput: (e) => {
        draft.source_id = e.target.value;
      },
    });
    const secField = el("input", {
      class: "input text-xs",
      value: draft.section || "",
      placeholder: "Section or passage",
      oninput: (e) => {
        draft.section = e.target.value;
      },
    });
    const toolSel = el(
      "select",
      {
        class: "select text-xs",
        onchange: (e) => {
          draft.tool = e.target.value || null;
        },
      },
      [
        el("option", { value: "" }, "Select tool..."),
        ...TOOLS.map((item) =>
          el(
            "option",
            { value: item.value, selected: draft.tool === item.value },
            item.value,
          ),
        ),
      ],
    );
    const scopeSel = el(
      "select",
      {
        class: "select text-xs",
        onchange: (e) => {
          draft.scope = e.target.value;
        },
      },
      SCOPES.map((s) =>
        el(
          "option",
          { value: s.value, selected: (draft.scope || "normal") === s.value },
          s.value,
        ),
      ),
    );
    const concSel = el("select", {
      class: "select text-xs",
      onchange: (e) => {
        draft.conclusion = e.target.value || null;
      },
    });
    const populateConclusions = () => {
      const cat = draft.category || "evidence_request";
      concSel.innerHTML = "";
      concSel.appendChild(el("option", { value: "" }, "Select action..."));
      ACTION_CODES.filter((a) => a.category === cat).forEach((a) => {
        concSel.appendChild(
          el(
            "option",
            { value: a.value, selected: draft.conclusion === a.value },
            a.label,
          ),
        );
      });
    };
    populateConclusions();

    const catSel = el(
      "select",
      {
        class: "select text-xs",
        onchange: (e) => {
          draft.category = e.target.value;
          const allowed = new Set(
            ACTION_CODES.filter((a) => a.category === draft.category).map((a) => a.value),
          );
          if (draft.conclusion && !allowed.has(draft.conclusion)) {
            draft.conclusion = null;
          }
          populateConclusions();
        },
      },
      CANDIDATE_CATEGORIES.map((c) =>
        el(
          "option",
          {
            value: c.value,
            selected: (draft.category || "evidence_request") === c.value,
          },
          c.label,
        ),
      ),
    );
    const termField = el("input", {
      class: "input text-xs",
      value: draft.terminology || "",
      oninput: (e) => {
        draft.terminology = e.target.value;
      },
    });
    const altField = el("input", {
      class: "input text-xs",
      value: draft.alternatives || "",
      oninput: (e) => {
        draft.alternatives = e.target.value;
      },
    });
    const diffField = el("input", {
      class: "input text-xs",
      value: draft.differentiation || "",
      oninput: (e) => {
        draft.differentiation = e.target.value;
      },
    });
    const excField = el("input", {
      class: "input text-xs",
      value: draft.exceptions || "",
      oninput: (e) => {
        draft.exceptions = e.target.value;
      },
    });
    const confirmBox = el("input", {
      type: "checkbox",
      checked: Boolean(draft.confirmed),
      onchange: (e) => {
        draft.confirmed = e.target.checked;
      },
    });
    for (const [control, name] of [
      [stmtField, "Statement"],
      [srcField, "Source ID"],
      [secField, "Section"],
      [toolSel, "Tool"],
      [scopeSel, "Scope"],
      [concSel, "Conclusion Action"],
      [catSel, "Template Category"],
      [termField, "Terminology"],
      [altField, "Alternatives"],
      [diffField, "Differentiation"],
      [excField, "Exceptions (Narrative)"],
    ])
      control.setAttribute("aria-label", name);

    let technicalParseError = false;
    const cleanPayload = () => {
      if (technicalParseError)
        throw new Error("Correct the technical predicate JSON before saving.");
      return {
        technical_task: draft.technical_task || null,
        technical_conditions: draft.technical_conditions || {},
        domain_module: draft.domain_module || "legacy",
        technical_evidence: draft.technical_evidence || {},
        category: draft.category || "evidence_request",
        statement: draft.statement,
        scope: draft.scope || "normal",
        tool: draft.tool || null,
        conditions: draft.conditions || {},
        unless: draft.unless || {},
        conclusion: draft.conclusion || null,
        source_id: draft.source_id?.trim() || null,
        section: draft.section?.trim() || null,
        terminology: draft.terminology?.trim() || null,
        alternatives: draft.alternatives?.trim() || null,
        differentiation: draft.differentiation?.trim() || null,
        exceptions: draft.exceptions?.trim() || null,
        confidence: draft.confidence || "qualitative",
        confirmed: Boolean(draft.confirmed),
      };
    };

    // 3-Column Studio
    const grid = el("div", { class: "grid lg:grid-cols-12 gap-6" });

    // LEFT: Statement & Provenance
    grid.appendChild(
      el("div", { class: "lg:col-span-4 card p-5 space-y-3 text-xs" }, [
        el(
          "div",
          { class: "font-mono uppercase tracking-wider text-[var(--text-3)]" },
          "Original Statement & Source",
        ),
        el("label", { class: "block" }, [
          el("span", {}, "Knowledge module"),
          el(
            "select",
            {
              class: "select",
              onchange: (event) => {
                draft.domain_module = event.target.value;
              },
            },
            [
              "legacy",
              "materials",
              "indigenous",
              "thermal",
              "testing",
              "surface",
              "failure",
            ].map((value) =>
              el(
                "option",
                { value, selected: (draft.domain_module || "legacy") === value },
                value === "legacy" ? "Shared implement knowledge" : value,
              ),
            ),
          ),
        ]),
        el("details", {}, [
          el("summary", {}, "Technical evidence for review"),
          el("label", { class: "block" }, [
            el("span", {}, "Executable technical task"),
            el(
              "select",
              {
                class: "select",
                onchange: (event) => {
                  draft.technical_task = event.target.value || null;
                },
              },
              [
                "",
                "materials",
                "indigenous",
                "thermal",
                "testing",
                "quality",
                "surface",
                "failure",
              ].map((value) =>
                el(
                  "option",
                  { value, selected: (draft.technical_task || "") === value },
                  value || "Implement observation predicates",
                ),
              ),
            ),
          ]),
          el("label", { class: "block" }, [
            el("span", {}, "Technical predicates JSON (keep legacy conditions empty)"),
            el("textarea", {
              class: "textarea",
              value: JSON.stringify(draft.technical_conditions || {}),
              onchange: (event) => {
                try {
                  draft.technical_conditions = JSON.parse(event.target.value);
                  technicalParseError = false;
                  event.target.setCustomValidity("");
                } catch {
                  technicalParseError = true;
                  event.target.setCustomValidity(
                    "Enter a JSON object of supported observation keys and yes/no values.",
                  );
                  event.target.reportValidity();
                }
              },
            }),
          ]),

          ...[
            "material_identity",
            "property",
            "method",
            "unit",
            "specification",
            "period",
            "locality",
            "claim_evidence",
          ].map((key) =>
            el("label", { class: "block" }, [
              el("span", {}, key.replaceAll("_", " ")),
              el("input", {
                class: "input",
                value: draft.technical_evidence?.[key] || "",
                oninput: (event) => {
                  draft.technical_evidence = { ...draft.technical_evidence };
                  if (event.target.value.trim())
                    draft.technical_evidence[key] = event.target.value;
                  else delete draft.technical_evidence[key];
                },
              }),
            ]),
          ),
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Statement"),
          stmtField,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Source ID"),
          srcField,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Section"),
          secField,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Template Category"),
          catSel,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Tool"),
          toolSel,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Scope"),
          scopeSel,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Conclusion Action"),
          concSel,
        ]),
      ]),
    );

    // CENTER: Structured Editor & Predicates
    grid.appendChild(
      el("div", { class: "lg:col-span-4 card p-5 space-y-3 text-xs" }, [
        el(
          "div",
          { class: "font-mono uppercase tracking-wider text-[var(--text-3)]" },
          "Structured Knowledge Editor",
        ),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Terminology"),
          termField,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Alternatives"),
          altField,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Differentiation"),
          diffField,
        ]),
        el("div", {}, [
          el("label", { class: "block mb-1 font-medium" }, "Exceptions (Narrative)"),
          excField,
        ]),
        el("div", { class: "font-medium pt-1" }, "Conditions & Unless Predicates"),
        el(
          "div",
          {
            class:
              "max-h-44 overflow-y-auto border border-[var(--border)] rounded p-2 space-y-1.5",
          },
          OBSERVATION_KEYS.map((obs) => {
            const condSel = el(
              "select",
              {
                class: "select !w-auto !py-0.5 !px-1.5 text-[11px]",
                "aria-label": `Condition ${obs.key}`,
              },
              [
                el("option", { value: "" }, "Cond: —"),
                el(
                  "option",
                  { value: "yes", selected: draft.conditions[obs.key] === "yes" },
                  "Cond: yes",
                ),
                el(
                  "option",
                  { value: "no", selected: draft.conditions[obs.key] === "no" },
                  "Cond: no",
                ),
              ],
            );
            const unlSel = el(
              "select",
              {
                class: "select !w-auto !py-0.5 !px-1.5 text-[11px]",
                "aria-label": `Exception ${obs.key}`,
              },
              [
                el("option", { value: "" }, "Unless: —"),
                el(
                  "option",
                  { value: "yes", selected: draft.unless[obs.key] === "yes" },
                  "Unless: yes",
                ),
                el(
                  "option",
                  { value: "no", selected: draft.unless[obs.key] === "no" },
                  "Unless: no",
                ),
              ],
            );
            condSel.addEventListener("change", () => {
              if (!condSel.value) delete draft.conditions[obs.key];
              else {
                draft.conditions[obs.key] = condSel.value;
                delete draft.unless[obs.key];
                unlSel.value = "";
              }
            });
            unlSel.addEventListener("change", () => {
              if (!unlSel.value) delete draft.unless[obs.key];
              else {
                draft.unless[obs.key] = unlSel.value;
                delete draft.conditions[obs.key];
                condSel.value = "";
              }
            });
            return el(
              "div",
              { class: "flex items-center justify-between gap-2 text-[11px]" },
              [
                el("span", { class: "font-mono" }, obs.key),
                el("div", { class: "flex gap-1.5" }, [condSel, unlSel]),
              ],
            );
          }),
        ),
        el("label", { class: "flex items-center gap-2 pt-1 cursor-pointer" }, [
          confirmBox,
          el("span", {}, "Confirm structured interpretation reflects cited source."),
        ]),
        el("div", { class: "flex flex-wrap gap-2 pt-2" }, [
          el(
            "button",
            {
              type: "button",
              class: "btn !py-1.5 text-xs flex-1",
              disabled: acq.status !== "draft",
              onclick: async () => {
                errSlot.innerHTML = "";
                try {
                  const updated = await apiClient.updateAcquisitionDraft(
                    acq.id,
                    cleanPayload(),
                  );
                  toast("Draft saved & evaluated in CLIPS", "success");
                  renderActive(updated);
                } catch (err) {
                  errSlot.appendChild(renderError("Save failed", formatApiError(err)));
                }
              },
            },
            t("acquisition.saveDraft", locale),
          ),
          el(
            "button",
            {
              type: "button",
              class: "btn btn-primary !py-1.5 text-xs flex-1",
              disabled: acq.status !== "draft",
              onclick: async () => {
                errSlot.innerHTML = "";
                try {
                  const submitted = await apiClient.submitAcquisition(acq.id);
                  toast("Candidate submitted for review", "success");
                  renderActive(submitted);
                } catch (err) {
                  errSlot.appendChild(renderError("Submit failed", formatApiError(err)));
                }
              },
            },
            t("acquisition.submitReview", locale),
          ),
        ]),
      ]),
    );

    // RIGHT: Findings & JSON Preview
    grid.appendChild(
      el("div", { class: "lg:col-span-4 space-y-4" }, [
        el("div", { class: "card p-5 space-y-3" }, [
          el(
            "div",
            { class: "font-mono text-xs uppercase tracking-wider text-[var(--text-3)]" },
            `Backend Findings (${(acq.result.findings || []).length})`,
          ),
          (acq.result.findings || []).length === 0
            ? el(
                "div",
                { class: "flex items-center gap-2 text-xs text-[var(--emerald)]" },
                [
                  el("i", { "data-lucide": "check-circle-2", class: "w-4 h-4" }),
                  "No completeness or validation issues detected.",
                ],
              )
            : el(
                "div",
                { class: "space-y-2" },
                acq.result.findings.map((f) => renderFindingCard(f)),
              ),
        ]),
        el("div", { class: "card p-5 space-y-2" }, [
          el(
            "div",
            { class: "font-mono text-xs uppercase tracking-wider text-[var(--text-3)]" },
            "Candidate JSON",
          ),
          el(
            "pre",
            { class: "code max-h-60 text-[11px]" },
            JSON.stringify(acq.candidate, null, 2),
          ),
        ]),
      ]),
    );

    root.appendChild(grid);
    refreshIcons(root);
  };

  if (!activeId) {
    renderStart();
    return;
  }

  root.appendChild(renderLoading("Loading acquisition session..."));
  try {
    const data = await apiClient.getAcquisition(activeId);
    renderActive(data);
  } catch (err) {
    root.innerHTML = "";
    root.appendChild(
      renderError("Could not load acquisition", formatApiError(err), () =>
        renderAcquisitionPage(container, query),
      ),
    );
  }
}
