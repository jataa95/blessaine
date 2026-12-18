export const artist = {
  name: "Hirwa Bless",
  alias: "Blessaine",
  role: "Visual artist",
  city: "Kigali",
  country: "Rwanda",
  timeZone: "Africa/Kigali",
  email: "blessjovial2@gmail.com",
  instagram: {
    handle: "bless_aine",
    url: "https://www.instagram.com/bless_aine/",
  },
  tagline: "Painting the faces we inherit.",
  intro:
    "Large figurative portraits in acrylic, collage and memory — of family, of elders, of the land that raised us.",
  bio: [
    "Hirwa Bless — known as Blessaine — is a visual artist living and working in Kigali, Rwanda.",
    "His paintings begin with people: parents, uncles, grandmothers, neighbours, often drawn from old family photographs. He rebuilds them at life scale in dense, gestural acrylic, letting newsprint, crossword grids and torn paper surface through the paint, and punctuating each canvas with small squares of neon colour.",
    "The work returns again and again to roots and belonging — what we inherit from those before us, what we pass on, and the land that holds it. Alongside the family portraits he makes pieces that answer history directly: on race, on memory, on love.",
  ],
  statement:
    "There are only two lasting bequests we can hope to give our children. One of these is roots, the other, wings.",
  statementBy: "Hodding Carter",
  studioWall: "Isi ntago ihagara kuko wowe utari kugenda.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const mailto = (subject: string, body = "") =>
  `mailto:${artist.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
