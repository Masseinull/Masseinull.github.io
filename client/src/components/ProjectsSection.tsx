import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { SafeExternalLink } from "./SafeExternalLink";

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.category === category);
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, selectedCategory),
    [selectedCategory]
  );

  const leadProject =
    selectedCategory === "All"
      ? filteredProjects.find((p) => p.featured) ?? filteredProjects[0]
      : null;

  const secondaryProjects = leadProject
    ? filteredProjects.filter((p) => p.id !== leadProject.id)
    : filteredProjects;

  return (
    <section id="projects" className="border-b border-border py-16 sm:py-22">
      <div className="editorial-container">
        {/* Section Header + Category Filter Bar */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border pb-6 mb-10">
          <div>
            <p className="font-meta text-xs uppercase text-primary mb-2">
              01 / SELECTED WORK
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Top Projects &amp; <span className="italic">Repositories</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Selected engineering systems, machine learning models, and thesis research—each linked directly to its GitHub repository.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-sm border px-3 py-1.5 font-meta text-[11px] uppercase transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface-elevated text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lead Featured Monograph Card (shown in "All" view) */}
        {leadProject && (
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="mb-8 rounded-sm border border-border bg-surface-elevated p-6 sm:p-8 lg:p-10 transition-colors hover:border-primary/50"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-meta text-xs text-primary font-medium">
                    {leadProject.index} · FEATURED
                  </span>
                  <span className="h-3 w-px bg-border" aria-hidden="true" />
                  <span className="font-meta text-[11px] uppercase text-muted-foreground">
                    {leadProject.category}
                  </span>
                  <span className="h-3 w-px bg-border" aria-hidden="true" />
                  <span className="font-meta text-[11px] uppercase text-muted-foreground">
                    {leadProject.period}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-snug text-foreground">
                  {leadProject.title}
                </h3>
                <p className="mt-1.5 font-meta text-xs text-muted-foreground">
                  {leadProject.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-foreground/85">
                  {leadProject.summary}
                </p>

                <ul className="mt-5 space-y-2 border-l-2 border-primary/40 pl-4 text-sm text-muted-foreground">
                  {leadProject.highlights.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {leadProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-border bg-card px-2.5 py-0.5 font-meta text-[11px] text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Callout Column */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-6 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {leadProject.metric && (
                  <div className="rounded-sm border border-border bg-card/80 p-5">
                    <p className="font-meta text-[11px] uppercase text-muted-foreground">
                      Key Outcome
                    </p>
                    <p className="mt-2 font-editorial text-4xl text-primary leading-none">
                      {leadProject.metric.value}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {leadProject.metric.label}
                    </p>
                  </div>
                )}

                <div>
                  <p className="font-meta text-[11px] uppercase text-muted-foreground mb-2">
                    Source Repository
                  </p>
                  <SafeExternalLink
                    href={leadProject.repoUrl}
                    className="group inline-flex w-full items-center justify-between gap-2 rounded-sm bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-92"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">View Repository</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </SafeExternalLink>
                  {leadProject.repoLabel && (
                    <p className="mt-2 font-meta text-[11px] text-muted-foreground truncate">
                      {leadProject.repoLabel}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.16) }}
              className="group flex flex-col justify-between rounded-sm border border-border bg-surface-elevated p-6 transition-colors hover:border-primary/55"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-meta text-xs text-primary font-medium">
                      {project.index}
                    </span>
                    <span className="font-meta text-[11px] uppercase text-muted-foreground">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-meta text-[11px] text-muted-foreground">
                    {project.period}
                  </span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-normal leading-snug text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 font-meta text-[11px] text-muted-foreground">
                  {project.subtitle}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                {project.metric && (
                  <div className="mt-4 inline-flex items-baseline gap-2 rounded-sm border border-border bg-card/80 px-3 py-1.5">
                    <span className="font-meta text-xs font-medium text-primary">
                      {project.metric.value}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {project.metric.label}
                    </span>
                  </div>
                )}

                <ul className="mt-4 space-y-1.5 text-xs sm:text-[13px] text-muted-foreground list-disc pl-4 marker:text-primary/70">
                  {project.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-border">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm bg-card px-2 py-0.5 font-meta text-[10.5px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <SafeExternalLink
                    href={project.repoUrl}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    <Github className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>
                      {project.statusNote ? "View GitHub Profile" : "Repository"}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </SafeExternalLink>

                  {project.statusNote && (
                    <span className="font-meta text-[10.5px] uppercase text-primary bg-accent px-2 py-0.5 rounded-sm">
                      {project.statusNote}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer GitHub Archive CTA */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            Looking for additional coursework, notebooks, and utilities? Browse all public repositories on GitHub.
          </p>
          <SafeExternalLink
            href="https://github.com/Masseinull?tab=repositories"
            className="inline-flex items-center gap-2 font-meta text-xs uppercase text-primary hover:underline underline-offset-4 shrink-0"
          >
            <span>All Repositories @Masseinull</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </SafeExternalLink>
        </div>
      </div>
    </section>
  );
}
