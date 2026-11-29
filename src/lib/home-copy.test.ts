import { describe, expect, it } from "vitest";
import { GOFUNDME_URL, homeCopy } from "./home-copy";

describe("homeCopy", () => {
  it("puts Colorado Springs, Colorado in meta, spaces, and footer", () => {
    const city = "Colorado Springs, Colorado";
    expect(homeCopy.metaTitle).toContain(city);
    expect(homeCopy.metaDescription).toContain(city);
    expect(homeCopy.ogDescription).toContain(city);
    expect(homeCopy.spacesIntro).toContain(city);
    expect(homeCopy.footer).toContain(city);
  });

  it("uses the community makerspace pitch and action labels", () => {
    expect(homeCopy.heroTagline).toBe("a community built makers space");
    expect(homeCopy.heroBody).toMatch(/community-driven makerspace/i);
    expect(homeCopy.heroBody).toMatch(/live ledger/i);
    expect(homeCopy.heroBody).toMatch(/35mm film/i);
    expect(homeCopy.gofundmeLabel).toBe("GoFundMe");
    expect(homeCopy.ledgerLabel).toBe("Live ledger");
    expect(homeCopy.suggestLabel).toBe("Suggest a space");
    expect(GOFUNDME_URL).toMatch(/^https:\/\/www\.gofundme\.com\//);
  });
});
