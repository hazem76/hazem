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
      'Provisions and deploys the iVolve microservices application on AWS through an end-to-end pipeline: Terraform builds the VPC, EKS, and ECR infrastructure; Ansible configures Jenkins; Jenkins builds, tests, scans with Trivy, and publishes Docker images; and Argo CD syncs Kubernetes manifests with automated healing.',
    repositoryUrl: 'https://github.com/hazem76/CloudDevOpsProject',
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
      architectureSummary:
        'Terraform provisions the AWS foundation, Ansible configures the Jenkins host, and Jenkins builds and scans container images before Argo CD reconciles Kubernetes deployments on EKS.',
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
      'A FastAPI support assistant that ingests PDF and text documents, chunks and embeds their content, then retrieves relevant context from Chroma or FAISS before an LLM generates grounded answers.',
    repositoryUrl: 'https://github.com/hazem76/RAG-AMIT-GRADUATION-PROJECT',
    highlights: [
      'Parsed documentation corpora and accelerated data-tokenization workflows by 35%.',
      'Tuned custom vector storage with semantic embeddings for high-precision retrieval.',
      'Integrated MLflow monitoring through Azure-hosted REST webhooks to track live API transaction performance.',
    ],
    pipeline: ['Parse docs', 'Tokenize', 'Semantic embed', 'ChromaDB retrieval'],
    stack: ['Python', 'LangChain', 'Azure', 'MLflow', 'ChromaDB', 'REST APIs', 'JSON', 'ASP.NET'],
    metric: { value: '35%', label: 'faster tokenization' },
    details: {
      context: 'AMIT Learning graduation project · Retrieval-augmented support assistant',
      architectureSummary:
        'Documents are ingested and indexed for semantic search; retrieved passages ground model responses, while FastAPI exposes the knowledge-base and chat workflows to the frontend.',
      architecture: [
        {
          title: 'Document ingestion',
          technology: 'PDF · Text · FastAPI',
          summary: 'Bring support material into a searchable knowledge base through the backend API.',
          details: [
            'Accept PDF and text documents as source material.',
            'Parse documents into usable text and split them into smaller retrieval chunks.',
            'Expose upload and document-management workflows through the knowledge-base API.',
          ],
        },
        {
          title: 'Semantic indexing',
          technology: 'Embeddings · Chroma · FAISS',
          summary: 'Turn document chunks into vectors so searches can match meaning, not only exact keywords.',
          details: [
            'Generate semantic embeddings for document chunks.',
            'Store and retrieve vectors with Chroma for local use or FAISS for scalable indexing.',
            'Keep document metadata alongside the index to connect matches to their source.',
          ],
        },
        {
          title: 'Grounded answer generation',
          technology: 'LangChain · LlamaIndex · LLMs',
          summary: 'Retrieve relevant evidence for each question, then provide it as context to the language model.',
          details: [
            'Embed the incoming question and search for related document chunks.',
            'Assemble the retrieved passages into context for the response.',
            'Use a configured Gemini or OpenAI model to generate an answer grounded in the source material.',
          ],
        },
        {
          title: 'API & monitoring',
          technology: 'FastAPI · Pydantic · MLflow',
          summary: 'Connect the retrieval workflow to the product interface and monitor service activity.',
          details: [
            'FastAPI routes handle chat, authentication, knowledge-base, and support-ticket operations.',
            'Pydantic validates API data and response shapes.',
            'Optional MLflow and Azure-hosted REST webhooks provide transaction monitoring.',
          ],
        },
      ],
      pipelineStages: ['Upload documents', 'Parse and chunk', 'Embed and index', 'Retrieve context', 'Generate grounded answer'],
    },
  },
  {
    icon: Layers,
    tag: 'Arab Open University · June 2024',
    title: 'AI-Driven Application Recommendation Engine',
    description:
      'An Android application recommender that uses collaborative filtering and deep matrix factorization to personalize recommendations from behavioral data, with preprocessing to address sparse user–item signals.',
    repositoryUrl: 'https://github.com/hazem76/MECHZO-AOU-GRADUATION-PROJECT',
    highlights: [
      'Combined collaborative filtering and deep matrix factorization, improving prediction accuracy by 25%.',
      'Expanded preprocessing to clean behavioral tracking data and mitigate high matrix-sparsity constraints.',
    ],
    pipeline: ['Behavior data', 'Preprocess', 'Deep factorization', 'Recommend'],
    stack: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Scikit-Learn', 'Matrix Factorization', 'Xamarin', 'C#'],
    metric: { value: '25%', label: 'higher prediction accuracy' },
    details: {
      context: 'Arab Open University graduation project · Personalized application recommendations',
      architectureSummary:
        'Behavioral interactions are cleaned and prepared as user–item signals, then collaborative filtering and a deep matrix-factorization model score candidate apps for the mobile experience.',
      architecture: [
        {
          title: 'Behavior data preparation',
          technology: 'Python · Pandas · NumPy',
          summary: 'Transform raw interaction history into a consistent user–item dataset for model training.',
          details: [
            'Normalize and clean behavioral tracking records before modeling.',
            'Represent users and applications as a sparse interaction matrix.',
            'Prepare training and evaluation inputs with Scikit-Learn utilities.',
          ],
        },
        {
          title: 'Collaborative signals',
          technology: 'Collaborative filtering',
          summary: 'Use patterns across users and applications to surface candidates with related interaction behavior.',
          details: [
            'Find recommendation signals from shared user–item activity.',
            'Combine those signals with the learned model rather than relying on a single popularity ranking.',
            'Use preprocessing to reduce the impact of missing interactions in the sparse matrix.',
          ],
        },
        {
          title: 'Deep matrix factorization',
          technology: 'TensorFlow · Keras',
          summary: 'Learn compact user and application representations to estimate preference scores.',
          details: [
            'Train a deep factorization model over the prepared interaction matrix.',
            'Capture latent user–application relationships with learned representations.',
            'Use the prediction scores to order candidate recommendations.',
          ],
        },
        {
          title: 'Ranked app experience',
          technology: 'Recommendation output · Mobile app',
          summary: 'Deliver a personalized, ordered list of application suggestions to the client experience.',
          details: [
            'Combine collaborative-filtering signals with model scores.',
            'Rank candidate applications for each user from the available behavioral data.',
            'Present personalized recommendations through the application interface.',
          ],
        },
      ],
      pipelineStages: ['Collect interactions', 'Clean and encode', 'Train recommender', 'Score candidates', 'Return ranked apps'],
    },
  },
  {
    icon: Activity,
    tag: 'NTI Graduation Project · Oct 2026',
    title: 'Microservice Telemetry Pipeline & GNN-Driven RCA',
    description:
      'An end-to-end observability stack for Python, Node.js, and Go microservices. OpenTelemetry instrumentation sends traces, metrics, and logs through a Collector to Prometheus, Jaeger, and Loki for Grafana dashboards; Docker Compose and Kubernetes support deployment, while a GNN maps dependencies for root-cause analysis and latency-bottleneck detection.',
    repositoryUrl: 'https://github.com/hazem76/NTI-GRADUATION-PROJECT',
    pipeline: ['FastAPI · Express · Gin', 'OTel Collector', 'Prometheus · Jaeger · Loki', 'Grafana · GNN RCA'],
    stack: ['GNNs', 'OpenTelemetry', 'Prometheus', 'Jaeger', 'Loki', 'Grafana', 'Docker', 'Kubernetes', 'Python', 'Node.js', 'Go'],
    metric: { value: 'GNN RCA', label: 'automated root-cause analysis' },
    details: {
      context: 'National Telecommunication Institute graduation project · Microservice observability and RCA',
      architectureSummary:
        'Instrumented Python, Node.js, and Go services export telemetry through OpenTelemetry Collector to dedicated metrics, trace, and log backends; a GNN analyzes service dependencies to support root-cause investigation.',
      architecture: [
        {
          title: 'Instrumented microservices',
          technology: 'FastAPI · Express · Gin',
          summary: 'Generate consistent observability signals from services built in three different runtimes.',
          details: [
            'Instrument Python/FastAPI, Node.js/Express, and Go/Gin services with OpenTelemetry.',
            'Emit traces, metrics, and logs from application activity.',
            'Use OTLP as the common transport into the collection layer.',
          ],
        },
        {
          title: 'Telemetry collection',
          technology: 'OpenTelemetry Collector · OTLP',
          summary: 'Receive and route service telemetry to the appropriate observability backends.',
          details: [
            'Accept OTLP over gRPC on port 4317 and HTTP on port 4318.',
            'Centralize telemetry routing in the Collector configuration.',
            'Keep service instrumentation separate from storage and visualization tools.',
          ],
        },
        {
          title: 'Storage & observability',
          technology: 'Prometheus · Jaeger · Loki · Grafana',
          summary: 'Store each signal in its specialized backend and present the system through dashboards.',
          details: [
            'Prometheus stores and queries time-series metrics.',
            'Jaeger supports trace inspection; Loki collects and queries logs.',
            'Grafana dashboards bring the service signals together for investigation.',
          ],
        },
        {
          title: 'Dependency graph & RCA',
          technology: 'Graph Neural Networks',
          summary: 'Use service relationships and telemetry patterns to assist root-cause and latency analysis.',
          details: [
            'Represent service dependencies as a graph for cross-service reasoning.',
            'Apply the GNN module to support root-cause analysis across related services.',
            'Use detected dependency and latency bottlenecks to guide investigation.',
          ],
        },
      ],
      pipelineStages: ['Instrument services', 'Export OTLP signals', 'Collect and route', 'Store and visualize', 'Analyze dependencies with GNN'],
    },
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
    details: {
      context: 'Event-driven enterprise automation across APIs and business workflows',
      architectureSummary:
        'Webhook events or API requests enter an asynchronous workflow, n8n coordinates the steps and calls connected REST APIs, and BPM tooling supports longer-running business processes.',
      architecture: [
        {
          title: 'Event intake',
          technology: 'Webhooks · REST APIs',
          summary: 'Start workflows from external events or requests instead of manual hand-offs.',
          details: [
            'Receive webhook notifications from connected systems.',
            'Accept API-triggered work and pass the required event data into the workflow.',
            'Use each incoming event as the input for downstream automation.',
          ],
        },
        {
          title: 'Asynchronous orchestration',
          technology: 'n8n · Queue',
          summary: 'Coordinate multi-step automation without coupling every system to a synchronous request.',
          details: [
            'Route events into the appropriate n8n workflow.',
            'Sequence actions and data transformations between workflow steps.',
            'Use queue-based processing to handle asynchronous work.',
          ],
        },
        {
          title: 'Cross-system API actions',
          technology: 'REST APIs · Webhooks',
          summary: 'Exchange data and invoke actions across the systems involved in a business process.',
          details: [
            'Call REST endpoints to read or update connected services.',
            'Transform workflow data to match each integration boundary.',
            'Send follow-up events to continue downstream processes.',
          ],
        },
        {
          title: 'Business process coordination',
          technology: 'Bonita BPM · Docker',
          summary: 'Support process-oriented workflows and package automation components for deployment.',
          details: [
            'Use BPM workflows where business steps need explicit process coordination.',
            'Connect process hand-offs with API and webhook automation.',
            'Run workflow components in a containerized environment when required.',
          ],
        },
      ],
      pipelineStages: ['Receive event', 'Queue work', 'Orchestrate in n8n', 'Call REST APIs', 'Complete process hand-off'],
    },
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
