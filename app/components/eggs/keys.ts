"use client";

import { useEffect, useRef } from "react";

export const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
] as const;

/**
 * Global shortcuts stay out of the way: never while typing, never while the
 * command palette is open, never with a modifier held, never on key repeat.
 */
export function shouldIgnoreKey(e: KeyboardEvent): boolean {
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return true;
  if (document.documentElement.hasAttribute("data-palette-open")) return true;
  const t = e.target as HTMLElement | null;
  if (!t || !(t instanceof HTMLElement)) return false;
  return (
    t.tagName === "INPUT" ||
    t.tagName === "TEXTAREA" ||
    t.tagName === "SELECT" ||
    t.isContentEditable
  );
}

/** Calls `onMatch` each time the keys in `sequence` are typed in order. */
export function useKeySequence(
  sequence: readonly string[],
  onMatch: () => void,
) {
  const cb = useRef(onMatch);
  useEffect(() => {
    cb.current = onMatch;
  }, [onMatch]);

  useEffect(() => {
    let progress = 0;
    const onKey = (e: KeyboardEvent) => {
      if (shouldIgnoreKey(e)) return;
      const key = e.key.toLowerCase();
      progress =
        key === sequence[progress] ? progress + 1 : key === sequence[0] ? 1 : 0;
      if (progress === sequence.length) {
        progress = 0;
        cb.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sequence]);
}
