export type BenefitSide = "llc" | "nonprofit" | "both";

export type PartnershipBenefit = {
  id: string;
  side: BenefitSide;
  title: string;
  detail: string;
  scope: "federal" | "colorado" | "community";
  sourceLabel: string;
  sourceUrl: string;
};

/**
 * High-level partnership benefits for an LLC working with a 501(c)(3).
 * Educational summary only — not tax, legal, or accounting advice.
 */
export const PARTNERSHIP_BENEFITS: readonly PartnershipBenefit[] = [
  {
    id: "llc-charitable-deduction",
    side: "llc",
    title: "Charitable contribution deductions (federal)",
    detail:
      "Cash or property gifts to a qualifying 501(c)(3) can be deductible for pass-through owners or a C-corporation, subject to IRS percentage limits and substantiation. Payments tied to substantial return benefits are not fully deductible as gifts.",
    scope: "federal",
    sourceLabel: "IRS Publication 526",
    sourceUrl: "https://www.irs.gov/publications/p526",
  },
  {
    id: "llc-sponsorship",
    side: "llc",
    title: "Qualified sponsorship & community goodwill",
    detail:
      "Program support can be structured as a qualified sponsorship (name/logo acknowledgment without detailed advertising). That advances community goodwill while following IRS sponsorship rules; advertising-like promotions are treated differently.",
    scope: "federal",
    sourceLabel: "IRS — Advertising or qualified sponsorship payments",
    sourceUrl: "https://www.irs.gov/charities-non-profits/advertising-or-qualified-sponsorship-payments",
  },
  {
    id: "llc-in-kind",
    side: "llc",
    title: "In-kind tools, materials, and expertise",
    detail:
      "Donated equipment or inventory that advances the nonprofit’s exempt purpose may qualify as a noncash contribution when properly valued and documented (Form 8283 / appraisals as required).",
    scope: "federal",
    sourceLabel: "IRS Form 8283 instructions",
    sourceUrl: "https://www.irs.gov/instructions/i8283",
  },
  {
    id: "np-exempt-purchases",
    side: "nonprofit",
    title: "Colorado sales & use tax relief on charitable purchases",
    detail:
      "Qualifying charitable organizations can purchase for their regular charitable functions exempt from Colorado state sales/use tax (and certain district taxes) when buying with organization funds under DOR rules. Home-rule city taxes may differ.",
    scope: "colorado",
    sourceLabel: "Colorado DOR — Charitable organizations",
    sourceUrl: "https://tax.colorado.gov/sales-use-tax-topics-charitable-organizations",
  },
  {
    id: "np-sponsorship-income",
    side: "nonprofit",
    title: "Qualified sponsorship support (not UBI)",
    detail:
      "Cash or property from a business can be a qualified sponsorship payment excluded from unrelated business income when the nonprofit only acknowledges the sponsor without substantial advertising-style return benefits.",
    scope: "federal",
    sourceLabel: "IRS — Qualified sponsorship payments",
    sourceUrl: "https://www.irs.gov/charities-non-profits/advertising-or-qualified-sponsorship-payments",
  },
  {
    id: "np-capacity",
    side: "nonprofit",
    title: "Program capacity without building alone",
    detail:
      "A mission-aligned LLC can supply shop access, volunteers, tools, and operations so the 501(c)(3) expands educational and community programs without standing up a full makerspace from scratch — as long as private benefit rules are respected.",
    scope: "community",
    sourceLabel: "IRS — Inurement / private benefit",
    sourceUrl: "https://www.irs.gov/charities-non-profits/charitable-organizations/inurement-private-benefit-charitable-organizations",
  },
  {
    id: "both-community",
    side: "both",
    title: "Stronger local fabric",
    detail:
      "A free community shop gives neighbors a shared place to make, teach, and help each other — advancing charitable education/community purposes while the LLC lives its values in public.",
    scope: "community",
    sourceLabel: "Open Bench partnership model",
    sourceUrl: "https://github.com/the-adub-squeeze/open-bench",
  },
  {
    id: "co-ez-ask",
    side: "llc",
    title: "Possible Colorado credits (fact-specific)",
    detail:
      "Colorado lists credits such as Enterprise Zone contribution / job-training credits and Opportunity Now training-facility credits. These are not automatic for every 501(c)(3) partnership — certification and CPA review are required.",
    scope: "colorado",
    sourceLabel: "Colorado DOR — Income tax credits",
    sourceUrl: "https://tax.colorado.gov/income-tax-credits",
  },
] as const;

export const BENEFITS_DISCLAIMER =
  "Plain-language overview for outreach conversations — not tax, legal, or accounting advice. Confirm any gift, sponsorship, or joint program with a Colorado CPA and nonprofit counsel.";

export const SIDE_LABEL: Record<BenefitSide, string> = {
  llc: "For the LLC",
  nonprofit: "For the 501(c)(3)",
  both: "For both",
};
