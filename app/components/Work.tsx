"use client";

import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const onOpenProject = (event: Event) => {
      const index = (event as CustomEvent<string>).detail;
      if (
        typeof index === "string" &&
        projects.some((project) => project.index === index)
      ) {
        setOpen([index]);
      }
    };
    window.addEventListener("chesen:work", onOpenProject);
    return () => window.removeEventListener("chesen:work", onOpenProject);
  }, []);

  return (
    <section
      className="work site-container"
      id="work"
      aria-labelledby="work-title"
    >
      <GlassAccordion
        value={open}
        onValueChange={setOpen}
        keepMounted
        hiddenUntilFound
        tint={0.48}
        optics={ACCORDION_OPTICS}
        className="work__accordion"
      >
        <div className="work__bar">
          <h2 id="work-title" className="work__title">
            work
          </h2>
          <div className="work__controls">
            <GlassAccordionPrevious aria-label={actions.previousProject} />
            <GlassAccordionNext aria-label={actions.nextProject} />
            <GlassAccordionClose aria-label={actions.closeProject} />
          </div>
        </div>

        <GlassAccordionList
          aria-label={actions.workLabel}
          className="work__list"
        >
          {projects.map((project) => {
            const stackItems = splitStack(project.stack);
            const isOpen = open.includes(project.index);
            const visibleFacets = FACETS.filter((facet) =>
              Boolean(project[facet.key]),
            );

            return (
              <GlassAccordionItem key={project.index} value={project.index}>
                <GlassAccordionTrigger className="work__trigger">
                  <span className="work__index">{project.index}</span>
                  <span>{project.name}</span>
                  {project.badge && !isOpen && (
                    <GlassBadge className="bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                      {project.badge}
                    </GlassBadge>
                  )}
                </GlassAccordionTrigger>

                <GlassAccordionContent className="work__card">
                  <div className="work__card-head">
                    <div className="work__card-main">
                      <div className="work__card-title-row">
                        <span className="work__index">{project.index}</span>
                        <p className="work__card-title">{project.name}</p>
                        {project.badge && isOpen && (
                          <GlassBadge className="bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                            {project.badge}
                          </GlassBadge>
                        )}
                        {project.status && (
                          <p className="badge work__card-status">
                            {project.status}
                          </p>
                        )}
                      </div>

                      <ul className="case__stack work__card-stack">
                        {stackItems.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>

                    {project.link && (
                      <a
                        className="work__card-link"
                        href={project.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-print-bare=""
                      >
                        <span>{project.link.label}</span>
                        <HugeiconsIcon
                          icon={ArrowUpRight01Icon}
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>

                  <dl
                    className="work__rows"
                    data-cols={visibleFacets.length}
                  >
                    {visibleFacets.map((facet) => {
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
      </GlassAccordion>
    </section>
  );
}
