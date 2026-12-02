import { el } from "@/utils/dom.js";
import { renderTechnicalExamples } from "@/features/evaluation/examples.js";
export async function renderEvaluationPage(container) {
  container.replaceChildren(
    el("h1", { class: "wordmark text-3xl mb-4" }, "Evaluation & Demonstration"),
    el(
      "p",
      { class: "text-sm text-[var(--text-2)] mb-5" },
      "Synthetic cases exercise the actual CLIPS rules. These checks do not establish field accuracy.",
    ),
  );
  await renderTechnicalExamples(container);
}
