import { t, getLocale } from "@/i18n/index.js";
import { formField, pageHeader } from "@/components/forms/controls.js";
import { el } from "@/utils/dom.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { technical } from "@/components/consultation/assessment.js";
import { label } from "@/utils/assessment.js";

export async function renderInferencePage(container, query = {}) {
  const root = el("div", { class: "space-y-6 page-enter" });
  container.replaceChildren(root);
  root.append(
    pageHeader({
      title: t("inference.title", getLocale()),
      subtitle: "Inspect working memory, conflict-resolution sequence, and fired CLIPS productions.",
    }),
  );
  if (!query.consultationId) {
    const input = el("input", {
      class: "input max-w-md",
      "aria-label": "Consultation ID",
      placeholder: "Paste a consultation ID",
      required: true,
    });
    root.append(
      el(
        "form",
        {
          class: "card p-6 space-y-4 max-w-2xl",
          onsubmit: (e) => {
            e.preventDefault();
            location.hash =
              "#/app/inference?consultationId=" + encodeURIComponent(input.value);
          },
        },
        [
          formField("Consultation ID", input),
          el("div", { class: "flex flex-wrap items-center gap-3" }, [
            el("button", { class: "btn btn-primary", type: "submit" }, "Inspect reasoning"),
            el(
              "a",
              { class: "btn btn-ghost", href: "#/app/consultation" },
              "Start Expert Consultation",
            ),
          ]),
        ],
      ),
    );
    return;
  }
  try {
    const c = await apiClient.getConsultation(query.consultationId),
      trace = c.result.trace;
    let index = 0;
    const host = el("div", { class: "space-y-4" });
    root.append(host);
    const facts = (memory, ids) =>
      memory.filter((f) => ids.some((id) => f.startsWith(`f-${id} `))).join("\n");
    const draw = () => {
      const step = trace[index];
      host.replaceChildren(
        el(
          "p",
          { class: "meta-text" },
          `Knowledge v${c.version} · ${c.request.task} · Strategy: BREADTH + Salience`,
        ),
      );
      if (!step) {
        host.append(el("p", { class: "text-sm text-[var(--text-2)]" }, "No productions fired for this evidence."));
        return;
      }
      const conclusions = [
        ...c.result.hypotheses,
        ...c.result.classifications,
        ...c.result.recommendations,
      ].filter((f) => step.produced.includes(f.fact_id));
      const inspect = `#/app/rules?id=${encodeURIComponent(step.fired)}&consultationId=${c.id}&version=${c.version}`;
      const section = (title, body) =>
        el("section", { class: "card p-4 space-y-2" }, [
          el("h2", { class: "font-display text-base font-medium" }, title),
          body,
        ]);
      host.append(
        el("div", { class: "flex flex-wrap gap-2 items-center" }, [
          el(
            "button",
            {
              class: "btn",
              disabled: index === 0,
              onclick: () => {
                index--;
                draw();
              },
            },
            "Previous step",
          ),
          el(
            "span",
            { class: "font-mono text-sm" },
            `Step ${index + 1} / ${trace.length}`,
          ),
          el(
            "button",
            {
              class: "btn",
              disabled: index === trace.length - 1,
              onclick: () => {
                index++;
                draw();
              },
            },
            "Next step",
          ),
          el(
            "a",
            { class: "btn", href: `#/app/consultation?id=${c.id}` },
            "Return to assessment",
          ),
        ]),
        section(
          "1. Reported initial facts",
          el(
            "pre",
            { class: "code" },
            trace[0].working_memory
              .filter((f) =>
                /\((investigation|technical-input|technical-term|profile-query|comparison|test-report) /.test(
                  f,
                ),
              )
              .join("\n"),
          ),
        ),
        section(
          "2. Applicable productions and 3. Native conflict set",
          el("pre", { class: "code" }, step.conflict_set.join("\n")),
        ),
        section(
          "4. Selected production and 5. Selection strategy",
          el("div", { class: "space-y-2" }, [
            el(
              "a",
              { class: "assessment-source text-sm", href: inspect },
              step.fired + " · Inspect Rule",
            ),
            el(
              "p",
              { class: "text-sm text-[var(--text-2)]" },
              "CLIPS selected the first native activation using explicit salience, then BREADTH conflict resolution. Equal-salience order is the shell's ordering; it is not diagnostic confidence.",
            ),
            el("pre", { class: "code" }, step.activation),
          ]),
        ),
        section("6. Fired production", el("p", { class: "font-mono text-sm text-[var(--bronze)]" }, step.fired)),
        section(
          "7. New facts",
          el(
            "pre",
            { class: "code" },
            facts(c.result.working_memory, step.produced) ||
              "This firing produced no new facts.",
          ),
        ),
        section(
          "8. Resulting conclusions",
          el(
            "div",
            { class: "space-y-2" },
            conclusions.length
              ? conclusions.map((f) =>
                  el("p", { class: "text-sm text-[var(--text-2)]" }, `${label(f.code)} · ${label(f.state)}: ${f.text}`),
                )
              : el(
                  "p",
                  { class: "text-sm text-[var(--text-2)]" },
                  "No assessment item was produced by this firing. Inspect the new facts above.",
                ),
          ),
        ),
        technical({
          full_initial_working_memory: trace[0].working_memory,
          native_premise_facts: facts(step.working_memory, step.basis),
          basis_ids: step.basis,
          produced_fact_ids: step.produced,
          working_memory_before_firing: step.working_memory,
          final_working_memory: c.result.working_memory,
          all_firings: trace,
        }),
      );
    };
    draw();
  } catch (e) {
    container.append(el("p", { role: "alert" }, formatApiError(e)));
  }
}
