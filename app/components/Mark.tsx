"use client";

import { useEffect, useRef } from "react";
import styles from "./Mark.module.css";
import { RING_COUNT, RING_GEOMETRY, ringTurn } from "./ring";

const FROM_KEY = "chesen:mark-from";

/** Call before a navigation that changes which state the mark should show. */
export function setMarkFrom(state: "ring" | "rays") {
  try {
    sessionStorage.setItem(FROM_KEY, state);
  } catch {
    /* the next mark simply appears in its final state */
  }
}

const S = 64 / RING_GEOMETRY.box;
const C = 32;
const CORE = RING_GEOMETRY.core * S;
const INNER = RING_GEOMETRY.inner * S;
const OUTER = RING_GEOMETRY.outer * S;
const STROKE = RING_GEOMETRY.stroke * S;
const DOT = 2.2;
const SPOKES = Array.from({ length: RING_COUNT }, (_, i) => ringTurn(i));

export function Mark({
  rays = false,
  size = 32,
  tile = true,
  className,
}: {
  rays?: boolean;
  size?: number;
  tile?: boolean;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);

  // A mode switch leaves a note saying where the previous mark stood;
  // start there and move to this mark's state on the next frames.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let from: string | null = null;
    try {
      from = sessionStorage.getItem(FROM_KEY);
    } catch {
      return;
    }
    const start = from === "rays" ? true : from === "ring" ? false : rays;
    // A note meant for the other state's mark is left for that mark.
    if (start === rays) return;
    try {
      sessionStorage.removeItem(FROM_KEY);
    } catch {
      /* already read */
    }
    el.toggleAttribute("data-rays", start);
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => el.toggleAttribute("data-rays", rays));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
      el.toggleAttribute("data-rays", rays);
    };
  }, [rays]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${styles.mark} ${className ?? ""}`}
      data-rays={rays ? "" : undefined}
      aria-hidden="true"
      focusable="false"
    >
      {tile && <rect className={styles.tile} width="64" height="64" rx="14" />}
      {SPOKES.map((turn) => (
        <g key={turn} transform={`rotate(${turn} ${C} ${C})`}>
          <line
            className={styles.ray}
            x1={C}
            y1={C - INNER}
            x2={C}
            y2={C - OUTER}
            strokeWidth={STROKE}
          />
          <circle className={styles.dot} cx={C} cy={C - INNER} r={DOT} />
        </g>
      ))}
      <circle className={styles.core} cx={C} cy={C} r={CORE} />
    </svg>
  );
}
