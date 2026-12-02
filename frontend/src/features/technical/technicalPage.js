import { el } from "@/utils/dom.js";
import { apiClient } from "@/services/apiClient.js";
import {
  findingCard,
  modeControl,
  technical,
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
        el("h1", { class: "wordmark text-3xl" }, "Technical investigations"),
        el(
          "p",
          {},
          "Interpret existing records for ordinary agricultural and industrial components. පවතින වාර්තා මත ද්‍රව්‍ය හා පරීක්ෂණ සාක්ෂි විමසන්න.",
        ),
        el(
          "a",
          { href: "#/app/consultation", class: "btn" },
          "Legacy implement assessment / Historical catalogue",
        ),
      );
      if (!row) {
        const grid = el("div", { class: "grid md:grid-cols-2 xl:grid-cols-3 gap-4" });
        for (const [task, item] of Object.entries(catalog.tasks).filter(
          ([key]) => key !== "quality",
        )) {
          grid.append(
            el("section", { class: "card p-5 space-y-3" }, [
              el(
                "h2",
                { class: "text-xl" },
                getLocale() === "si"
                  ? item.sinhala + " · " + item.title
                  : item.title + " · " + item.sinhala,
              ),
              el("p", {}, item.fields.map((k) => catalog.fields[k]).join(" · ")),
              el("details", {}, [
                el("summary", {}, "Relevant documented knowledge"),
                ...item.records.map((record) =>
                  el("article", { class: "space-y-2 p-2" }, [
                    el("p", {}, record.conclusion),
                    el(
                      "a",
                      {
                        href: "#/app/sources?id=" + record.source_id,
                        class: "assessment-source",
                      },
                      sources[record.source_id]?.title || record.source_id,
                    ),
                    el("p", { class: "text-xs" }, record.section),
                  ]),
                ),
              ]),
              el(
                "button",
                {
                  class: "btn",
                  onclick: async () => {
                    row = await request("/consultations", item.example);
                    draw();
                  },
                },
                "Run synthetic evidence example",
              ),
              task === "testing"
                ? el(
                    "button",
                    {
                      class: "btn",
                      onclick: async () => {
                        row = await request("/consultations", {
                          task: "quality",
                          observations: {},
                        });
                        draw();
                      },
                    },
                    "Assess a documented quality requirement",
                  )
                : null,

              el(
                "button",
                {
                  class: "btn btn-primary",
                  onclick: async () => {
                    try {
                      row = await request("/consultations", { task, observations: {} });
                      draw();
                    } catch (e) {
                      alert(e.message);
                    }
                  },
                },
                "Begin guided investigation",
              ),
            ]),
          );
        }
        root.append(grid);
        return;
      }
      const item = catalog.tasks[row.request.task],
        r = row.result;
      root.append(
        el("h2", { class: "text-xl" }, item.title),
        modeControl(expert, (v) => {
          expert = v;
          draw();
        }),
      );
      const update = async (key, value) => {
        try {
          row = await request("/consultations/" + row.id + "/answers", {
            ...row.request,
            observations: { ...row.request.observations, [key]: value },
          });
          draw();
        } catch (e) {
          alert(e.message);
        }
      };
      const left = el("section", { class: "card p-4 space-y-3" }, [
        el("h3", {}, "Current evidence · පවතින සාක්ෂි"),
        ...item.fields.map((key) =>
          el("label", { class: "block text-sm space-y-1" }, [
            el("span", {}, catalog.fields[key]),
            el(
              "select",
              { class: "select", onchange: (e) => update(key, e.target.value) },
              ["unset", "yes", "no", "unknown", "conflicting"].map((value) =>
                el(
                  "option",
                  {
                    value,
                    selected: (row.request.observations[key] || "unset") === value,
                    disabled: value === "unset",
                  },
                  value,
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
      const q = r.questions[0];
      const center = el("section", { class: "card p-5 space-y-4" }, [
        el("h3", {}, "Guided evidence question · සාක්ෂි ප්‍රශ්නය"),
        el(
          "p",
          { class: "text-lg", "aria-live": "polite" },
          q?.text || "All non-deferred questions answered. Review unresolved evidence.",
        ),
        q
          ? el(
              "div",
              { class: "flex flex-wrap gap-2" },
              ["yes", "no", "unknown", "conflicting"].map((value) =>
                el(
                  "button",
                  { class: "btn", onclick: () => update(q.code, value) },
                  value,
                ),
              ),
            )
          : null,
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
              name,
            ),
          ),
        ),
      ]);
      const panel = el("div", { class: "space-y-3", role: "tabpanel" });
      if (tab === "findings")
        panel.append(
          ...[...r.hypotheses, ...r.classifications, ...r.recommendations].map((f) =>
            findingCard(f, sources, expert),
          ),
        );
      if (tab === "evidence")
        panel.append(
          el("h4", {}, "Pending"),
          ...r.questions.map((f) => el("p", {}, f.text)),
          el("h4", {}, "Deferred / unresolved"),
          ...r.deferred_questions.map((f) => el("p", {}, f.text)),
        );
      if (tab === "trace")
        panel.append(
          technical({ version: row.version, release: row.release, trace: r.trace }, true),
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
      center.append(panel);
      const right = el("section", { class: "card p-4 space-y-3" }, [
        el("h3", {}, "Investigation context · විමර්ශන පසුබිම"),
        el("p", {}, "Knowledge v" + row.version + " · " + row.release),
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
        el("div", { class: "grid lg:grid-cols-[1fr_2fr_1fr] gap-4" }, [
          left,
          center,
          right,
        ]),
      );
    };
    draw();
  } catch (e) {
    container.replaceChildren(el("p", { role: "alert" }, e.message));
  }
}
