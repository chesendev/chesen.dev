// Copies the optional private overlay (.overlay/app) over app/, then makes
// sure the alternate-mode entry exists: the overlay's, or a stub that renders
// nothing. Runs before dev and build; safe to run any number of times.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";

const overlay = ".overlay/app";
if (existsSync(overlay)) {
  cpSync(overlay, "app", { recursive: true });
  console.log("ext: overlay applied");
}

const entry = "app/ext/mode.tsx";
if (!existsSync(entry)) {
  mkdirSync("app/ext", { recursive: true });
  writeFileSync(
    entry,
    `"use client";\n\nexport default function AltSite(_: { view?: "home" | "not-found" }) {\n  return null;\n}\n`,
  );
  console.log("ext: stub written");
}
