import type { Project } from "@/content/profile";
import { Card } from "./Card";
import { ArrowUpRight } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { TagList } from "./Tag";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Card
      as="article"
      interactive
      className={`flex flex-col overflow-hidden ${featured ? "md:col-span-2 lg:grid lg:grid-cols-[5fr_6fr]" : ""}`}
      data-reveal
      aria-labelledby={`${project.slug}-title`}
    >
      <div className={`border-b border-border ${featured ? "lg:flex lg:items-center lg:border-r lg:border-b-0 lg:bg-subtle" : ""}`}>
        <ProjectVisual kind={project.visual} />
      </div>
      <div className={`flex flex-1 flex-col p-6 md:p-8 ${featured ? "lg:p-10" : ""}`}>
        {featured ? (
          <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-subtle px-3 py-1 text-step--1 text-ink">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-warm" />
            Current focus
          </p>
        ) : null}
        <p className="font-mono text-step--1 text-slate">
          {project.org} · {project.year}
        </p>
        <h3 id={`${project.slug}-title`} className={`mt-2 font-semibold text-ink ${featured ? "text-step-3" : "text-step-2"}`}>
          {project.title}
        </h3>

        <dl className="mt-5 grid gap-4">
          <div>
            <dt className="text-step--1 font-semibold tracking-wide text-ink uppercase">Problem</dt>
            <dd className="mt-1 text-slate">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-step--1 font-semibold tracking-wide text-ink uppercase">My role</dt>
            <dd className="mt-1 text-slate">{project.role}</dd>
          </div>
          <div>
            <dt className="text-step--1 font-semibold tracking-wide text-ink uppercase">Outcome</dt>
            <dd className="mt-1 text-slate">{project.outcome}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
          <TagList items={project.stack} label={`Stack for ${project.title}`} />
          {project.link ? (
            <a
              href={project.link.href}
              className="inline-flex items-center gap-1 text-step--1 font-medium text-accent-ink underline-offset-4 hover:underline"
              rel="noopener"
            >
              {project.link.label}
              <ArrowUpRight width={14} height={14} />
            </a>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
