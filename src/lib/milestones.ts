// src/lib/milestones.ts
export type MilestoneStatus = "done" | "current" | "upcoming";

export type Milestone = {
  id: string;
  title: string;
  description: string;
  status: MilestoneStatus;
};

export const MILESTONES: readonly Milestone[] = [
  {
    id: "site-ledger",
    title: "Public site & ledger live",
    description:
      "Neighbors can see every dollar in and out, and suggest spaces for a free shop.",
    status: "done",
  },
  {
    id: "pick-space",
    title: "Colorado Springs picks the place",
    description:
      "Locals nominate sheds, garages, empty buildings, and more across Colorado Springs, Colorado. The most-backed spot sets our first funding goal.",
    status: "current",
  },
  {
    id: "card-donations",
    title: "Online donations open",
    description:
      "Secure card gifts land on the public ledger automatically the moment they clear.",
    status: "upcoming",
  },
  {
    id: "hit-goal",
    title: "Hit the community goal",
    description:
      "We raise what the chosen Colorado Springs space needs to buy or lease — tracked in the open.",
    status: "upcoming",
  },
  {
    id: "secure-space",
    title: "Secure the building",
    description:
      "Lease or purchase closes. Expenses and receipts post to the ledger.",
    status: "upcoming",
  },
  {
    id: "doors-open",
    title: "Doors open",
    description:
      "Anyone in Colorado Springs can bring tools and materials. Community lockers keep gear safe overnight.",
    status: "upcoming",
  },
] as const;