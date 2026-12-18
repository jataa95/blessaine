import type { Exhibition } from "./types";

/**
 * Only what the artist has published. Add venue / dates as they are confirmed.
 */
export const exhibitions: Exhibition[] = [
  {
    slug: "land-that-raised-us",
    title: "Land That Raised Us",
    when: "Ongoing",
    kind: "Exhibition",
    works: [],
    otherWorks: ["Family of Sebanani, 2025 — acrylic on canvas, 140 × 120 cm"],
  },
  {
    slug: "the-inheritance-of-belonging",
    title: "The Inheritance of Belonging",
    when: "2026",
    kind: "Exhibition",
    works: ["mr-and-mrs-rutarindwa"],
  },
  {
    slug: "black-effect-gallery",
    title: "Black Effect Gallery",
    venue: "Black Effect Gallery",
    when: "Presentation",
    kind: "Group",
    works: [],
    otherWorks: ["Untitled — acrylic on canvas, 30 × 40 cm"],
  },
];

/** Works placed in private collections that are not pictured on the site. */
export const collectedElsewhere = ["Mufasa (2025)"];
