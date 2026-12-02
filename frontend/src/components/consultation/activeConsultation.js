import { assessmentReport, modeControl, technical } from "./assessment.js";
import { label, questionReason } from "@/utils/assessment.js";
import { resolveAnswerKey, OBSERVATION_VALUES } from "@/utils/domain.js";
import { el } from "@/utils/dom.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";

export function activeConsultation(
  c,
  sources,
  { expert = false, onMode, onUpdate, locale } = {},
) {
  const question = c.result.questions?.[0];
  const error = el("p", { role: "alert" });
  const controls = [];
  const answer = async (value) => {
    const key = resolveAnswerKey(question);
    if (!key) return;
    controls.forEach((b) => {
      b.disabled = true;
    });
    try {
      onUpdate(await apiClient.submitAnswers(c.id, { observations: { [key]: value } }));
    } catch (err) {
      error.textContent = formatApiError(err);
      controls.forEach((b) => {
        b.disabled = false;
      });
    }
  };
  const questionCard = question
    ? el(
        "section",
        { class: "card p-6 space-y-4 consultation-update", "aria-live": "polite" },
        [
          el("h2", { class: "text-lg font-display" }, label("question", locale)),
          el("p", { class: "text-xl leading-relaxed" }, question.text),
          el("h3", { class: "font-medium" }, label("why", locale)),
          el("p", {}, questionReason(question, locale)),
          technical(question, expert, locale),
          el("div", { class: "flex flex-wrap gap-2" }, [
            ...OBSERVATION_VALUES.map((choice) => {
              const button = el(
                "button",
                { type: "button", class: "btn", onclick: () => answer(choice.value) },
                label(choice.value, locale),
              );
              controls.push(button);
              return button;
            }),
            el(
              "button",
              {
                type: "button",
                class: "btn btn-ghost",
                onclick: () => answer("unknown"),
              },
              label("defer", locale),
            ),
          ]),
          error,
        ],
      )
    : null;
  return el("div", { class: "space-y-6" }, [
    el("h1", { class: "wordmark text-3xl" }, label("report", locale)),
    modeControl(expert, onMode, locale),
    el("div", { class: "flex flex-wrap gap-3 no-print" }, [
      el(
        "a",
        {
          class: "btn",
          href: `#/app/consultation/${encodeURIComponent(c.id)}/explanation`,
        },
        label("report", locale),
      ),
      el(
        "a",
        {
          class: "btn",
          href: `#/app/inference?consultationId=${encodeURIComponent(c.id)}`,
        },
        label("lab", locale),
      ),
      el(
        "a",
        { class: "btn", href: "#/app/consultation" },
        "+ " + label("question", locale),
      ),
    ]),
    questionCard,
    assessmentReport(c, sources, expert, locale),
  ]);
}
