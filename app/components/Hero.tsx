"use client";

import { ArrowUpRight01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { GlassActionButton, GlassButton } from "@/components/liquid-glass";
import { toast } from "@/components/liquid-glass/glass-toast";
import { actions, profile, socials } from "../../content/site";
import { Now } from "./Now";

export function Hero() {
  const copyEmail = () => {
    if (!navigator.clipboard?.writeText) {
      window.location.href = `mailto:${profile.email}`;
      return Promise.reject(new Error("Clipboard unavailable"));
    }
    return navigator.clipboard
      .writeText(profile.email)
      .then(() => {
        toast.success(actions.copied, { description: profile.email });
      })
      .catch((error) => {
        window.location.href = `mailto:${profile.email}`;
        throw error;
      });
  };

  return (
    <section className="hero site-container">
      <div className="hero__text">
        <h1>{profile.headline}</h1>
        <p className="edu">{profile.education}</p>
        <p className="lead">{profile.subline}</p>
        <div className="actions">
          <GlassActionButton
            size="lg"
            material="tinted"
            className="hero-action pl-4.5! bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
            icon={<HugeiconsIcon icon={Mail01Icon} />}
            pendingLabel={actions.copying}
            successLabel={actions.copied}
            resetAfter={3000}
            onAction={copyEmail}
          >
            {actions.emailMe}
          </GlassActionButton>
          <GlassButton
            asChild
            size="lg"
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
            className="hero-action"
          >
            <a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {actions.github}
            </a>
          </GlassButton>
        </div>
      </div>

      <Now />
    </section>
  );
}
