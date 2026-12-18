import type { Metadata } from "next";
import Image from "next/image";

import { ExhibitionList } from "@/components/ExhibitionList";
import { PageTransition } from "@/components/motion/PageTransition";
import { SplitText } from "@/components/motion/SplitText";
import { SectionHead } from "@/components/SectionHead";
import { artist } from "@/content/artist";
import { collectedElsewhere } from "@/content/exhibitions";
import { places, portraits } from "@/content/photos";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: `${artist.name} (${artist.alias}) is a figurative painter living and working in ${artist.city}, ${artist.country}.`,
};

const facts = [
  { k: "Based in", v: `${artist.city}, ${artist.country}` },
  { k: "Practice", v: "Figurative painting" },
  { k: "Medium", v: "Acrylic & collage on canvas" },
  { k: "Scale", v: "Up to 140 × 120 cm" },
];

export default function AboutPage() {
  const [lead, ...rest] = artist.bio;
  return (
    <PageTransition>
      <div className={`container ${styles.intro}`}>
        <SectionHead as="h1" title={<SplitText text="About the *artist*" onLoad />} />

        <div className={styles.grid}>
          <figure className={`${styles.portrait} reveal-mask`}>
            <Image
              src={portraits.seated.image}
              alt={portraits.seated.alt}
              sizes="(max-width: 900px) 100vw, 40vw"
              placeholder="blur"
              preload
            />
            <figcaption className="label">
              {artist.name} in the studio, {artist.city}
            </figcaption>
          </figure>

          <div className={styles.text}>
            <p className={`${styles.lead} reveal`}>{lead}</p>
            {rest.map((p) => (
              <p key={p.slice(0, 24)} className="reveal">
                {p}
              </p>
            ))}

            <dl className={styles.facts}>
              {facts.map((f) => (
                <div key={f.k} className="reveal">
                  <dt className="label">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <figure className={styles.land}>
        <div data-parallax="0.18" className={styles.landImg}>
          <Image src={places.kigaliValley.image} alt={places.kigaliValley.alt} sizes="100vw" placeholder="blur" />
        </div>
        <figcaption className="container">
          <span className={styles.landText}>
            <SplitText text="Rwanda, *the heart of Africa.*" />
          </span>
        </figcaption>
      </figure>

      <section className={`container ${styles.section}`}>
        <SectionHead id="exhibitions" title={<SplitText text="Exhibitions & *collections*" />}>
          Selected exhibitions to date. Works are also held in private collections, including{" "}
          <em>Uncle Seth and His Daughter</em> and {collectedElsewhere.join(", ")}.
        </SectionHead>
        <ExhibitionList />
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.portraitStrip}>
          {[portraits.armsCrossed, portraits.portrait1, portraits.schiele, portraits.cap].map((p) => (
            <figure key={p.alt} className="reveal-mask">
              <Image src={p.image} alt={p.alt} sizes="(max-width: 700px) 50vw, 25vw" placeholder="blur" />
            </figure>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
