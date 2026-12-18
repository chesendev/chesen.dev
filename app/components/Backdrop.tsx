"use client";

import { useEffect, useLayoutEffect } from "react";
import { applyTheme, resolveTheme } from "../lib/theme";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Backdrop() {
  useIsomorphicLayoutEffect(() => {
    applyTheme(resolveTheme(), false);
    const onPopState = () => applyTheme(resolveTheme(), false);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return <div className="backdrop" aria-hidden="true" />;
}
