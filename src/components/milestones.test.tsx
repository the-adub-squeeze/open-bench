import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Milestones } from "./milestones";
import { MILESTONES } from "@/lib/milestones";
import { homeCopy } from "@/lib/home-copy";

describe("Milestones", () => {
  it("renders Open Bench and community makerspace tagline", () => {
    render(<Milestones />);
    expect(screen.getByRole("heading", { name: "Open Bench" })).toBeInTheDocument();
    expect(screen.getByText(homeCopy.heroTagline)).toBeInTheDocument();
  });

  it("renders partnership pitch and CTAs without crowdfunding or ledger", () => {
    render(<Milestones />);
    expect(screen.getByText(homeCopy.heroBody)).toBeInTheDocument();
    expect(screen.queryByText(/GoFundMe/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/live ledger/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/suggest a space/i)).not.toBeInTheDocument();
    expect(screen.queryByText("never too")).not.toBeInTheDocument();

    expect(screen.getByRole("link", { name: homeCopy.ctaBenefits })).toHaveAttribute(
      "href",
      "#benefits",
    );
    expect(screen.getByRole("link", { name: homeCopy.ctaPartners })).toHaveAttribute(
      "href",
      "#partners",
    );
    expect(screen.getByText("MILESTONES")).toBeInTheDocument();
  });

  it("renders every milestone title", () => {
    render(<Milestones />);
    for (const m of MILESTONES) {
      expect(screen.getByText(m.title)).toBeInTheDocument();
    }
  });

  it("exposes an anchor id and the storefront illustration", () => {
    const { container } = render(<Milestones />);
    expect(container.querySelector("#milestones")).not.toBeNull();
    const img = screen.getByRole("img", { name: /storefront/i });
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toMatch(/konbini-hero\.jpg$/);
  });
});
