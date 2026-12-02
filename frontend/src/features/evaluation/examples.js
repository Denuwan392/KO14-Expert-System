import { apiClient, request } from "@/services/apiClient.js";
import { el } from "@/utils/dom.js";
export async function renderTechnicalExamples(container) {
  const section = el("section", { class: "card p-5 space-y-4" }, [
    el("h2", { class: "text-xl" }, "Technical demonstrations · Synthetic data"),
  ]);
  container.append(section);
  try {
    const examples = await request("/examples");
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
                  const row = await apiClient.createConsultation(example.input);
                  location.hash = "#/app/consultation?id=" + row.id;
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
