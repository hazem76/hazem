'use client'

import { Dialog } from '@base-ui/react/dialog'
import { ArrowUpRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GithubIcon } from './brand-icons'
import type { Project } from './project-card'

export function ProjectDetailsDialog({ project }: { project: Project }) {
  if (!project.details) return null

  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="border-cyan/30 bg-cyan/5 text-cyan hover:bg-cyan/10"
          />
        }
      >
        Architecture Breakdown
        <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 motion-reduce:transition-none" />
        <Dialog.Viewport className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto p-4 md:p-8">
          <Dialog.Popup className="glass relative flex max-h-[min(90dvh,58rem)] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl outline-none transition-[transform,opacity] duration-200 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 motion-reduce:transition-none">
            <header className="flex shrink-0 items-start justify-between gap-5 border-b border-border px-6 py-6 md:px-8">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Architecture Breakdown</p>
                <Dialog.Title className="mt-2 font-display text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                  {project.title}
                </Dialog.Title>
                <Dialog.Description className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {project.description}
                </Dialog.Description>
                <p className="mt-4 text-sm font-medium text-foreground">{project.details.context}</p>
              </div>
              <Dialog.Close
                aria-label="Close project details"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X aria-hidden="true" />
              </Dialog.Close>
            </header>

            <div className="overflow-y-auto px-6 py-6 md:px-8 md:py-8">
              <section aria-labelledby="project-stack-title">
                <h3 id="project-stack-title" className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Technology stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technology stack">
                  {project.stack.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-8" aria-labelledby="architecture-title">
                <div className="mb-4">
                  <h3 id="architecture-title" className="font-display text-xl font-semibold tracking-tight">
                    Architecture &amp; workflow
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Infrastructure, automation, and deployment flow for the iVolve microservices application.
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.details.architecture.map((area, index) => (
                    <article key={area.title} className="rounded-2xl border border-border bg-card p-5 md:p-6">
                      <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-cyan/10 font-mono text-xs text-cyan ring-1 ring-cyan/20">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
                            {area.technology}
                          </p>
                          <h4 className="mt-1 font-display text-lg font-semibold">{area.title}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.summary}</p>
                        </div>
                      </div>
                      <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-cyan">
                        {area.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>

              {project.details.pipelineStages?.length ? (
                <section className="mt-8" aria-labelledby="pipeline-stages-title">
                  <h3 id="pipeline-stages-title" className="font-display text-xl font-semibold tracking-tight">
                    Jenkins CI/CD stages
                  </h3>
                  <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {project.details.pipelineStages.map((stage, index) => (
                      <li key={stage} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
                        <span className="font-mono text-xs text-cyan">{String(index + 1).padStart(2, '0')}</span>
                        <span className="text-sm text-foreground">{stage}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              {project.details.security?.length ? (
                <section className="mt-8" aria-labelledby="security-title">
                  <h3 id="security-title" className="font-display text-xl font-semibold tracking-tight">
                    Security considerations
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.details.security.map((item) => (
                      <li key={item} className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-4 md:px-8">
              {project.repositoryUrl ? (
                <Button
                  variant="outline"
                  render={<a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  <GithubIcon data-icon="inline-start" aria-hidden="true" />
                  GitHub Repository
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="outline" disabled>
                    <GithubIcon data-icon="inline-start" aria-hidden="true" />
                    GitHub Repository
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Repository URL was not included in the supplied README.
                  </p>
                </div>
              )}
            </footer>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
