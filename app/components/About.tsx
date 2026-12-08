import { about } from "../../content/site";
import { Languages, Stack } from "./Stack";

export function Claim() {
  return (
    <section className="claim" aria-label="Statement">
      <div className="site-container">
        <div className="claim__panel">
          <p className="claim__text">{about.claim}</p>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="kit site-container" id="about">
      <div className="kit__log">
        <h2>log</h2>
        <ol className="log">
          {about.log.map((item) => (
            <li key={`${item.year}-${item.entry}`}>
              <span className="log__y">{item.year}</span>
              {item.entry}
            </li>
          ))}
        </ol>
        <Languages />
      </div>

      <Stack />
    </section>
  );
}
