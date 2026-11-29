import { describe, expect, it } from "vitest";
import { homeCopy } from "./home-copy";

describe("homeCopy", () => {
  it("puts Colorado Springs, Colorado in hero, meta, spaces, and footer", () => {
    const city = "Colorado Springs, Colorado";
    expect(homeCopy.metaTitle).toContain(city);
    expect(homeCopy.metaDescription).toContain(city);
    expect(homeCopy.ogDescription).toContain(city);
    expect(homeCopy.heroEyebrow).toContain(city);
    expect(homeCopy.heroBody).toContain(city);
    expect(homeCopy.spacesIntro).toContain(city);
    expect(homeCopy.footer).toContain(city);
  });
});
