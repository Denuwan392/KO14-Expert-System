import { pageHeader } from "@/components/forms/controls.js";
import { el } from "@/utils/dom.js";
import { renderTechnicalExamples } from "@/features/evaluation/examples.js";
export async function renderEvaluationPage(container) {
  const root = el("div", { class: "space-y-6 page-enter" });
  container.replaceChildren(root);
  root.append(
    pageHeader({
      title: "Evaluation & Demonstration",
      subtitle: "Synthetic cases exercise the actual CLIPS rules. These checks do not establish field accuracy.",
    }),
  );
  await renderTechnicalExamples(root);
}
