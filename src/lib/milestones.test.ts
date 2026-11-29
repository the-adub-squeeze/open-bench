// src/lib/milestones.test.ts
import { describe, expect, it } from "vitest";
import { MILESTONES } from "./milestones";

describe("MILESTONES", () => {
  it("lists six community-facing steps in order", () => {
    expect(MILESTONES.map((m) => m.id)).toEqual([
      "site-ledger",
      "pick-space",
      "card-donations",
      "hit-goal",
      "secure-space",
      "doors-open",
    ]);
  });

  it("marks only one milestone as current", () => {
    expect(MILESTONES.filter((m) => m.status === "current")).toHaveLength(1);
    expect(MILESTONES.find((m) => m.status === "current")?.id).toBe("pick-space");
  });

  it("mentions Colorado Springs so locals know it is for them", () => {
    const blob = MILESTONES.map((m) => `${m.title} ${m.description}`).join(" ");
    expect(blob).toContain("Colorado Springs");
  });

  it("keeps done milestones before current, and current before upcoming", () => {
    const rank = { done: 0, current: 1, upcoming: 2 } as const;
    const ranks = MILESTONES.map((m) => rank[m.status]);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });
});
