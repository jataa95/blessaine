import type { Metadata } from "next";
import Image from "next/image";

import { EnquiryForm } from "@/components/EnquiryForm";
import { PageTransition } from "@/components/motion/PageTransition";
import { SplitText } from "@/components/motion/SplitText";
import { SectionHead } from "@/components/SectionHead";
import { artist } from "@/content/artist";
import { portraits } from "@/content/photos";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Commissions, acquisitions and exhibition enquiries for ${artist.name} (${artist.alias}).`,
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="container" style={{ paddingTop: "clamp(2.5rem, 6vw, 5rem)" }}>
        <SectionHead as="h1" title={<SplitText text="Get in *touch*" onLoad />}>
          For commissions, acquisitions, exhibitions and press. Commissioned portraits start from a family photograph —
          send one along with a few words about the people in it.
        </SectionHead>

        <div className={styles.grid}>
          <div className={styles.direct}>
            <div className="reveal">
              <p className="label">Email</p>
              <a href={`mailto:${artist.email}`} className={styles.big}>
                {artist.email}
              </a>
            </div>
            <div className="reveal">
              <p className="label">Instagram</p>
              <a href={artist.instagram.url} target="_blank" rel="noopener noreferrer" className={styles.big}>
                @{artist.instagram.handle}
              </a>
            </div>
            <div className="reveal">
              <p className="label">Studio</p>
              <p className={styles.big}>
                {artist.city}, {artist.country}
              </p>
            </div>
            <figure className={`${styles.photo} reveal-mask`}>
              <Image
                src={portraits.armsCrossed.image}
                alt={portraits.armsCrossed.alt}
                sizes="(max-width: 900px) 100vw, 30vw"
                placeholder="blur"
              />
            </figure>
          </div>

          <div className="reveal">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
