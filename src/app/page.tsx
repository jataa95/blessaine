import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";

import { ExhibitionList } from "@/components/ExhibitionList";
import { Marquee } from "@/components/motion/Marquee";
import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { SplitText } from "@/components/motion/SplitText";
import { ScaleWall } from "@/components/ScaleWall";
import { SectionHead } from "@/components/SectionHead";
import { WorkCard } from "@/components/WorkCard";
import { artist, mailto } from "@/content/artist";
import { details, places, studio, studioVideo } from "@/content/photos";
import { featuredWorks, formatDimensions, getWork, works } from "@/content/works";

import styles from "./page.module.css";

/** Neon squares drifting around the hero, echoing the marks in the paintings. */
const SQUARES = [
  { top: "14%", left: "46%", size: 14, color: "var(--pink)", speed: -0.25, dur: 9 },
  { top: "72%", left: "6%", size: 10, color: "var(--lime)", speed: 0.18, dur: 11 },
  { top: "30%", left: "93%", size: 18, color: "var(--cobalt)", speed: -0.35, dur: 13 },
  { top: "86%", left: "52%", size: 8, color: "var(--orange)", speed: 0.3, dur: 8 },
  { top: "8%", left: "18%", size: 6, color: "var(--lime)", speed: -0.15, dur: 10 },
  { top: "58%", left: "40%", size: 9, color: "var(--pink)", speed: 0.22, dur: 12 },
];

/** The nameplate's letters, each with a running index for the staggered rise. */
const NAME = ["Hirwa", "Bless"].map((word, w, words) => {
  const before = words.slice(0, w).join("").length;
  return word.split("").map((ch, j) => ({ ch, i: before + j }));
});

