"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "@/components/liquid-glass/glass-toast";
import { actions, eggs, nav, profile, socials } from "../../content/site";
import { toggleTheme } from "../lib/theme";
import { EASE } from "./motion";

type Command = {
  id: string;
  group: "Navigate" | "Actions" | "Links";
  label: string;
  hint?: string;
  keywords?: string;
  /** Never listed; runs only when the query equals one of `triggers`. */
  hidden?: boolean;
  triggers?: readonly string[];
  run: () => void;
};

const emit = (name: string, detail?: unknown) =>
  window.dispatchEvent(new CustomEvent(name, { detail }));

function copyEmail(ok: string, blocked: string) {
  navigator.clipboard
    .writeText(profile.email)
    .then(() => toast.success(ok, { description: profile.email }))
    .catch(() => toast.error(blocked));
}

const smooth = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

/** Commands that only answer to their exact name. */
const HIDDEN: Command[] = [
  {
    id: "egg-mvnw",
    group: "Actions",
    label: "./mvnw spring-boot:run",
    hidden: true,
    triggers: ["./mvnw spring-boot:run", "mvn spring-boot:run"],
    run: () => {
      toast(eggs.palette.mvnw);
      setTimeout(() => emit("chesen:barrel"), 500);
    },
  },
  {
    id: "egg-blame",
    group: "Actions",
    label: "git blame",
    hidden: true,
    triggers: ["git blame"],
    run: () => {
      document
        .querySelector(".log")
        ?.scrollIntoView({ block: "center", behavior: smooth() });
      toast(eggs.palette.blame);
    },
  },
  {
    id: "egg-sudo",
    group: "Actions",
    label: "sudo hire chesen",
    hidden: true,
    triggers: ["sudo hire chesen"],
    run: () => copyEmail(eggs.palette.sudo, eggs.palette.sudoBlocked),
  },
  {
    id: "egg-rm",
    group: "Actions",
    label: "rm -rf /",
    hidden: true,
    triggers: ["rm -rf /", "rm -rf"],
    run: () => {
      toast(eggs.palette.rm);
      emit("chesen:shake");
    },
  },
  {
    id: "egg-flip",
    group: "Actions",
    label: "flip",
    hidden: true,
    triggers: ["flip"],
    run: () => emit("chesen:flip"),
  },
  {
    id: "egg-discover",
    group: "Actions",
    label: "discover",
    hidden: true,
    triggers: ["discover"],
    run: () => emit("chesen:discover"),
  },
  {
    id: "egg-deutsch",
    group: "Actions",
    label: "deutsch",
    hidden: true,
    triggers: ["deutsch"],
    run: () => toast(eggs.palette.deutsch),
  },
  ...eggs.greetings.map((g) => ({
    id: `egg-greet-${g.lang}`,
    group: "Actions" as const,
    label: g.text,
    hidden: true,
    triggers: [g.lang],
    run: () => emit("chesen:greet", g.lang),
  })),
];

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
        run: () =>
          copyEmail("Email copied.", "Clipboard blocked. Email is in contact."),
      },
      {
        id: "toggle-theme",
        group: "Actions",
        label: actions.toggleTheme,
        keywords: "theme dark light ember daylight appearance",
        run: () => toggleTheme(),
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
      ...HIDDEN,
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visible = commands.filter((c) => !c.hidden);
    const exact = commands.filter((c) => c.hidden && c.triggers?.includes(q));
    if (!q) return visible;
    return [
      ...exact,
      ...visible.filter((c) =>
        `${c.label} ${c.keywords ?? ""} ${c.hint ?? ""}`
          .toLowerCase()
          .includes(q),
      ),
    ];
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
    // global shortcuts stand down while the palette is open
    document.documentElement.toggleAttribute("data-palette-open", open);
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
