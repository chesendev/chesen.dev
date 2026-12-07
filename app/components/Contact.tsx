"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { colophon, eggs, profile, socials } from "../../content/site";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [greet, setGreet] = useState(0);
  const reduced = useReducedMotion();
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
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="foot" id="contact">
      <div className="site-container">
        <div className="foot__inner">
          <p className="foot__statement">
            <button
              type="button"
              className="foot__greet"
              onClick={() => setGreet((g) => (g + 1) % eggs.greetings.length)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={greeting.lang}
                  lang={greeting.lang}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.16 }}
                >
                  {greeting.text}
                </motion.span>
              </AnimatePresence>
              <span className="sr-only">, {eggs.greetingButton}</span>
            </button>
          </p>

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
