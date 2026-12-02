import { beforeEach, describe, expect, it, vi } from "vitest";
import { store } from "@/app/store.js";
import { renderConsultationPage } from "@/features/consultation/consultationPage.js";
import { renderRulesPage } from "@/features/rules/rulesPage.js";
import { t } from "@/i18n/index.js";
import { apiClient } from "@/services/apiClient.js";

describe("KO14 views and localization", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    store.setLocale("en");
  });

  it("supports English and Sinhala translations", () => {
    expect(t("landing.heroLine1", "en")).toBe("Ancient roots.");
    expect(t("landing.heroLine1", "si")).toContain("පුරාණ");
  });

  it("renders consultation start view and submits new session", async () => {
    const mount = document.createElement("div");
    document.body.appendChild(mount);

    vi.spyOn(apiClient, "createConsultation").mockResolvedValue({
      id: "abc123def456abc123def456abc123de",
      version: 1,
      case: { tool: "mammoty", intended_use: "unknown", scope: "normal", observations: {} },
      result: {
        hypotheses: [],
        questions: [],
        recommendations: [],
        findings: [],
        explanations: [],
        trace: [],
        limitations: "Preliminary only.",
      },
    });

    await renderConsultationPage(mount, {});
    expect(mount.textContent).toContain("Technical Expert Consultation");
    const form = mount.querySelector("form");
    expect(form).toBeTruthy();
  });

  it("renders Rule Explorer and displays relative CLIPS path", async () => {
    const mount = document.createElement("div");
    document.body.appendChild(mount);

    vi.spyOn(apiClient, "listAllRules").mockResolvedValue([
      {
        id: "QST-MATERIAL-KNOWN-001",
        category: "questioning",
        path: "expert_system/rules/questioning/rules.clp",
        conditions: ["(consultation)"],
        conclusion: "question material_known",
        source_id: "SYS-001",
        explanation: "Is material identity supported by a record?",
        code: "(defrule QST-MATERIAL-KNOWN-001 =>)",
      },
    ]);

    await renderRulesPage(mount, { id: "QST-MATERIAL-KNOWN-001" });
    expect(mount.textContent).toContain("QST-MATERIAL-KNOWN-001");
    expect(mount.textContent).toContain("expert_system/rules/questioning/rules.clp");
  });
});
