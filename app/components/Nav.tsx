"use client";

import { nav, profile } from "../../content/site";
import { Mark } from "./Mark";

export function Nav() {
  return (
    <header className="slab">
      <div className="slab__row">
        <a href="#top" aria-label="Home" className="mark-link">
          <Mark size={36} tile={false} />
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
