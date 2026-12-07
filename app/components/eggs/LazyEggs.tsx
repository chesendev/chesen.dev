"use client";

import dynamic from "next/dynamic";

// Nothing here renders on the server, so it all loads after the page.
const Eggs = dynamic(() => import("./Eggs").then((m) => m.Eggs), {
  ssr: false,
});

export function LazyEggs() {
  return <Eggs />;
}