export default function Home() {
  const hero = getWork("mr-and-mrs-rutarindwa")!;
  const selected = featuredWorks.filter((w) => w.slug !== hero.slug);
  const toScale = ["uncle-seth-and-his-daughter", "mr-and-mrs-rutarindwa", "renatha-with-lavender"]
    .map((s) => getWork(s))
    .filter((w) => w !== undefined);

  return (
    <PageTransition>
      {/* ---------------- Hero ---------------- */}
      <section className={styles.hero}>
        <div className={styles.squares} aria-hidden="true">
          {SQUARES.map((s, i) => (
            <span key={i} className={styles.squareSlot} style={{ top: s.top, left: s.left }}>
              <i
                data-parallax={s.speed}
                className={styles.square}
                style={
                  {
                    width: s.size,
                    height: s.size,
                    background: s.color,
                    "--dur": `${s.dur}s`,
                    "--delay": `${0.8 + i * 0.12}s`,
                  } as CSSProperties
                }
              />
            </span>
          ))}
        </div>

        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className={`label ${styles.load}`} style={{ "--delay": "0.3s" } as CSSProperties}>
              <span className="mark" />
              {artist.role} — {artist.city}, {artist.country}
            </p>
            <h1 className={styles.heroTitle}>
              <SplitText text="Painting the faces *we inherit.*" onLoad delay="350ms" />
            </h1>
            <p className={`${styles.heroIntro} ${styles.load}`} style={{ "--delay": "0.95s" } as CSSProperties}>
              {artist.intro}
            </p>
            <div className={`${styles.heroActions} ${styles.load}`} style={{ "--delay": "1.1s" } as CSSProperties}>
              <Link href="/works" className="btn">
                View the works <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="link">
                Commission a portrait
              </Link>
            </div>
          </div>

          <figure className={styles.heroWork}>
            <div data-parallax="-0.08">
              <Link href={`/works/${hero.slug}`} className={styles.heroImage} data-cursor="View">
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
              <figcaption
                className={`${styles.heroLabel} ${styles.load}`}
                style={{ "--delay": "1.3s" } as CSSProperties}
              >
                <span>
                  <em>{hero.title}</em>, {hero.year}
                </span>
                <span className="label">
                  {hero.medium} · {formatDimensions(hero)}
                </span>
              </figcaption>
            </div>
          </figure>
        </div>

        <div className={styles.nameplateWrap} aria-hidden="true">
          <div className={styles.nameplate} data-parallax="-0.12">
            {NAME.map((letters, w) => (
              <span key={w} className={styles.nameWord}>
                {letters.map(({ ch, i }) => (
                  <span key={i} className={styles.letter}>
                    <span style={{ "--i": i } as CSSProperties}>{w === 1 ? <em>{ch}</em> : ch}</span>
                  </span>
                ))}
                {w === 0 && (
                  <span className={styles.nameMarks}>
                    <i className="mark" />
                    <i className="mark mark--lime" />
                    <i className="mark mark--cobalt" />
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={["Family", "Memory", "Belonging", "Kigali", "Roots", "Wings", "Acrylic & collage"]} outline />

      {/* ---------------- Selected works ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead
          index="01"
          title={<SplitText text="Selected *works*" />}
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
              <div data-parallax={i % 2 ? "-0.07" : "0.03"}>
                <WorkCard work={w} index={i} sizes="(max-width: 700px) 100vw, 40vw" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Statement ---------------- */}
      <section className={styles.statement}>
        <div className={styles.glowGreen} aria-hidden="true" />
        <div className="container">
          <p className={`label ${styles.statementLabel} reveal`}>
            <span className="mark mark--lime" />
            On roots
          </p>
          <ScrollWords
            className={styles.statementText}
            text="“There are only two lasting bequests we can hope to give our children. One of these is *roots*, the other, *wings*.”"
          />
          <p className={`label ${styles.statementBy} reveal`}>— {artist.statementBy}</p>
        </div>
      </section>

      {/* ---------------- To scale ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead index="02" title={<SplitText text="Life *size*" />}>
          The large canvases stand 140 cm tall — family members painted close to the scale of the people who stand in
          front of them. Shown here to scale against a 170 cm figure.
        </SectionHead>
        <ScaleWall works={toScale} />
      </section>

      {/* ---------------- Studio ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead
          index="03"
          title={<SplitText text="From the *studio*" />}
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
          <figure className={`${styles.studioVideo} reveal-mask`}>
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
            <figure key={i} className={`${styles.studioImg} reveal-mask`}>
              <Image src={p.image} alt={p.alt} sizes="(max-width: 700px) 50vw, 25vw" placeholder="blur" />
            </figure>
          ))}
        </div>
      </section>

      <div className={styles.section}>
        <Marquee
          reverse
          items={[
            "Mr & Mrs Rutarindwa",
            "Uncle Seth and His Daughter",
            "Renatha with Lavender",
            "Mufasa",
            "Family of Sebanani",
          ]}
        />
      </div>

      {/* ---------------- Exhibitions ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHead index="04" title={<SplitText text="Recent *exhibitions*" />} />
        <div className={styles.exhib}>
          <figure className={`${styles.exhibImg} reveal-mask`}>
            <div data-parallax="0.06">
              <Image
                src={places.gallery.image}
                alt={places.gallery.alt}
                sizes="(max-width: 900px) 100vw, 35vw"
                placeholder="blur"
              />
            </div>
          </figure>
          <ExhibitionList />
        </div>
      </section>

      {/* ---------------- Commission ---------------- */}
      <section className={styles.commission}>
        <div className={styles.glowPink} aria-hidden="true" />
        <div className={`container ${styles.commissionGrid}`}>
          <p className="label reveal">
            <span className="mark mark--lime" />
            Commissions open
          </p>
          <h2 className={styles.commissionTitle}>
            <SplitText text="Turn a family photograph into a painting *to hand down.*" />
          </h2>
          <ol className={styles.steps}>
            {[
              "Send a photograph and a few words about the people in it.",
              "Talk through size and timing with the artist.",
              "The portrait is painted by hand in the Kigali studio.",
            ].map((t, i) => (
              <li key={t} className="reveal">
                <span>0{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <div className={`${styles.commissionActions} reveal`}>
            <Link href="/contact" className="btn">
              Start an enquiry <span aria-hidden="true">→</span>
            </Link>
            <a href={mailto("Commission enquiry")} className="link">
              {artist.email}
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
