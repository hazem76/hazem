'use client'

import { useRef, type MouseEvent } from 'react'
import { ArrowUpRight, ChevronRight, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GithubIcon } from './brand-icons'
import { siteConfig } from '@/lib/site'
import { ProjectDetailsDialog } from './project-details-dialog'

export type ProjectDetails = {
  context: string
  architecture: {
    title: string
    technology: string
    summary: string
    details: string[]
  }[]
  pipelineStages?: string[]
  security?: string[]
}

export type Project = {
  icon: LucideIcon
  tag: string
  title: string
  description: string
  highlights?: string[]
  pipeline: string[]
  stack: string[]
  metric?: { value: string; label: string }
  details?: ProjectDetails
  repositoryUrl?: string
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { icon: Icon } = project

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/30 md:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(255 82 107 / 0.12), transparent 60%)',
        }}
      />

      <div className="relative flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan/20 to-indigo/10 text-cyan ring-1 ring-cyan/25">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="font-mono text-sm text-muted-foreground">{String(index).padStart(2, '0')}</span>
      </div>

      <p className="relative mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cyan">{project.tag}</p>
      <h3 className="relative mt-2 font-display text-2xl font-semibold tracking-tight text-balance">
        {project.title}
      </h3>
      <p className="relative mt-3 leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
      {project.repositoryUrl && !project.details ? (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-4 inline-flex w-fit items-center gap-2 rounded-sm text-sm font-medium text-cyan transition-colors hover:text-indigo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <GithubIcon className="size-4" />
          <span>View repository</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      ) : null}
      {project.highlights?.length ? (
        <ul className="relative mt-4 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-cyan">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}

      <ol
        aria-label="Pipeline"
        className="relative mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.06] bg-black/30 p-3 font-mono text-[11px] text-foreground/80"
      >
        {project.pipeline.map((step, i) => (
          <li key={step} className="flex items-center gap-1.5">
            <span className="rounded-md bg-white/[0.04] px-2 py-1 transition-colors group-hover:text-cyan">
              {step}
            </span>
            {i < project.pipeline.length - 1 && (
              <ChevronRight className="size-3 text-indigo" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>

      <ul className="relative mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground">
            {tech}
          </li>
        ))}
      </ul>

      {project.details ? (
        <div className="relative mt-auto flex flex-col gap-3 pt-8">
          <div className="flex flex-wrap gap-2">
            <ProjectDetailsDialog project={project} />
            {project.repositoryUrl ? (
              <Button
                variant="outline"
                size="sm"
                render={<a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" />}
              >
                <GithubIcon data-icon="inline-start" aria-hidden="true" />
                GitHub Repository
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>
                <GithubIcon data-icon="inline-start" aria-hidden="true" />
                GitHub Repository
              </Button>
            )}
          </div>
          {!project.repositoryUrl ? (
            <p className="text-xs text-muted-foreground">
              Repository URL was not included in the supplied README.
            </p>
          ) : null}
        </div>
      ) : (
        <div className="relative mt-auto flex items-end justify-between pt-8">
          {project.metric ? (
            <div>
              <p className="font-display text-xl font-bold text-gradient">{project.metric.value}</p>
              <p className="text-xs text-muted-foreground">{project.metric.label}</p>
            </div>
          ) : null}
          {!project.repositoryUrl ? (
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-foreground transition-all group-hover:border-cyan/50 group-hover:bg-cyan group-hover:text-primary-foreground"
              aria-label={`View ${project.title} on GitHub`}
            >
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      )}
    </article>
  )
}
