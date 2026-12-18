export type Theme = "ember" | "daylight";

/** Browser bar colours: match --color-paper from tokens.css (a meta tag cannot read var()). */
export const THEME_COLOR: Record<Theme, string> = {
  ember: "#0c172a",
  daylight: "#f6f9fc",
};

const STORAGE_KEY = "chesen:theme";
const THEME_EVENT = "chesen:theme";

function readQueryOverride(): Theme | null {
  if (typeof window === "undefined") return null;
  const bg = new URLSearchParams(window.location.search).get("bg");
  return bg === "daylight" || bg === "ember" ? bg : null;
}

function readStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "daylight" || saved === "ember" ? saved : null;
  } catch {
    return null;
  }
}

function readSystemTheme(): Theme {
  if (typeof window === "undefined") return "ember";
  return window.matchMedia?.("(prefers-color-scheme: light)").matches
    ? "daylight"
    : "ember";
}

export function resolveTheme(): Theme {
  return readQueryOverride() ?? readStoredTheme() ?? readSystemTheme();
}

export function getTheme(): Theme {
  if (typeof document === "undefined") return "ember";
  const current = document.documentElement.dataset.backdrop;
  if (current === "daylight" || current === "ember") return current;
  return resolveTheme();
}

export function applyTheme(theme: Theme, persist = false) {
  const root = document.documentElement;
  root.dataset.backdrop = theme;
  // Syncs document color-scheme and triggers Liquid Glass MutationObserver (`style`).
  root.style.colorScheme = theme === "daylight" ? "light" : "dark";
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", THEME_COLOR[theme]));
  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage blocked — keep active theme on <html>.
    }
  }
  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: theme }));
}

export function toggleTheme(): Theme {
  const next: Theme = getTheme() === "daylight" ? "ember" : "daylight";
  applyTheme(next, true);
  return next;
}

export function subscribeTheme(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia?.("(prefers-color-scheme: light)");
  const onMedia = () => {
    if (!readQueryOverride() && !readStoredTheme()) {
      applyTheme(readSystemTheme(), false);
    }
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      applyTheme(resolveTheme(), false);
    }
  };
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  mq?.addEventListener("change", onMedia);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    mq?.removeEventListener("change", onMedia);
  };
}
