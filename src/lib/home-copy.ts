import { CITY, CITY_SHORT } from "./city";

export const homeCopy = {
  metaTitle: `Open Bench — a community built makers space in ${CITY}`,
  metaDescription: `Donate toward a free community makerspace in ${CITY}. Every dollar is logged on a public ledger, and neighbors pick the building.`,
  ogTitle: `Open Bench · ${CITY_SHORT}`,
  ogDescription: `A free makerspace for ${CITY} — funded by neighbors, tracked on a public ledger.`,
  heroTagline: "a community built makers space",
  heroBody: `We're raising money in ${CITY} to buy or lease a space where anyone can build, fix and make — for free, forever. Every dollar is logged in public. None of it goes in anyone's pocket.`,
  spacesIntro: `There's no fixed target yet. Know an empty shed in Old Colorado City, a garage off Academy, or an unused building anywhere in ${CITY}? Add it. The most-backed spot becomes our first goal — and the space grows as we do.`,
  neighborhoodPlaceholder: "e.g. Old Colorado City, Briargate",
  titlePlaceholder: "Old firehouse near Tejon",
  footer: `Open Bench · ${CITY} · Free forever. No memberships, no fees, no exceptions.`,
} as const;
