"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { installConsoleApi } from "./consoleApi";
import { Transport } from "./Transport";

const Discover = dynamic(() => import("./Discover"), { ssr: false });

/** Mounts every small hidden touch of the public site. */
export function Eggs() {
  const [discover, setDiscover] = useState(false);

  useEffect(() => {
    installConsoleApi();
    const onDiscover = () => setDiscover(true);
    window.addEventListener("chesen:discover", onDiscover);
    return () => window.removeEventListener("chesen:discover", onDiscover);
  }, []);

  return (
    <>
      <Transport />
      {discover && <Discover onClose={() => setDiscover(false)} />}
    </>
  );
}
