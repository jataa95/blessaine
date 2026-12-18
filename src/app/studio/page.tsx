import type { Metadata } from "next";
import Image from "next/image";

import { SectionHead } from "@/components/SectionHead";
import { artist } from "@/content/artist";
import { details, studio, studioVideo } from "@/content/photos";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Studio",
  description: `Inside ${artist.name}'s studio in ${artist.city}: works in progress, process and close-up details.`,
};

export default function StudioPage() {
  return (
    <div className="container" style={{ paddingTop: "clamp(2.5rem, 6vw, 5rem)" }}>
      <SectionHead
        as="h1"
        title={
          <>
            The <em>studio</em>
          </>
        }
      >
        Paint on every surface, works pinned edge to edge, and a line written on the wall:{" "}
        <em lang="rw">“{artist.studioWall}”</em>
      </SectionHead>

      <div className={styles.feature}>
        <figure className={styles.video}>
          <video
            src={studioVideo.src}
            poster={studioVideo.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={studioVideo.label}
          />
        </figure>
        <div className={styles.featureText}>
          <p className="label">
            <span className="mark mark--orange" />
            Process
          </p>
          <p className={styles.featureLead}>
            Each canvas starts loose and loud — then the figures are built up in layers, scraped back, collaged and
            painted over again.
          </p>
        </div>
      </div>

      <div className={styles.masonry}>
        {studio.map((p) => (
          <figure key={p.alt} className={`${styles.photo} reveal`}>
            <Image src={p.image} alt={p.alt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" placeholder="blur" />
            {p.caption && <figcaption className="label">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <section className={styles.section}>
        <SectionHead
          title={
            <>
              Up <em>close</em>
            </>
          }
        >
          Newsprint, crossword squares and torn photographs sit under and over the paint, with small squares of neon
          scattered across the surface.
        </SectionHead>
        <div className={styles.details}>
          {details.map((p, i) => (
            <figure key={p.alt} className={`${styles.detail} reveal`}>
              <Image src={p.image} alt={p.alt} sizes="(max-width: 700px) 50vw, 25vw" placeholder="blur" />
              <figcaption className="label">Detail {String(i + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
