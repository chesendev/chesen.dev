"use client";

import { FavouriteIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "@/components/liquid-glass/glass-toast";
import {
  actions,
  colophon,
  eggs,
  profile,
  socials,
} from "../../content/site";
import { GithubIcon, LinkedinIcon } from "./icons";

const links = [
  { ...socials.github, icon: GithubIcon },
  { ...socials.linkedin, icon: LinkedinIcon },
];

// "https://www.linkedin.com/in/x" -> "linkedin.com/in/x"
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [greet, setGreet] = useState(0);
  const greeting = eggs.greetings[greet];

  // hidden palette commands pick a language directly
  useEffect(() => {
    const onGreet = (e: Event) => {
      const i = eggs.greetings.findIndex(
        (g) => g.lang === (e as CustomEvent<string>).detail,
      );
      if (i >= 0) setGreet(i);
    };
    window.addEventListener("chesen:greet", onGreet);
    return () => window.removeEventListener("chesen:greet", onGreet);
  }, []);
  const year = new Date().getFullYear();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success(actions.copied, { description: profile.email });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="foot" id="contact">
      <div className="site-container">
        <div className="foot__inner">
          <div className="foot__head">
            <p className="foot__statement">
              <button
                type="button"
                className="foot__greet"
                onClick={() =>
                  setGreet((g) => (g + 1) % eggs.greetings.length)
                }
              >
                <span
                  key={greeting.lang}
                  lang={greeting.lang}
                  className="foot__greet-text"
                >
                  {greeting.text}
                </span>
                <span className="sr-only">, {eggs.greetingButton}</span>
              </button>
            </p>
          </div>

          <div className="foot__mail">
            <a className="foot__address" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              className={`btn btn--secondary btn--copy${copied ? " is-done" : ""}`}
              type="button"
              onClick={copyEmail}
              aria-label={`${actions.copyLabel}: ${profile.email}`}
            >
              {copied ? (
                <Check className="btn__icon" aria-hidden="true" />
              ) : (
                <Copy className="btn__icon" aria-hidden="true" />
              )}
              {copied ? actions.copied : actions.copy}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? actions.copied : ""}
            </span>
          </div>
        </div>
      </div>

      <div className="foot__band">
        <div className="site-container">
          <ul className="foot__links">
            {links.map(({ label, url, icon: Icon }) => (
              <li key={label}>
                <a
                  className="social"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="social__icon">
                    <Icon />
                  </span>
                  <span className="social__text">
                    <span className="social__label">{label}</span>
                    <span className="social__url">{bare(url)}</span>
                  </span>
                  <ArrowUpRight className="social__arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <p className="foot__small">
            © <span className="num">{year}</span> {profile.name}. {colophon.before}{" "}
            <span className="foot__heart" role="img" aria-label="love">
              <HugeiconsIcon
                icon={FavouriteIcon}
                className="inline-block size-3.5 align-[-0.12em] fill-current"
                aria-hidden="true"
              />
            </span>{" "}
            {colophon.after}
          </p>
          <p className="foot__small foot__orange">{eggs.orange.footer}</p>
        </div>

        {/* <use> rather than <img>: the drawing takes its colours from tokens.css */}
        <svg
          className="foot__range"
          viewBox="0 0 2105 249"
          aria-hidden="true"
          focusable="false"
        >
          <use href="/brand/zagros.svg#zagros" />
        </svg>
        <svg
          className="foot__range foot__range--small"
          viewBox="0 0 1178.8 249"
          aria-hidden="true"
          focusable="false"
        >
          <use href="/brand/zagros-small.svg#zagros" />
        </svg>
      </div>
    </footer>
  );
}
