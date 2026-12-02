import { pageHeader } from "@/components/forms/controls.js";
import { el } from "@/utils/dom.js";
export function renderMethodologyPage(container) {
  const root = el("div", { class: "space-y-6 page-enter" });
  container.replaceChildren(root);
  root.append(
    pageHeader({
      title: "How KO14 reasons",
      subtitle: "One consultation service and one native CLIPS engine serve six knowledge domains. Domain facts, strategy and acquisition rules remain separate.",
    }),
  );
  const cards = [
    [
      "1. Define a goal",
      "Select a domain and investigation objective. Report existing evidence; Unknown remains distinct from No.",
    ],
    [
      "2. Build working memory",
      "Validated observations and documented source facts enter a fresh CLIPS environment for the session.",
    ],
    [
      "3. Match and fire productions",
      "CLIPS forms a native conflict set. Explicit salience and BREADTH select the next activation. Derived facts can activate further productions.",
    ],
    [
      "4. Cover and differentiate",
      "A corrosion report can leave abrasion possible. Explicit negative abrasion evidence contradicts that alternative; further questions follow reviewed evidence dependencies.",
    ],
    [
      "5. Explain and inspect",
      "Every finding links to its actual production. Rule Explorer shows the source file, computed line range, native premises and produced facts.",
    ],
    [
      "6. Acquire under review",
      "Statements remain inert. Structured completeness, source eligibility and semantic review checks precede authorized approval and native regression tests. Versions and rollback preserve reviewed extensions.",
    ],
  ];
  root.append(
    el(
      "div",
      { class: "grid md:grid-cols-2 gap-4" },
      cards.map(([title, text]) =>
        el("section", { class: "card p-5 space-y-2" }, [
          el("h2", { class: "font-display text-lg" }, title),
          el("p", { class: "text-sm text-[var(--text-2)]" }, text),
        ]),
      ),
    ),
    el(
      "p",
      { class: "text-sm mt-5" },
      "The question policy is finite and curated. It is MOLE-inspired cover-and-differentiate reasoning, not a complete MOLE implementation or universal metallurgical diagnosis. Source verification is not practitioner validation.",
    ),
  );
}
