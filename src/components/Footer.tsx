import Link from "next/link";

import { artist } from "@/content/artist";

import { KigaliTime } from "./KigaliTime";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <p className="label">
            <span className="mark" />
            Commissions, acquisitions &amp; exhibitions
          </p>
          <a href={`mailto:${artist.email}`} className={`${styles.email} reveal`} data-cursor="Write">
            {artist.email}
          </a>
        </div>

        <div className={styles.grid}>
          <div>
            <p className={styles.name}>{artist.name}</p>
            <p className={styles.muted}>
              {artist.role}
              <br />
              {artist.city}, {artist.country}
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="label">Site</p>
            <ul>
              <li>
                <Link href="/works">Works</Link>
              </li>
              <li>
                <Link href="/studio">Studio</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label">Follow</p>
            <ul>
              <li>
                <a href={artist.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram — @{artist.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="label">Local time</p>
            <KigaliTime className={styles.time} />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {artist.name}. All artworks and images © the artist.
          </p>
          <p className={styles.squares} aria-hidden="true">
            <span className="mark" />
            <span className="mark mark--lime" />
            <span className="mark mark--cobalt" />
            <span className="mark mark--orange" />
          </p>
        </div>
      </div>
    </footer>
  );
}
