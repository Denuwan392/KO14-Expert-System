const BASE_ORIGIN = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");
const API_PREFIX = `${BASE_ORIGIN}/api/v1`;

export class ApiError extends Error {
  constructor(status, code, detail) {
    const message =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((f) => `${(f.field || []).join(".")}: ${f.message}`).join("; ")
          : `HTTP ${status}`;
    super(message || `HTTP ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.detail = detail;
  }
}

export function formatApiError(error) {
  if (error instanceof ApiError) {
    if (error.status === 403) {
      return "Administrator key missing or invalid. Enter the configured X-Admin-Key in Knowledge Review.";
    }
    if (error.status === 409) {
      return `State conflict: ${error.message}`;
    }
    if (error.status === 503) {
      return "Inference engine could not finish bounded evaluation (503).";
    }
    return error.message;
  }
  if (error instanceof Error) {
    if (error.name === "AbortError") return "Request timed out or was cancelled.";
    return `Connection error: ${error.message}`;
  }
  return "An unexpected error occurred.";
}

async function request(path, init = {}, options = {}) {
  const headers = new Headers(init.headers || {});
  if (init.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (options.adminKey) {
    headers.set("X-Admin-Key", options.adminKey);
  }

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 15000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  if (options.signal) {
    options.signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  try {
    const response = await fetch(`${API_PREFIX}${path}`, {
      ...init,
      headers,
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") ?? "";
    if (!response.ok) {
      if (contentType.includes("application/json")) {
        const parsed = await response.json().catch(() => null);
        if (parsed && typeof parsed === "object" && "error" in parsed && "detail" in parsed) {
          throw new ApiError(response.status, parsed.error, parsed.detail);
        }
      }
      const text = await response.text().catch(() => "");
      throw new ApiError(response.status, "http_error", text || response.statusText);
    }

    if (contentType.includes("text/plain")) {
      return await response.text();
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchAllPages(fetcher, pageSize = 200) {
  const items = [];
  let offset = 0;
  while (true) {
    const page = await fetcher(offset, pageSize);
    items.push(...page);
    if (page.length < pageSize) break;
    offset += pageSize;
  }
  return items;
}

export const apiClient = {
  getHealth: (options) => request("/health", { method: "GET" }, options),
  getSystemInfo: (options) => request("/system/info", { method: "GET" }, options),

  createConsultation: (payload, options) =>
    request("/consultations", { method: "POST", body: JSON.stringify(payload) }, options),
  getConsultation: (id, options) =>
    request(`/consultations/${encodeURIComponent(id)}`, { method: "GET" }, options),
  submitAnswers: (id, payload, options) =>
    request(
      `/consultations/${encodeURIComponent(id)}/answers`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),

  listKnowledge: (offset = 0, limit = 50, options) =>
    request(`/knowledge?offset=${offset}&limit=${limit}`, { method: "GET" }, options),
  listAllKnowledge: (options) =>
    fetchAllPages((offset, limit) => apiClient.listKnowledge(offset, limit, options)),

  listRules: (offset = 0, limit = 50, options) =>
    request(`/rules?offset=${offset}&limit=${limit}`, { method: "GET" }, options),
  listAllRules: (options) =>
    fetchAllPages((offset, limit) => apiClient.listRules(offset, limit, options)),
  getRule: (id, version, options) => {
    const q = version !== undefined ? `?version=${version}` : "";
    return request(`/rules/${encodeURIComponent(id)}${q}`, { method: "GET" }, options);
  },

  listSources: (offset = 0, limit = 50, options) =>
    request(`/sources?offset=${offset}&limit=${limit}`, { method: "GET" }, options),
  listAllSources: (options) =>
    fetchAllPages((offset, limit) => apiClient.listSources(offset, limit, options)),

  listVersions: (offset = 0, limit = 50, options) =>
    request(`/knowledge/versions?offset=${offset}&limit=${limit}`, { method: "GET" }, options),
  listAllVersions: (options) =>
    fetchAllPages((offset, limit) => apiClient.listVersions(offset, limit, options)),
  rollbackVersion: (id, payload, options) =>
    request(
      `/knowledge/versions/${id}/rollback`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),

  startAcquisition: (payload, options) =>
    request("/acquisitions", { method: "POST", body: JSON.stringify(payload) }, options),
  getAcquisition: (id, options) =>
    request(`/acquisitions/${encodeURIComponent(id)}`, { method: "GET" }, options),
  updateAcquisitionDraft: (id, payload, options) =>
    request(
      `/acquisitions/${encodeURIComponent(id)}/answers`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),
  submitAcquisition: (id, options) =>
    request(`/acquisitions/${encodeURIComponent(id)}/submit`, { method: "POST" }, options),

  listReviewCandidates: (offset = 0, limit = 50, options) =>
    request(`/review/candidates?offset=${offset}&limit=${limit}`, { method: "GET" }, options),
  approveCandidate: (id, payload, options) =>
    request(
      `/review/candidates/${encodeURIComponent(id)}/approve`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),
  rejectCandidate: (id, payload, options) =>
    request(
      `/review/candidates/${encodeURIComponent(id)}/reject`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),

  classifyProfile: (payload, options) =>
    request("/classifications", { method: "POST", body: JSON.stringify(payload) }, options),

  registerSource: (payload, options) =>
    request("/review/sources", { method: "POST", body: JSON.stringify(payload) }, options),
  getSourceReview: (id, options) =>
    request(`/review/sources/${encodeURIComponent(id)}`, { method: "GET" }, options),
  approveSource: (id, payload, options) =>
    request(
      `/review/sources/${encodeURIComponent(id)}/approve`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),
  rejectSource: (id, payload, options) =>
    request(
      `/review/sources/${encodeURIComponent(id)}/reject`,
      { method: "POST", body: JSON.stringify(payload) },
      options,
    ),
};
