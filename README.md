# Blessaine — Hirwa Bless

Portfolio site for **Hirwa Bless (Blessaine)**, a figurative painter based in Kigali, Rwanda.
Instagram: [@bless_aine](https://www.instagram.com/bless_aine/)

## Structure

A static site with no build step:

- `index.html`: all sections (Works, About, Exhibitions, Studio, Contact)
- `styles.css`: layout and typography (Instrument Serif and Inter, from Google Fonts)
- `main.js`: mobile menu, artwork lightbox (keyboard: ← → Esc), scroll reveal
- `images/`: artworks and photos as WebP, each in two sizes: `name.webp` (1600px) and `name-sm.webp` (800px)
- `media/`: a short, muted studio video loop and its poster frame

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Import the repo into Vercel (Framework preset: **Other**, no build command, output directory `.`).
Netlify or GitHub Pages also work as-is.

## Editing works

Each artwork is a `<figure class="work">` in the `#works` section of `index.html`.
To add one, export the photo to WebP at 1600px and 800px (`-sm`), then copy an existing figure block.
Titles shown as *Untitled (…)* are working titles: replace them with the artist's real titles.

All artworks and images © Hirwa Bless.
