"use client";

import {
  ArrowUp01Icon,
  ArrowUpRight01Icon,
  CommandIcon,
  Compass01Icon,
  Folder01Icon,
  Link01Icon,
  Mail01Icon,
  RefreshIcon,
  Sun02Icon,
  TerminalIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GlassSearch,
  type GlassSearchItem,
  type GlassSearchLayer,
} from "@/components/liquid-glass/glass-search";
import { toast } from "@/components/liquid-glass/glass-toast";
import {
  actions,
  eggs,
  nav,
  palette,
  profile,
  projects,
  socials,
} from "../../content/site";
import { toggleTheme } from "../lib/theme";

type HiddenCommand = {
  id: string;
  label: string;
  triggers: readonly string[];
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

function scrollToSection(href: string) {
  document
    .querySelector(href)
    ?.scrollIntoView({ block: "start", behavior: smooth() });
}

/** Commands that never appear in the list and answer only to their exact trigger. */
const HIDDEN: HiddenCommand[] = [
  {
    id: "egg-mvnw",
    label: "./mvnw spring-boot:run",
    triggers: ["./mvnw spring-boot:run", "mvn spring-boot:run"],
    run: () => {
      toast(eggs.palette.mvnw);
      setTimeout(() => emit("chesen:barrel"), 500);
    },
  },
  {
    id: "egg-blame",
    label: "git blame",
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
    label: "sudo hire chesen",
    triggers: ["sudo hire chesen"],
    run: () => copyEmail(eggs.palette.sudo, eggs.palette.sudoBlocked),
  },
  {
    id: "egg-rm",
    label: "rm -rf /",
    triggers: ["rm -rf /", "rm -rf"],
    run: () => {
      toast(eggs.palette.rm);
      emit("chesen:shake");
    },
  },
  {
    id: "egg-flip",
    label: "flip",
    triggers: ["flip"],
    run: () => emit("chesen:flip"),
  },
  {
    id: "egg-discover",
    label: "discover",
    triggers: ["discover"],
    run: () => emit("chesen:discover"),
  },
  {
    id: "egg-deutsch",
    label: "deutsch",
    triggers: ["deutsch"],
    run: () => toast(eggs.palette.deutsch),
  },
  ...eggs.greetings.map((greeting) => ({
    id: `egg-greet-${greeting.lang}`,
    label: greeting.text,
    triggers: [greeting.lang],
    run: () => emit("chesen:greet", greeting.lang),
  })),
];

const HIDDEN_MAP = new Map(HIDDEN.map((cmd) => [cmd.id, cmd]));

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const queryRef = useRef("");
  const layerRef = useRef<string | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    queryRef.current = "";
    layerRef.current = null;
    const target = restoreFocusRef.current;
    restoreFocusRef.current = null;
    requestAnimationFrame(() => target?.focus());
  }, []);

  const handlers = useMemo(() => {
    const map = new Map<string, () => void>();

    map.set("sections:top", () => scrollToSection("#top"));
    for (const item of nav) {
      map.set(`sections:${item.href}`, () => scrollToSection(item.href));
    }

    for (const project of projects) {
      map.set(`projects:${project.index}`, () => {
        emit("chesen:work", project.index);
        scrollToSection("#work");
      });
    }

    map.set("commands:copy-email", () =>
      copyEmail(palette.items.copyEmailOk, palette.items.copyEmailBlocked),
    );
    map.set("commands:toggle-theme", () => toggleTheme());
    map.set("commands:barrel-roll", () => emit("chesen:barrel"));

    for (const hidden of HIDDEN) {
      map.set(`commands:${hidden.id}`, hidden.run);
    }

    map.set("links:github", () =>
      window.open(socials.github.url, "_blank", "noopener"),
    );
    map.set("links:linkedin", () =>
      window.open(socials.linkedin.url, "_blank", "noopener"),
    );

    return map;
  }, []);

  const layers = useMemo<GlassSearchLayer[]>(
    () => [
      {
        value: "sections",
        label: palette.layers.sections,
        icon: <HugeiconsIcon icon={Compass01Icon} />,
        items: [
          {
            value: "top",
            label: palette.items.top,
            icon: <HugeiconsIcon icon={ArrowUp01Icon} />,
            keywords: ["home", "hero", "start"],
          },
          ...nav.map((item) => ({
            value: item.href,
            label: item.label,
            keywords: ["section", "go", "jump", "navigate"],
          })),
        ],
      },
      {
        value: "projects",
        label: palette.layers.projects,
        icon: <HugeiconsIcon icon={Folder01Icon} />,
        items: projects.map((project) => ({
          value: project.index,
          label: project.name,
          description: project.stack,
          keywords: [
            project.index,
            ...project.stack.split(" · "),
            ...(project.status ? [project.status] : []),
            ...(project.badge ? [project.badge] : []),
          ],
        })),
      },
      {
        value: "commands",
        label: palette.layers.commands,
        icon: <HugeiconsIcon icon={CommandIcon} />,
        items: [
          {
            value: "copy-email",
            label: palette.items.copyEmail,
            description: profile.email,
            icon: <HugeiconsIcon icon={Mail01Icon} />,
            keywords: ["mail", "contact", "reach", "hire"],
          },
          {
            value: "toggle-theme",
            label: actions.toggleTheme,
            icon: <HugeiconsIcon icon={Sun02Icon} />,
            keywords: ["theme", "dark", "light", "ember", "daylight", "appearance"],
          },
          {
            value: "barrel-roll",
            label: palette.items.barrelRoll,
            icon: <HugeiconsIcon icon={RefreshIcon} />,
            keywords: ["spin", "fun", "easter", "egg", "roll"],
          },
        ],
        search: async (query) => {
          const normalized = query.trim().toLowerCase();
          if (!normalized) return [];
          return HIDDEN.filter((cmd) =>
            cmd.triggers.includes(normalized),
          ).map((cmd) => ({
            value: cmd.id,
            label: cmd.label,
            icon: <HugeiconsIcon icon={TerminalIcon} />,
            keywords: [...cmd.triggers],
          }));
        },
      },
      {
        value: "links",
        label: palette.layers.links,
        icon: <HugeiconsIcon icon={Link01Icon} />,
        items: [
          {
            value: "github",
            label: socials.github.label,
            description: "chesendev",
            icon: <HugeiconsIcon icon={ArrowUpRight01Icon} />,
            keywords: ["code", "repos", "source"],
          },
          {
            value: "linkedin",
            label: socials.linkedin.label,
            icon: <HugeiconsIcon icon={ArrowUpRight01Icon} />,
            keywords: ["profile", "network"],
          },
        ],
      },
    ],
    [],
  );

  // Global ⌘K / Ctrl+K shortcut and nav button trigger
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            restoreFocusRef.current = document.activeElement as HTMLElement;
            return true;
          }
          queryRef.current = "";
          layerRef.current = null;
          const target = restoreFocusRef.current;
          restoreFocusRef.current = null;
          requestAnimationFrame(() => target?.focus());
          return false;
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

  // Stand down global shortcuts (J K L, Konami) while open, focus search input, and close on Escape
  useEffect(() => {
    document.documentElement.toggleAttribute("data-palette-open", open);
    if (!open) return;

    dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();

    const onEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (e.defaultPrevented) return;
      if (queryRef.current || layerRef.current) return;
      e.preventDefault();
      close();
    };

    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("keydown", onEscape);
      document.documentElement.removeAttribute("data-palette-open");
    };
  }, [open, close]);

  const handleAction = useCallback(
    (item: GlassSearchItem, layer: GlassSearchLayer) => {
      const key = `${layer.value}:${item.value}`;
      const run =
        handlers.get(key) ??
        (layer.value === "commands" ? HIDDEN_MAP.get(item.value)?.run : undefined);
      close();
      run?.();
    },
    [close, handlers],
  );

  if (!open) return null;

  return (
    <div
      className="palette-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={palette.label}
        className="palette-dialog"
      >
        <GlassSearch
          label={palette.label}
          placeholder={palette.placeholder}
          empty={palette.empty}
          layers={layers}
          arrive
          tempo="quick"
          onQueryChange={(next) => {
            queryRef.current = next;
          }}
          onLayerChange={(next) => {
            layerRef.current = next;
          }}
          onAction={handleAction}
          className="w-full"
        />
      </div>
    </div>
  );
}
