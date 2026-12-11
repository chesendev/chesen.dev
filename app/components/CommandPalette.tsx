"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const CommandPaletteDialog = dynamic(() => import("./CommandPaletteDialog"), {
  ssr: false,
});

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    const target = restoreFocusRef.current;
    restoreFocusRef.current = null;
    requestAnimationFrame(() => target?.focus());
  }, []);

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

  // Stand down global shortcuts (J K L, Konami) while palette is open
  useEffect(() => {
    document.documentElement.toggleAttribute("data-palette-open", open);
    return () => {
      document.documentElement.removeAttribute("data-palette-open");
    };
  }, [open]);

  if (!open) return null;
  return <CommandPaletteDialog onClose={close} />;
}
