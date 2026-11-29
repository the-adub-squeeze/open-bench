// src/components/milestones.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Milestones } from "./milestones";
import { MILESTONES } from "@/lib/milestones";

describe("Milestones", () => {
  it("renders the poster brand header and Colorado Springs, Colorado", () => {
    render(<Milestones />);
    expect(screen.getByRole("heading", { name: "Open Bench" })).toBeInTheDocument();
    expect(screen.getByText("Colorado Springs, Colorado")).toBeInTheDocument();
  });

  it("renders slogan phrases and vertical milestones accent", () => {
    render(<Milestones />);
    expect(screen.getByText("never too")).toBeInTheDocument();
    expect(screen.getByText("far away")).toBeInTheDocument();
    expect(screen.getByText("always there")).toBeInTheDocument();
    expect(screen.getByText("MILESTONES")).toBeInTheDocument();
  });

  it("renders every milestone title", () => {
    render(<Milestones />);
    for (const m of MILESTONES) {
      expect(screen.getByText(m.title)).toBeInTheDocument();
    }
  });

  it("exposes an anchor id and workshop illustration", () => {
    const { container } = render(<Milestones />);
    expect(container.querySelector("#milestones")).not.toBeNull();
    expect(screen.getByRole("img", { name: /workshop/i })).toBeInTheDocument();
  });
});
