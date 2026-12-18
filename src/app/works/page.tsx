import type { Metadata } from "next";
import { Suspense } from "react";

import { PageTransition } from "@/components/motion/PageTransition";
import { SplitText } from "@/components/motion/SplitText";
import { SectionHead } from "@/components/SectionHead";
import { WorkCard } from "@/components/WorkCard";
import { WorksBrowser } from "@/components/WorksBrowser";
import browser from "@/components/WorksBrowser.module.css";
import { seriesOrder, works } from "@/content/works";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Paintings and drawings by Hirwa Bless (Blessaine): family portraits, portraits, small works and drawings.",
};

export default function WorksPage() {
  const series = seriesOrder.filter((s) => works.some((w) => w.series === s));
  return (
    <PageTransition>
      <div className="container" style={{ paddingTop: "clamp(2.5rem, 6vw, 5rem)" }}>
        <SectionHead as="h1" title={<SplitText text={`Works *${works.length}*`} onLoad />}>
          Acrylic on canvas, at up to 140 × 120 cm, and small studies from the studio rail. Titles in brackets are
          working titles.
        </SectionHead>
        <Suspense fallback={<WorksBrowserFallback />}>
          <WorksBrowser works={works} series={series} />
        </Suspense>
      </div>
    </PageTransition>
  );
}

// Prerendered HTML (and no-JS view): the full grid, unfiltered.
function WorksBrowserFallback() {
  return (
    <div className={browser.grid} style={{ marginTop: "5.5rem" }}>
      {works.map((w, i) => (
        <WorkCard key={w.slug} work={w} index={i} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      ))}
    </div>
  );
}
