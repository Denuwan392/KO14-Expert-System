import { store } from "@/app/store.js";
import {
  fieldLabel,
  localizedLimitations,
  localizedStoppingReason,
  questionHelp,
  questionText,
} from "@/i18n/bilingual.js";
import { formField, segmentedControl } from "@/components/forms/controls.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { label, downloadText, assessmentSummary } from "@/utils/assessment.js";
import { el } from "@/utils/dom.js";
import { request as apiRequest, apiClient } from "@/services/apiClient.js";
import {
  findingCard,
  modeControl,
  technical,
  printAssessment,
} from "@/components/consultation/assessment.js";
import { getLocale } from "@/i18n/index.js";
export async function renderConsultationPage(container) {
  const request = (path, body) =>
    apiRequest(path, body ? { method: "POST", body: JSON.stringify(body) } : {});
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
          "#/app/consultation?id=" + encodeURIComponent(row.id),
        );
      else history.replaceState(null, "", "#/app/consultation");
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
          const taskIndex = Object.keys(catalog.tasks)
            .filter((key) => key !== "quality")
            .indexOf(selectedTask);
          let selectedObjective = selectedTask;
          const objective =
            selectedTask === "testing"
              ? el(
                  "select",
                  {
                    class: "select max-w-md",
                    "aria-label": "Investigation objective",
                    onchange: (e) => {
                      selectedObjective = e.target.value;
                    },
                  },
                  [
                    el("option", { value: selectedTask }, si ? item.sinhala : item.title),
                    el("option", { value: "quality" }, "Compare a documented requirement"),
                  ],
                )
              : null;
          const initial = el(
            "select",
            { class: "select max-w-xs", "aria-label": "Initial evidence" },
            [
              ["unset", text("Not provided", "සපයා නැත")],
              ["yes", label("yes")],
              ["no", label("no")],
              ["unknown", label("unknown")],
            ].map(([v, textLabel]) => el("option", { value: v }, textLabel)),
          );
          const firstKey = {
            materials: "documentation",
            indigenous: "published_source",
            thermal: "microstructure",
            testing: "hardness",
            surface: "corrosion",
            failure: "crack",
          }[selectedTask];
          const term = el("input", {
            class: "input max-w-xs",
            "aria-label": "Published term",
            placeholder: "e.g. de-keti",
          });
          const setupError = el("p", { role: "alert", class: "text-xs text-[var(--red)]" });
          const mainCard = el("section", { class: "card p-6 space-y-5" }, [
            el("div", { class: "space-y-2" }, [
              el(
                "span",
                { class: "badge badge-bronze" },
                `KB${taskIndex >= 0 ? taskIndex + 1 : 1} · ${selectedTask}`,
              ),
              el("h2", { class: "font-display text-xl font-medium" }, si ? item.sinhala : item.title),
              el(
                "p",
                { class: "text-sm text-[var(--text-2)] leading-relaxed" },
                si ? sinhalaPurpose[selectedTask] : purpose[selectedTask],
              ),
            ]),
            objective
              ? formField(
                  text("Investigation objective", "විමර්ශන අරමුණ"),
                  objective,
                )
              : null,
            formField(
              text("Investigation mode", "විමර්ශන මාදිලිය"),
              segmentedControl({
                ariaLabel: "Investigation mode",
                value: advanced ? "Advanced" : "Guided",
                options: [
                  { value: "Guided", label: "Guided" },
                  { value: "Advanced", label: "Advanced" },
                ],
                onChange: (mode) => {
                  advanced = mode === "Advanced";
                  draw();
                },
              }),
              "Guided asks one discriminating question at a time; Advanced opens all domain inputs.",
            ),
            formField(
              fieldLabel(firstKey, catalog.fields[firstKey]),
              initial,
              text(
                "Provide an initial report if available. Additional evidence is selected by the Expert System.",
                "ඔබ සතුව මූලික තොරතුරක් ඇත්නම් ලබා දෙන්න. ඉතිරි ප්‍රශ්න පද්ධතිය මගින් තෝරා ගනී.",
              ),
            ),
            selectedTask === "indigenous"
              ? formField(
                  "Published term",
                  term,
                  "Optional published term, e.g. de-keti.",
                )
              : null,
            setupError,
            el("div", { class: "flex flex-wrap items-center gap-3 pt-1" }, [
              el(
                "button",
                {
                  type: "button",
                  class: "btn btn-primary",
                  onclick: async () => {
                    setupError.textContent = "";
                    try {
                      row = await request("/consultations", {
                        task: selectedObjective,
                        ...(selectedTask === "indigenous" && term.value.trim()
                          ? { term: term.value.trim() }
                          : {}),
                        observations:
                          initial.value === "unset" || selectedObjective !== selectedTask
                            ? {}
                            : { [firstKey]: initial.value },
                      });
                      draw();
                    } catch (error) {
                      setupError.textContent = error.message;
                    }
                  },
                },
                text("Start investigation", "විමර්ශනය අරඹන්න"),
              ),
              el(
                "button",
                {
                  type: "button",
                  class: "btn btn-ghost",
                  onclick: () => {
                    selectedTask = null;
                    draw();
                  },
                },
                text("Back to domains", "ක්ෂේත්‍ර වෙත ආපසු"),
              ),
            ]),
          ]);
          const contextCard = el("aside", { class: "card p-6 space-y-4" }, [
            el("h3", { class: "font-display text-base font-medium" }, text("Investigation scope & context", "විමර්ශන විෂය පථය හා පසුබිම")),
            el("div", { class: "space-y-1.5" }, [
              el("div", { class: "meta-text uppercase tracking-wider" }, text("Evidence fields in scope", "අදාළ සාක්ෂි ක්ෂේත්‍ර")),
              el(
                "div",
                { class: "flex flex-wrap gap-1.5" },
                (item.fields || []).map((fieldKey) =>
                  el("span", { class: "badge" }, catalog.fields[fieldKey] || fieldKey),
                ),
              ),
            ]),
            el("details", { class: "technical-details border-t border-[var(--border)] pt-3" }, [
              el("summary", {}, `${text("Documented knowledge", "ලේඛනගත දැනුම")} (${item.records.length})`),
              el(
                "div",
                { class: "space-y-2.5 pt-2" },
                item.records.map((record) =>
                  el("div", { class: "p-2.5 rounded bg-[var(--surface-2)] border border-[var(--border)] space-y-1 text-xs" }, [
                    el("p", { class: "text-[var(--text-2)] leading-relaxed" }, record.conclusion),
                    el(
                      "a",
                      {
                        href: "#/app/sources?id=" + record.source_id,
                        class: "assessment-source inline-block",
                      },
                      sources[record.source_id]?.title || record.source_id,
                    ),
                  ]),
                ),
              ),
            ]),
            el(
              "p",
              { class: "text-xs text-[var(--text-3)] border-t border-[var(--border)] pt-3 leading-relaxed" },
              "Finite curated question policy; source verification is not practitioner validation.",
            ),
          ]);
          root.append(el("div", { class: "setup-grid" }, [mainCard, contextCard]));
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
                  si ? item.sinhala : item.title,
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
      const card = (f) =>
        findingCard(f, sources, expert, undefined, {
          consultationId: row.id,
          version: row.version,
        });
      store.recordConsultSession(row.id, item.title);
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
      let appendix = false;
      root.append(
        el("div", { class: "card p-4 flex flex-wrap items-center justify-between gap-4" }, [
          el("h2", { class: "font-display text-xl font-medium" }, si ? item.sinhala : item.title),
          el("div", { class: "no-print flex flex-wrap items-center gap-3 text-xs" }, [
            modeControl(expert, (v) => {
              expert = v;
              draw();
            }),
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
              text("Export JSON", "JSON බාගන්න"),
            ),
            el(
              "button",
              {
                class: "btn",
                onclick: () =>
                  printAssessment(
                    {
                      ...row,
                      request: row.request,
                      result: row.result,
                    },
                    sources,
                    appendix,
                  ),
              },
              label("print"),
            ),
            el("label", { class: "flex items-center gap-2 text-xs text-[var(--text-2)] cursor-pointer" }, [
              el("input", {
                type: "checkbox",
                onchange: (e) => {
                  appendix = e.target.checked;
                },
              }),
              label("appendix"),
            ]),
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
            ...(key === "crop" || key === "size"
              ? { [key]: value }
              : { observations: { ...row.request.observations, [key]: value } }),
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
        el("h3", { class: "font-display text-base font-medium" }, text("Current evidence", "පවතින සාක්ෂි")),
        ...(advanced ? item.fields : Object.keys(row.request.observations)).map((key) =>
          el("label", { class: "block text-sm space-y-1" }, [
            el("span", {}, fieldLabel(key, catalog.fields[key])),
            el(
              "select",
              {
                class: "select",
                "aria-label": fieldLabel(key, catalog.fields[key]),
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
                  value === "unset" ? text("Not provided", "සපයා නැත") : label(value),
                ),
              ),
            ),
          ]),
        ),
        !advanced && Object.keys(row.request.observations).length === 0
          ? el("p", { class: "text-xs text-[var(--text-2)]" }, text("No initial evidence reported yet.", "මූලික සාක්ෂි තවම සපයා නැත."))
          : null,
        el("p", { class: "text-xs text-[var(--text-3)] leading-relaxed" }, localizedLimitations(r.limitations)),
      ]);
      if (row.request.task === "indigenous") {
        left.append(
          el("label", { class: "block text-sm space-y-1" }, [
            el("span", {}, text("Published term", "ලේඛනගත පදය")),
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
              [
                "unknown",
                "yakede",
                "yamanno",
                "pana povanawa",
                "thalimana",
                "udalu",
                "de-keti",
                "gal-torapanaya",
                "lokuru",
                "yapas",
                "yabora",
                "siyadoris collection",
                "udalu gaanawa",
              ].map((value) =>
                el(
                  "option",
                  { value, selected: row.request.term === value },
                  value === "unknown" ? text("Not reported", "සපයා නැත") : value,
                ),
              ),
            ),
          ]),
        );
      }
      if (row.request.task === "indigenous") {
        for (const [key, title, values] of [
          ["crop", text("Crop", "බෝගය"), ["kurakkan", "other", "unknown"]],
          ["size", text("Relative size", "සාපේක්ෂ ප්‍රමාණය"), ["smaller", "other", "unknown"]],
        ])
          left.append(
            el("label", { class: "block text-sm space-y-1" }, [
              el("span", {}, title),
              el(
                "select",
                {
                  class: "select",
                  "aria-label": title,
                  onchange: (e) => update(key, e.target.value),
                },
                [
                  el(
                    "option",
                    { value: "", disabled: true, selected: row.request[key] == null },
                    text("Not reported", "සපයා නැත"),
                  ),
                  ...values.map((value) =>
                    el(
                      "option",
                      { value, selected: row.request[key] === value },
                      value === "unknown" ? text("Not reported", "සපයා නැත") : value,
                    ),
                  ),
                ],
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
              { class: "select", "aria-label": title },
              options.map((v) => el("option", { value: v }, v)),
            )
          : el("input", {
              class: "input",
              "aria-label": title,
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
        ["testing", "quality"].includes(
          row.request.task,
        )
      ) {
        left.append(
          el("details", { class: "technical-details space-y-3" }, [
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
          advanced ? text("Use guided mode", "මගපෙන්වීමේ මාදිලියට") : text("Revise evidence / Advanced", "සාක්ෂි වෙනස් කරන්න / උසස්"),
        ),
      );
      const q = r.questions[0];
      const center = el("section", { class: "card p-5 space-y-4 order-1 xl:order-2" }, [
        el(
          "h3",
          { class: "font-display text-base font-medium" },
          q
            ? text("Guided evidence question", "සාක්ෂි ප්‍රශ්නය")
            : text("Assessment status", "විමර්ශන තත්ත්වය"),
        ),
        el(
          "p",
          { class: "font-display text-lg font-medium leading-snug", "aria-live": "polite", "data-assessment-summary": q ? null : "" },
          q
            ? questionText(q)
            : localizedStoppingReason(r) ||
              assessmentSummary(r) ||
              text(
                "The selected goal has reached its current evidence limit.",
                "තෝරාගත් අරමුණ සඳහා පවතින සාක්ෂි සීමාවට ළඟා වී ඇත.",
              ),
        ),
        q && questionHelp(q.code)
          ? el("details", { class: "technical-details rounded bg-[var(--surface-2)] border border-[var(--border)] px-3 py-2" }, [
              el(
                "summary",
                { class: "text-xs font-medium" },
                text("Need help understanding this question?", "මෙම ප්‍රශ්නය තේරුම් ගැනීමට උදව් අවශ්‍යද?"),
              ),
              el("div", { class: "space-y-1.5 pt-2 text-xs text-[var(--text-2)]" }, [
                el("p", {}, `${text("Meaning", "තේරුම")}: ${questionHelp(q.code).meaning}`),
                el("p", {}, `${text("Why asked", "අසන්නේ ඇයි")}: ${questionHelp(q.code).why}`),
                el("p", {}, `${text("Equipment", "උපකරණ")}: ${questionHelp(q.code).equipment}`),
                el("p", {}, `${text("How to answer", "පිළිතුරු දෙන ආකාරය")}: ${questionHelp(q.code).yesVsUnknown}`),
              ]),
            ])
          : null,
        q
          ? el(
              "a",
              {
                class: "assessment-source text-xs",
                href: `#/app/rules?id=${encodeURIComponent(q.rule)}&consultationId=${row.id}&factId=${q.fact_id}`,
              },
              "Inspect Rule",
            )
          : null,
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
              (q.code === "crop"
                ? ["kurakkan", "other", "unknown"]
                : q.code === "size"
                  ? ["smaller", "other", "unknown"]
                  : ["yes", "no", "unknown", "conflicting"]
              ).map((value) =>
                el(
                  "button",
                  { class: "btn", onclick: () => update(q.code, value) },
                  label(value),
                ),
              ),
            )
          : null,
        q ? el(
          "button",
          {
            class: "btn",
            onclick: async () => {
              try {
                row = await request("/consultations/" + row.id + "/answers", {
                  ...row.request,
                  ...(r.questions.some((q) => q.code === "crop")
                    ? { crop: "unknown" }
                    : {}),
                  ...(r.questions.some((q) => q.code === "size")
                    ? { size: "unknown" }
                    : {}),
                  observations: {
                    ...row.request.observations,
                    ...Object.fromEntries(
                      r.questions
                        .filter((question) => !["crop", "size"].includes(question.code))
                        .map((question) => [question.code, "unknown"]),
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
          text("Finish with available evidence", "පවතින සාක්ෂි අනුව අවසන් කරන්න"),
        ) : null,
        el("h3", { class: "font-display text-base font-medium pt-2" }, text("Assessment", "තක්සේරුව")),
        el(
          "div",
          { class: "tab-bar", role: "tablist" },
          ["findings", "evidence", "sources", "trace"].map((name) =>
            el(
              "button",
              {
                type: "button",
                class: `tab ${tab === name ? "active" : ""}`,
                role: "tab",
                "aria-selected": String(tab === name),
                onclick: () => {
                  tab = name;
                  draw();
                },
              },
              {
                findings: text("Overview", "සාරාංශය"),
                evidence: text("Observations & Evidence", "නිරීක්ෂණ හා සාක්ෂි"),
                sources: text("Sources", "මූලාශ්‍ර"),
                trace: text("Reasoning", "තර්කනය"),
              }[name],
            ),
          ),
        ),
      ]);
      const panel = el("div", { class: "space-y-3", role: "tabpanel" });
      if (tab === "findings" && !q)
        panel.append(
          ...[...r.hypotheses, ...r.classifications, ...r.recommendations].map((f) =>
            card(f),
          ),
        );
      if (tab === "evidence")
        panel.append(
          ...Object.entries(r.evidence_status || {}).map(([state, keys]) =>
            el(
              "p",
              { class: "text-sm text-[var(--text-2)]" },
              label(state) + ": " + (keys.map((k) => label(k)).join(", ") || "None"),
            ),
          ),
        );
      if (tab === "evidence")
        panel.append(
          el("h4", { class: "font-display text-sm font-medium pt-1" }, "Pending"),
          ...r.questions.map((f) => el("p", { class: "text-sm text-[var(--text-2)]" }, f.text)),
          el("h4", { class: "font-display text-sm font-medium pt-1" }, "Unavailable / deferred evidence"),
          el(
            "p",
            { class: "text-xs text-[var(--text-3)]" },
            "Unknown reports remain unresolved. Unasked fields may depend on evidence not yet established.",
          ),
          ...r.deferred_questions.map((f) => el("p", { class: "text-sm text-[var(--text-2)]" }, f.text)),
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
        panel.append(technical({ version: row.version, trace: r.trace }, expert));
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
              { class: "block text-sm assessment-source", href: "#/app/sources?id=" + id },
              sources[id]?.title || id,
            ),
          ),
        );
      if (tab === "findings" && !panel.children.length)
        panel.append(
          el(
            "p",
            { class: "text-sm text-[var(--text-2)]" },
            "Current evidence is insufficient for a substantive interpretation. Review the outstanding evidence requirements.",
          ),
        );
      center.append(panel);
      const right = el("section", { class: "card p-4 space-y-3 order-3" }, [
        el("h3", { class: "font-display text-base font-medium" }, text("Investigation context", "විමර්ශන පසුබිම")),
        el("p", { class: "meta-text" }, "Knowledge v" + row.version),
        el(
          "a",
          { class: "btn", href: "#/app/inference?consultationId=" + row.id },
          text("Open Inference Laboratory", "තර්කන විද්‍යාගාරය විවෘත කරන්න"),
        ),
        ...(q ? r.hypotheses.map((f) => card(f)) : []),
        ...(q ? r.recommendations.slice(0, 2).map((f) => card(f)) : []),
        el(
          "p",
          { class: "text-xs text-[var(--text-3)] leading-relaxed" },
          text(
            "A possible mechanism remains a hypothesis until differentiating evidence is available.",
            "වෙන්කර හඳුනාගැනීමේ සාක්ෂි ලැබෙන තෙක් හැකි හේතුවක් උපකල්පනයක් ලෙස පවතී.",
          ),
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
          text("Choose another task", "වෙනත් කාර්යයක් තෝරන්න"),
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
