'use client'

import { Activity, BotMessageSquare, Layers, Workflow } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { ProjectCard, type Project } from './project-card'

const projects: Project[] = [
  {
    icon: BotMessageSquare,
    tag: 'AMIT Learning · May 2026',
    title: 'Customer Support RAG-Powered Intelligent Chatbot',
    description:
      'An end-to-end Python RAG assistant that grounds support responses in a curated documentation corpus.',
    highlights: [
      'Parsed documentation corpora and accelerated data-tokenization workflows by 35%.',
      'Tuned custom vector storage with semantic embeddings for high-precision retrieval.',
      'Integrated MLflow monitoring through Azure-hosted REST webhooks to track live API transaction performance.',
    ],
    pipeline: ['Parse docs', 'Tokenize', 'Semantic embed', 'ChromaDB retrieval'],
    stack: ['Python', 'LangChain', 'Azure', 'MLflow', 'ChromaDB', 'REST APIs', 'JSON', 'ASP.NET'],
    metric: { value: '35%', label: 'faster tokenization' },
  },
  {
    icon: Layers,
    tag: 'Arab Open University · June 2024',
    title: 'AI-Driven Application Recommendation Engine',
    description:
      'A personalized application recommender combining collaborative signals with deep learning.',
    highlights: [
      'Combined collaborative filtering and deep matrix factorization, improving prediction accuracy by 25%.',
      'Expanded preprocessing to clean behavioral tracking data and mitigate high matrix-sparsity constraints.',
    ],
    pipeline: ['Behavior data', 'Preprocess', 'Deep factorization', 'Recommend'],
    stack: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Scikit-Learn', 'Matrix Factorization', 'Xamarin', 'C#'],
    metric: { value: '25%', label: 'higher prediction accuracy' },
  },
  {
    icon: Activity,
    tag: 'NTI Graduation Project · Oct 2026',
    title: 'Microservice Telemetry Pipeline & GNN-Driven RCA',
    description:
      'Built an OpenTelemetry monitoring pipeline for FastAPI, Express, and Gin services, routing traces, metrics, and logs through the Collector to Prometheus, Jaeger, and Loki, with custom Grafana dashboards. Deployed with Docker Compose and Kubernetes, alongside a GNN module for dependency mapping, root-cause analysis, and latency-bottleneck detection.',
    pipeline: ['FastAPI · Express · Gin', 'OTel Collector', 'Prometheus · Jaeger · Loki', 'Grafana · GNN RCA'],
    stack: ['GNNs', 'OpenTelemetry', 'Prometheus', 'Jaeger', 'Loki', 'Grafana', 'Docker', 'Kubernetes', 'Python', 'Node.js', 'Go'],
    metric: { value: 'GNN RCA', label: 'automated root-cause analysis' },
  },
  {
    icon: Workflow,
    tag: 'Automation · APIs',
    title: 'Enterprise Automation Workflows',
    description:
      'High-velocity asynchronous workflow automation utilizing n8n and REST APIs to eliminate manual hand-offs across enterprise systems.',
    pipeline: ['Webhook', 'Queue', 'n8n flow', 'REST APIs'],
    stack: ['n8n', 'REST APIs', 'Webhooks', 'Docker', 'Bonita BPM'],
    metric: { value: 'Async', label: 'event-driven' },
  },
]

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="projects-heading"
          index="02"
          eyebrow="Featured Work"
          title="Systems that think, scale, and ship."
          description="A selection of AI and automation projects spanning retrieval, recommendation, and orchestration."
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.title} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : undefined}>
              <ProjectCard project={project} index={i + 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
