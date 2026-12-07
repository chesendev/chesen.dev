// Copies the optional private overlay (.overlay/app) over app/, then makes
// sure the alternate-mode entry exists: the overlay's, or a stub that renders
// nothing. Runs before dev and build; safe to run any number of times.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const overlay = ".overlay/app";
if (existsSync(overlay)) {
  cpSync(overlay, "app", { recursive: true });
  console.log("ext: overlay applied");
}

const STUB = `"use client";

export default function AltSite(_: { view?: "home" | "not-found" }) {
  return null;
}

export function toggleMode() {}
`;

const entry = "app/ext/mode.tsx";
// a stub written before toggleMode existed is refreshed
const stale =
  existsSync(entry) &&
  !existsSync(overlay) &&
  !readFileSync(entry, "utf8").includes("toggleMode");
if (!existsSync(entry) || stale) {
  mkdirSync("app/ext", { recursive: true });
  writeFileSync(entry, STUB);
  console.log("ext: stub written");
}
