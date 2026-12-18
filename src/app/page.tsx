import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { ExhibitionList } from "@/components/ExhibitionList";
import { ScaleWall } from "@/components/ScaleWall";
import { SectionHead } from "@/components/SectionHead";
import { WorkCard } from "@/components/WorkCard";
import { artist, mailto } from "@/content/artist";
import { details, places, studio, studioVideo } from "@/content/photos";
import { featuredWorks, formatDimensions, getWork, works } from "@/content/works";

import styles from "./page.module.css";

export default function Home() {
  const hero = getWork("mr-and-mrs-rutarindwa")!;
  const selected = featuredWorks.filter((w) => w.slug !== hero.slug);
  const toScale = ["uncle-seth-and-his-daughter", "mr-and-mrs-rutarindwa", "renatha-with-lavender"]
    .map((s) => getWork(s)!)
    .filter(Boolean);

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className="label">
              <span className="mark" />
              {artist.role} — {artist.city}, {artist.country}
            </p>
            <h1 className={styles.heroTitle}>
              Painting the faces <em>we inherit.</em>
            </h1>
            <p className={styles.heroIntro}>{artist.intro}</p>
            <div className={styles.heroActions}>
              <Link href="/works" className="btn">
                View the works <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="link">
                Commission a portrait
              </Link>
            </div>
          </div>

          <figure className={styles.heroWork}>
            <Link href={`/works/${hero.slug}`} className={styles.heroImage}>
              <ViewTransition name={`work-${hero.slug}`} share="morph" default="none">
                <Image
                  src={hero.image}
                  alt={hero.alt}
                  sizes="(max-width: 900px) 100vw, 46vw"
                  placeholder="blur"
                  preload
                />
              </ViewTransition>
            </Link>
            <figcaption className={styles.heroLabel}>
              <span>
                <em>{hero.title}</em>, {hero.year}
              </span>
              <span className="label">
                {hero.medium} · {formatDimensions(hero)}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className={styles.nameplate} aria-hidden="true">
          <span>Hirwa</span>
          <span className={styles.nameMarks}>
            <i className="mark" />
            <i className="mark mark--lime" />
            <i className="mark mark--cobalt" />
          </span>
          <span>
            <em>Bless</em>
          </span>
        </div>
      </section>

      {/* ---------------- Selected works ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead
          index="01"
          title={
            <>
              Selected <em>works</em>
            </>
          }
          aside={
            <Link href="/works" className="link">
              All {works.length} works
            </Link>
          }
        >
          Portraits built up in thick layers of acrylic, with newsprint, crossword grids and archival fragments pressed
          into the surface.
        </SectionHead>

        <div className={styles.selected}>
          {selected.map((w, i) => (
            <div key={w.slug} className={styles.selectedItem}>
              <WorkCard work={w} index={i} sizes="(max-width: 700px) 100vw, 40vw" />
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Statement ---------------- */}
      <section className={styles.statement}>
        <div className="container">
          <blockquote className="reveal">
            <p>
              “There are only two lasting bequests we can hope to give our children. One of these is <em>roots</em>,
              the other, <em>wings</em>.”
            </p>
            <footer className="label">— {artist.statementBy}</footer>
          </blockquote>
        </div>
      </section>

      {/* ---------------- To scale ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead
          index="02"
          title={
            <>
              Life <em>size</em>
            </>
          }
        >
          The large canvases stand 140 cm tall — family members painted close to the scale of the people who stand in
          front of them. Shown here to scale against a 170 cm figure.
        </SectionHead>
        <ScaleWall works={toScale} />
      </section>

      {/* ---------------- Studio ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead
          index="03"
          title={
            <>
              From the <em>studio</em>
            </>
          }
          aside={
            <Link href="/studio" className="link">
              Inside the studio
            </Link>
          }
        >
          Paint on every surface, works pinned edge to edge, and a line written on the wall:{" "}
          <em lang="rw">“{artist.studioWall}”</em>
        </SectionHead>

        <div className={styles.studio}>
          <figure className={`${styles.studioVideo} reveal`}>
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
          {[studio[0], studio[3], details[0]].map((p, i) => (
            <figure key={i} className={`${styles.studioImg} reveal`}>
              <Image src={p.image} alt={p.alt} sizes="(max-width: 700px) 50vw, 25vw" placeholder="blur" />
            </figure>
          ))}
        </div>
      </section>

      {/* ---------------- Exhibitions ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead
          index="04"
          title={
            <>
              Recent <em>exhibitions</em>
            </>
          }
        />
        <div className={styles.exhib}>
          <figure className={`${styles.exhibImg} reveal`}>
            <Image src={places.gallery.image} alt={places.gallery.alt} sizes="(max-width: 900px) 100vw, 35vw" placeholder="blur" />
          </figure>
          <ExhibitionList />
        </div>
      </section>

      {/* ---------------- Commission ---------------- */}
      <section className={styles.commission}>
        <div className={`container ${styles.commissionGrid}`}>
          <p className="label">
            <span className="mark mark--lime" />
            Commissions open
          </p>
          <h2 className={styles.commissionTitle}>
            Turn a family photograph into a painting <em>to hand down.</em>
          </h2>
          <ol className={styles.steps}>
            <li>
              <span>01</span>Send a photograph and a few words about the people in it.
            </li>
            <li>
              <span>02</span>Talk through size and timing with the artist.
            </li>
            <li>
              <span>03</span>The portrait is painted by hand in the Kigali studio.
            </li>
          </ol>
          <div className={styles.commissionActions}>
            <Link href="/contact" className="btn btn--light">
              Start an enquiry <span aria-hidden="true">→</span>
            </Link>
            <a href={mailto("Commission enquiry")} className="link">
              {artist.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
