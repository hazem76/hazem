'use client'

import { useState, type KeyboardEvent } from 'react'
import { BrainCircuit, CloudCog, Code2, Workflow, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

type Category = {
  id: string
  label: string
  icon: LucideIcon
  summary: string
  skills: { name: string; detail: string }[]
}

const categories: Category[] = [
  {
    id: 'ai',
    label: 'AI & MLOps',
    icon: BrainCircuit,
    summary: 'Building retrieval-augmented and graph-based AI systems while managing the full model lifecycle.',
    skills: [
      { name: 'RAG', detail: 'Retrieval-augmented generation pipelines' },
      { name: 'Graph Neural Networks (GNNs)', detail: 'Graph-based machine learning' },
      { name: 'IBM Watson', detail: 'AI services and solutions' },
      { name: 'Vector Databases', detail: 'Embedding storage & ANN indexing' },
      { name: 'Semantic Search', detail: 'Meaning-based retrieval & reranking' },
      { name: 'MLflow', detail: 'Experiment tracking & model registry' },
      { name: 'Python', detail: 'TensorFlow · PyTorch · LangChain' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    icon: CloudCog,
    summary: 'Running resilient, observable workloads across containerized cloud environments.',
    skills: [
      { name: 'Microsoft Azure', detail: 'Cloud services & deployments' },
      { name: 'Amazon Web Services (AWS)', detail: 'Cloud services & deployments' },
      { name: 'Docker', detail: 'Reproducible containerized builds' },
      { name: 'Kubernetes', detail: 'Orchestration & scaling' },
      { name: 'OpenTelemetry', detail: 'Traces, metrics & observability' },
      { name: 'DNS / Networking', detail: 'Routing, resolution & connectivity' },
    ],
  },
  {
    id: 'automation',
    label: 'Automation & APIs',
    icon: Workflow,
    summary: 'Connecting systems through event-driven workflows and well-designed integrations.',
    skills: [
      { name: 'n8n', detail: 'Low-code workflow automation' },
      { name: 'Bonita BPM', detail: 'Business process modeling' },
      { name: 'REST APIs', detail: 'Integration design & consumption' },
      { name: 'Webhooks', detail: 'Real-time event triggers' },
    ],
  },
  {
    id: 'development',
    label: 'Software Development',
    icon: Code2,
    summary: 'Building full-stack applications and websites from interface to backend.',
    skills: [
      { name: 'Full-Stack Development', detail: 'End-to-end apps and websites' },
      { name: 'Next.js & React', detail: 'Modern web application development' },
      { name: 'TypeScript', detail: 'Typed, maintainable application code' },
      { name: 'Responsive UI', detail: 'Accessible layouts across screen sizes' },
    ],
  },
]

export function Skills() {
  const [active, setActive] = useState(categories[0].id)
  const current = categories.find((c) => c.id === active) ?? categories[0]

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length
    setActive(categories[next].id)
    document.getElementById(`tab-${categories[next].id}`)?.focus()
  }

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="skills-heading"
          index="03"
          eyebrow="Skills Matrix"
          title="A full-stack toolkit, from model to pixel."
        />

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="horizontal"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {categories.map((cat, i) => {
              const selected = cat.id === active
              const Icon = cat.icon
              return (
                <button
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${cat.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(cat.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    'flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all',
                    selected
                      ? 'glow-cyan border-cyan/40 bg-cyan/10 text-foreground'
                      : 'border-white/[0.06] bg-white/[0.02] text-muted-foreground hover:border-white/15 hover:text-foreground',
                  )}
                >
                  <Icon className={cn('size-5', selected ? 'text-cyan' : '')} aria-hidden="true" />
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="glass relative overflow-hidden rounded-3xl p-6 md:p-8"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-cyan/10 blur-3xl" />
            <div key={current.id} className="relative animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h3 className="font-display text-2xl font-semibold">{current.label}</h3>
              <p className="mt-2 text-muted-foreground">{current.summary}</p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {current.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="group flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-black/30 p-4 transition-colors hover:border-cyan/30"
                  >
                    <span
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-cyan shadow-[0_0_10px_var(--cyan)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display font-semibold text-foreground group-hover:text-cyan">
                        {skill.name}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{skill.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
