"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "../Mark";

const SIZE = 96;
const TINTS = [
  "var(--color-accent)",
  "var(--color-focus)",
  "var(--color-overdrive)",
  "var(--color-ink)",
];

/** The idle screen: the mark drifting and bouncing off the edges. */
export default function Screensaver({ onWake }: { onWake: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [tint, setTint] = useState(0);
  const [still] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Any input wakes it. A pointer moves before it presses, so the first
  // press and click within a short guard window are swallowed too.
  useEffect(() => {
    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const guard = () => {
      window.addEventListener("pointerdown", block, { capture: true });
      window.addEventListener("click", block, { capture: true });
      setTimeout(() => {
        window.removeEventListener("pointerdown", block, { capture: true });
        window.removeEventListener("click", block, { capture: true });
      }, 700);
    };
    const wake = (e: Event) => {
      if (e.type === "keydown" || e.type === "pointerdown") block(e);
      guard();
      onWake();
    };
    const events = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"];
    for (const ev of events) window.addEventListener(ev, wake, { capture: true });
    return () => {
      for (const ev of events) window.removeEventListener(ev, wake, { capture: true });
    };
  }, [onWake]);

  useEffect(() => {
    if (still) return;
    const el = box.current;
    if (!el) return;
    let x = Math.random() * (window.innerWidth - SIZE);
    let y = Math.random() * (window.innerHeight - SIZE);
    let vx = 1.6;
    let vy = 1.2;
    let raf = 0;
    const step = () => {
      const maxX = window.innerWidth - SIZE;
      const maxY = window.innerHeight - SIZE;
      x += vx;
      y += vy;
      let hit = false;
      if (x <= 0 || x >= maxX) {
        vx = -vx;
        x = Math.min(Math.max(x, 0), maxX);
        hit = true;
      }
      if (y <= 0 || y >= maxY) {
        vy = -vy;
        y = Math.min(Math.max(y, 0), maxY);
        hit = true;
      }
      if (hit) setTint((t) => (t + 1) % TINTS.length);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [still]);

  return (
    <div className="idle" aria-hidden="true" data-still={still ? "" : undefined}>
      <div
        ref={box}
        className="idle__mark"
        style={{ ["--mark-core" as string]: TINTS[tint] }}
      >
        <Mark size={SIZE} tile={false} />
      </div>
    </div>
  );
}
