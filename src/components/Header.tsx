"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { artist } from "@/content/artist";

import { KigaliTime } from "./KigaliTime";
import styles from "./Header.module.css";

const nav = [
  { href: "/works", label: "Works" },
  { href: "/studio", label: "Studio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className={styles.header} data-open={open || undefined}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${artist.alias}, home`}>
          <span className={styles.brandName}>{artist.name}</span>
          <span className={styles.brandAlias}>{artist.alias}</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary" id="site-nav">
          {nav.map((item, i) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={styles.navLink}
                aria-current={active ? "page" : undefined}
              >
                <span className={styles.navNum}>0{i + 1}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.meta}>
          <KigaliTime className="label" />
        </div>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
