"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { profile } from "../../content/site";
import { applyTheme, resolveTheme } from "../lib/theme";

function subscribeVisibility(onStoreChange: () => void) {
  document.addEventListener("visibilitychange", onStoreChange);
  return () => document.removeEventListener("visibilitychange", onStoreChange);
}

const getHiddenSnapshot = () => document.hidden;
const getServerHiddenSnapshot = () => false;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Ambient glass backdrop: slow-drifting radial gradient blobs and large
 * low-contrast background typography that clear Liquid Glass refracts.
 * Motion uses only `transform`, pauses under `prefers-reduced-motion`,
 * and pauses whenever the tab is hidden.
 */
export function Backdrop() {
  const hidden = useSyncExternalStore(
    subscribeVisibility,
    getHiddenSnapshot,
    getServerHiddenSnapshot,
  );

  useIsomorphicLayoutEffect(() => {
    applyTheme(resolveTheme(), false);
    const onPopState = () => applyTheme(resolveTheme(), false);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <div
      className="backdrop"
      aria-hidden="true"
      data-paused={hidden ? "true" : undefined}
    >
      <div className="backdrop__blob backdrop__blob--1" />
      <div className="backdrop__blob backdrop__blob--2" />
      <div className="backdrop__blob backdrop__blob--3" />
      <div className="backdrop__blob backdrop__blob--4" />
      <div className="backdrop__words">
        <span className="backdrop__word backdrop__word--1">
          {profile.domain}
        </span>
        <span className="backdrop__word backdrop__word--2">
          {profile.domain}
        </span>
        <span className="backdrop__word backdrop__word--3">
          {profile.domain}
        </span>
      </div>
    </div>
  );
}
