import { store } from "@/app/store.js";
import { renderNotice } from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { el } from "@/utils/dom.js";

const SECTIONS = [
  {
    num: "01",
    title: "KO14 / SIT 01 Name Origin",
    content:
      "KO14 derives from the archaeological identifier KO14 / SIT 01 associated with Dehigaha-ala-kanda, an ancient iron-production site near Alakolavava. The name honors Sri Lanka's documented metallurgical heritage; the geometric mark in the UI is an original vector emblem, not a historical artefact.",
  },
  {
    num: "02",
    title: "Heritage vs. Contemporary Engineering Separation",
    content:
      "Historical and indigenous records (e.g., Coomaraswamy 1908, Solangaarachchi 2011) establish local vocabulary and cultural context (achari, udalu). Executable diagnostic rules are grounded separately in contemporary physics, chemistry, and conservative inspection policies.",
  },
  {
    num: "03",
    title: "CLIPS Inference Engine & Session Isolation",
    content:
      "Each evaluation creates a fresh CLIPSPy environment, loads templates, provenance facts, and rules from backend/expert_system/manifest.json, compiles any active approved extensions, asserts case facts, and executes single-step firings up to a bounded limit of 128.",
  },
  {
    num: "04",
    title: "Actual Conflict Resolution Strategy",
    content:
      "CLIPS runs with env.strategy = clips.Strategy.BREADTH. Higher salience fires first (e.g., crack inspection referral 100, conflict clarification 95). At equal salience, BREADTH favours older activations. Refraction prevents a rule firing repeatedly on an unchanged basis.",
  },
  {
    num: "05",
    title: "MOLE-Inspired Cover-and-Differentiate",
    content:
      "Reported symptoms (such as deformation=yes) are covered by competing hypotheses (permanent_set and elastic_response). Questioning rules (QST-PERSISTENT-001) gather distinguishing evidence so differentiation rules assert supporting or contradicting facts.",
  },
  {
    num: "06",
    title: "Four-Layer KADS-Inspired Modelling",
    content:
      "Domain (contracts.py & knowledge_base/), Inference (diagnosis & questioning rules), Task (Workflows service), and Strategic (salience policies, bounded execution, mandatory review).",
  },
  {
    num: "07",
    title: "Controlled Knowledge Acquisition & Restricted Compiler",
    content:
      "Free text never enters CLIPS syntax. Candidates use allowlisted tool, scope, yes/no conditions/unless predicates, and action codes. Approval runs automated positive, missing-condition, exception, and cross-scope regression checks before publishing a new version.",
  },
  {
    num: "08",
    title: "Qualitative Uncertainty & Explainability",
    content:
      "KO14 does not invent numerical confidence percentages. Hypotheses carry qualitative evidence states (supported, possible, contradicted, insufficient evidence) and every finding links back to its CLIPS rule ID and registered source.",
  },
];

export function renderMethodologyPage(container) {
  const locale = store.locale;
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 max-w-5xl page-enter" });
  container.appendChild(root);

  root.appendChild(
    el("div", { class: "space-y-2" }, [
      el("span", { class: "badge badge-bronze" }, "METHODOLOGY & HERITAGE"),
      el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("methodology.title", locale)),
      el("p", { class: "text-sm text-[var(--text-2)]" }, t("app.academicTitle", locale)),
    ]),
  );

  root.appendChild(
    el("div", { class: "card p-5 overflow-x-auto" }, [
      el("div", { class: "font-mono text-xs uppercase tracking-wider text-[var(--text-3)] mb-3" }, "KADS-Inspired 4-Layer Architecture"),
      el("table", { class: "w-full text-left text-xs" }, [
        el("thead", {}, [
          el("tr", { class: "border-b border-[var(--border)] font-mono text-[11px] uppercase text-[var(--text-3)]" }, [
            el("th", { class: "py-2 pr-4" }, "Layer"),
            el("th", { class: "py-2 pr-4" }, "Role"),
            el("th", { class: "py-2" }, "Implementation"),
          ]),
        ]),
        el("tbody", {}, [
          kadsRow("Domain", "Tools, observation keys, historical terminology, materials concepts", "backend/knowledge_base/, contracts.py"),
          kadsRow("Inference", "Cover reports with competing hypotheses and differentiate via evidence", "expert_system/rules/diagnosis, questioning"),
          kadsRow("Task", "Consult, clarify, submit, review, approve, and rollback", "backend/app/services/workflows.py"),
          kadsRow("Strategic", "Prioritize cracks/conflicts, bound firings (128), enforce review", "backend/app/inference/engine.py"),
        ]),
      ]),
    ]),
  );

  root.appendChild(
    el(
      "div",
      { class: "space-y-3" },
      SECTIONS.map((s) =>
        el("details", { class: "card group", open: s.num === "01" }, [
          el("summary", { class: "p-4 cursor-pointer flex items-center gap-4 list-none hover:bg-[var(--surface-2)] transition" }, [
            el("span", { class: "font-mono text-xs text-[var(--bronze)] shrink-0" }, s.num),
            el("span", { class: "font-display text-base font-medium flex-1" }, s.title),
            el("i", { "data-lucide": "chevron-down", class: "w-4 h-4 text-[var(--text-3)]" }),
          ]),
          el("div", { class: "px-4 pb-4 pt-3 text-sm text-[var(--text-2)] leading-relaxed border-t border-[var(--border)]" }, s.content),
        ]),
      ),
    ),
  );

  root.appendChild(
    renderNotice(
      "Source & Validation Limitations",
      "The baseline release contains 15 contextual records and 48 hand-authored CLIPS rules. It has no labelled field dataset or empirical practitioner accuracy estimate.",
      "amber",
    ),
  );

  refreshIcons(root);
}

function kadsRow(layer, role, impl) {
  return el("tr", { class: "border-b border-[var(--border)] last:border-0" }, [
    el("td", { class: "py-2.5 pr-4 font-medium" }, layer),
    el("td", { class: "py-2.5 pr-4 text-[var(--text-2)]" }, role),
    el("td", { class: "py-2.5 font-mono text-[11px] text-[var(--bronze)]" }, impl),
  ]);
}
