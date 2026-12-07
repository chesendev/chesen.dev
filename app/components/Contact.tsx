"use client";

import { useState } from "react";
import { colophon, profile, socials } from "../../content/site";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="foot" id="contact">
      <div className="site-container">
        <div className="foot__inner">
          <p className="foot__statement">Say hello.</p>

          <div className="foot__mail">
            <a className="foot__address" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              className="btn btn--secondary"
              type="button"
              onClick={copyEmail}
              aria-label={`Copy email address: ${profile.email}`}
            >
              {copied ? "copied" : "copy"}
            </button>
          </div>

          <div className="foot__links">
            <a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {socials.github.label}
            </a>
            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {socials.linkedin.label}
            </a>
          </div>

          <p className="foot__small">
            © <span className="num">{year}</span> {profile.name}. {colophon.before}{" "}
            <span className="foot__heart" aria-label="love">♥</span>{" "}
            {colophon.after}
          </p>
        </div>
      </div>
    </footer>
  );
}
