import { getLocale, t } from "@/i18n/index.js";
import { store } from "@/app/store.js";
import { formField, pageHeader } from "@/components/forms/controls.js";
import { el } from "@/utils/dom.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { technical } from "@/components/consultation/assessment.js";
import { renderFindingCard } from "@/components/feedback/findingCard.js";
import { ACTION_CODES } from "@/utils/domain.js";

export async function renderAcquisitionPage(container, query = {}) {
  const locale = getLocale();
  container.replaceChildren(el("p", {}, "Loading knowledge acquisition…"));
  try {
    const catalog = await apiClient.getTasks();
    let row = query.id ? await apiClient.getAcquisition(query.id) : null;
    const draw = () => {
      const root = el("div", { class: "space-y-6 page-enter" });
      container.replaceChildren(root);
      root.append(
        pageHeader({
          title: t("acquisition.title", locale),
          subtitle:
            "Statements remain inert. CLIPS checks the structured interpretation; an authorized reviewer must approve executable evidence requests.",
        }),
      );
      const errors = el("div", { role: "alert", class: "text-xs text-[var(--red)]" });
      root.append(errors);
      const execute = async (fn) => {
        try {
          row = await fn();
          history.replaceState(null, "", "#/app/acquisition?id=" + row.id);
          draw();
        } catch (e) {
          errors.textContent = formatApiError(e);
        }
      };
      const field = (name, input) => formField(name, input);
      if (!row) {
        const statement = el("textarea", {
          class: "textarea",
          "aria-label": "Knowledge Statement",
          required: true,
        });
        const scope = el(
          "select",
          { class: "select max-w-xs", "aria-label": "Scope" },
          ["normal", "synthetic-demo"].map((value) => el("option", { value }, value)),
        );
        root.append(
          el(
            "form",
            {
              class: "card p-5 space-y-4 max-w-3xl",
              onsubmit: (e) => {
                e.preventDefault();
                execute(() =>
                  apiClient.startAcquisition({
                    statement: statement.value,
                    scope: scope.value,
                  }),
                );
              },
            },
            [
              field("Knowledge Statement", statement),
              field("Scope", scope),
              el(
                "button",
                { class: "btn btn-primary", type: "submit" },
                t("acquisition.analyzeBtn", locale),
              ),
            ],
          ),
        );
        return;
      }
      store.recordAcqSession(row.id, row.candidate.statement.slice(0, 60));
      const draft = structuredClone(row.candidate),
        locked = row.status !== "draft";
      root.append(el("p", { class: "badge" }, `${row.status} · ${draft.scope}`));
      const editor = el("section", { class: "card p-5 space-y-3" }),
        predicates = el("div", { class: "space-y-2" });
      const text = (name, key) =>
        field(
          name,
          el(key === "statement" ? "textarea" : "input", {
            class: key === "statement" ? "textarea" : "input",
            "aria-label": name,
            value: draft[key] || "",
            disabled: locked,
            oninput: (e) => {
              draft[key] = e.target.value.trim() || null;
            },
          }),
        );
      const renderPredicates = () => {
        predicates.replaceChildren(
          el("h3", { class: "font-display text-base font-medium" }, "Conditions and explicit exceptions"),
        );
        for (const key of catalog.tasks[draft.task]?.fields || []) {
          predicates.append(
            el("div", { class: "grid sm:grid-cols-3 gap-2 text-sm" }, [
              el("span", {}, catalog.fields[key]),
              ...[
                ["Condition", "conditions"],
                ["Exception", "unless"],
              ].map(([label, target]) =>
                el(
                  "select",
                  {
                    class: "select",
                    "aria-label": label + " " + key,
                    disabled: locked,
                    onchange: (e) => {
                      if (e.target.value) draft[target][key] = e.target.value;
                      else delete draft[target][key];
                    },
                  },
                  ["", "yes", "no"].map((value) =>
                    el(
                      "option",
                      { value, selected: (draft[target][key] || "") === value },
                      value || "Not provided",
                    ),
                  ),
                ),
              ),
            ]),
          );
        }
      };
      const task = el(
        "select",
        {
          class: "select",
          "aria-label": "Investigation task",
          disabled: locked,
          onchange: (e) => {
            draft.task = e.target.value || null;
            draft.conditions = {};
            draft.unless = {};
            renderPredicates();
          },
        },
        [
          el("option", { value: "" }, "Select task"),
          ...Object.entries(catalog.tasks).map(([value, item]) =>
            el("option", { value, selected: draft.task === value }, item.title),
          ),
        ],
      );
      editor.append(
        text("Statement", "statement"),
        field("Investigation task", task),
        text("Source ID", "source_id"),
        text("Section", "section"),
        field(
          "Conclusion Action",
          el(
            "select",
            {
              class: "select",
              "aria-label": "Conclusion Action",
              disabled: locked,
              onchange: (e) => {
                draft.conclusion = e.target.value || null;
              },
            },
            [
              el("option", { value: "" }, "Select evidence request"),
              ...ACTION_CODES.map((value) =>
                el(
                  "option",
                  { value, selected: draft.conclusion === value },
                  value.replaceAll("_", " "),
                ),
              ),
            ],
          ),
        ),
        ...[
          ["Terminology", "terminology"],
          ["Alternatives", "alternatives"],
          ["Differentiation", "differentiation"],
          ["Exceptions (Narrative)", "exceptions"],
        ].map(([name, key]) => text(name, key)),
      );
      const evidence = el("details", { class: "technical-details space-y-2" }, [
        el("summary", {}, "Source applicability evidence"),
      ]);
      for (const key of [
        "material_identity",
        "property",
        "method",
        "unit",
        "specification",
        "period",
        "locality",
        "claim_evidence",
      ]) {
        evidence.append(
          field(
            key.replaceAll("_", " "),
            el("input", {
              class: "input",
              "aria-label": "Evidence " + key,
              disabled: locked,
              value: draft.evidence[key] || "",
              oninput: (e) => {
                if (e.target.value.trim()) draft.evidence[key] = e.target.value.trim();
                else delete draft.evidence[key];
              },
            }),
          ),
        );
      }
      editor.append(evidence);
      renderPredicates();
      const controls = el("section", { class: "card p-5 space-y-3" }, [
        predicates,
        field(
          "Confirm structured interpretation reflects cited source.",
          el("input", {
            type: "checkbox",
            checked: draft.confirmed,
            disabled: locked,
            onchange: (e) => {
              draft.confirmed = e.target.checked;
            },
          }),
        ),
        el(
          "button",
          {
            class: "btn",
            disabled: locked,
            onclick: () => execute(() => apiClient.updateAcquisitionDraft(row.id, draft)),
          },
          t("acquisition.saveDraft", locale),
        ),
        el(
          "button",
          {
            class: "btn btn-primary",
            disabled: locked,
            onclick: () => execute(() => apiClient.submitAcquisition(row.id)),
          },
          t("acquisition.submitReview", locale),
        ),
      ]);
      const findings = el("aside", { class: "card p-5 space-y-3" }, [
        el("h2", {}, "CLIPS review findings"),
        ...(row.result.findings.length
          ? row.result.findings.map(renderFindingCard)
          : [el("p", {}, "No completeness or validation issues detected.")]),
        technical({ candidate: row.candidate, trace: row.result.trace }),
      ]);
      root.append(
        el("div", { class: "grid xl:grid-cols-3 gap-4" }, [editor, controls, findings]),
        el("a", { class: "btn", href: "#/app/review" }, "Open Knowledge Review"),
      );
      if (row.status === "submitted") root.append(el("p", {}, "Submitted for Review"));
    };
    draw();
  } catch (e) {
    container.replaceChildren(el("p", { role: "alert" }, formatApiError(e)));
  }
}
