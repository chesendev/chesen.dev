"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WINDOW_MS = 2000;
const CLICKS = 5;

/**
 * Five clicks on the mark within two seconds call `onTrigger`. Each click
 * before that turns the ring one step, which is its own hint.
 */
export function useMarkGesture(onTrigger: () => void) {
  const [step, setStep] = useState(0);
  const clicks = useRef<number[]>([]);
  const reset = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);

  const onClick = useCallback(() => {
    const now = performance.now();
    clicks.current = [...clicks.current.filter((t) => now - t < WINDOW_MS), now];
    clearTimeout(reset.current);
    if (clicks.current.length >= CLICKS) {
      clicks.current = [];
      setStep(0);
      onTrigger();
      return;
    }
    setStep(clicks.current.length);
    reset.current = setTimeout(() => {
      clicks.current = [];
      setStep(0);
    }, WINDOW_MS);
  }, [onTrigger]);

  return { onClick, step };
}

/** Asks the optional display layer to switch; a no-op without it. */
export function toggleDisplayLayer() {
  import("../../ext/mode")
    .then((m) => m.toggleMode())
    .catch(() => {});
}
