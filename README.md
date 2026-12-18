# Blessaine — Hirwa Bless

Portfolio for **Hirwa Bless (Blessaine)**, a figurative painter based in Kigali, Rwanda.
Instagram: [@bless_aine](https://www.instagram.com/bless_aine/)

Built with Next.js 16 (App Router). Every page is prerendered as static HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Deploy: import the repo into Vercel. No settings are needed. To give the sitemap and Open Graph tags the right domain, set
`NEXT_PUBLIC_SITE_URL=https://your-domain` (on Vercel, the production domain is detected automatically).

## Structure

```
src/
  content/            ← edit the site here (all copy and data)
    artist.ts           name, bio, contact, socials
    works.ts            every artwork: title, year, medium, size, series, image
    exhibitions.ts      exhibitions and collections
    photos.ts           studio, detail and artist photos
    types.ts
  assets/             source images (next/image resizes them and serves AVIF/WebP)
    works/ artist/ studio/ details/ places/
  components/         Header, Footer, WorkCard, WallLabel, ScaleWall, WorksBrowser, …
  app/
    page.tsx            home
    works/page.tsx      all works: filter by series, grid or index view
    works/[slug]/       one page per artwork (generated from works.ts)
    studio/ about/ contact/
    sitemap.ts robots.ts icon.svg
public/media/         studio video loop
```

## Adding or editing a work

1. Put the photo in `src/assets/works/`, about 2000px on the long edge.
2. Import it in `src/content/works.ts` and add an entry:

```ts
{
  slug: "mufasa",
  title: "Mufasa",
  year: 2025,
  medium: "Acrylic on canvas",
  dimensions: { h: 140, w: 120 },   // cm, height × width
  collection: "Private collection",
  series: "Portraits",
  image: mufasa,
  alt: "Describe the painting for screen readers.",
  featured: true,                    // show on the home page
}
```

The work gets its own page at `/works/mufasa`, and is added to the works index, the sitemap and the "More from" lists.

`workingTitle: true` marks a title as a placeholder, shown as *Untitled (…)*. Remove it once the artist confirms the real title.

## Design notes

- The palette is gallery-wall off-white and ink. The only accents are the small neon squares (pink, lime, cobalt, orange) that recur in his paintings.
- Fonts are Newsreader (display), Geist (text) and Geist Mono (wall-label captions).
- Each work page carries a museum-style wall label.
- *Life size* hangs the large canvases at their true relative scale next to a 170 cm figure.
- Clicking a painting morphs it into its own page, using React `<ViewTransition>`.
- The enquiry form has no backend: it opens the visitor's mail app with the message filled in.

All artworks and images © Hirwa Bless.
