import { describe, expect, it } from "vitest";
import { parseHash } from "@/app/router.js";

describe("parseHash routing", () => {
  it("routes root and empty hash to landing", () => {
    expect(parseHash("#/")).toEqual({ mode: "landing", route: "landing", query: {} });
    expect(parseHash("")).toEqual({ mode: "landing", route: "landing", query: {} });
  });

  it("routes exact #/app and #/app/dashboard to dashboard (fixing prototype bug)", () => {
    expect(parseHash("#/app")).toEqual({ mode: "app", route: "dashboard", query: {} });
    expect(parseHash("#/app/")).toEqual({ mode: "app", route: "dashboard", query: {} });
    expect(parseHash("#/app/dashboard")).toEqual({
      mode: "app",
      route: "dashboard",
      query: {},
    });
  });

  it("parses unified consultations and removes the retired explanation route", () => {
    expect(parseHash("#/app/consultation?id=saved")).toEqual({
      mode: "app",
      route: "consultation",
      query: { id: "saved" },
    });
    expect(parseHash("#/app/consultation/abc123/explanation").route).toBe("not-found");
    expect(parseHash("#/app/rules?id=DIA-DEFORM-001")).toEqual({
      mode: "app",
      route: "rules",
      query: { id: "DIA-DEFORM-001" },
    });
  });

  it("returns not-found for unknown app routes", () => {
    expect(parseHash("#/app/nonexistent")).toEqual({
      mode: "app",
      route: "not-found",
      query: {},
    });
  });
});
