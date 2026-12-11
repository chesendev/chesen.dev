"use client";

import { CommandIcon, Moon02Icon, Sun02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import { actions, eggs, nav, profile } from "../../content/site";
import { getTheme, subscribeTheme, toggleTheme } from "../lib/theme";
import { isToday, useClientCheck } from "./eggs/clock";
import { toggleDisplayLayer, useMarkGesture } from "./eggs/useMarkGesture";
import { Mark } from "./Mark";
import { RING_COUNT } from "./ring";

type SectionHref = (typeof nav)[number]["href"];

const isFullDay = () => isToday(eggs.markFullDay);
const getServerTheme = () => "ember" as const;

const navOptions = nav.map((item) => ({
  value: item.href as SectionHref,
  label: item.label.toLowerCase(),
}));

function computeActiveSection(): SectionHref | null {
  const scrollBottom = window.scrollY + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;
  if (docHeight - scrollBottom <= 48) {
    return nav[nav.length - 1].href;
  }

  const threshold = Math.max(120, window.innerHeight * 0.35);
  let active: SectionHref | null = null;
  for (const item of nav) {
    const el = document.querySelector(item.href);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= threshold) {
      active = item.href;
    }
  }
  return active;
}

export function Nav() {
  const full = useClientCheck(isFullDay);
  const { onClick, step } = useMarkGesture(toggleDisplayLayer);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const [active, setActive] = useState<SectionHref | null>(null);
  const scrollLockUntil = useRef(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (performance.now() < scrollLockUntil.current) return;
      setActive(computeActiveSection());
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const handleTabChange = useCallback((href: SectionHref) => {
    setActive(href);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scrollLockUntil.current = performance.now() + (reduced ? 100 : 750);
    document
      .querySelector(href)
      ?.scrollIntoView({
        block: "start",
        behavior: reduced ? "auto" : "smooth",
      });
  }, []);

  const isLight = theme === "daylight";

  return (
    <header className="slab">
      <div className="slab__row">
        <a
          href="#top"
          aria-label="Home"
          className="mark-link"
          onClick={onClick}
        >
          <span
            className="mark-turn"
            style={{ ["--turn" as string]: `${(step * 360) / RING_COUNT}deg` }}
          >
            <Mark size={36} tile={false} rays={full} />
          </span>
        </a>

        <nav aria-label={actions.navLabel} className="slab__tabs">
          <GlassTabs
            aria-label={actions.navLabel}
            size="md"
            value={active}
            onValueChange={handleTabChange}
            options={navOptions}
            highlightClassName="bg-[var(--color-paper)] dark:bg-[var(--color-paper-3)]"
            className="nav-tabs"
          />
        </nav>

        <GlassButton
          size="md"
          data-palette-trigger=""
          className="w-10 !px-0"
          onClick={() => window.dispatchEvent(new Event("chesen:palette"))}
          aria-label={`${actions.openPalette} (${profile.handle})`}
        >
          <HugeiconsIcon icon={CommandIcon} />
        </GlassButton>

        <GlassButton
          size="md"
          className="w-10 !px-0"
          onClick={() => toggleTheme()}
          aria-label={isLight ? actions.switchToDark : actions.switchToLight}
        >
          <HugeiconsIcon icon={isLight ? Moon02Icon : Sun02Icon} />
        </GlassButton>
      </div>
    </header>
  );
}
