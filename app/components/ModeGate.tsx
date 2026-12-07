"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

/**
 * Renders the public site (server-rendered children) unless an alternate
 * display mode is set on <html>. The alternate tree comes from the optional
 * overlay (app/ext/mode.tsx, a stub when the overlay is absent) as a separate
 * lazy chunk, so it costs nothing on the public site.
 */
const AltSite = dynamic(() => import("../ext/mode"), {
  ssr: false,
  loading: () => null, // #mode-veil covers this window via CSS
});

export function ModeGate({
  children,
  view = "home",
  printable,
}: {
  children: ReactNode;
  view?: "home" | "not-found";
  /** What paper gets while another layer is on screen. */
  printable?: ReactNode;
}) {
  const [mode, setMode] = useState<"public" | "alt" | null>(null);

  useEffect(() => {
    setMode(document.documentElement.dataset.mode ? "alt" : "public");
  }, []);

  // the display layer can switch in place; follow it
  useEffect(() => {
    const follow = () =>
      setMode(document.documentElement.dataset.mode ? "alt" : "public");
    window.addEventListener("chesen:mode-change", follow);
    return () => window.removeEventListener("chesen:mode-change", follow);
  }, []);

  if (mode === "alt")
    return (
      <>
        {printable && <div className="print-sheet">{printable}</div>}
        <AltSite view={view} />
      </>
    );
  return <>{children}</>;
}
