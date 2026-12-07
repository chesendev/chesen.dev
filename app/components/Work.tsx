import { projects } from "../../content/site";

const FACETS = [
  { key: "problem", label: "problem" },
  { key: "approach", label: "approach" },
  { key: "learned", label: "learned" },
] as const;

export function Work() {
  return (
    <section className="work site-container" id="work" aria-label="Work">
      {projects.map((project) => {
        const stackItems = project.stack
          .split(" · ")
          .map((item) => item.trim())
          .filter(Boolean);

        return (
          <article key={project.index} className="case">
            <div className="case__head">
              <h3>{project.name}</h3>
              {project.status && <p className="badge">{project.status}</p>}
              <ul className="case__stack">
                {stackItems.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-print-bare=""
                >
                  {project.link.label}
                </a>
              )}
            </div>

            <dl className="case__rows">
              {FACETS.map((facet) => {
                const value = project[facet.key];
                return (
                  <div key={facet.key}>
                    <dt>{facet.label}</dt>
                    <dd>
                      {facet.key === "learned" && value === "TODO" ? (
                        <span className="todo">{value}</span>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        );
      })}
    </section>
  );
}
