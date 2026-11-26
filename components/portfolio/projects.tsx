'use client'

import { Activity, BotMessageSquare, CloudCog, Layers, Workflow } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { ProjectCard, type Project } from './project-card'

const projects: Project[] = [
  {
    icon: CloudCog,
    tag: 'DevOps Engineering Internship Project · iVolve',
    title: 'CloudDevOpsProject — Enterprise CI/CD Pipeline',
    description:
      'Enterprise CI/CD and GitOps pipeline provisioning and deploying the iVolve microservices application on AWS using Terraform, Ansible, Kubernetes (EKS), Jenkins, and Argo CD.',
    pipeline: ['Terraform', 'Ansible', 'Jenkins CI/CD', 'EKS · Argo CD'],
    stack: [
      'AWS',
      'Terraform',
      'Ansible',
      'Docker',
      'Kubernetes',
      'Amazon EKS',
      'Amazon ECR',
      'Jenkins',
      'Argo CD',
      'Trivy',
      'MySQL',
      'Node.js',
    ],
    details: {
      context: 'DevOps Engineering Internship Project (iVolve)',
      architecture: [
        {
          title: 'Infrastructure as Code',
          technology: 'Terraform · AWS',
          summary: 'Provision the AWS foundation and reusable infrastructure for CI/CD and Kubernetes workloads.',
          details: [
            'Multi-AZ VPC with public and private subnets, an Internet Gateway, NAT Gateways, and network ACLs.',
            'Jenkins EC2 instance and an EKS cluster with worker nodes in private subnets.',
            'Private ECR registry with image scanning and lifecycle policies.',
            'S3 remote state backend with DynamoDB state locking.',
          ],
        },
        {
          title: 'Configuration Management',
          technology: 'Ansible',
          summary: 'Discover and configure the Jenkins host through reusable roles and dynamic EC2 inventory.',
          details: [
            'Dynamic inventory at ansible/inventory/aws_ec2.yml filters instances with server:ivolve.',
            'The common role provides baseline system configuration.',
            'The jenkins_node role installs Java 17, Jenkins LTS, Docker, and Trivy.',
          ],
        },
        {
          title: 'Continuous Integration & Delivery',
          technology: 'Jenkins · Groovy',
          summary: 'A declarative Jenkinsfile coordinates application delivery through shared library steps.',
          details: [
            'jenkins/Jenkinsfile uses buildImage, scanImage, pushImage, deleteLocalImage, and updateManifestsAndPush.',
            'The pipeline builds and tests the application, scans the image with Trivy, publishes it to ECR, updates GitOps manifests, and deploys to Kubernetes.',
          ],
        },
        {
          title: 'Kubernetes & GitOps',
          technology: 'Amazon EKS · Argo CD',
          summary: 'Kubernetes manifests define the application platform while Argo CD reconciles deployed state.',
          details: [
            'The ivolve namespace contains ConfigMaps and Secrets, plus the encrypted gp3 StorageClass ivolve-fast-storage.',
            'MySQL 8.0 runs as a StatefulSet with a headless Service; microservices use a deployment template.',
            'An ALB Ingress handles TLS termination, and Argo CD watches kubernetes/ with automated sync, prune, and self-heal.',
          ],
        },
      ],
      pipelineStages: [
        'Checkout',
        'Build App',
        'Build Docker Image',
        'Scan Docker Image',
        'Push Image to ECR',
        'Delete Local Image',
        'Update Manifests and Push',
        'Deploy to Kubernetes',
      ],
      security: [
        'ECR scans images on push for vulnerabilities.',
        'Network ACLs restrict inbound traffic to HTTP, HTTPS, and SSH.',
        'EKS worker nodes are placed in private subnets.',
        'TLS termination uses ACM certificates; IRSA is recommended for production secrets and IAM.',
      ],
    },
  },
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
          description="A selection of AI, observability, automation, and cloud delivery projects."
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
