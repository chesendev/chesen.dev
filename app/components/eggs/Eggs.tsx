"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { eggs } from "../../../content/site";
import { isToday, parseMonthDay, useClientCheck } from "./clock";
import { installConsoleApi } from "./consoleApi";
import { Transport } from "./Transport";

const Discover = dynamic(() => import("./Discover"), { ssr: false });
const Birthday = dynamic(() => import("./Birthday"), { ssr: false });
const Screensaver = dynamic(() => import("./Screensaver"), { ssr: false });

const IDLE_MS = 60_000;

const isBirthday = () => isToday(parseMonthDay(eggs.birthday));

/** Mounts every small hidden touch of the public site. */
export function Eggs() {
  const [discover, setDiscover] = useState(false);
  const closeDiscover = useCallback(() => setDiscover(false), []);
  const birthday = useClientCheck(isBirthday);
  const [idle, setIdle] = useState(false);
  const wake = useCallback(() => setIdle(false), []);

  // screensaver after a minute with no input; never while hidden,
  // printing or with the palette open
  useEffect(() => {
    if (idle) return;
    let timer: ReturnType<typeof setTimeout>;
    let printing = false;
    const arm = () => {
      clearTimeout(timer);
      if (document.hidden) return;
      timer = setTimeout(() => {
        const busy =
          printing ||
          document.hidden ||
          document.documentElement.hasAttribute("data-palette-open");
        if (busy) arm();
        else setIdle(true);
      }, IDLE_MS);
    };
    const onBefore = () => (printing = true);
    const onAfter = () => {
      printing = false;
      arm();
    };
    const events = ["pointermove", "keydown", "scroll", "touchstart", "wheel"];
    for (const ev of events) window.addEventListener(ev, arm, { passive: true });
    document.addEventListener("visibilitychange", arm);
    window.addEventListener("beforeprint", onBefore);
    window.addEventListener("afterprint", onAfter);
    arm();
    return () => {
      clearTimeout(timer);
      for (const ev of events) window.removeEventListener(ev, arm);
      document.removeEventListener("visibilitychange", arm);
      window.removeEventListener("beforeprint", onBefore);
      window.removeEventListener("afterprint", onAfter);
    };
  }, [idle]);

  useEffect(() => {
    installConsoleApi();
    const onDiscover = () => setDiscover(true);
    window.addEventListener("chesen:discover", onDiscover);
    return () => window.removeEventListener("chesen:discover", onDiscover);
  }, []);

  return (
    <>
      <Transport />
      {discover && <Discover onClose={closeDiscover} />}
      {birthday && <Birthday />}
      {idle && <Screensaver onWake={wake} />}
    </>
  );
}
