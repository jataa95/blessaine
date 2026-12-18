import Link from "next/link";

import { artist } from "@/content/artist";
import { exhibitions } from "@/content/exhibitions";
import type { Work } from "@/content/types";
import { formatDimensions } from "@/content/works";

import styles from "./WallLabel.module.css";

/** A museum-style wall label: artist, title, date, medium, size, credit. */
export function WallLabel({
  work,
  as: Heading = "h1",
  compact = false,
}: {
  work: Work;
  as?: "h1" | "h2" | "p";
  compact?: boolean;
}) {
  const dims = formatDimensions(work);
  const shownIn = exhibitions.filter((e) => work.exhibitions?.includes(e.slug));

  return (
    <div className={`${styles.label} ${compact ? styles.compact : ""}`}>
      <p className={styles.artist}>
        {artist.name}{" "}
        <span>
          · {artist.city}, {artist.country}
        </span>
      </p>
      <Heading className={styles.title}>
        {work.workingTitle ? (
          <>
            Untitled <em>({work.title})</em>
          </>
        ) : (
          <em>{work.title}</em>
        )}
        {work.year ? <span className={styles.year}>, {work.year}</span> : null}
      </Heading>
      <dl className={styles.facts}>
        <div>
          <dt>Medium</dt>
          <dd>{work.medium}</dd>
        </div>
        {dims && (
          <div>
            <dt>Size</dt>
            <dd>{dims}</dd>
          </div>
        )}
        {work.collection && (
          <div>
            <dt>Collection</dt>
            <dd>{work.collection}</dd>
          </div>
        )}
        {shownIn.length > 0 && (
          <div>
            <dt>Exhibited</dt>
            <dd>
              {shownIn.map((e) => (
                <Link key={e.slug} href={`/about#exhibitions`} className="link">
                  <em>{e.title}</em>
                </Link>
              ))}
            </dd>
          </div>
        )}
        <div>
          <dt>Series</dt>
          <dd>
            <Link href={`/works?series=${encodeURIComponent(work.series)}`} className="link">
              {work.series}
            </Link>
          </dd>
        </div>
      </dl>
    </div>
  );
}
