"use client";

import { useEffect } from "react";
import { installConsoleApi } from "./consoleApi";
import { Transport } from "./Transport";

/** Mounts every small hidden touch of the public site. */
export function Eggs() {
  useEffect(() => {
    installConsoleApi();
  }, []);

  return <Transport />;
}
