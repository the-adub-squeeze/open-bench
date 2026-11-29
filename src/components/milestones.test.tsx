import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Milestones } from "./milestones";
import { MILESTONES } from "@/lib/milestones";
import { homeCopy } from "@/lib/home-copy";

describe("Milestones", () => {
  it("renders Open Bench and community makerspace tagline", () => {
    render(<Milestones />);
    expect(screen.getByRole("heading", { name: "Open Bench" })).toBeInTheDocument();
    expect(screen.getByText("a community built makers space")).toBeInTheDocument();
  });

  it("renders slogans and moves intro copy under them", () => {
    render(<Milestones />);
    expect(screen.getByText("never too")).toBeInTheDocument();
    expect(screen.getByText("far away")).toBeInTheDocument();
    expect(screen.getByText("always there")).toBeInTheDocument();
    expect(screen.getByText(homeCopy.heroBody)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Chip in" })).toHaveAttribute("href", "#donate");
    expect(screen.getByRole("link", { name: "Suggest a space" })).toHaveAttribute(
      "href",
      "#spaces",
    );
    expect(screen.getByText("MILESTONES")).toBeInTheDocument();
  });

  it("renders every milestone title", () => {
    render(<Milestones />);
    for (const m of MILESTONES) {
      expect(screen.getByText(m.title)).toBeInTheDocument();
    }
  });

  it("exposes an anchor id and the exact hero illustration", () => {
    const { container } = render(<Milestones />);
    expect(container.querySelector("#milestones")).not.toBeNull();
    const img = screen.getByRole("img", { name: /storefront/i });
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toMatch(/konbini-hero\.jpg$/);
  });
});
