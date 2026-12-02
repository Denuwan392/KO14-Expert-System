import { el } from "@/utils/dom.js";
export async function renderTechnicalExamples(container) {
  const section = el("section", { class: "card p-5 space-y-4" }, [
    el("h2", { class: "text-xl" }, "Technical demonstrations · Synthetic data"),
  ]);
  container.append(section);
  try {
    const response = await fetch("/api/v1/technical/examples");
    if (!response.ok) throw Error("Demonstration catalog unavailable");
    const examples = await response.json();
    section.append(
      ...examples.map((example) =>
        el("details", {}, [
          el("summary", {}, example.title),
          el("p", {}, example.findings.join(" ")),
          el("p", {}, "Pass criteria: " + example.criteria),
          el(
            "pre",
            { class: "code" },
            JSON.stringify(
              {
                input: example.input,
                expected_rules: example.rules,
                sources: example.sources,
                alternatives: example.alternatives,
              },
              null,
              2,
            ),
          ),
          el(
            "button",
            {
              class: "btn",
              onclick: async () => {
                try {
                  const r = await fetch("/api/v1/technical/consultations", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(example.input),
                  });
                  if (!r.ok) throw Error("Could not launch demonstration");
                  location.hash = "#/app/technical?id=" + (await r.json()).id;
                } catch (error) {
                  section.append(el("p", { role: "alert" }, error.message));
                }
              },
            },
            "Launch synthetic scenario",
          ),
        ]),
      ),
    );
  } catch (error) {
    section.append(el("p", { role: "alert" }, error.message));
  }
}
