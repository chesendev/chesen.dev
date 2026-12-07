"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { eggs } from "../../../content/site";
import { isToday, parseMonthDay, useClientCheck } from "./clock";
import { installConsoleApi } from "./consoleApi";
import { Transport } from "./Transport";

const Discover = dynamic(() => import("./Discover"), { ssr: false });
const Birthday = dynamic(() => import("./Birthday"), { ssr: false });

const isBirthday = () => isToday(parseMonthDay(eggs.birthday));

/** Mounts every small hidden touch of the public site. */
export function Eggs() {
  const [discover, setDiscover] = useState(false);
  const closeDiscover = useCallback(() => setDiscover(false), []);
  const birthday = useClientCheck(isBirthday);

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
    </>
  );
}
