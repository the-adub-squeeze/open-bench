import { describe, expect, it } from "vitest";
import { PARTNERSHIP_BENEFITS, BENEFITS_DISCLAIMER } from "./benefits";

describe("PARTNERSHIP_BENEFITS", () => {
  it("covers LLC, nonprofit, and shared angles with sources", () => {
    expect(PARTNERSHIP_BENEFITS.some((b) => b.side === "llc")).toBe(true);
    expect(PARTNERSHIP_BENEFITS.some((b) => b.side === "nonprofit")).toBe(true);
    expect(PARTNERSHIP_BENEFITS.some((b) => b.side === "both")).toBe(true);
    expect(PARTNERSHIP_BENEFITS.some((b) => b.scope === "federal")).toBe(true);
    expect(PARTNERSHIP_BENEFITS.some((b) => b.scope === "colorado")).toBe(true);
    expect(PARTNERSHIP_BENEFITS.every((b) => b.sourceUrl.startsWith("http"))).toBe(true);
  });

  it("includes a not-advice disclaimer", () => {
    expect(BENEFITS_DISCLAIMER.toLowerCase()).toMatch(/not tax/);
  });
});
