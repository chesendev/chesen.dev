import { toast } from "@/components/liquid-glass/glass-toast";
import { about, eggs, now, profile, socials } from "../../../content/site";

type ChesenApi = Readonly<{
  help: () => void;
  stack: () => void;
  now: () => void;
  hire: () => void;
  discover: () => void;
  story: () => void;
}>;

declare global {
  interface Window {
    chesen?: ChesenApi;
  }
}

export function interrailNights(): number {
  return eggs.interrail.stops.reduce((sum, s) => sum + s.nights, 0);
}

export function interrailCaption(): string {
  const r = eggs.interrail;
  return `${r.name}, ${r.months} ${r.year}, ${interrailNights()} nights`;
}

/** `window.chesen`: a tiny console API. Every method returns undefined. */
export function installConsoleApi() {
  if (window.chesen) return;
  const api: ChesenApi = Object.freeze({
    help() {
      console.log(eggs.console.help.join("\n"));
    },
    stack() {
      console.table(
        about.stack.map((row) => ({
          group: row.group,
          items: row.items,
          note: "note" in row ? row.note : "",
        })),
      );
    },
    now() {
      console.log(now.map((item, i) => `${i + 1}. ${item}`).join("\n"));
    },
    hire() {
      console.log(`${profile.email}\n${socials.linkedin.url}`);
      navigator.clipboard
        .writeText(profile.email)
        .then(() => toast.success("Email copied.", { description: profile.email }))
        .catch(() => toast.error("Clipboard blocked. Email is in contact."));
    },
    discover() {
      console.log(interrailCaption());
      console.table(eggs.interrail.stops.map((s) => ({ ...s })));
    },
    story() {
      // read at call time so the square follows the theme (and overdrive)
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-accent")
        .trim();
      const square = `color:${accent}`;
      const lines = eggs.orange.story;
      console.log(
        lines.map(() => "%c■%c %s").join("\n"),
        ...lines.flatMap((line) => [square, "", line]),
      );
    },
  });
  Object.defineProperty(window, "chesen", {
    value: api,
    writable: false,
    configurable: false,
  });
}
