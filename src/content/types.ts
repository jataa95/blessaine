import type { StaticImageData } from "next/image";

export type Series = "Family" | "Portraits" | "Small works" | "Drawings";

export interface Dimensions {
  /** Height in centimetres. */
  h: number;
  /** Width in centimetres. */
  w: number;
}

export interface Quote {
  text: string;
  by: string;
}

export interface Work {
  slug: string;
  title: string;
  /**
   * True when the title is a descriptive placeholder rather than the
   * artist's own title. Rendered as "Untitled (…)".
   */
  workingTitle?: boolean;
  year?: number;
  medium: string;
  dimensions?: Dimensions;
  collection?: string;
  series: Series;
  image: StaticImageData;
  alt: string;
  /** One or two sentences shown on the work page. */
  note?: string;
  quote?: Quote;
  /** Exhibition slugs. */
  exhibitions?: string[];
  featured?: boolean;
}

export interface Exhibition {
  slug: string;
  title: string;
  venue?: string;
  /** Free text: a year, "Ongoing", etc. */
  when: string;
  /** Work slugs, when the work has a page on the site. */
  works: string[];
  /** Works shown but not pictured on the site. */
  otherWorks?: string[];
  kind: "Solo" | "Group" | "Exhibition";
}

export interface Photo {
  image: StaticImageData;
  alt: string;
  caption?: string;
}
