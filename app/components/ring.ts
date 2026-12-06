/**
 * Points spaced evenly around a circle, the first at twelve o'clock.
 * Shared by every mark that sits on a ring so they line up exactly.
 */
export const RING_COUNT = 21;

/** Angle in radians of point `i` of `n`, clockwise from twelve o'clock. */
export function ringAngle(i: number, n: number = RING_COUNT): number {
  return (i / n) * Math.PI * 2 - Math.PI / 2;
}

/** Angle in degrees from twelve o'clock, for SVG `rotate()`. */
export function ringTurn(i: number, n: number = RING_COUNT): number {
  return (i / n) * 360;
}

/** Point on a circle of radius `r` around (`cx`, `cy`). */
export function ringPoint(
  i: number,
  r: number,
  cx: number,
  cy: number,
  n: number = RING_COUNT,
): { x: number; y: number } {
  const a = ringAngle(i, n);
  return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
}

/**
 * Proportions on a 24-unit box: the solid core, and the inner and outer
 * radius of each spoke. Marks at other sizes scale from these.
 */
export const RING_GEOMETRY = {
  box: 24,
  core: 4.4,
  inner: 6.6,
  outer: 10.4,
  stroke: 1.1,
} as const;
