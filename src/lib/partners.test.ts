import { describe, expect, it } from "vitest";
import { PARTNER_ORGS } from "./partners";

describe("PARTNER_ORGS", () => {
  it("lists local candidates that have not been contacted", () => {
    expect(PARTNER_ORGS.length).toBeGreaterThanOrEqual(8);
    expect(PARTNER_ORGS.every((o) => o.outreach === "not_contacted")).toBe(true);
    expect(PARTNER_ORGS.every((o) => o.website.startsWith("http"))).toBe(true);
    expect(PARTNER_ORGS.every((o) => /Colorado Springs|Green Mountain/i.test(o.city))).toBe(true);
  });

  it("includes makerspace-adjacent orgs", () => {
    const names = PARTNER_ORGS.map((o) => o.name).join(" ");
    expect(names).toMatch(/Makerspace|Concrete Couch|Challenger|Kids On Bikes/i);
  });
});
