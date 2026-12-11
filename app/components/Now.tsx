"use client";

import { GlassCard } from "@/components/liquid-glass";
import { now, nowUpdated } from "../../content/site";

const CARD_OPTICS = { dark: { tint: 0.3 } } as const;

export function Now() {
  return (
    <aside className="min-w-0" id="now" aria-labelledby="now-title">
      <GlassCard live tint={0.48} optics={CARD_OPTICS} className="nowcard">
        <div className="nowcard__head">
          <h2 id="now-title">now</h2>
          <p className="nowcard__updated">{nowUpdated}</p>
        </div>
        <ol className="nowcard__list">
          {now.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </GlassCard>
    </aside>
  );
}
