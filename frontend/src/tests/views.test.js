import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderRulesPage } from "@/features/rules/rulesPage.js";
import { findingCard } from "@/components/consultation/assessment.js";
import { t } from "@/i18n/index.js";
import { apiClient } from "@/services/apiClient.js";

describe("rule inspection and localization", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.setItem("ko14_locale", "en");
  });
  it("supports English and Sinhala translations", () => {
    expect(t("landing.heroLine1", "en")).toBe("Ancient roots.");
    expect(t("landing.heroLine1", "si")).toContain("පුරාණ");
  });
  it("provides a contextual Inspect Rule action in User View", () => {
    const f = {
      code: "abrasion_possible",
      state: "contradicted",
      rule: "SUR-CONTRADICT-ABRASION",
      source: "SYS-001",
      fact_id: 15,
      evidence: ["abrasion=no"],
      text: "The report weighs against abrasion.",
    };
    const card = findingCard(f, {}, false, "en", { consultationId: "case", version: 2 });
    const link = [...card.querySelectorAll("a")].find(
      (a) => a.textContent === "Inspect Rule",
    );
    expect(link.getAttribute("href")).toContain("consultationId=case");
    expect(link.getAttribute("href")).toContain("factId=15");
    expect(card.querySelector("details").open).toBe(false);
  });
  it("displays actual source locations and editor-copy actions", async () => {
    vi.spyOn(apiClient, "listAllSources").mockResolvedValue([]);
    vi.spyOn(apiClient, "listAllRules").mockResolvedValue([
      {
        id: "QST-TASK-EVIDENCE",
        title: "Ask relevant evidence",
        category: "questioning",
        path: "backend/expert_system/rules/questioning.clp",
        start_line: 44,
        end_line: 55,
        salience: 50,
        conditions: ["(relevant)"],
        consequences: ["(assert (question))"],
        source_id: "SYS-001",
        code: "(defrule QST-TASK-EVIDENCE =>)",
        tests: ["test_every_production_fires"],
      },
    ]);
    const mount = document.createElement("div");
    await renderRulesPage(mount);
    expect(mount.textContent).toContain("questioning.clp:44–55");
    expect(mount.textContent).toContain("Copy VS Code Command");
    expect(mount.textContent).toContain("Salience 50");
  });
});
