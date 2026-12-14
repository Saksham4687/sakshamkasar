export type ProjectCategory =
  | "Full Stack Development"
  | "AI & Machine Learning"
  | "Cloud & DevOps"
  | "Client Projects";

export type ProjectVisualType =
  | "pdf-converter"
  | "nda-cds-portal"
  | "hot-crunch-foods"
  | "log-triage"
  | "pr-gatekeeper"
  | "cloud-finops"
  | "workflow-engine";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: ProjectCategory[];
  technologies: string[];
  features: string[];
  visualType: ProjectVisualType;
  liveUrl?: string;
  githubUrl?: string;
  isLiveProject?: boolean;
  isClientProject?: boolean;
  highlightBadge?: string;
}

export const PROJECT_CATEGORIES: Array<"All Projects" | ProjectCategory> = [
  "All Projects",
  "Full Stack Development",
  "AI & Machine Learning",
  "Cloud & DevOps",
  "Client Projects",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pdf-to-word-converter",
    title: "PDF to Word Converter",
    subtitle: "Document Conversion Web Application",
    description:
      "A web-based document conversion application that allows users to upload PDF files and convert them into editable Microsoft Word documents.",
    categories: ["Full Stack Development"],
    technologies: [
      "Web Application",
      "PDF Upload",
      "DOCX Conversion",
      "File Validation",
      "Responsive UI",
    ],
    features: [
      "PDF upload with drag-and-drop and file picker support",
      "Accurate PDF to editable DOCX conversion workflow",
      "Direct download of converted Microsoft Word document",
      "Client and server-side file validation for format & size",
      "Real-time conversion progress indicator",
      "Responsive user interface across desktop and mobile",
    ],
    visualType: "pdf-converter",
  },
  {
    id: "nda-cds-exam-portal",
    title: "NDA CDS Student Exam Portal",
    subtitle: "Live Online Examination & Learning Platform",
    description:
      "An online examination and learning platform designed for NDA and CDS aspirants with mock tests, automated evaluation, performance analytics, and live rankings.",
    categories: ["Full Stack Development"],
    technologies: [
      "Student Portal",
      "MCQ Engine",
      "Auto Evaluation",
      "Leaderboard",
      "Admin Dashboard",
    ],
    features: [
      "Student registration, authentication, and dedicated student dashboard",
      "Automatically generated MCQ questions for NDA & CDS practice",
      "Timed online mock examinations with automatic evaluation",
      "Marks tracking, performance trends, and correct/incorrect answer analysis",
      "Dynamic leaderboard and aspirant ranking system",
      "Admin dashboard and latest examination news & updates feed",
    ],
    visualType: "nda-cds-portal",
    liveUrl: "https://ndacds.in",
    isLiveProject: true,
    highlightBadge: "LIVE PROJECT",
  },
  {
    id: "hot-crunch-foods",
    title: "Hot Crunch Foods",
    subtitle: "Client E-Commerce Website",
    description:
      "An e-commerce website developed for a client in the food business, featuring a modern storefront, detailed product catalog, shopping cart, and smooth customer checkout.",
    categories: ["Client Projects", "Full Stack Development"],
    technologies: [
      "E-Commerce",
      "Product Catalog",
      "Shopping Cart",
      "Checkout Flow",
      "Responsive Design",
    ],
    features: [
      "Modern, appetizing homepage tailored for the food brand",
      "Browsable product catalog with category organization",
      "Rich product detail views with pricing and descriptions",
      "Interactive shopping cart with quantity and item controls",
      "Customer-friendly checkout and order management workflow",
      "Fully responsive shopping experience on mobile and desktop",
    ],
    visualType: "hot-crunch-foods",
    isClientProject: true,
    highlightBadge: "CLIENT PROJECT",
  },
  {
    id: "ai-incident-response-log-triage",
    title: "AI Incident Response & Log Triage Platform",
    subtitle: "Multi-Tenant Observability & Vector Root-Cause Engine",
    description:
      "A multi-tenant observability platform that streams application logs, identifies duplicate crashes via vector embeddings, and generates AI-powered root-cause analysis.",
    categories: [
      "AI & Machine Learning",
      "Cloud & DevOps",
      "Full Stack Development",
    ],
    technologies: [
      "React",
      "Node.js",
      "TypeScript",
      "Redis",
      "Vector Search",
      "Docker",
      "AWS",
    ],
    features: [
      "Real-time log ingestion pipeline (Redis BullMQ & WebSockets) handling 10k+ logs/min",
      "Vector Search crash deduplication, cutting duplicate LLM token costs by 65%",
      "Automated root-cause analysis with structured JSON LLM outputs",
      "Multi-tenant observability workspace deployed via Docker & GitHub Actions on AWS",
      "Reduced simulated incident resolution time by 40%",
    ],
    visualType: "log-triage",
  },
  {
    id: "autonomous-pr-security-gatekeeper",
    title: "Autonomous PR Security & Code Review Gatekeeper",
    subtitle: "Event-Driven AI Pull Request Reviewer",
    description:
      "An AI-powered GitHub application that intercepts pull requests, runs isolated security and linter checks, and posts automated line-by-line code review suggestions.",
    categories: [
      "AI & Machine Learning",
      "Cloud & DevOps",
      "Full Stack Development",
    ],
    technologies: ["React", "Node.js", "GitHub Webhooks", "RAG", "Docker", "AWS S3"],
    features: [
      "Event-driven GitHub App intercepting pull requests in real time",
      "Webhook-driven PR bot (Node.js, Express, Vector Search) using RAG",
      "Catches 85%+ of security flaws and style violations against team style guides",
      "Containerized isolated Docker sandbox runners with GitHub Actions CI/CD",
      "AWS S3 report storage, cutting manual review turnaround by 50%",
    ],
    visualType: "pr-gatekeeper",
  },
  {
    id: "ai-cloud-finops-optimizer",
    title: "AI Cloud FinOps & Infrastructure Cost Optimizer",
    subtitle: "AWS Billing Telemetry & Infrastructure Rightsizing Advisor",
    description:
      "A cloud cost monitoring platform that ingests AWS billing telemetry, detects unusual usage spikes, and recommends infrastructure optimization fixes via an AI advisor.",
    categories: [
      "Cloud & DevOps",
      "AI & Machine Learning",
      "Full Stack Development",
    ],
    technologies: ["React", "Node.js", "Time-Series Analytics", "AWS IAM"],
    features: [
      "AWS cost-monitoring dashboard built with React, Recharts, and Time-Series Analytics",
      "Anomaly detection for unusual cloud usage spikes and idle resources",
      "AI advisor recommending infrastructure rightsizing fixes, identifying 25%+ simulated savings",
      "Automated reproducible infrastructure via IaC, Docker, and GitHub Actions",
      "Reduced environment setup time by 80%",
    ],
    visualType: "cloud-finops",
  },
  {
    id: "multi-tenant-ai-workflow-engine",
    title: "Multi-Tenant AI Workflow & Webhook Automation Engine",
    subtitle: "Visual Node-Based Orchestration & Queue Platform",
    description:
      "A visual workflow automation platform that connects webhook triggers, AI processing nodes, and external APIs like Slack and Email through a drag-and-drop interface.",
    categories: [
      "AI & Machine Learning",
      "Full Stack Development",
      "Cloud & DevOps",
    ],
    technologies: ["React", "Node.js", "React Flow", "Redis BullMQ", "Prometheus"],
    features: [
      "Visual drag-and-drop node workflow canvas powered by React Flow",
      "Connects webhook triggers to AI processing nodes (summarization, routing) & external APIs",
      "Redis BullMQ job queues achieving 99.5% job delivery reliability under traffic spikes",
      "Containerized services with Docker Compose and Prometheus/Grafana queue metrics",
      "Improved background task throughput by 35%",
    ],
    visualType: "workflow-engine",
  },
];
