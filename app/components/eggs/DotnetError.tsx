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

/** The 404 as a .NET stack trace. The path is filled in on the client. */
export function DotnetError({ className }: { className?: string }) {
  const path = useSyncExternalStore(noop, readPath, () => "/…");
  return (
    <pre className={`dotnet ${className ?? ""}`}>
      <code>
        {"Unhandled exception. System.Collections.Generic.KeyNotFoundException:\n"}
        {`  The route '${path}' was not present in the dictionary.\n`}
        {"   at Chesen.Site.Router.Resolve(String path) in /src/Router.cs:line 404\n"}
        {"   at Chesen.Site.Program.Main(String[] args) in /src/Program.cs:line 21"}
      </code>
    </pre>
  );
}
