"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

function readPath(): string {
  const raw = window.location.pathname;
  let path = raw;
  try {
    path = decodeURIComponent(raw);
  } catch {
    /* keep the raw form */
  }
  // React escapes text; this only keeps a very long path from taking over
  return path.length > 80 ? `${path.slice(0, 79)}…` : path;
}

/** The 404 as a Java stack trace. The path is filled in on the client. */
export function JavaError({ className }: { className?: string }) {
  const path = useSyncExternalStore(noop, readPath, () => "/…");
  return (
    <pre className={`stacktrace ${className ?? ""}`}>
      <code>
        {'Exception in thread "main" java.util.NoSuchElementException:\n'}
        {`  No route '${path}' was found.\n`}
        {"\tat dev.chesen.site.Router.resolve(Router.java:404)\n"}
        {"\tat dev.chesen.site.Application.main(Application.java:21)"}
      </code>
    </pre>
  );
}
