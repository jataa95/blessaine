import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArtworkViewer } from "@/components/ArtworkViewer";
import { PageTransition } from "@/components/motion/PageTransition";
import { WallLabel } from "@/components/WallLabel";
import { WorkCard } from "@/components/WorkCard";
import { SplitText } from "@/components/motion/SplitText";
import { artist, mailto } from "@/content/artist";
import { adjacentWorks, displayTitle, formatDimensions, getWork, works } from "@/content/works";

import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  const title = displayTitle(work);
  const description = [title, work.year, work.medium, formatDimensions(work), `by ${artist.name}`]
    .filter(Boolean)
    .join(", ");
  return {
    title,
    description,
    openGraph: { title: `${title} — ${artist.name}`, description, images: [{ url: work.image.src, alt: work.alt }] },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const { prev, next } = adjacentWorks(slug);
  const related = works.filter((w) => w.series === work.series && w.slug !== work.slug).slice(0, 3);
  const title = displayTitle(work);

  return (
    <PageTransition>
      <article>
        <div className={`container ${styles.top}`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/works" className="label">
              ← All works
            </Link>
            <span className="label">
              {String(works.indexOf(work) + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
            </span>
          </nav>

          <div className={styles.layout}>
            <div className={styles.media}>
              <ArtworkViewer image={work.image} alt={work.alt} name={`work-${work.slug}`} />
            </div>

            <aside className={styles.info}>
              <WallLabel work={work} />

              {work.note && <p className={styles.note}>{work.note}</p>}

              {work.quote && (
                <blockquote className={styles.quote}>
                  <p>“{work.quote.text}”</p>
                  <footer className="label">— {work.quote.by}</footer>
                </blockquote>
              )}

              <div className={styles.actions}>
                <a
                  className="btn"
                  href={mailto(`Enquiry: ${title}`, `Hello Hirwa,\n\nI'd like to ask about “${title}”.\n\n`)}
                >
                  Enquire about this work <span aria-hidden="true">→</span>
                </a>
                <Link href="/contact" className="link">
                  Commission a portrait
                </Link>
              </div>
            </aside>
          </div>
        </div>

        <nav className={`container ${styles.pager}`} aria-label="More works">
          {[
            { w: prev, dir: "Previous" },
            { w: next, dir: "Next" },
          ].map(({ w, dir }) => (
            <Link
              key={dir}
              href={`/works/${w.slug}`}
              className={`${styles.pagerLink} reveal`}
              data-dir={dir.toLowerCase()}
            >
              <Image src={w.image} alt="" sizes="96px" placeholder="blur" className={styles.pagerThumb} />
              <span>
                <span className="label">{dir === "Previous" ? "← Previous" : "Next →"}</span>
                <span className={styles.pagerTitle}>{displayTitle(w)}</span>
              </span>
            </Link>
          ))}
        </nav>

        {related.length > 0 && (
          <section className={`container ${styles.related}`}>
            <h2 className={styles.relatedTitle}>
              <SplitText text={`More from *${work.series.toLowerCase()}*`} />
            </h2>
            <div className={styles.relatedGrid}>
              {related.map((w) => (
                <WorkCard key={w.slug} work={w} ratio="4 / 5" />
              ))}
            </div>
          </section>
        )}
      </article>
    </PageTransition>
  );
}
