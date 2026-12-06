"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, socials } from "../../content/site";
import { EASE } from "./motion";

const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

declare global {
  interface Window {
    __chesenHello?: boolean;
  }
}

/**
 * Ambient client effects: styled console greeting, konami overdrive,
 * barrel roll listener, and the global toast.
 */
export function Fx() {
  const reduced = useReducedMotion();
  const [message, setMessage] = useState<string | null>(null);

  // console greeting — once per page load
  useEffect(() => {
    if (window.__chesenHello) return;
    window.__chesenHello = true;
    console.log(
      `%c ${profile.domain} %c built by hand, no template %c`,
      "background:#eb8937;color:#17120e;font-weight:bold;padding:2px 8px;border-radius:999px 0 0 999px;",
      "background:#1c1815;color:#f2ede6;padding:2px 8px;border-radius:0 999px 999px 0;",
      "",
    );
    console.log(
      `curious how this site is built? ${socials.github.url}\n⌘K works. so does ↑↑↓↓←→←→BA.`,
    );
  }, []);

  // konami → single-hue green overdrive accent (K7)
  useEffect(() => {
    let progress = 0;
    let timer: ReturnType<typeof setTimeout>;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      progress =
        key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        document.documentElement.setAttribute("data-overdrive", "");
        window.dispatchEvent(
          new CustomEvent("chesen:toast", {
            detail: "overdrive active for 8s.",
          }),
        );
        clearTimeout(timer);
        timer = setTimeout(
          () => document.documentElement.removeAttribute("data-overdrive"),
          8000,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, []);

  // barrel roll
  useEffect(() => {
    const onBarrel = () => {
      const root = document.getElementById("site-root");
      if (!root || root.classList.contains("barrel")) return;
      root.classList.add("barrel");
      root.addEventListener(
        "animationend",
        () => root.classList.remove("barrel"),
        { once: true },
      );
    };
    window.addEventListener("chesen:barrel", onBarrel);
    return () => window.removeEventListener("chesen:barrel", onBarrel);
  }, []);

  // toast
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 2600);
    };
    window.addEventListener("chesen:toast", onToast);
    return () => {
      window.removeEventListener("chesen:toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: EASE }}
          className="toast"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
