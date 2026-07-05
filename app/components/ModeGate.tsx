"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

/**
 * Renders the public site (server-rendered children) unless the alternate
 * display mode is active on <html>. The mode tree is a separate lazy chunk —
 * it costs nothing until someone who knows the door walks through it.
 */
const AltSite = dynamic(() => import("../alt/mode/AltSite"), {
  ssr: false,
  loading: () => null, // #mode-veil covers this window via CSS
});

export function ModeGate({
  children,
  view = "home",
}: {
  children: ReactNode;
  view?: "home" | "not-found";
}) {
  const [mode, setMode] = useState<"public" | "alt" | null>(null);

  useEffect(() => {
    setMode(
      document.documentElement.dataset.mode === "alt" ? "alt" : "public",
    );
  }, []);

  if (mode === "alt") return <AltSite view={view} />;
  return <>{children}</>;
}
