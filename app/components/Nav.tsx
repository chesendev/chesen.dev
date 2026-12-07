"use client";

import { eggs, nav, profile } from "../../content/site";
import { isToday, useClientCheck } from "./eggs/clock";
import { toggleDisplayLayer, useMarkGesture } from "./eggs/useMarkGesture";
import { Mark } from "./Mark";
import { RING_COUNT } from "./ring";

const isFullDay = () => isToday(eggs.markFullDay);

export function Nav() {
  const full = useClientCheck(isFullDay);
  const { onClick, step } = useMarkGesture(toggleDisplayLayer);

  return (
    <header className="slab">
      <div className="slab__row">
        <a href="#top" aria-label="Home" className="mark-link" onClick={onClick}>
          <span
            className="mark-turn"
            style={{ ["--turn" as string]: `${(step * 360) / RING_COUNT}deg` }}
          >
            <Mark size={36} tile={false} rays={full} />
          </span>
        </a>

        <nav aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("chesen:palette"))}
          className="kbd"
          aria-label={`Open command palette (${profile.handle})`}
        >
          ⌘K
        </button>
      </div>
    </header>
  );
}
