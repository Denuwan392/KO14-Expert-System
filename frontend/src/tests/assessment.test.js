import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  assessmentReport,
  missingEvidence,
  printAssessment,
} from "@/components/consultation/assessment.js";
import { activeConsultation } from "@/components/consultation/activeConsultation.js";
import { label } from "@/utils/assessment.js";
import { apiClient } from "@/services/apiClient.js";

const finding = (code, state = "supported") => ({
  code,
  state,
  text: "Reported evidence supports this assessment.",
  rule: "DIA-REAL",
  source: "SCI-003",
  evidence: ["deformation=yes", "persistent=yes"],
  premises: ['(observation (key "persistent") (value "yes"))'],
  priority: 25,
  fact_id: 84,
});
const session = (code, state) => ({
  id: "test",
  version: 2,
  case: { tool: "mammoty", observations: { material_known: "unknown" } },
  result: {
    hypotheses: [finding(code, state)],
    recommendations: [],
    classifications: [],
    questions: [],
    deferred_questions: [
      {
        ...finding("material_known", "insufficient evidence"),
        text: "Is the material documented?",
      },
    ],
    explanations: [],
    trace: [
      {
        fired: "DIA-REAL",
        basis: [2],
        produced: [84],
        activation: "25 DIA-REAL: f-2",
        conflict_set: ["25 DIA-REAL: f-2"],
      },
    ],
    limitations: "Reported observations only.",
  },
});

beforeEach(() => {
  vi.restoreAllMocks();
  localStorage.setItem("ko14_locale", "en");
});
describe("assessment presentation", () => {
  it("prints every report section independently of screen tabs and preserves unknown evidence", () => {
    vi.spyOn(window, "print").mockImplementation(() => {});
    printAssessment(session("permanent_set", "supported"), {}, false);
    const report = document.getElementById("ko14-print-report");
    expect(window.print).toHaveBeenCalledOnce();
    expect(report.textContent).toContain("Is the material documented?");
    expect(report.querySelectorAll(".hidden")).toHaveLength(0);
    expect(report.querySelectorAll(".technical-details")).toHaveLength(0);
    window.dispatchEvent(new Event("afterprint"));
    expect(document.getElementById("ko14-print-report")).toBeNull();
    printAssessment(session("permanent_set", "supported"), {}, true);
    expect(document.getElementById("ko14-print-report").textContent).toContain(
      "DIA-REAL",
    );
    expect(document.querySelector("#ko14-print-report details").open).toBe(true);
    window.dispatchEvent(new Event("afterprint"));
  });
  it.each([
    ["permanent_set", "supported"],
    ["changed_handle_profile", "contradicted"],
    ["iron_corrosion", "possible"],
    ["profile_loss", "possible"],
    ["kurakkan_form", "possible"],
  ])("preserves %s conclusions across both views", (code, state) => {
    const c = session(code, state),
      snapshot = JSON.stringify(c);
    const user = assessmentReport(
      c,
      { "SCI-003": { title: "University Physics" } },
      false,
      "en",
    );
    const expert = assessmentReport(c, {}, true, "en");
    expect(user.querySelector("[data-code]").textContent).toContain(label(code, "en"));
    expect(expert.querySelector("[data-code]").textContent).toContain(label(state, "en"));
    expect(user.querySelector("details").open).toBe(false);
    expect(expert.querySelector("details").open).toBe(true);
    expect(user.textContent).toContain("University Physics");
    expect(expert.textContent).toContain("f-2");
    expect(expert.textContent).toContain('"produced"');
    expect(JSON.stringify(c)).toBe(snapshot);
  });
  it("keeps deferred unknown evidence visible when pending queue is empty", () => {
    const section = missingEvidence(session("permanent_set", "supported"), "en");
    expect(section.textContent).toContain(
      "All non-deferred questions have been answered.",
    );
    expect(section.textContent).toContain("Is the material documented?");
    expect(section.textContent).toContain("Unresolved evidence");
    expect(section.textContent).not.toContain("No unresolved questions remain");
  });
  it("submits canonical observation values and disables answers during request", async () => {
    const c = session("permanent_set", "supported");
    c.result.questions = [
      { ...finding("material_known"), text: "Is the material documented?" },
    ];
    let resolve;
    vi.spyOn(apiClient, "submitAnswers").mockImplementation(
      () =>
        new Promise((r) => {
          resolve = r;
        }),
    );
    const update = vi.fn();
    const root = activeConsultation(
      c,
      {},
      { locale: "si", onUpdate: update, onMode: vi.fn() },
    );
    const button = [...root.querySelectorAll("button")].find(
      (b) => b.textContent === label("yes", "si"),
    );
    button.click();
    expect(button.disabled).toBe(true);
    expect(apiClient.submitAnswers).toHaveBeenCalledWith("test", {
      observations: { material_known: "yes" },
    });
    resolve(c);
    await vi.waitFor(() => expect(update).toHaveBeenCalledWith(c));
  });
  it("has localized identifiers and readable fallback titles", () => {
    expect(label("material_known", "si")).toContain("ද්‍රව්‍ය");
    expect(label("inspection_requirement", "en")).toBe("Inspection requirement");
    expect(label("new_future_code", "en")).toBe("New future code");
  });
});
