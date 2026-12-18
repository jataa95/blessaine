import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import Script from "next/script";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Cursor } from "@/components/motion/Cursor";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { artist } from "@/content/artist";
import { portraits } from "@/content/photos";

import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description = `${artist.name} (${artist.alias}) is a figurative painter based in ${artist.city}, ${artist.country}, making large acrylic portraits of family, memory and belonging.`;

export const metadata: Metadata = {
  metadataBase: new URL(artist.siteUrl),
  title: {
    default: `${artist.alias} — ${artist.name}, painter · ${artist.city}`,
    template: `%s — ${artist.alias}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: artist.alias,
    title: `${artist.alias} — ${artist.name}`,
    description,
    images: [{ url: portraits.armsCrossed.image.src, alt: portraits.armsCrossed.alt }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0c0b0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `js` is added before paint so reveal animations never hide content without JavaScript.
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <Script id="js-flag" strategy="beforeInteractive">
          {`document.documentElement.classList.add("js")`}
        </Script>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MotionRoot />
        <Cursor />
      </body>
    </html>
  );
}
