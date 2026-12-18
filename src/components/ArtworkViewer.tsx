"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, ViewTransition } from "react";

import styles from "./ArtworkViewer.module.css";

interface Props {
  image: StaticImageData;
  alt: string;
  name: string;
}

/** The main artwork on a work page, with a full-screen viewer. */
export function ArtworkViewer({ image, alt, name }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" className={styles.trigger} data-cursor="Zoom" onClick={() => dialog.current?.showModal()}>
        <ViewTransition name={name} share="morph" default="none">
          <Image
            src={image}
            alt={alt}
            sizes="(max-width: 900px) 100vw, 60vw"
            quality={90}
            placeholder="blur"
            preload
            className={styles.image}
          />
        </ViewTransition>
        <span className={styles.hint}>
          <span aria-hidden="true">⤢</span> View full screen
        </span>
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Full screen view"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <form method="dialog" className={styles.close}>
          <button type="submit" aria-label="Close full screen view">
            Close <span aria-hidden="true">×</span>
          </button>
        </form>
        <Image src={image} alt={alt} sizes="100vw" quality={90} className={styles.full} />
      </dialog>
    </>
  );
}
