"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { actions, eggs } from "../../../content/site";
import { interrailCaption } from "./consoleApi";

/** A summer route as a line of stops. Esc or a click outside closes it. */
export default function Discover({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const stops = eggs.interrail.stops;

  useEffect(() => {
    close.current?.focus();
    const done = () => {
      onClose();
      document.querySelector<HTMLElement>("[data-palette-trigger]")?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") done();
    };
    const onDown = (e: PointerEvent) => {
      if (!card.current?.contains(e.target as Node)) done();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [onClose]);

  return (
    <div
      ref={card}
      className="discover"
      role="dialog"
      aria-label={interrailCaption()}
    >
      <ol className="discover__line">
        {stops.map((s, i) => (
          <motion.li
            key={s.city}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduced ? 0 : i * 0.09, duration: 0.24 }}
          >
            <span className="discover__dot" aria-hidden="true" />
            <span className="discover__city">{s.city}</span>
          </motion.li>
        ))}
      </ol>
      <div className="discover__foot">
        <p>{interrailCaption()}</p>
        <GlassButton
          ref={close}
          size="sm"
          material="tinted"
          className="bg-[var(--color-paper-3)] text-[var(--color-ink)]"
          onClick={() => {
            onClose();
            document
              .querySelector<HTMLElement>("[data-palette-trigger]")
              ?.focus();
          }}
        >
          {actions.close}
        </GlassButton>
      </div>
    </div>
  );
}
