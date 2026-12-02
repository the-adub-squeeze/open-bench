import { describe, expect, it } from "vitest";
import { homeCopy } from "./home-copy";

describe("homeCopy", () => {
  it("centers Colorado Springs and partnership language", () => {
    const city = "Colorado Springs, Colorado";
    expect(homeCopy.metaTitle).toContain(city);
    expect(homeCopy.metaDescription).toContain(city);
    expect(homeCopy.metaDescription.toLowerCase()).toMatch(/501\(c\)\(3\)|partner/);
    expect(homeCopy.heroBody.toLowerCase()).toMatch(/not crowdfunding/);
    expect(homeCopy.heroBody.toLowerCase()).toMatch(/501\(c\)\(3\)/);
    expect(homeCopy.footer.toLowerCase()).toMatch(/not crowdfunding/);
  });

  it("drops gofundme and ledger CTAs", () => {
    expect(homeCopy).not.toHaveProperty("gofundmeLabel");
    expect(homeCopy).not.toHaveProperty("ledgerLabel");
    expect(homeCopy).not.toHaveProperty("suggestLabel");
    expect(homeCopy.ctaBenefits).toBe("See mutual benefits");
    expect(homeCopy.ctaPartners).toBe("View 501(c)(3) list");
  });
});
