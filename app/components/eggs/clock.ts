"use client";

import { useSyncExternalStore } from "react";
import { eggs } from "../../../content/site";

/** Today's month and day in the site's time zone. */
export function todayParts(timeZone: string = eggs.timeZone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { month: get("month"), day: get("day") };
}

/** "MM-DD" → parts, or null for "TODO" and anything malformed. */
export function parseMonthDay(value: string) {
  const m = /^(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { month, day };
}

export function isToday(d: { month: number; day: number } | null) {
  if (!d) return false;
  const t = todayParts();
  return t.month === d.month && t.day === d.day;
}

const noop = () => () => {};

/** False on the server and the first client render, then the real answer. */
export function useClientCheck(check: () => boolean): boolean {
  return useSyncExternalStore(noop, check, () => false);
}
