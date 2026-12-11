import Link from "next/link";
import { GlassButton } from "@/components/liquid-glass";
import { eggs } from "../content/site";
import { Backdrop } from "./components/Backdrop";
import { JavaError } from "./components/eggs/JavaError";
import { ModeGate } from "./components/ModeGate";

export default function NotFound() {
  return (
    <ModeGate view="not-found">
      <div id="site-root">
        <Backdrop />
        <main className="notfound site-container site-layer">
          <JavaError />
          <h1>{eggs.notFound.human}</h1>
          <div className="actions">
            <GlassButton
              asChild
              size="lg"
              material="tinted"
              className="hero-action bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
            >
              <Link href="/">{eggs.notFound.backHome}</Link>
            </GlassButton>
          </div>
        </main>
      </div>
    </ModeGate>
  );
}
