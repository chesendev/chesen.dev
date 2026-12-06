import { profile, socials } from "../../content/site";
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
            email me
          </a>
          <a
            className="btn btn--secondary"
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            github
          </a>
        </div>
      </div>

      <Now />
    </section>
  );
}
