import { refreshIcons } from "@/components/layout/icons.js";
import { label, downloadText } from "@/utils/assessment.js";
import { el } from "@/utils/dom.js";
import { apiClient } from "@/services/apiClient.js";
import {
  findingCard,
  modeControl,
  technical,
  printAssessment,
} from "@/components/consultation/assessment.js";
import { getLocale } from "@/i18n/index.js";
export async function renderTechnicalPage(container) {
  const base = "/api/v1/technical";
  const request = async (path, body) => {
    const response = await fetch(
      base + path,
      body
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        : {},
    );
    const data = await response.json();
    if (!response.ok) throw Error(JSON.stringify(data.detail));
    return data;
  };
  container.replaceChildren(el("p", {}, "Loading technical workspaces…"));
  try {
    const catalog = await request("/tasks");
    const sources = Object.fromEntries(
      (await apiClient.listAllSources()).map((s) => [s.id, s]),
    );
    const savedId = new URLSearchParams(location.hash.split("?")[1] || "").get("id");
    let row = savedId
        ? await request("/consultations/" + encodeURIComponent(savedId))
        : null,
      expert = false,
      tab = "findings";
    let selectedTask = null,
      advanced = false;
    const si = getLocale() === "si";
    const text = (en, sinhala) => (si ? sinhala : en);
    const domainTitles = {
      materials: "Material Identification and Selection",
      indigenous: "Indigenous Blacksmithing Technology",
      thermal: "Heat-Treatment Science",
      testing: "Metallurgical Testing and Quality Assessment",
      surface: "Surface Engineering and Maintenance",
      failure: "Manufacturing Failure Analysis",
    };
    const purpose = {
      materials: "Interpret material identity, composition and documented requirements.",
      indigenous: "Explore documented workshop terms and historical technology.",
      thermal: "Interpret existing treatment records and microstructure.",
      testing: "Understand test results and compare documented requirements.",
      surface: "Differentiate surface deterioration and maintenance evidence.",
      failure: "Distinguish reported symptoms from unresolved causes.",
    };
    const sinhalaPurpose = {
      materials: "ලේඛනගත ද්‍රව්‍ය හඳුනාගැනීම සහ සංයුතිය විමර්ශනය කරන්න.",
      indigenous: "ලේඛනගත වැඩමුළු පද සහ ඓතිහාසික තාක්ෂණය සොයන්න.",
      thermal: "පවතින තාප පිරියම් වාර්තා සහ Microstructure සාක්ෂි විමර්ශනය කරන්න.",
      testing: "පරීක්ෂණ ප්‍රතිඵල ලේඛනගත අවශ්‍යතා සමඟ සසඳන්න.",
      surface: "මතුපිට පිරිහීම සහ නඩත්තු සාක්ෂි විමර්ශනය කරන්න.",
      failure: "වාර්තා කළ ලක්ෂණ සහ තවමත් නොවිසඳුණු හේතු වෙන්කර හඳුනාගන්න.",
    };
    const draw = () => {
      if (row)
        history.replaceState(
          null,
          "",
          "#/app/technical?id=" + encodeURIComponent(row.id),
        );
      else history.replaceState(null, "", "#/app/technical");
      const root = el("div", { class: "space-y-6" });
      container.replaceChildren(root);
      root.append(
        el(
          "h1",
          { class: "wordmark text-3xl" },
          text("Expert Consultation", "විශේෂඥ උපදේශනය"),
        ),
        el(
          "p",
          { class: "text-sm text-[var(--text-2)]" },
          text(
            row
              ? "Interpret reported evidence within the selected investigation goal."
              : "Choose a domain, then define your investigation goal.",
            "දැනුම් ක්ෂේත්‍රයක් තෝරා විමර්ශන අරමුණ සකසන්න.",
          ),
        ),
      );
      if (!row) {
        if (selectedTask) {
          const item = catalog.tasks[selectedTask];
          const objective = el(
            "select",
            { class: "select", "aria-label": "Investigation objective" },
            [
              el(
                "option",
                { value: selectedTask },
                si ? item.sinhala : domainTitles[selectedTask] || item.title,
              ),
              selectedTask === "testing"
                ? el("option", { value: "quality" }, "Compare a documented requirement")
                : null,
            ],
          );
          const initial = el(
            "select",
            { class: "select", "aria-label": "Initial evidence" },
            ["unset", "yes", "no", "unknown"].map((v) => el("option", { value: v }, v)),
          );
          const firstKey = {
            materials: "documentation",
            indigenous: "published_source",
            thermal: "microstructure",
            testing: "hardness",
            surface: "corrosion",
            failure: "crack",
          }[selectedTask];
          root.append(
            el("section", { class: "card p-5 space-y-4 max-w-3xl" }, [
              el(
                "h2",
                { class: "text-xl" },
                si ? item.sinhala : domainTitles[selectedTask] || item.title,
              ),
              el("label", {}, [
                el("span", {}, text("Investigation objective", "විමර්ශන අරමුණ")),
                objective,
              ]),
              el(
                "div",
                { class: "flex gap-2" },
                ["Guided", "Advanced"].map((mode) =>
                  el(
                    "button",
                    {
                      class: "btn",
                      type: "button",
                      "aria-pressed": String(advanced === (mode === "Advanced")),
                      onclick: () => {
                        advanced = mode === "Advanced";
                        draw();
                      },
                    },
                    mode,
                  ),
                ),
              ),
              el("label", {}, [el("span", {}, catalog.fields[firstKey]), initial]),
              el(
                "p",
                { class: "text-sm" },
                "Provide an initial report if available. Additional evidence is selected by the Expert System.",
              ),
              el(
                "button",
                {
                  class: "btn btn-primary",
                  onclick: async () => {
                    try {
                      row = await request("/consultations", {
                        task: objective.value,
                        observations:
                          initial.value === "unset" || objective.value !== selectedTask
                            ? {}
                            : { [firstKey]: initial.value },
                      });
                      draw();
                    } catch (error) {
                      root.append(el("p", { role: "alert" }, error.message));
                    }
                  },
                },
                text("Start investigation", "විමර්ශනය අරඹන්න"),
              ),
              ["surface", "failure"].includes(selectedTask)
                ? el(
                    "a",
                    { class: "btn", href: "#/app/consultation?domain=" + selectedTask },
                    "Assess an existing implement",
                  )
                : null,

              el("details", {}, [
                el("summary", {}, "Documented knowledge"),
                ...item.records.map((record) =>
                  el("p", {}, [
                    record.conclusion,
                    " ",
                    el(
                      "a",
                      {
                        href: "#/app/sources?id=" + record.source_id,
                        class: "assessment-source",
                      },
                      sources[record.source_id]?.title || record.source_id,
                    ),
                  ]),
                ),
              ]),
              el(
                "button",
                {
                  class: "btn",
                  onclick: () => {
                    selectedTask = null;
                    draw();
                  },
                },
                "Back to domains",
              ),
            ]),
          );
          if (selectedTask === "indigenous") {
            const term = el("input", {
              class: "input",
              required: true,
              "aria-label": "Historical term",
              placeholder: "de-keti",
            });
            const crop = el(
              "select",
              { class: "select", "aria-label": "Crop" },
              ["unknown", "kurakkan", "other"].map((v) => el("option", { value: v }, v)),
            );
            const size = el(
              "select",
              { class: "select", "aria-label": "Relative size" },
              ["unknown", "smaller", "other"].map((v) => el("option", { value: v }, v)),
            );
            const output = el("div", { class: "space-y-3" });
            root.append(
              el("details", { class: "card p-5" }, [
                el("summary", {}, "Historical classification"),
                el(
                  "form",
                  {
                    class: "space-y-3",
                    onsubmit: async (event) => {
                      event.preventDefault();
                      try {
                        const result = await apiClient.classifyProfile({
                          term: term.value,
                          crop: crop.value,
                          size: size.value,
                        });
                        output.replaceChildren(
                          ...[
                            ...result.hypotheses,
                            ...result.classifications,
                            ...result.recommendations,
                            ...result.questions,
                          ].map((f) => findingCard(f, sources, expert)),
                          technical(result, expert),
                        );
                      } catch (error) {
                        output.replaceChildren(el("p", { role: "alert" }, error.message));
                      }
                    },
                  },
                  [
                    term,
                    crop,
                    size,
                    el(
                      "button",
                      { class: "btn", type: "submit" },
                      "Classify historical term",
                    ),
                  ],
                ),
                output,
              ]),
            );
          }
          return;
        }
        const grid = el("div", { class: "domain-grid" });
        Object.entries(catalog.tasks)
          .filter(([key]) => key !== "quality")
          .forEach(([task, item], index) => {
            grid.append(
              el("section", { class: "card domain-card" }, [
                el(
                  "div",
                  {
                    class:
                      "flex items-center gap-2 font-mono text-xs text-[var(--bronze)]",
                  },
                  [
                    el("i", {
                      "data-lucide": [
                        "database",
                        "mountain",
                        "flame",
                        "flask-conical",
                        "activity",
                        "search",
                      ][index],
                      class: "w-4 h-4",
                    }),
                    "KB" + (index + 1),
                  ],
                ),
                el(
                  "h2",
                  { class: "text-lg font-display" },
                  si ? item.sinhala : domainTitles[task] || item.title,
                ),
                el(
                  "p",
                  { class: "text-sm text-[var(--text-2)]" },
                  si ? sinhalaPurpose[task] : purpose[task],
                ),
                el(
                  "button",
                  {
                    class: "btn btn-primary",
                    onclick: () => {
                      selectedTask = task;
                      draw();
                    },
                  },
                  text("Investigate", "විමර්ශනය කරන්න"),
                ),
              ]),
            );
          });
        root.append(grid);
        refreshIcons(root);
        return;
      }
      const item = catalog.tasks[row.request.task],
        r = row.result;
      if (row.request.scope === "synthetic-demo")
        root.append(
          el(
            "p",
            { class: "badge badge-amber" },
            text(
              "Synthetic demonstration · classroom data",
              "කෘත්‍රිම ආදර්ශනය · අධ්‍යයන දත්ත",
            ),
          ),
        );
      root.append(
        el("h2", { class: "text-xl" }, item.title),
        modeControl(expert, (v) => {
          expert = v;
          draw();
        }),
      );
      let appendix = false;
      root.append(
        el("div", { class: "no-print flex flex-wrap items-center gap-2 text-xs" }, [
          el(
            "button",
            {
              class: "btn",
              onclick: () =>
                downloadText(
                  JSON.stringify(row, null, 2),
                  `ko14-investigation-${row.id}.json`,
                  "application/json",
                ),
            },
            "Export JSON",
          ),
          el(
            "button",
            {
              class: "btn",
              onclick: () =>
                printAssessment(
                  {
                    ...row,
                    case: { observations: row.request.observations },
                    result: row.result,
                  },
                  sources,
                  appendix,
                ),
            },
            label("print"),
          ),
          el("label", { class: "flex items-center gap-2" }, [
            el("input", {
              type: "checkbox",
              onchange: (e) => {
                appendix = e.target.checked;
              },
            }),
            label("appendix"),
          ]),
        ]),
      );
      let updating = false;
      const update = async (key, value) => {
        if (updating) return;
        updating = true;
        root.querySelectorAll("button,select").forEach((node) => {
          node.disabled = true;
        });
        try {
          row = await request("/consultations/" + row.id + "/answers", {
            ...row.request,
            observations: { ...row.request.observations, [key]: value },
          });
          draw();
        } catch (e) {
          container.prepend(el("p", { role: "alert" }, e.message));
        } finally {
          updating = false;
          root.querySelectorAll("button,select").forEach((node) => {
            node.disabled = false;
          });
        }
      };
      const left = el("section", { class: "card p-4 space-y-3 order-2 xl:order-1" }, [
        el("h3", {}, text("Current evidence", "පවතින සාක්ෂි")),
        ...(advanced ? item.fields : Object.keys(row.request.observations)).map((key) =>
          el("label", { class: "block text-sm space-y-1" }, [
            el("span", {}, catalog.fields[key]),
            el(
              "select",
              {
                class: "select",
                "aria-label": catalog.fields[key],
                onchange: (e) => update(key, e.target.value),
              },
              ["unset", "yes", "no", "unknown", "conflicting"].map((value) =>
                el(
                  "option",
                  {
                    value,
                    selected: (row.request.observations[key] || "unset") === value,
                    disabled: value === "unset",
                  },
                  label(value),
                ),
              ),
            ),
          ]),
        ),
        el("p", {}, r.limitations),
      ]);
      if (row.request.task === "indigenous") {
        left.append(
          el("label", { class: "block text-sm" }, [
            el("span", {}, "Published glossary term"),
            el(
              "select",
              {
                class: "select",
                onchange: async (event) => {
                  row = await request("/consultations/" + row.id + "/answers", {
                    ...row.request,
                    term: event.target.value,
                  });
                  draw();
                },
              },
              ["unknown", "yakede", "yamanno", "pana povanawa", "thalimana"].map(
                (value) =>
                  el("option", { value, selected: row.request.term === value }, value),
              ),
            ),
          ]),
        );
      }
      const measurementForm = el("form", { class: "space-y-3" });
      const inputs = {};
      for (const [key, title, options] of [
        [
          "parameter",
          "Measured property",
          ["hardness", "tensile_strength", "impact_energy", "Ra", "Rq", "carbon"],
        ],
        [
          "method",
          "Test method",
          [
            "Rockwell",
            "Vickers",
            "Brinell",
            "tensile",
            "impact",
            "profilometry",
            "chemical",
          ],
        ],
        [
          "unit",
          "Measurement unit",
          ["HRC", "HRBW", "HV", "HBW", "MPa", "J", "um", "mass_percent"],
        ],
        ["value", "Reported value"],
        ["uncertainty", "Reported uncertainty"],
        ["conditions", "Measurement conditions"],
        ["report_id", "Laboratory report identifier"],
        ["specification_id", "Applicable specification identifier"],
        ["lower", "Requirement lower bound"],
        ["upper", "Requirement upper bound"],
      ]) {
        const numeric = ["value", "uncertainty", "lower", "upper"].includes(key);
        const input = options
          ? el(
              "select",
              { class: "select" },
              options.map((v) => el("option", { value: v }, v)),
            )
          : el("input", {
              class: "input",
              required: true,
              type: numeric ? "number" : "text",
              step: numeric ? "any" : null,
            });
        input.value =
          row.request.measurement?.[key] ??
          row.request.requirement?.[key] ??
          (options ? options[0] : "");
        inputs[key] = input;
        measurementForm.append(
          el("label", { class: "block text-sm" }, [el("span", {}, title), input]),
        );
      }
      measurementForm.append(
        el("button", { type: "submit", class: "btn" }, "Interpret recorded measurement"),
      );
      const measurementError = el("p", { role: "alert" });
      measurementForm.append(measurementError);
      measurementForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const values = Object.fromEntries(
          Object.entries(inputs).map(([key, input]) => [
            key,
            ["value", "uncertainty", "lower", "upper"].includes(key)
              ? Number(input.value)
              : input.value,
          ]),
        );
        const { lower, upper, specification_id, ...measurement } = values;
        try {
          row = await request("/consultations/" + row.id + "/answers", {
            ...row.request,
            measurement,
            requirement: { ...measurement, lower, upper, specification_id },
          });
          draw();
        } catch (error) {
          measurementError.textContent = error.message;
        }
      });
      if (
        ["testing", "quality", "surface", "materials", "thermal"].includes(
          row.request.task,
        )
      ) {
        left.append(
          el("details", { class: "space-y-3" }, [
            el("summary", {}, "Advanced: existing laboratory result and requirement"),
            measurementForm,
          ]),
        );
      }
      left.append(
        el(
          "button",
          {
            class: "btn",
            onclick: () => {
              advanced = !advanced;
              draw();
            },
          },
          advanced ? "Use guided mode" : "Revise evidence / Advanced",
        ),
      );
      const q = r.questions[0];
      const center = el("section", { class: "card p-5 space-y-4 order-1 xl:order-2" }, [
        el(
          "h3",
          {},
          q
            ? text("Guided evidence question", "සාක්ෂි ප්‍රශ්නය")
            : text("Assessment status", "විමර්ශන තත්ත්වය"),
        ),
        el(
          "p",
          { class: "text-lg", "aria-live": "polite" },
          q?.text ||
            r.stopping_reason ||
            "The selected goal has reached its current evidence limit.",
        ),
        q
          ? el(
              "p",
              { class: "text-sm text-[var(--text-2)]" },
              q.evidence?.[1] ||
                "This evidence qualifies or distinguishes an interpretation within the selected goal.",
            )
          : null,
        q
          ? el(
              "div",
              { class: "flex flex-wrap gap-2" },
              ["yes", "no", "unknown", "conflicting"].map((value) =>
                el(
                  "button",
                  { class: "btn", onclick: () => update(q.code, value) },
                  label(value),
                ),
              ),
            )
          : null,
        el(
          "button",
          {
            class: "btn",
            onclick: async () => {
              try {
                row = await request("/consultations/" + row.id + "/answers", {
                  ...row.request,
                  observations: {
                    ...row.request.observations,
                    ...Object.fromEntries(
                      r.questions.map((question) => [question.code, "unknown"]),
                    ),
                  },
                });
                tab = "findings";
                draw();
              } catch (error) {
                container.prepend(el("p", { role: "alert" }, error.message));
              }
            },
          },
          "Finish with available evidence",
        ),
        el("h3", {}, "Assessment"),
        el(
          "div",
          { class: "flex flex-wrap gap-2", role: "tablist" },
          ["findings", "evidence", "sources", "trace"].map((name) =>
            el(
              "button",
              {
                class: "btn",
                role: "tab",
                "aria-selected": String(tab === name),
                onclick: () => {
                  tab = name;
                  draw();
                },
              },
              {
                findings: "Overview",
                evidence: "Observations & Evidence",
                sources: "Sources",
                trace: "Reasoning",
              }[name],
            ),
          ),
        ),
      ]);
      const panel = el("div", { class: "space-y-3", role: "tabpanel" });
      if (tab === "findings" && !q)
        panel.append(
          ...[...r.hypotheses, ...r.classifications, ...r.recommendations].map((f) =>
            findingCard(f, sources, expert),
          ),
        );
      if (tab === "evidence")
        panel.append(
          ...Object.entries(r.evidence_status || {}).map(([state, keys]) =>
            el(
              "p",
              {},
              label(state) + ": " + (keys.map((k) => label(k)).join(", ") || "None"),
            ),
          ),
        );
      if (tab === "evidence")
        panel.append(
          el("h4", {}, "Pending"),
          ...r.questions.map((f) => el("p", {}, f.text)),
          el("h4", {}, "Unavailable / deferred evidence"),
          el(
            "p",
            {},
            "Unknown reports remain unresolved. Unasked fields may depend on evidence not yet established.",
          ),
          ...r.deferred_questions.map((f) => el("p", {}, f.text)),
        );
      if (tab === "findings" && q)
        panel.append(
          el(
            "p",
            { class: "text-sm text-[var(--text-2)]" },
            "Evidence collection is active. Current interpretations and evidence requirements appear in the findings panel.",
          ),
        );
      if (tab === "trace")
        panel.append(
          technical(
            { version: row.version, release: row.release, trace: r.trace },
            expert,
          ),
        );
      if (tab === "sources")
        panel.append(
          ...[
            ...new Set(
              [...r.hypotheses, ...r.recommendations, ...r.classifications].map(
                (f) => f.source,
              ),
            ),
          ].map((id) =>
            el(
              "a",
              { class: "block assessment-source", href: "#/app/sources?id=" + id },
              sources[id]?.title || id,
            ),
          ),
        );
      if (tab === "findings" && !panel.children.length)
        panel.append(
          el(
            "p",
            {},
            "Current evidence is insufficient for a substantive interpretation. Review the outstanding evidence requirements.",
          ),
        );
      center.append(panel);
      const right = el("section", { class: "card p-4 space-y-3 order-3" }, [
        el("h3", {}, text("Investigation context", "විමර්ශන පසුබිම")),
        el("p", {}, "Knowledge v" + row.version),
        el(
          "a",
          { class: "btn", href: "#/app/inference?investigationId=" + row.id },
          "Open Inference Laboratory",
        ),
        ...r.hypotheses.map((f) => findingCard(f, sources, expert)),
        ...r.recommendations.slice(0, 2).map((f) => findingCard(f, sources, expert)),
        el(
          "p",
          {},
          "A possible mechanism remains a hypothesis until differentiating evidence is available.",
        ),
        el(
          "button",
          {
            class: "btn",
            onclick: () => {
              row = null;
              draw();
            },
          },
          "Choose another task",
        ),
      ]);
      root.append(
        el(
          "div",
          {
            class: "grid xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] gap-4",
          },
          [left, center, right],
        ),
      );
    };
    draw();
  } catch (e) {
    container.replaceChildren(el("p", { role: "alert" }, e.message));
  }
}
