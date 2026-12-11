import type { Project, ProjectCategory } from './types.ts';

/**
 * All project content lives here.
 *
 * Accuracy rules:
 * - `status` and `year` stay `null` unless verified.
 * - `repoUrl` only points to repositories that actually exist.
 * - Case-study narratives (challenges / decisions) describe the problems each
 *   feature addresses. REVIEW them and adjust wording to match your implementation.
 */

export const categoryLabels: Record<ProjectCategory, string> = {
  'cloud-devops': 'Cloud & DevOps',
  'ai-ml': 'AI/ML',
  'full-stack': 'Full Stack',
};

export const projects: Project[] = [
  {
    slug: 'cloudnova',
    title: 'CloudNova – Autonomous Infrastructure Cost Optimization Platform',
    shortTitle: 'CloudNova',
    tagline: 'Autonomous Infrastructure Cost Optimization Platform',
    description:
      'An AWS-focused infrastructure discovery and cost optimization platform that analyzes cloud resources, cost information, and monitoring data to generate actionable optimization recommendations.',
    kind: 'featured',
    categories: ['cloud-devops'],
    status: null,
    year: null,
    repoUrl: null, // EDIT: add the repository URL once public
    liveUrl: null,
    cover: 'cloudnova',
    tags: ['Python', 'FastAPI', 'AWS', 'Boto3', 'PostgreSQL', 'IAM', 'Cost Explorer', 'CloudWatch'],
    caseStudy: {
      overview:
        'CloudNova connects to AWS accounts, discovers the resources running across regions, and combines that inventory with cost and utilization data. A rule-based recommendation engine then turns the combined picture into concrete optimization suggestions.',
      problem:
        'Cloud spend is spread across accounts, regions and services. Idle or oversized resources are easy to miss when inventory lives in one console, costs in another, and utilization metrics in a third. Answering "what can we safely optimize?" requires bringing all three together.',
      built: [
        'Cross-account access to AWS using IAM AssumeRole with temporary credentials.',
        'Multi-region resource discovery with parallel scanning.',
        'Discovery of EC2 instances, EBS volumes, RDS/Aurora databases and Lambda functions.',
        'AWS Cost Explorer integration for cost information.',
        'CloudWatch integration for monitoring and utilization data.',
        'Optimization rules that produce actionable recommendations.',
        'A FastAPI backend with PostgreSQL for persistence.',
      ],
      stack: [
        { group: 'Backend', items: ['Python', 'FastAPI', 'PostgreSQL'] },
        { group: 'AWS', items: ['Boto3', 'AWS IAM', 'AWS STS (AssumeRole)', 'AWS Cost Explorer', 'CloudWatch'] },
        { group: 'Resources analyzed', items: ['EC2', 'EBS', 'RDS / Aurora', 'Lambda'] },
      ],
      features: [
        {
          title: 'Cross-account access',
          description:
            'Assumes an IAM role in each connected account to obtain temporary credentials instead of storing long-lived access keys.',
        },
        {
          title: 'Multi-region discovery',
          description: 'Enumerates resources across AWS regions so nothing is missed outside the default region.',
        },
        {
          title: 'Parallel scanning',
          description: 'Regions and services are scanned concurrently to keep full-account discovery practical.',
        },
        {
          title: 'Resource coverage',
          description: 'Collects EC2, EBS, RDS/Aurora and Lambda resources into a single inventory.',
        },
        {
          title: 'Cost Explorer integration',
          description: 'Pulls cost information so recommendations are grounded in actual spend.',
        },
        {
          title: 'CloudWatch integration',
          description: 'Uses monitoring data to understand how resources are actually being utilized.',
        },
        {
          title: 'Optimization rules',
          description: 'Evaluates the combined inventory, cost and metric data against optimization rules.',
        },
        {
          title: 'API and persistence',
          description: 'Exposes the platform through a FastAPI backend with data stored in PostgreSQL.',
        },
      ],
      challenges: [
        {
          title: 'Accessing many accounts safely',
          description:
            'Managing credentials for every account does not scale and increases risk. The platform relies on IAM AssumeRole so access is granted per account through a role and uses short-lived credentials.',
        },
        {
          title: 'Scanning every region efficiently',
          description:
            'Most AWS services are regional, so a sequential scan across all regions and services is slow. Discovery work is split up and executed in parallel.',
        },
        {
          title: 'Combining three different data sources',
          description:
            'Resource APIs, Cost Explorer and CloudWatch all return data in different shapes. The data needs to be brought into a consistent model before optimization rules can reason about it.',
        },
      ],
      decisions: [
        {
          title: 'FastAPI + Boto3',
          description:
            'Python gives first-class access to AWS through Boto3, and FastAPI adds typed request/response models and automatic OpenAPI documentation.',
        },
        {
          title: 'Rule-based recommendations',
          description:
            'Explicit optimization rules keep every recommendation explainable — it is always clear which data led to a suggestion.',
        },
        {
          title: 'PostgreSQL for persistence',
          description:
            'Accounts, discovered resources and recommendations are relational by nature, which fits a PostgreSQL schema well.',
        },
      ],
      deployment: [
        'Runs as a FastAPI service backed by a PostgreSQL database.',
        'Each target AWS account provides an IAM role that the platform assumes for discovery and analysis.',
      ],
      scopeNote:
        'CloudNova currently focuses on discovery, analysis and recommendations. Automated remediation — such as generating Terraform changes, opening pull requests, or applying changes to infrastructure — is not part of the current implementation.',
      diagram: {
        title: 'CloudNova architecture',
        caption: 'From connected AWS accounts to optimization recommendations.',
        stages: [
          {
            label: 'AWS Accounts',
            nodes: [
              { label: 'Target accounts', detail: 'Connected via IAM role' },
              { label: 'Multiple regions', detail: 'Regional services', tone: 'muted' },
            ],
          },
          {
            label: 'Access',
            nodes: [
              { label: 'IAM AssumeRole', detail: 'STS temporary credentials', tone: 'accent' },
            ],
          },
          {
            label: 'Resource Discovery',
            nodes: [
              { label: 'Parallel scanning', detail: 'Across regions', tone: 'accent' },
              { label: 'EC2 · EBS', detail: 'Compute & storage' },
              { label: 'RDS / Aurora · Lambda', detail: 'Databases & functions' },
            ],
          },
          {
            label: 'Cost & Monitoring',
            nodes: [
              { label: 'Cost Explorer', detail: 'Cost information' },
              { label: 'CloudWatch', detail: 'Utilization metrics' },
            ],
          },
          {
            label: 'Recommendation Engine',
            nodes: [
              { label: 'Optimization rules', detail: 'Evaluated per resource' },
              { label: 'Recommendations', detail: 'Actionable output', tone: 'accent' },
            ],
          },
        ],
        foundation: {
          label: 'Platform',
          nodes: [
            { label: 'FastAPI', detail: 'Backend API' },
            { label: 'PostgreSQL', detail: 'Persistence' },
            { label: 'Boto3', detail: 'AWS SDK' },
          ],
        },
      },
    },
  },
  {
    slug: 'wealthwise-ai',
    title: 'WealthWise AI – AI-Powered Personal Finance Platform',
    shortTitle: 'WealthWise AI',
    tagline: 'AI-Powered Personal Finance Platform',
    description:
      'An AI-powered personal finance platform that processes financial documents, extracts transactions, calculates financial metrics, and generates personalized financial insights.',
    kind: 'featured',
    categories: ['ai-ml', 'full-stack'],
    status: null,
    year: 2026, // Verified from the repository creation date.
    repoUrl: 'https://github.com/NeelKhatri12345/WealthWise-AI',
    liveUrl: null,
    cover: 'wealthwise',
    tags: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docling', 'Docker', 'MinIO'],
    caseStudy: {
      overview:
        'WealthWise AI takes financial statements uploaded by a user, extracts the transactions they contain, and turns them into metrics, a financial health score and personalized recommendations — presented through an interactive dashboard.',
      problem:
        'Bank and financial statements arrive as documents in different layouts. Getting from a PDF to meaningful insight means extracting structured data first, then computing consistent metrics on top of it before any recommendation can be made.',
      built: [
        'User authentication and profile management with JWT.',
        'Financial statement uploads with object storage in MinIO.',
        'Document extraction using Docling and transaction parsing.',
        'A financial metrics engine and financial health scoring.',
        'A financial recommendation engine.',
        'An interactive React dashboard with Highcharts visualizations.',
      ],
      stack: [
        { group: 'Backend', items: ['FastAPI', 'Python', 'SQLAlchemy', 'PostgreSQL', 'Redis', 'Alembic', 'JWT'] },
        {
          group: 'Frontend',
          items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'React Query', 'Highcharts'],
        },
        { group: 'Infrastructure', items: ['Docker', 'Docker Compose', 'MinIO'] },
        { group: 'Document processing', items: ['Docling'] },
      ],
      features: [
        { title: 'Authentication & profiles', description: 'JWT-based authentication with user profile management.' },
        { title: 'Statement uploads', description: 'Users upload financial statements, stored as objects in MinIO.' },
        { title: 'Document extraction', description: 'Docling converts uploaded documents into structured content.' },
        { title: 'Transaction parsing', description: 'Structured content is parsed into individual transactions.' },
        { title: 'Metrics engine', description: 'Computes financial metrics from the parsed transaction history.' },
        { title: 'Health scoring', description: 'Summarizes financial health as a score derived from the metrics.' },
        { title: 'Recommendations', description: 'Generates personalized financial recommendations from the analysis.' },
        { title: 'Interactive dashboard', description: 'Highcharts visualizations of metrics and spending in React.' },
      ],
      challenges: [
        {
          title: 'Unstructured financial documents',
          description:
            'Statements differ in layout and formatting. Docling is used to convert documents into a structured representation before transactions are parsed.',
        },
        {
          title: 'From transactions to meaningful metrics',
          description:
            'Raw transactions only become useful once they are aggregated consistently. The metrics engine provides a single place where those calculations are defined.',
        },
        {
          title: 'Coordinating several services',
          description:
            'The application depends on an API, PostgreSQL, Redis and object storage. Running them consistently in development requires a reproducible setup.',
        },
      ],
      decisions: [
        {
          title: 'MinIO for document storage',
          description:
            'Uploaded files are kept out of the relational database in S3-compatible object storage, which keeps the storage layer portable.',
        },
        {
          title: 'SQLAlchemy + Alembic',
          description: 'A typed ORM with versioned migrations so the database schema can evolve safely.',
        },
        {
          title: 'Redux Toolkit + React Query',
          description: 'Client-side application state and server state are handled by tools designed for each job.',
        },
        {
          title: 'Docker Compose',
          description: 'All services are defined together, so the full stack starts the same way on any machine.',
        },
      ],
      deployment: [
        'Services are containerized with Docker and orchestrated with Docker Compose.',
        'PostgreSQL, Redis and MinIO run as supporting services alongside the FastAPI backend.',
        'The React frontend is built with Vite.',
      ],
      diagram: {
        title: 'WealthWise AI architecture',
        caption: 'Document upload to personalized insight.',
        stages: [
          {
            label: 'Client',
            nodes: [
              { label: 'React + TypeScript', detail: 'Vite · Tailwind CSS' },
              { label: 'Dashboard', detail: 'Highcharts', tone: 'muted' },
            ],
          },
          {
            label: 'API',
            nodes: [
              { label: 'FastAPI', detail: 'REST endpoints', tone: 'accent' },
              { label: 'JWT auth', detail: 'Users & profiles' },
            ],
          },
          {
            label: 'Document Pipeline',
            nodes: [
              { label: 'Statement upload', detail: 'Stored in MinIO' },
              { label: 'Docling extraction', detail: 'Structured content', tone: 'accent' },
              { label: 'Transaction parsing', detail: 'Normalized records' },
            ],
          },
          {
            label: 'Insights',
            nodes: [
              { label: 'Metrics engine', detail: 'Financial metrics' },
              { label: 'Health score', detail: 'Scoring' },
              { label: 'Recommendations', detail: 'Personalized', tone: 'accent' },
            ],
          },
        ],
        foundation: {
          label: 'Data & Runtime',
          nodes: [
            { label: 'PostgreSQL', detail: 'SQLAlchemy · Alembic' },
            { label: 'Redis', detail: 'In-memory store' },
            { label: 'MinIO', detail: 'Object storage' },
            { label: 'Docker Compose', detail: 'Orchestration' },
          ],
        },
      },
    },
  },
  {
    slug: 'cloudnotes',
    title: 'CloudNotes – Cloud-Deployed Notes Application',
    shortTitle: 'CloudNotes',
    tagline: 'Cloud-Deployed Notes Application',
    description:
      'A full-stack notes application with authentication and file attachment support, containerized and deployed on AWS infrastructure.',
    kind: 'featured',
    categories: ['cloud-devops', 'full-stack'],
    status: null,
    year: null,
    repoUrl: null, // EDIT: add the repository URL once public
    liveUrl: null,
    cover: 'cloudnotes',
    tags: ['Docker', 'Docker Compose', 'AWS EC2', 'MinIO', 'JWT'],
    caseStudy: {
      overview:
        'CloudNotes is a full-stack notes application with secure authentication and file attachments. It is packaged as containers, wired together with Docker Compose, and deployed on an AWS EC2 instance with MinIO providing object storage.',
      problem:
        'Building an application is only half the work — it also has to be packaged, configured and run reliably on real infrastructure. CloudNotes was built to take a full-stack app all the way from code to a running cloud deployment.',
      built: [
        'Secure authentication using JWT.',
        'Notes management.',
        'File attachments backed by MinIO object storage.',
        'Containerized services orchestrated with Docker Compose.',
        'Deployment on AWS EC2.',
      ],
      stack: [
        { group: 'Application', items: ['JWT Authentication'] },
        { group: 'Containers', items: ['Docker', 'Docker Compose'] },
        { group: 'Cloud & storage', items: ['AWS EC2', 'MinIO'] },
      ],
      features: [
        { title: 'Secure authentication', description: 'JWT-based authentication protects user notes.' },
        { title: 'Notes management', description: 'Create, organize and manage personal notes.' },
        { title: 'File attachments', description: 'Attach files to notes, stored as objects in MinIO.' },
        { title: 'Containerized deployment', description: 'Every service runs in a container defined with Docker Compose.' },
        { title: 'Object storage', description: 'MinIO provides S3-compatible storage for uploaded files.' },
        { title: 'AWS EC2 hosting', description: 'The full stack runs on an AWS EC2 instance.' },
      ],
      challenges: [
        {
          title: 'Handling file uploads',
          description:
            'Attachments should not live inside the application database. Files are stored in MinIO while the application keeps track of which note they belong to.',
        },
        {
          title: 'Running multiple services on one host',
          description:
            'The application and its storage need to start together with the right configuration. Docker Compose describes the whole stack in one file.',
        },
        {
          title: 'Moving from local to cloud',
          description:
            'A setup that works locally has to behave the same on EC2. Containerization keeps the runtime consistent between environments.',
        },
      ],
      decisions: [
        {
          title: 'Docker Compose on EC2',
          description: 'A single, transparent deployment unit that is easy to reason about and reproduce.',
        },
        {
          title: 'MinIO for attachments',
          description: 'S3-compatible object storage keeps the attachment layer compatible with Amazon S3 APIs.',
        },
        {
          title: 'Stateless JWT authentication',
          description: 'Tokens are verified on each request without server-side session storage.',
        },
      ],
      deployment: [
        'Application services are containerized with Docker.',
        'Docker Compose orchestrates the application and MinIO together.',
        'The stack is deployed on an AWS EC2 instance.',
      ],
      diagram: {
        title: 'CloudNotes deployment architecture',
        caption: 'A containerized stack running on a single AWS EC2 instance.',
        stages: [
          {
            label: 'Client',
            nodes: [{ label: 'Web browser', detail: 'Authenticated user' }],
          },
          {
            label: 'AWS EC2',
            nodes: [
              { label: 'EC2 instance', detail: 'Docker host', tone: 'accent' },
              { label: 'Docker Compose', detail: 'Service orchestration' },
            ],
          },
          {
            label: 'Application',
            nodes: [
              { label: 'JWT authentication', detail: 'Protected routes' },
              { label: 'Notes management', detail: 'CRUD operations' },
              { label: 'Attachments', detail: 'Upload & download' },
            ],
          },
          {
            label: 'Object Storage',
            nodes: [{ label: 'MinIO', detail: 'S3-compatible buckets', tone: 'accent' }],
          },
        ],
      },
    },
  },
  {
    slug: 'cicd-devops-labs',
    title: 'CI/CD & DevOps Engineering Labs',
    shortTitle: 'CI/CD & DevOps Labs',
    tagline: 'Hands-on delivery pipelines and automation practice',
    description:
      'Selected engineering work and labs focused on automated delivery: building container images, scanning them for vulnerabilities and secrets, and deploying to AWS through GitHub Actions workflows.',
    kind: 'lab',
    categories: ['cloud-devops'],
    status: null,
    year: null,
    repoUrl: null, // EDIT: add a repository URL if you want to link a lab
    liveUrl: null,
    cover: 'cicd',
    tags: ['GitHub Actions', 'Docker', 'Trivy', 'Gitleaks', 'AWS', 'Terraform'],
    highlights: [
      'GitHub Actions workflows for build, scan and deploy stages.',
      'Docker image builds and container deployment.',
      'Trivy vulnerability scanning of container images.',
      'Gitleaks secret scanning of repositories.',
      'AWS deployment workflows.',
      'Infrastructure automation practice.',
    ],
  },

  // Personal projects & experiments — sourced from public GitHub repositories.
  {
    slug: 'energysmart',
    title: 'EnergySmart',
    shortTitle: 'EnergySmart',
    tagline: 'Energy consumption monitoring web application',
    description:
      'A full-stack energy consumption monitoring application with JWT authentication, appliance-level usage tracking, usage charts and AI-assisted electricity bill analysis.',
    kind: 'personal',
    categories: ['full-stack'],
    status: null,
    year: 2026,
    repoUrl: 'https://github.com/NeelKhatri12345/energysmart',
    liveUrl: null,
    cover: 'generic',
    tags: ['Django REST Framework', 'PostgreSQL (AWS RDS)', 'MongoDB Atlas', 'JWT', 'Gemini API', 'JavaScript'],
  },
  {
    slug: 'deepfake-detection',
    title: 'Deepfake Detection Using Deep Learning',
    shortTitle: 'Deepfake Detection',
    tagline: 'Detecting AI-generated face images',
    description:
      'A deep learning project that detects AI-generated face images using MobileNetV2 transfer learning, with a Streamlit interface for running predictions.',
    kind: 'experiment',
    categories: ['ai-ml'],
    status: null,
    year: 2026,
    repoUrl: 'https://github.com/NeelKhatri12345/DL-Project',
    liveUrl: null,
    cover: 'generic',
    tags: ['TensorFlow', 'MobileNetV2', 'Transfer Learning', 'Streamlit'],
    note: 'Team project',
  },
  {
    slug: 'sms-spam-detector',
    title: 'SMS Spam Detector',
    shortTitle: 'SMS Spam Detector',
    tagline: 'Text classification with machine learning',
    description:
      'A Python machine learning app that classifies SMS messages as spam or legitimate using a trained text vectorizer and classification model.',
    kind: 'experiment',
    categories: ['ai-ml'],
    status: null,
    year: 2025,
    repoUrl: 'https://github.com/NeelKhatri12345/sms-spam-detector',
    liveUrl: null,
    cover: 'generic',
    tags: ['Python', 'Machine Learning', 'Text Classification'],
  },
  {
    slug: 'leetcode',
    title: 'LeetCode Solutions',
    shortTitle: 'LeetCode',
    tagline: 'Data structures & algorithms practice',
    description: 'Problem-solving practice in Java covering data structures and algorithms.',
    kind: 'experiment',
    categories: [],
    status: null,
    year: 2025,
    repoUrl: 'https://github.com/NeelKhatri12345/Leetcode',
    liveUrl: null,
    cover: 'generic',
    tags: ['Java', 'Algorithms', 'Data Structures'],
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug && p.caseStudy);
}
