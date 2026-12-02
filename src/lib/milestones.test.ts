import { describe, expect, it } from "vitest";
import { MILESTONES } from "./milestones";

describe("MILESTONES", () => {
  it("lists five partnership-focused steps in order", () => {
    expect(MILESTONES.map((m) => m.id)).toEqual([
      "site-live",
      "partner-outreach",
      "llc-nonprofit-terms",
      "shared-shop",
      "doors-open",
    ]);
  });

  it("marks only outreach as current", () => {
    expect(MILESTONES.filter((m) => m.status === "current")).toHaveLength(1);
    expect(MILESTONES.find((m) => m.status === "current")?.id).toBe("partner-outreach");
  });

  it("does not mention crowdfunding, ledger, or space voting", () => {
    const blob = MILESTONES.map((m) => `${m.title} ${m.description}`).join(" ").toLowerCase();
    expect(blob).not.toMatch(/gofundme|crowdfund|ledger|suggest|vote|garage|shed/);
  });

  it("keeps done before current before upcoming", () => {
    const rank = { done: 0, current: 1, upcoming: 2 } as const;
    const ranks = MILESTONES.map((m) => rank[m.status]);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });
});
