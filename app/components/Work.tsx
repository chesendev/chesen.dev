"use client";

import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { GlassBadge } from "@/components/liquid-glass";
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { actions, projects } from "../../content/site";

const FACETS = [
  { key: "problem", label: "problem" },
  { key: "approach", label: "approach" },
  { key: "learned", label: "learned" },
] as const;

const ACCORDION_OPTICS = { dark: { tint: 0.36 } } as const;

const splitStack = (stack: string) =>
  stack
    .split(" · ")
    .map((item) => item.trim())
    .filter(Boolean);

export function Work() {
  const [open, setOpen] = useState<string[]>([projects[0].index]);
  const activeProject =
    projects.find((project) => project.index === open[0]) ?? projects[0];
  const activeStack = splitStack(activeProject.stack);

  return (
    <section className="work site-container" id="work" aria-labelledby="work-title">
      <div className="work__layout">
        <div className="work__meta">
          <h2 id="work-title">work</h2>
          <div className="work__active">
            <div className="work__active-head">
              <span className="work__index">{activeProject.index}</span>
              <p className="work__active-name">{activeProject.name}</p>
            </div>
            {activeProject.status && (
              <p className="badge">{activeProject.status}</p>
            )}
            <ul className="case__stack">
              {activeStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            {activeProject.link && (
              <a
                className="work__link"
                href={activeProject.link.url}
                target="_blank"
                rel="noopener noreferrer"
                data-print-bare=""
              >
                <span>{activeProject.link.label}</span>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  className="size-4 shrink-0"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>

        <GlassAccordion
          value={open}
          onValueChange={setOpen}
          keepMounted
          hiddenUntilFound
          tint={0.5}
          optics={ACCORDION_OPTICS}
          className="work__accordion"
        >
          <div className="work__controls">
            <GlassAccordionPrevious aria-label={actions.previousProject} />
            <GlassAccordionNext aria-label={actions.nextProject} />
          </div>

          <GlassAccordionList aria-label={actions.workLabel} className="work__list">
            {projects.map((project) => {
              const stackItems = splitStack(project.stack);
              return (
                <GlassAccordionItem key={project.index} value={project.index}>
                  <GlassAccordionTrigger className="work__trigger">
                    <span>{project.name}</span>
                    {project.badge && (
                      <GlassBadge className="bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                        {project.badge}
                      </GlassBadge>
                    )}
                  </GlassAccordionTrigger>

                  <GlassAccordionContent>
                    <div className="work__card-head">
                      <p className="work__card-title">
                        <span className="work__index">{project.index}</span>
                        <span>{project.name}</span>
                      </p>
                      {project.status && (
                        <p className="badge work__card-status">
                          {project.status}
                        </p>
                      )}
                      <ul className="case__stack work__card-stack">
                        {stackItems.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                      {project.link && (
                        <a
                          className="work__card-link"
                          href={project.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-print-bare=""
                        >
                          {project.link.label}
                        </a>
                      )}
                    </div>

                    <dl className="work__rows">
                      {FACETS.map((facet) => {
                        const value = project[facet.key];
                        if (!value) return null;
                        return (
                          <div key={facet.key}>
                            <dt>{facet.label}</dt>
                            <dd>
                              {facet.key === "learned" && value === "TODO" ? (
                                <span className="work__todo">{value}</span>
                              ) : (
                                value
                              )}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </GlassAccordionContent>
                </GlassAccordionItem>
              );
            })}
          </GlassAccordionList>

          <GlassAccordionClose
            aria-label={actions.closeProject}
            className="work__close"
          />
        </GlassAccordion>
      </div>
    </section>
  );
}
