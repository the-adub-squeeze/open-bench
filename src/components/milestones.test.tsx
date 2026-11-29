import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Milestones } from "./milestones";
import { MILESTONES } from "@/lib/milestones";
import { GOFUNDME_URL, homeCopy } from "@/lib/home-copy";

describe("Milestones", () => {
  it("renders Open Bench and community makerspace tagline", () => {
    render(<Milestones />);
    expect(screen.getByRole("heading", { name: "Open Bench" })).toBeInTheDocument();
    expect(screen.getByText(homeCopy.heroTagline)).toBeInTheDocument();
  });

  it("renders updated intro copy and three action buttons", () => {
    render(<Milestones />);
    expect(screen.getByText(homeCopy.heroBody)).toBeInTheDocument();
    expect(screen.queryByText("never too")).not.toBeInTheDocument();
    expect(screen.queryByText("far away")).not.toBeInTheDocument();
    expect(screen.queryByText("always there")).not.toBeInTheDocument();

    const gofundme = screen.getByRole("link", { name: homeCopy.gofundmeLabel });
    expect(gofundme).toHaveAttribute("href", GOFUNDME_URL);
    expect(gofundme).toHaveAttribute("target", "_blank");

    expect(screen.getByRole("link", { name: homeCopy.ledgerLabel })).toHaveAttribute(
      "href",
      "#ledger",
    );
    expect(screen.getByRole("link", { name: homeCopy.suggestLabel })).toHaveAttribute(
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

  it("exposes an anchor id and the storefront illustration", () => {
    const { container } = render(<Milestones />);
    expect(container.querySelector("#milestones")).not.toBeNull();
    const img = screen.getByRole("img", { name: /storefront/i });
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toMatch(/konbini-hero\.jpg$/);
  });
});
