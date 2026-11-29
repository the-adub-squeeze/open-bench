import { CITY, CITY_SHORT } from "./city";

/** Update when the Open Bench GoFundMe campaign URL is finalized. */
export const GOFUNDME_URL = "https://www.gofundme.com/f/open-bench-colorado-springs";

export const homeCopy = {
  metaTitle: `Open Bench — a community built makers space in ${CITY}`,
  metaDescription: `Donate toward a free community makerspace in ${CITY}. Every dollar is logged on a public ledger, and neighbors pick the building.`,
  ogTitle: `Open Bench · ${CITY_SHORT}`,
  ogDescription: `A free makerspace for ${CITY} — funded by neighbors, tracked on a public ledger.`,
  heroTagline: "a community built makers space",
  heroBody: `We're raising money for a community-driven makerspace — with a live ledger and suggestions for where the space should be — so we all have a place to go make. Bring your speakers, your microphones, your table saws, your canvases, your 35mm film, whatever you use to express yourself and need a space to work on it. That's what this place will be.`,
  spacesIntro: `There's no fixed target yet. Know an empty shed in Old Colorado City, a garage off Academy, or an unused building anywhere in ${CITY}? Add it. The most-backed spot becomes our first goal — and the space grows as we do.`,
  neighborhoodPlaceholder: "e.g. Old Colorado City, Briargate",
  titlePlaceholder: "Old firehouse near Tejon",
  footer: `Open Bench · ${CITY} · Free forever. No memberships, no fees, no exceptions.`,
  gofundmeLabel: "GoFundMe",
  ledgerLabel: "Live ledger",
  suggestLabel: "Suggest a space",
} as const;
