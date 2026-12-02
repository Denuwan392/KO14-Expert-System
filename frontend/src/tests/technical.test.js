import { it, expect, vi } from "vitest";
import { renderConsultationPage } from "@/features/consultation/consultationPage.js";
import { apiClient } from "@/services/apiClient.js";
it("renders source-backed tasks and submits canonical task values", async () => {
  vi.spyOn(apiClient, "listAllSources").mockResolvedValue([]);
  const fetcher = vi.spyOn(globalThis, "fetch").mockImplementation(
    async (url, options) =>
      new Response(
        JSON.stringify(
          options?.method === "POST"
            ? {
                id: "case",
                version: 1,
                request: { task: "materials", observations: {} },
                result: {
                  questions: [],
                  hypotheses: [],
                  classifications: [],
                  recommendations: [],
                  deferred_questions: [],
                  trace: [],
                  limitations: "Evidence only",
                },
              }
            : {
                tasks: {
                  materials: {
                    title: "Material identification",
                    sinhala: "ද්‍රව්‍ය",
                    fields: ["documentation"],
                    records: [],
                    example: { task: "materials", observations: { documentation: "no" } },
                  },
                },
                fields: { documentation: "Material identity documented" },
              },
        ),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
  );
  const root = document.createElement("div");
  await renderConsultationPage(root);
  root.querySelector("button").click();
  [...root.querySelectorAll("button")]
    .find((b) => b.textContent === "Start investigation")
    .click();
  await vi.waitFor(() => expect(root.textContent).toContain("Current evidence"));
  expect(fetcher).toHaveBeenCalledWith(
    "/api/v1/consultations",
    expect.objectContaining({
      body: JSON.stringify({ task: "materials", observations: {} }),
    }),
  );
  vi.restoreAllMocks();
});
