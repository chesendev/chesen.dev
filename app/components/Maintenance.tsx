"use client";

import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { actions, maintenance, profile, socials } from "../../content/site";
import { GithubIcon, LinkedinIcon } from "./icons";
import { toggleDisplayLayer, useMarkGesture } from "./eggs/useMarkGesture";
import { Mark } from "./Mark";
import { RING_COUNT } from "./ring";

export function Maintenance() {
  const { onClick, step } = useMarkGesture(toggleDisplayLayer);
  const year = new Date().getFullYear();

  return (
    <main className="maint site-container" id="top">
      <a href="#top" aria-label="Home" className="mark-link" onClick={onClick}>
        <span
          className="mark-turn"
          style={{ ["--turn" as string]: `${(step * 360) / RING_COUNT}deg` }}
        >
          <Mark size={44} tile={false} />
        </span>
      </a>

      <div className="maint__body">
        <p className="maint__status">
          <span className="maint__pulse" aria-hidden="true" />
          {maintenance.status}
        </p>
        <h1>{maintenance.heading}</h1>
        <p className="lead">{maintenance.body}</p>

        <div className="actions">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            <Mail className="btn__icon" aria-hidden="true" />
            {actions.emailMe}
            <ArrowRight className="btn__arrow" aria-hidden="true" />
          </a>
          <a
            className="btn btn--secondary"
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon className="btn__icon" />
            {actions.github}
            <ArrowUpRight
              className="btn__arrow btn__arrow--out"
              aria-hidden="true"
            />
          </a>
          <a
            className="btn btn--secondary"
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon className="btn__icon" />
            {socials.linkedin.label}
            <ArrowUpRight
              className="btn__arrow btn__arrow--out"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      <p className="maint__small">
        © <span className="num">{year}</span> {profile.name}.{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
    </main>
  );
}
