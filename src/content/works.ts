import type { Series, Work } from "./types";

import rutarindwa from "@/assets/works/rutarindwa.jpg";
import uncleSeth from "@/assets/works/uncle-seth.jpg";
import renatha from "@/assets/works/renatha.jpg";
import manCar from "@/assets/works/man-car.jpg";
import pinkBowler from "@/assets/works/pink-bowler-studio.jpg";
import whiteSuit from "@/assets/works/white-suit.jpg";
import blueEyed from "@/assets/works/blue-eyed-studio.jpg";
import familyGreen from "@/assets/works/family-green.jpg";
import greenFieldBoy from "@/assets/works/green-field-boy.jpg";
import smallBlue from "@/assets/works/small-blue-figure.jpg";
import smallGrey from "@/assets/works/small-grey-figure.jpg";
import smallSmoker from "@/assets/works/small-smoker.jpg";
import penSketch from "@/assets/works/drawing-pen-sketch.jpg";

const ACRYLIC = "Acrylic on canvas";
const LARGE = { h: 140, w: 120 };

/**
 * Ordered as they appear on the site. Titles marked `workingTitle` are
 * descriptive placeholders until the artist confirms the real titles.
 */
export const works: Work[] = [
  {
    slug: "mr-and-mrs-rutarindwa",
    title: "Mr & Mrs Rutarindwa",
    year: 2026,
    medium: ACRYLIC,
    dimensions: { h: 100, w: 100 },
    series: "Family",
    image: rutarindwa,
    alt: "A couple standing side by side — she in a white dress, he in a brown suit, tie and hat — against a grey-green ground.",
    note: "A couple painted from an old family photograph, their clothes worked in thick, scraped paint with flecks of neon.",
    quote: {
      text: "There are only two lasting bequests we can hope to give our children. One of these is roots, the other, wings.",
      by: "Hodding Carter",
    },
    exhibitions: ["the-inheritance-of-belonging"],
    featured: true,
  },
  {
    slug: "uncle-seth-and-his-daughter",
    title: "Uncle Seth and His Daughter",
    medium: ACRYLIC,
    dimensions: LARGE,
    collection: "Private collection",
    series: "Family",
    image: uncleSeth,
    alt: "A man in a hat and maroon jacket stands with his hand on the shoulder of a small girl in a white dress.",
    quote: {
      text: "The world needs good dads, it needs good mums. The world needs more love.",
      by: "Hirwa Bless",
    },
    featured: true,
  },
  {
    slug: "renatha-with-lavender",
    title: "Renatha with Lavender",
    year: 2026,
    medium: ACRYLIC,
    dimensions: LARGE,
    series: "Portraits",
    image: renatha,
    alt: "A seated woman in a red top holds a bouquet of lavender, set against a hot pink and grey ground.",
    featured: true,
  },
  {
    slug: "untitled-maroon-suit",
    title: "Maroon Suit",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Portraits",
    image: manCar,
    alt: "A man in a maroon three-piece suit and hat stands beside a vintage black car under a pink sky.",
    featured: true,
  },
  {
    slug: "untitled-pink-bowler",
    title: "Pink Bowler",
    workingTitle: true,
    medium: "Acrylic and collage on canvas",
    series: "Portraits",
    image: pinkBowler,
    alt: "Portrait of a man in a bowler hat against a hot pink ground, collaged paper at his collar, pinned to the studio wall.",
    featured: true,
  },
  {
    slug: "untitled-seated-man",
    title: "Seated Man",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Portraits",
    image: whiteSuit,
    alt: "A seated man in a hat and pale suit with a red tie against a grey-blue ground.",
    featured: true,
  },
  {
    slug: "untitled-blue-eyes",
    title: "Blue Eyes",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Portraits",
    image: blueEyed,
    alt: "Portrait of a man in a dark suit and tie with pale blue eyes against a teal ground, pinned to the studio wall.",
    note: "Made in reflection on Jane Elliott's “blue eyes / brown eyes” exercise. #noroomforracism",
    featured: true,
  },
  {
    slug: "untitled-family-in-the-field",
    title: "Family in the Field",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Family",
    image: familyGreen,
    alt: "A couple holding a baby stand in a green field, houses and a pale yellow sky behind them.",
  },
  {
    slug: "untitled-boy-in-green",
    title: "Boy in Green",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Portraits",
    image: greenFieldBoy,
    alt: "A bare-chested boy stands in a green field under a pale blue sky.",
  },
  {
    slug: "study-figure-on-blue",
    title: "Figure on Blue",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Small works",
    image: smallBlue,
    alt: "Small study of a figure in red and orange on a blue ground, on a paint-splattered wall.",
  },
  {
    slug: "study-figure-on-grey",
    title: "Figure on Grey",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Small works",
    image: smallGrey,
    alt: "Small study of a figure on a grey ground, on a paint-splattered wall.",
  },
  {
    slug: "study-man-smoking",
    title: "Man Smoking",
    workingTitle: true,
    medium: ACRYLIC,
    series: "Small works",
    image: smallSmoker,
    alt: "Small dark portrait of a man smoking, on a blue ground, pinned to the studio rail.",
  },
  {
    slug: "pen-study",
    title: "Pen Study",
    workingTitle: true,
    medium: "Ink on paper",
    series: "Drawings",
    image: penSketch,
    alt: "Pen drawing of a face in dense, fine contour lines beside looser sketches.",
  },
];

export const seriesOrder: Series[] = ["Family", "Portraits", "Small works", "Drawings"];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);

export const featuredWorks = works.filter((w) => w.featured);

export const displayTitle = (w: Work) => (w.workingTitle ? `Untitled (${w.title})` : w.title);

export const formatDimensions = (w: Work) => {
  if (!w.dimensions) return undefined;
  const { h, w: width } = w.dimensions;
  const inch = (cm: number) => (cm / 2.54).toFixed(1);
  return `${h} × ${width} cm (${inch(h)} × ${inch(width)} in)`;
};

export const adjacentWorks = (slug: string) => {
  const i = works.findIndex((w) => w.slug === slug);
  return {
    prev: works[(i - 1 + works.length) % works.length],
    next: works[(i + 1) % works.length],
  };
};
