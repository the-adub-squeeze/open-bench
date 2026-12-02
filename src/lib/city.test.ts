// src/lib/city.test.ts
import { describe, expect, it } from "vitest";
import { CITY, CITY_SHORT } from "./city";

describe("city", () => {
  it("names Colorado Springs, Colorado for locals", () => {
    expect(CITY).toBe("Colorado Springs, Colorado");
    expect(CITY_SHORT).toBe("Colorado Springs");
  });
});
