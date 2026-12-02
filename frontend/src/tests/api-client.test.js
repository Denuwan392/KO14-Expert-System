import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiClient, formatApiError } from "@/services/apiClient.js";

describe("apiClient and error handling", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("sends X-Admin-Key header on authorized review requests", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify([]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await apiClient.listReviewCandidates(0, 20, { adminKey: "ko14-secret" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    const headers = new Headers(init.headers);
    expect(headers.get("X-Admin-Key")).toBe("ko14-secret");
  });

  it("parses FastAPI 422 validation errors into ApiError", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          error: "invalid_input",
          detail: [
            { field: ["body", "task"], message: "Input should be a supported task" },
          ],
        }),
        { status: 422, headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      apiClient.createConsultation({ task: "failure", observations: {} }),
    ).rejects.toMatchObject({
      name: "ApiError",
      status: 422,
      code: "invalid_input",
    });
  });

  it("formats 403, 409, and 503 errors cleanly", () => {
    expect(formatApiError(new ApiError(403, "http_error", "Forbidden"))).toContain(
      "Administrator key",
    );
    expect(formatApiError(new ApiError(409, "conflict", "Stale draft"))).toContain(
      "State conflict",
    );
    expect(formatApiError(new ApiError(503, "inference_failure", "Bounded"))).toContain(
      "503",
    );
  });
});
