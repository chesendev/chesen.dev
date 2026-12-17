"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const COLORS = ["--color-accent", "--color-focus", "--color-ink", "--color-overdrive"];

/** A cake beside the hero title and one burst of confetti. */
export default function Birthday() {
  const canvas = useRef<HTMLCanvasElement>(null);
  // client-only module (loaded with ssr: false), so the DOM is there
  const [title] = useState(() => document.querySelector(".hero h1"));
  const [done, setDone] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    c.width = w * dpr;
    c.height = h * dpr;
    ctx.scale(dpr, dpr);

    const css = getComputedStyle(document.documentElement);
    const palette = COLORS.map((v) => css.getPropertyValue(v).trim()).filter(Boolean);
    const bits = Array.from({ length: 120 }, (_, i) => ({
      x: w / 2,
      y: h * 0.35,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 3,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      s: 4 + Math.random() * 5,
      color: palette[i % palette.length],
    }));

    const start = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.max(0, 1 - t / 2500);
      for (const b of bits) {
        b.vy += 0.32;
        b.x += b.vx;
        b.y += b.vy;
        b.r += b.vr;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.r);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
        ctx.restore();
      }
      if (t < 2500) raf = requestAnimationFrame(frame);
      else setDone(true);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      {title &&
        createPortal(
          <span className="cake" role="img" aria-label="birthday today">
            🎂
          </span>,
          title,
        )}
      {!done && <canvas ref={canvas} className="confetti" aria-hidden="true" />}
    </>
  );
}
