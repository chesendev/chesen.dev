"use client";

import { useEffect, useRef, useState } from "react";
import { shouldIgnoreKey } from "./keys";

const SECTIONS = ["#top", "#work", "#about", "#contact"];
const BASE_MS = 900;
const REPEAT_MS = 700;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function sectionTops(): number[] {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return SECTIONS.map((sel) => document.querySelector(sel))
    .filter((el): el is Element => !!el)
    .map((el) => Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad));
}

/**
 * J / K / L, the editor's shuttle keys, applied to sections: L forward,
 * J back, K stop. Pressing the same key again quickly doubles the speed.
 */
export function Transport() {
  const [hud, setHud] = useState({ text: "", on: false });
  const raf = useRef(0);
  const hudTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const last = useRef({ key: "", at: 0, speed: 1, target: -1 });

  useEffect(() => {
    const stop = () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    const show = (text: string) => {
      setHud({ text, on: true });
      clearTimeout(hudTimer.current);
      hudTimer.current = setTimeout(() => setHud((h) => ({ ...h, on: false })), 900);
    };
    const glide = (to: number, ms: number) => {
      stop();
      const from = window.scrollY;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || Math.abs(to - from) < 2) {
        window.scrollTo({ top: to, behavior: "instant" });
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / ms);
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" });
        raf.current = t < 1 ? requestAnimationFrame(step) : 0;
      };
      raf.current = requestAnimationFrame(step);
    };

    const onKey = (e: KeyboardEvent) => {
      if (shouldIgnoreKey(e)) return;
      const key = e.key.toLowerCase();
      if (key !== "j" && key !== "k" && key !== "l") return;

      if (key === "k") {
        stop();
        last.current = { key: "k", at: 0, speed: 1, target: -1 };
        show("❚❚");
        return;
      }

      const now = performance.now();
      const again = last.current.key === key && now - last.current.at < REPEAT_MS;
      const speed = again ? Math.min(4, last.current.speed * 2) : 1;

      const tops = sectionTops();
      const y = window.scrollY;
      let target: number;
      if (key === "l") {
        const from = again ? last.current.target : -1;
        const next = tops.findIndex((top, i) => i > from && top > y + 4);
        target = next === -1 ? tops.length - 1 : next;
      } else {
        const from = again ? last.current.target : tops.length;
        let prev = -1;
        tops.forEach((top, i) => {
          if (i < from && top < y - 4) prev = i;
        });
        target = Math.max(0, prev);
      }

      last.current = { key, at: now, speed, target };
      glide(tops[target] ?? 0, BASE_MS / speed);
      const arrow = key === "l" ? "▶" : "◀";
      show(`${speed > 1 ? arrow + arrow : arrow} ${speed}×`);
    };

    // a hand on the wheel or the screen takes over
    const interrupt = () => stop();

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    return () => {
      stop();
      clearTimeout(hudTimer.current);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
    };
  }, []);

  if (!hud.on) return null;
  return (
    <div className="hud" aria-hidden="true" data-on="">
      {hud.text}
    </div>
  );
}
