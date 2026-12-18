"use client";

import { useSyncExternalStore } from "react";

import { artist } from "@/content/artist";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: artist.timeZone,
  hour: "2-digit",
  minute: "2-digit",
});

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

/** Live local time in Kigali; renders nothing on the server to avoid a mismatch. */
export function KigaliTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(Date.now()),
    () => "",
  );
  return (
    <span className={className} suppressHydrationWarning>
      {artist.city} {time ? `${time} CAT` : ""}
    </span>
  );
}
