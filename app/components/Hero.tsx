import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { actions, profile, socials } from "../../content/site";
import { GithubIcon } from "./icons";
import { Now } from "./Now";

export function Hero() {
  return (
    <section className="hero site-container">
      <div className="hero__text">
        <h1>{profile.headline}</h1>
        <p className="edu">{profile.education}</p>
        <p className="lead">{profile.subline}</p>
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
        </div>
      </div>

      <Now />
    </section>
  );
}
