"use client";

import { useCallback, useEffect, useRef } from "react";
import { GlassToaster, toast } from "@/components/liquid-glass/glass-toast";
import { actions, eggs, profile, socials } from "../../content/site";
import { KONAMI, useKeySequence } from "./eggs/keys";

declare global {
  interface Window {
    __chesenHello?: boolean;
  }
}

/** Root-level animations that must not overlap each other. */
const BUSY = ["barrel", "flip", "shake"];

const motionOff = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Ambient client effects: styled console greeting, konami overdrive,
 * barrel roll, flip and shake listeners, and the root GlassToaster.
 */
export function Fx() {
  // console greeting — once per page load
  useEffect(() => {
    if (window.__chesenHello) return;
    window.__chesenHello = true;
    console.log(
      `%c ${profile.domain} %c ${eggs.console.tagline} %c`,
      "background:#eb8937;color:#17120e;font-weight:bold;padding:2px 8px;border-radius:999px 0 0 999px;",
      "background:#1c1815;color:#f2ede6;padding:2px 8px;border-radius:0 999px 999px 0;",
      "",
    );
    console.log(
      [
        `curious how this site is built? ${socials.github.url}`,
        ...eggs.console.hints,
      ].join("\n"),
    );
  }, []);

  // konami → single-hue green overdrive accent (K7)
  const overdriveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const overdrive = useCallback(() => {
    document.documentElement.setAttribute("data-overdrive", "");
    toast("overdrive active for 8s.");
    clearTimeout(overdriveTimer.current);
    overdriveTimer.current = setTimeout(
      () => document.documentElement.removeAttribute("data-overdrive"),
      8000,
    );
  }, []);
  useKeySequence(KONAMI, overdrive);
  useEffect(() => () => clearTimeout(overdriveTimer.current), []);

  // barrel roll, flip, shake: one at a time on #site-root
  useEffect(() => {
    const play = (cls: string) => {
      const root = document.getElementById("site-root");
      if (!root || BUSY.some((c) => root.classList.contains(c))) return;
      root.classList.add(cls);
      root.addEventListener("animationend", () => root.classList.remove(cls), {
        once: true,
      });
    };
    const onBarrel = () => play("barrel");
    const onFlip = () => {
      if (motionOff()) toast(eggs.palette.flipSkipped);
      else play("flip");
    };
    const onShake = () => {
      if (!motionOff()) play("shake");
    };
    window.addEventListener("chesen:barrel", onBarrel);
    window.addEventListener("chesen:flip", onFlip);
    window.addEventListener("chesen:shake", onShake);
    return () => {
      window.removeEventListener("chesen:barrel", onBarrel);
      window.removeEventListener("chesen:flip", onFlip);
      window.removeEventListener("chesen:shake", onShake);
    };
  }, []);

  return <GlassToaster aria-label={actions.notificationsLabel} />;
}
