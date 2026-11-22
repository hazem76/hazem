import { BrainCircuit, CloudCog, PenTool, Workflow } from 'lucide-react'
import { SectionHeading } from './section-heading'

const pillars = [
  {
    icon: BrainCircuit,
    title: 'AI Pipelines',
    body: 'RAG architectures, graph neural networks (GNNs), vector databases, and MLflow-tracked model lifecycles built for production.'
  },
  {
    icon: CloudCog,
    title: 'Cloud & Infrastructure',
    body: 'Azure and AWS cloud environments, IBM Watson, Docker, and Kubernetes deployments with observability baked in from day one.',
  },
  {
    icon: Workflow,
    title: 'Low-Code Automation',
    body: 'n8n and Bonita BPM workflows that turn manual operations into reliable, event-driven systems.',
  },
  {
    icon: PenTool,
    title: 'Software Development',
    body: 'Full-stack applications and websites built with a focus on usability, accessibility, and intuitive design.'
  },
]

const companies = ['Orange', 'Vodafone UK', 'AAA']

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Engineer by training. Designer by conviction."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-3">
            <p className="text-pretty">
              {"I'm a "}
              <span className="text-foreground">Computer Science graduate</span>
              {' with a hybrid background that rarely lives in one person: I design the backend intelligence of a system '}
              <em className="not-italic text-foreground">and</em>
              {' the experience people have when they use it.'}
            </p>
            <p className="text-pretty">
              {'My enterprise experience spans telecom and services giants, where I built '}
              <span className="text-cyan">RAG pipelines</span>
              {', semantic search over vector databases, and MLflow-driven MLOps — with experience across '}
              <span className="text-cyan">Azure, AWS, IBM Watson, Docker and Kubernetes</span>
              {' infrastructure — and connected everything with '}
              <span className="text-cyan">n8n and Bonita BPM</span>
              {' automation.'}
            </p>
            <p className="text-pretty">
              {'A postgraduate background in UI/UX design keeps me honest: the most sophisticated AI system is only as good as the human who can actually use it.'}
            </p>

            <div className="pt-4">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Enterprise experience
              </p>
              <ul className="flex flex-wrap gap-3">
                {companies.map((c) => (
                  <li
                    key={c}
                    className="glass rounded-full px-5 py-2 font-display text-base font-semibold text-foreground"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="glass group flex gap-4 rounded-2xl p-5 transition-colors hover:border-cyan/30"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-cyan/20 transition-shadow group-hover:shadow-[0_0_24px_-4px_var(--cyan)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
