export type PartnerOrg = {
  id: string;
  name: string;
  ein?: string;
  city: string;
  website: string;
  focus: string;
  whyFit: string;
  outreach: "not_contacted";
};

/**
 * Local 501(c)(3) candidates for in-person outreach.
 * None of these orgs have been contacted yet.
 */
export const PARTNER_ORGS: readonly PartnerOrg[] = [
  {
    id: "ppm",
    name: "Pikes Peak Makerspace",
    ein: "81-0876257",
    city: "Colorado Springs, CO",
    website: "https://www.pikespeakmakerspace.org/",
    focus: "Shared tools, classes, maker community",
    whyFit: "Existing shared-tool nonprofit — strongest peer collaborator for a free community shop.",
    outreach: "not_contacted",
  },
  {
    id: "concrete-couch",
    name: "Concrete Couch",
    ein: "20-2325992",
    city: "Colorado Springs, CO",
    website: "https://www.concretecouch.org/",
    focus: "Public art, Fab Lab, community builds",
    whyFit: "Already runs hands-on creative and build programs for neighbors of all ages.",
    outreach: "not_contacted",
  },
  {
    id: "challenger",
    name: "Colorado Consortium for Earth and Space Science Education (Challenger Learning Center)",
    ein: "84-1497653",
    city: "Colorado Springs, CO",
    website: "https://www.challengercolorado.org/",
    focus: "STEM education & family programs",
    whyFit: "Hands-on STEM learning — a free shop can host experiments, builds, and teacher workshops.",
    outreach: "not_contacted",
  },
  {
    id: "kids-on-bikes",
    name: "Kids On Bikes",
    ein: "20-2820211",
    city: "Colorado Springs, CO",
    website: "https://kidsonbikes.net/",
    focus: "Youth bike repair & earn-a-bike",
    whyFit: "Repair culture and mentoring — natural fit for shared tools and teach-back nights.",
    outreach: "not_contacted",
  },
  {
    id: "diakonia",
    name: "Project Diakonia",
    ein: "27-2274120",
    city: "Colorado Springs, CO",
    website: "https://projectdiakonia.org/",
    focus: "Construction skills & job readiness",
    whyFit: "Work-based learning for young adults — Open Bench can extend practice space and mentoring.",
    outreach: "not_contacted",
  },
  {
    id: "mt-carmel",
    name: "Mt. Carmel Veterans Service Center",
    ein: "81-1652178",
    city: "Colorado Springs, CO",
    website: "https://veteranscenter.org/",
    focus: "Veteran transition & employment",
    whyFit: "Connects veterans to skills and employers — a free shop supports reskilling and making.",
    outreach: "not_contacted",
  },
  {
    id: "friends-ppld",
    name: "Friends of the Pikes Peak Library District",
    ein: "23-7006973",
    city: "Colorado Springs, CO",
    website: "https://www.friendsofppld.org/",
    focus: "Library programs & community spaces",
    whyFit: "Library reach and free programming — strong channel for workshops and access.",
    outreach: "not_contacted",
  },
  {
    id: "inside-out",
    name: "Inside Out Youth Services",
    ein: "74-2225140",
    city: "Colorado Springs, CO",
    website: "https://insideoutys.org/",
    focus: "Safe space & life skills for youth 13–24",
    whyFit: "Creative and life-skills programming — a free bench can host inclusive make nights.",
    outreach: "not_contacted",
  },
  {
    id: "cottonwood",
    name: "Cottonwood Center for the Arts",
    city: "Colorado Springs, CO",
    website: "https://cottonwoodcenterforthearts.com/",
    focus: "Studios, galleries, classes",
    whyFit: "Artist studios and public classes — partners who already gather makers in one building.",
    outreach: "not_contacted",
  },
  {
    id: "chancecart",
    name: "ChanceCart Inc.",
    city: "Colorado Springs, CO",
    website: "https://chancecart.org/",
    focus: "Refurbished computers & digital skills",
    whyFit: "Hardware reuse and teaching — pairs with a shop for repair, design, and coding crafts.",
    outreach: "not_contacted",
  },
] as const;
