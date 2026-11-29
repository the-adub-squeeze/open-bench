import { describe, expect, it } from "vitest";
import { homeCopy } from "./home-copy";

describe("homeCopy", () => {
  it("puts Colorado Springs, Colorado in meta, body, spaces, and footer", () => {
    const city = "Colorado Springs, Colorado";
    expect(homeCopy.metaTitle).toContain(city);
    expect(homeCopy.metaDescription).toContain(city);
    expect(homeCopy.ogDescription).toContain(city);
    expect(homeCopy.heroBody).toContain(city);
    expect(homeCopy.spacesIntro).toContain(city);
    expect(homeCopy.footer).toContain(city);
  });

  it("uses the community makerspace tagline", () => {
    expect(homeCopy.heroTagline).toBe("a community built makers space");
  });
});
