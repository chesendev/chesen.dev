"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { nav, profile, socials } from "../../content/site";
import { toast } from "../lib/toast";
import { EASE } from "./motion";

type Command = {
  id: string;
  group: "Navigate" | "Actions" | "Links";
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void;
};

function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ block: "start" });
}

export function CommandPalette() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
    restoreFocusRef.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      {
        id: "nav-top",
        group: "Navigate",
        label: "Top",
        keywords: "home hero start",
        run: () => scrollToSection("#top"),
      },
      ...nav.map((item) => ({
        id: `nav-${item.href}`,
        group: "Navigate" as const,
        label: item.label,
        keywords: "section go jump",
        run: () => scrollToSection(item.href),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email",
        hint: profile.email,
        keywords: "mail contact reach hire",
        run: () => {
          navigator.clipboard
            .writeText(profile.email)
            .then(() => toast("Email copied."))
            .catch(() => toast("Clipboard blocked. Email is in contact."));
        },
      },
      {
        id: "barrel-roll",
        group: "Actions",
        label: "Do a barrel roll",
        keywords: "spin fun easter egg roll",
        run: () => window.dispatchEvent(new Event("chesen:barrel")),
      },
      {
        id: "link-github",
        group: "Links",
        label: socials.github.label,
        hint: "chesendev",
        keywords: "code repos source",
        run: () => window.open(socials.github.url, "_blank", "noopener"),
      },
      {
        id: "link-linkedin",
        group: "Links",
        label: socials.linkedin.label,
        keywords: "profile network",
        run: () => window.open(socials.linkedin.url, "_blank", "noopener"),
      },
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.keywords ?? ""} ${c.hint ?? ""}`
        .toLowerCase()
        .includes(q),
    );
  }, [commands, query]);

  // global hotkey + external open requests (nav button)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            restoreFocusRef.current = document.activeElement as HTMLElement;
          }
          return !prev;
        });
      }
    };
    const onOpen = () => {
      restoreFocusRef.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("chesen:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("chesen:palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => (s + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected(
        (s) =>
          (s - 1 + Math.max(results.length, 1)) % Math.max(results.length, 1),
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = results[selected];
      if (cmd) {
        close();
        cmd.run();
      }
    }
  };

  let lastGroup: Command["group"] | null = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="palette-backdrop"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={reduced ? {} : { opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="palette"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelected(0);
              }}
              onKeyDown={onInputKeyDown}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={
                results[selected] ? `cmd-${results[selected].id}` : undefined
              }
              placeholder="Type a command…"
              className="palette__input"
            />

            <ul
              id="palette-list"
              role="listbox"
              aria-label="Commands"
              className="palette__list"
            >
              {results.length === 0 && (
                <li className="palette__empty">
                  Nothing matches “{query}”. Try “email”.
                </li>
              )}
              {results.map((cmd, i) => {
                const showGroup = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                const active = i === selected;
                return (
                  <li key={cmd.id}>
                    {showGroup && (
                      <p className="palette__group">{cmd.group}</p>
                    )}
                    <button
                      id={`cmd-${cmd.id}`}
                      role="option"
                      aria-selected={active}
                      data-active={active ? "true" : undefined}
                      type="button"
                      onClick={() => {
                        close();
                        cmd.run();
                      }}
                      onPointerMove={() => setSelected(i)}
                      className="palette__item"
                    >
                      <span>{cmd.label}</span>
                      {cmd.hint && (
                        <span className="palette__hint">{cmd.hint}</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="palette__foot">
              <span>up/down navigate</span>
              <span>enter run</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
