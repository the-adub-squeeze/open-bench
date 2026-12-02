export type MilestoneStatus = "done" | "current" | "upcoming";

export type Milestone = {
  id: string;
  title: string;
  description: string;
  status: MilestoneStatus;
};

export const MILESTONES: readonly Milestone[] = [
  {
    id: "site-live",
    title: "Public site live",
    description:
      "Open Bench is on the web so neighbors and mission-aligned partners can see the vision clearly.",
    status: "done",
  },
  {
    id: "partner-outreach",
    title: "In-person 501(c)(3) outreach",
    description:
      "Meet local nonprofits one by one — explain mutual benefits, listen, and find the right program fit. None contacted yet.",
    status: "current",
  },
  {
    id: "llc-nonprofit-terms",
    title: "Agree partnership terms",
    description:
      "With counsel and a CPA, structure sponsorship, in-kind support, and program roles so both the LLC and the 501(c)(3) stay compliant.",
    status: "upcoming",
  },
  {
    id: "shared-shop",
    title: "Stand up the shared shop",
    description:
      "Tools, benches, safety rules, and hours — a free place to make, teach, and help each other.",
    status: "upcoming",
  },
  {
    id: "doors-open",
    title: "Doors open to the community",
    description:
      "Anyone can bring speakers, mics, saws, canvases, 35mm film — whatever they use to express themselves — and have a space to work.",
    status: "upcoming",
  },
] as const;
