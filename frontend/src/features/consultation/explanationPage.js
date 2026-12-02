import { assessmentReport, modeControl } from "@/components/consultation/assessment.js";
import { renderError, renderLoading } from "@/components/feedback/states.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { el } from "@/utils/dom.js";
import { label, downloadText } from "@/utils/assessment.js";

export async function renderExplanationPage(container, consultationId) {
  container.replaceChildren(renderLoading("Loading report…"));
  try {
    const c = await apiClient.getConsultation(consultationId);
    const sources = await apiClient.listAllSources().catch(() => []);
    const index = Object.fromEntries(sources.map((s) => [s.id, s]));
    let expert = false,
      appendix = false;
    const draw = () => {
      const report = assessmentReport(c, index, expert);
      report.classList.toggle("print-appendix", appendix);
      if (appendix)
        report.querySelectorAll("details").forEach((d) => {
          d.open = true;
        });
      container.replaceChildren(
        el("div", { class: "space-y-6" }, [
          el("h1", { class: "wordmark text-3xl" }, label("report")),
          modeControl(expert, (value) => {
            expert = value;
            draw();
          }),
          el("div", { class: "no-print flex flex-wrap items-center gap-3" }, [
            el(
              "a",
              { class: "btn", href: `#/app/consultation?id=${encodeURIComponent(c.id)}` },
              "← " + label("question"),
            ),
            el("label", { class: "flex items-center gap-2" }, [
              el("input", {
                type: "checkbox",
                checked: appendix,
                onchange: (event) => {
                  appendix = event.target.checked;
                  draw();
                },
              }),
              label("appendix"),
            ]),
            el(
              "button",
              { type: "button", class: "btn", onclick: () => window.print() },
              label("print"),
            ),
            el(
              "button",
              {
                type: "button",
                class: "btn",
                onclick: () => {
                  const readable = assessmentReport(c, index, false);
                  readable
                    .querySelectorAll(".technical-details")
                    .forEach((n) => n.remove());
                  downloadText(
                    [...readable.querySelectorAll("h2,h3,p,dt,dd,li")]
                      .map((n) => n.textContent)
                      .join("\n") + (appendix ? "\n\n" + JSON.stringify(c, null, 2) : ""),
                    `ko14-report-${c.id}.txt`,
                  );
                },
              },
              label("export"),
            ),
            el(
              "button",
              {
                type: "button",
                class: "btn",
                onclick: () =>
                  downloadText(
                    JSON.stringify(c, null, 2),
                    `ko14-${c.id}.json`,
                    "application/json",
                  ),
              },
              "Export JSON",
            ),
          ]),
          report,
        ]),
      );
    };
    draw();
  } catch (error) {
    container.replaceChildren(
      renderError("Could not load report", formatApiError(error)),
    );
  }
}
