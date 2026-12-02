import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderConsultationPage } from "@/features/consultation/consultationPage.js";
import { apiClient } from "@/services/apiClient.js";
import { ACTION_CODES, CANDIDATE_CATEGORIES, OBSERVATION_KEYS } from "@/utils/domain.js";
import { renderInferenceGraph } from "@/visualizations/inferenceGraph.js";

describe("Phase 2 synchronization", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("includes Phase 2 observation keys, classification category, and identity actions", () => {
    const keys = new Set(OBSERVATION_KEYS.map((o) => o.key));
    expect(keys.has("handle_curve")).toBe(true);
    expect(keys.has("prior_profile_same")).toBe(true);
    expect(keys.has("blade_affected")).toBe(true);
    expect(keys.has("same_tool_reference")).toBe(true);
    expect(CANDIDATE_CATEGORIES.map((c) => c.value)).toEqual([
      "evidence_request",
      "classification",
    ]);
    expect(ACTION_CODES.some((a) => a.value === "identity_documented")).toBe(true);
  });

  it("calls POST /classifications and source review endpoints", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ classifications: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await apiClient.classifyProfile({ term: "udalu", crop: "kurakkan", size: "smaller" });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/v1/classifications",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("renders Phase 2 classifications, question_status, and deferred_questions", async () => {
    const mount = document.createElement("div");
    document.body.appendChild(mount);

    vi.spyOn(apiClient, "getConsultation").mockResolvedValue({
      id: "phase2session1234567890abcdef12",
      version: 1,
      deferred: ["crack"],
      case: {
        tool: "mammoty",
        intended_use: "unknown",
        scope: "normal",
        observations: { crack: "unknown" },
      },
      result: {
        version: 1,
        question_status: "deferred",
        classifications: [
          {
            layer: "classification",
            fact_id: 12,
            premises: ["f-1"],
            code: "mammoty_context",
            text: "Mammoty context established.",
            rule: "DIA-CLASS-MAMMOTY",
            source: "SL-005",
            evidence: ["tool=mammoty"],
            state: "supported",
            priority: 10,
          },
        ],
        deferred_questions: [
          {
            code: "crack",
            text: "Has a visible crack been reported?",
            rule: "QST-CRACK-001",
            source: "SYS-001",
            evidence: ["crack=unknown"],
            state: "insufficient evidence",
            priority: 90,
          },
        ],
        hypotheses: [],
        questions: [],
        recommendations: [],
        findings: [],
        explanations: [],
        trace: [],
        limitations: "Preliminary only.",
      },
    });

    await renderConsultationPage(mount, { id: "phase2session1234567890abcdef12" });
    expect(mount.textContent).toContain("mammoty_context");
    expect(mount.textContent).toContain("Deferred questions");
    expect(mount.textContent).toContain("Unresolved evidence");
  });

  it("builds fact-to-rule-to-fact SVG graph from Step.basis and Step.produced", () => {
    const box = document.createElement("div");
    document.body.appendChild(box);
    renderInferenceGraph(
      box,
      {
        case: { tool: "mammoty", observations: { deformation: "yes" } },
        result: {
          hypotheses: [
            {
              fact_id: 10,
              code: "permanent_set",
              text: "Permanent set",
              rule: "DIA-DEFORM-001",
              source: "SCI-003",
              evidence: ["deformation=yes"],
              state: "possible",
              priority: 30,
            },
          ],
          classifications: [],
          recommendations: [],
          questions: [],
          explanations: [],
          trace: [
            {
              basis: [1, 2],
              produced: [10],
              agenda: ["DIA-DEFORM-001"],
              fired: "DIA-DEFORM-001",
              activation: "0 DIA-DEFORM-001: f-1,f-2",
              conflict_set: ["0 DIA-DEFORM-001: f-1,f-2"],
            },
          ],
        },
      },
      0,
    );
    expect(box.querySelector("svg")).toBeTruthy();
    expect(box.textContent).toContain("permanent_set (f-10)");
    expect(box.textContent).toContain("DIA-DEFORM-001");
  });
});
