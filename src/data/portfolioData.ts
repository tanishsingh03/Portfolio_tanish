export type ProjectCategory = 'Backend' | 'AI & Data' | 'Full-Stack';

export interface CuratedProject {
  id: string;
  repoName: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  svgVariant?: 'rabbtti' | 'diagnosify' | 'springboot' | 'hirehub' | 'hospintel';
  featuredSpan?: 'wide' | 'compact';
  primaryMetric?: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  updated_at: string;
  fork: boolean;
}

export const RESUME_URL = '/assets/aistudio/Tanish_Singh_Resume_5781c813.pdf';

export const PROFILE = {
  name: 'Tanish Singh',
  handle: 'tanishsingh03',
  role: 'Final-Year CS Student & Backend Engineer',
  location: 'Mohali, Punjab, India',
  campusLocation: 'Chandigarh, India',
  university: 'Chitkara University',
  degree: 'B.E. in Computer Science & Engineering',
  cgpa: '8.43',
  duration: 'Aug 2023 – Aug 2027',
  philosophy: 'I don’t just write code. I design systems that scale.',
  bio: 'Final-year Computer Science student at Chitkara University (CGPA 8.43, graduating 2027) specializing in backend engineering, distributed systems, and reliable full-stack delivery. Experienced with Java Spring Boot, Node.js, PostgreSQL, MySQL, Redis, RabbitMQ, Docker, and automated CI testing.',
  email: 'tanish.social05@gmail.com',
  phone: '+91 85805-45149',
  phoneHref: 'tel:+918580545149',
  githubUrl: 'https://github.com/tanishsingh03',
  linkedinUrl: 'https://linkedin.com/in/tanish-singh-1572052a6',
  leetcodeUrl: 'https://leetcode.com/u/tanishsingh',
  codeforcesUrl: 'https://codeforces.com/profile/tanish__2005',
  codeforcesHandle: 'tanish__2005',
  gfgUrl: 'https://www.geeksforgeeks.org/profile/tanish23jjq7',
  resumeUrl: RESUME_URL,
  heroImage: '/src/assets/images/hero_developer_workspace_1798663208604.jpg',
};

export const PROOF_METRICS = [
  { value: '8.43', label: 'B.E. CSE CGPA (2023–2027)', isDynamicRepos: false },
  { value: '48', label: 'Public GitHub repositories', isDynamicRepos: true },
  { value: '95%', label: 'OrderMitra test coverage', isDynamicRepos: false },
  { value: '7+', label: 'Top 10 in 12+ hackathons', isDynamicRepos: false },
];

export const CURATED_PROJECTS: CuratedProject[] = [
  {
    id: 'ordermitra',
    repoName: 'OrderMitra',
    title: 'OrderMitra',
    subtitle: 'Full-stack food delivery platform with 95% test coverage',
    category: 'Backend',
    year: '2026',
    role: 'Backend & Systems Architecture',
    summary:
      'Full-stack food delivery platform delivering role-based workflows for customers, restaurants, riders, and admins, complete with real-time order tracking and live delivery updates.',
    architecture:
      'Architected with Node.js, Express.js, Prisma, and PostgreSQL, integrating Socket.IO, Redis Pub/Sub, and RabbitMQ for asynchronous event processing, containerized with Docker and verified continuously via GitHub Actions.',
    highlights: [
      'Achieved 95% code test coverage using Jest and Supertest',
      'Automated full test suite execution via GitHub Actions CI for API stability',
      'Event-driven backend combining RabbitMQ queues, Redis Pub/Sub, and Socket.IO',
      'Multi-role workflows for customers, restaurants, delivery riders, and admins',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'Prisma',
      'PostgreSQL',
      'Redis Pub/Sub',
      'RabbitMQ',
      'Socket.IO',
      'Docker',
      'Jest & Supertest',
    ],
    githubUrl: 'https://github.com/tanishsingh03/OrderMitra',
    image: '/assets/aistudio/oo_290956ff.jpg',
    imageAlt: 'OrderMitra food delivery web application homepage screenshot',
    featuredSpan: 'wide',
    primaryMetric: '95% Test Coverage · 4 User Roles',
  },
  {
    id: 'hospintel',
    repoName: 'HospIntel',
    title: 'HospIntel',
    subtitle: 'Privacy-preserving federated learning platform for brain MRI',
    category: 'AI & Data',
    year: '2026',
    role: 'AI Systems & Security Engineering',
    summary:
      'Privacy-preserving Federated Learning platform for brain MRI classification that enables collaborative model training across hospital clients without sharing raw patient data.',
    architecture:
      'Implements Federated Averaging (FedAvg) with VGG16 transfer learning across distributed clients, securing model weight updates with AES-256 and RSA-2048 encryption behind FastAPI workflows.',
    highlights: [
      'Trains collaborative MRI classification models without exposing raw patient records',
      'Implements FedAvg aggregation with VGG16 transfer learning across clients',
      'Secures model updates end-to-end with AES-256 and RSA-2048 encryption',
      'Exposes clean ML training and orchestration workflows through FastAPI',
    ],
    stack: ['Python', 'FastAPI', 'TensorFlow', 'Federated Learning', 'VGG16', 'AES-256 / RSA-2048'],
    githubUrl: 'https://github.com/tanishsingh03',
    svgVariant: 'hospintel',
    featuredSpan: 'compact',
    primaryMetric: 'FedAvg · AES-256 + RSA-2048',
  },
  {
    id: 'hirehub',
    repoName: 'HireHub',
    title: 'HireHub',
    subtitle: 'Role-based job portal built with Spring Boot & MySQL',
    category: 'Backend',
    year: '2026',
    role: 'Java Backend Engineering',
    summary:
      'Job portal platform supporting separate recruiter and applicant workflows, structured REST APIs for job posting and application lifecycle management, and relational query efficiency.',
    architecture:
      'Built on Spring Boot with Spring Security handling authentication and role-based authorization, backed by a normalized MySQL schema using intentional foreign-key relationships and indexing.',
    highlights: [
      'Dedicated recruiter and applicant workflows enforced by role-based access',
      'Authentication and authorization implemented with Spring Security',
      'RESTful API suite for job postings, search, and application tracking',
      'Indexed MySQL relational schema tuned for fast multi-table queries',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'REST APIs', 'JPA / Hibernate'],
    githubUrl: 'https://github.com/tanishsingh03',
    svgVariant: 'hirehub',
    featuredSpan: 'compact',
    primaryMetric: 'Spring Security · Indexed MySQL',
  },
  {
    id: 'marketai',
    repoName: 'MarketAi',
    title: 'MarketAI',
    subtitle: 'Automated data cleaner & visual insight engine',
    category: 'AI & Data',
    year: '2026',
    role: 'Full-Stack & AI Workflow Engineering',
    summary:
      'Transforms messy CSV and Excel workbooks into normalized datasets, interactive visual charts, automated analytical summaries, and conversational queries in seconds.',
    architecture:
      'Client-side parsing and paginated inspection built in React 19 and TypeScript, paired with Gemini 2.5 Flash reasoning and n8n workflow orchestration to automate cleaning, enrichment, and reporting.',
    highlights: [
      'Drag-and-drop CSV and XLSX ingestion with instant paginated preview',
      'Automated column normalization and missing-value remediation',
      'Interactive chart generation rendered through Recharts',
      'Workflow orchestration using n8n and Gemini LLM',
    ],
    stack: ['React 19', 'TypeScript', 'Gemini 2.5 Flash', 'Recharts', 'n8n'],
    githubUrl: 'https://github.com/tanishsingh03/MarketAi',
    image: '/assets/aistudio/oo1_5919f35b.jpg',
    imageAlt: 'MarketAI data cleaner and visual analyzer web application screenshot',
    featuredSpan: 'compact',
    primaryMetric: 'CSV / XLSX · Automated Pipelines',
  },
  {
    id: 'agent-run-explorer',
    repoName: 'oraczen-agent-run-explorer-Tanish-Singh',
    title: 'Agent Run Explorer',
    subtitle: 'Execution trace browser for AI agent workflows',
    category: 'AI & Data',
    year: '2026',
    role: 'Full-Stack Engineering',
    summary:
      'Observability interface built to inspect, filter, sort, and debug multi-step AI agent execution traces with clean separation between API indexing and frontend exploration.',
    architecture:
      'Python FastAPI backend serving structured run metadata and OpenAPI documentation, paired with a TypeScript and Next.js frontend supporting paginated filtering and step-by-step trace inspection.',
    highlights: [
      'Filterable, sortable, paginated catalog of agent execution runs',
      'FastAPI backend exposing typed OpenAPI docs at /docs',
      'Structured environment separation for local and deployed runs',
    ],
    stack: ['TypeScript', 'Next.js', 'Python', 'FastAPI'],
    githubUrl: 'https://github.com/tanishsingh03/oraczen-agent-run-explorer-Tanish-Singh',
    image: '/src/assets/images/project_agent_explorer_1798663208943.jpg',
    imageAlt: 'Stacked frosted acrylic layers illuminated by fine branching cobalt blue optical fibers',
    featuredSpan: 'compact',
  },
  {
    id: 'meetsync',
    repoName: 'Scaler_Ai_lab',
    title: 'MeetSync',
    subtitle: 'Timezone-aware scheduling & booking platform',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Engineering',
    summary:
      'End-to-end scheduling web application supporting custom event types, availability windows, live slot selection with double-booking prevention, and automated confirmation emails.',
    architecture:
      'React 19 SPA with React Router v7 communicates with a Node.js 22 and Express backend, backed by PostgreSQL via Prisma ORM v5 and SMTP email delivery through Nodemailer.',
    highlights: [
      'Custom event types with unique public booking slugs and soft deletes',
      'Working-day rules, hour ranges, and automatic timezone alignment',
      'Transactional double-booking prevention on PostgreSQL',
      'Automated booking confirmations dispatched via Nodemailer',
    ],
    stack: ['React 19', 'Node.js 22', 'Express.js', 'PostgreSQL', 'Prisma', 'Nodemailer'],
    githubUrl: 'https://github.com/tanishsingh03/Scaler_Ai_lab',
    liveUrl: 'https://meetsync-six.vercel.app',
    image: '/src/assets/images/project_meetsync_1798663209937.jpg',
    imageAlt: 'Minimalist white ceramic desk clock, cotton calendar grid card, and cobalt machined pen on travertine',
    featuredSpan: 'compact',
  },
  {
    id: 'rabbtti-ai',
    repoName: 'RabbttiAi',
    title: 'Sales Insight Automator',
    subtitle: 'Automated executive reporting via LLM & CI/CD',
    category: 'AI & Data',
    year: '2026',
    role: 'Backend & DevOps Engineering',
    summary:
      'Full-stack sales analysis service that ingests uploaded sales reports, synthesizes executive GPT-4 insights, and delivers clean briefings straight to stakeholders’ inboxes.',
    architecture:
      'Containerized Node.js and Express API with Swagger interactive documentation and automated GitHub Actions CI pipelines paired with a React 18 frontend.',
    highlights: [
      'Upload-to-inbox automated sales briefing workflow',
      'Swagger OpenAPI specification for every backend route',
      'Dockerized runtime with automated GitHub Actions CI',
    ],
    stack: ['Node.js', 'Express.js', 'React 18', 'Docker', 'Swagger', 'GitHub Actions'],
    githubUrl: 'https://github.com/tanishsingh03/RabbttiAi',
    liveUrl: 'https://rabbtti-ai.vercel.app',
    svgVariant: 'rabbtti',
    featuredSpan: 'compact',
  },
  {
    id: 'diagnosify',
    repoName: 'Diagnosify',
    title: 'Diagnosify',
    subtitle: 'AI-enhanced telepathology collaboration platform',
    category: 'AI & Data',
    year: '2024',
    role: 'Python & Systems Design',
    summary:
      'Telepathology platform designed to bridge diagnostic access gaps in underserved clinics by digitizing pathology samples for preliminary AI analysis and remote expert consultation.',
    architecture:
      'Python-powered analysis workflow enabling centralized digital sample storage, asynchronous expert review, and continuous model improvement over aggregated findings.',
    highlights: [
      'Digital slide workflow accelerating preliminary diagnostic triage',
      'Real-time remote consultation between distributed pathologists',
      'Centralized sample archive structured for longitudinal review',
    ],
    stack: ['Python', 'Computer Vision', 'Web Platform'],
    githubUrl: 'https://github.com/tanishsingh03/Diagnosify',
    svgVariant: 'diagnosify',
    featuredSpan: 'compact',
  },
  {
    id: 'springboot-guide',
    repoName: 'student-api',
    title: 'Spring Boot Guide',
    subtitle: 'Structured Java enterprise engineering reference',
    category: 'Backend',
    year: '2026',
    role: 'Author & Java Developer',
    summary:
      'Curated Java and Spring Boot engineering repository documenting core internals, auto-configuration, Spring Security, JPA optimization, and enterprise backend architecture.',
    architecture:
      'Organized progressively from foundational Spring concepts through production microservice design patterns, trade-offs, and practical interview scenarios.',
    highlights: [
      'Progressive structure covering basics through enterprise design',
      'Detailed breakdowns of Spring Security, Data JPA, and REST APIs',
      'Active reference repository maintained alongside Java backend projects',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA'],
    githubUrl: 'https://github.com/tanishsingh03/student-api',
    svgVariant: 'springboot',
    featuredSpan: 'compact',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: 'Scalability',
    description: 'Design APIs, schemas, and queues for growth from day one—not as an afterthought.',
  },
  {
    index: '02',
    title: 'Performance',
    description: 'Index relational schemas, add caching deliberately, and remove bottlenecks early.',
  },
  {
    index: '03',
    title: 'Security',
    description: 'Default to least privilege, Spring Security / JWT RBAC boundaries, and encrypted payloads.',
  },
  {
    index: '04',
    title: 'Maintainability',
    description: 'Clear module boundaries, automated Jest/Supertest suites, and predictable naming.',
  },
  {
    index: '05',
    title: 'Reliability',
    description: 'Handle retries, idempotency, CI pipelines, and graceful failure modes across services.',
  },
  {
    index: '06',
    title: 'Observability',
    description: 'Trace runs, measure latency, and expose clear operational signals so issues are fast to isolate.',
  },
];

export const TECH_STACK_GROUPS = [
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'C++'],
  },
  {
    category: 'Backend & APIs',
    items: [
      'Spring Boot',
      'Spring Security',
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'JPA / Hibernate',
      'Prisma',
      'Microservices',
    ],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite WAL', 'Schema Design'],
  },
  {
    category: 'Messaging & Real-Time',
    items: ['RabbitMQ', 'Redis Pub/Sub', 'Socket.IO'],
  },
  {
    category: 'Tools, Testing & DevOps',
    items: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Docker',
      'Maven',
      'Postman',
      'Linux',
      'CI/CD',
      'AWS (EC2, S3)',
      'Jest',
      'Supertest',
    ],
  },
  {
    category: 'AI & Core CS',
    items: [
      'Data Structures & Algorithms',
      'System Design',
      'OOP',
      'Operating Systems',
      'Computer Networks',
      'FastAPI',
      'TensorFlow',
      'Federated Learning',
    ],
  },
];

export interface AchievementItem {
  metric: string;
  title: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    metric: 'Top 10',
    title: '12+ National Hackathons',
    detail: 'Achieved Top 10 finishes in 7+ national hackathons spanning backend architecture, real-time systems, and applied AI.',
  },
  {
    metric: '3rd',
    title: 'Third Prize — CodeLess AI Hackathon with Joget',
    detail: 'Built SafeCampus AI, winning Third Prize (₹10,000) at the CodeLess AI Hackathon with Joget at Chitkara University for rapid product execution and practical campus safety workflows.',
    image: '/assets/aistudio/Screenshot_2026-06-22_at_10.14.20_PM_80fb841f.png',
    imageAlt: 'Tanish Singh and teammates holding the ₹10,000 Third Prize cheque at the CodeLess AI Hackathon with Joget at Chitkara University',
    imageCaption: 'CodeLess AI Hackathon with Joget · Third Prize (₹10,000) · Chitkara University, September 2024',
  },
  {
    metric: '2×',
    title: 'Smart India Hackathon Internal Finalist',
    detail: 'Reached the Internal Finals twice, ranking among the top engineering teams out of 180 participants.',
  },
  {
    metric: 'Round 2',
    title: 'Amazon Smbhav Hackathon',
    detail: 'Advanced to Round 2 from a competitive national pool of over 100,000+ participants.',
  },
  {
    metric: 'Top 500',
    title: 'Bajaj HackRx Nationwide',
    detail: 'Ranked inside the top 500 teams nationwide solving applied AI and backend systems challenges.',
  },
  {
    metric: '500+',
    title: 'DSA & Competitive Programming',
    detail: 'Active problem solver across LeetCode, GeeksforGeeks, and Codeforces (tanish__2005).',
  },
];

export const LEADERSHIP = [
  {
    organization: "BITS & BYTE's Club",
    role: 'Graphic Design Head',
    location: 'Chitkara University',
    highlights: [
      'Led a team of 8 graphic designers, handling task allocation, mentoring, and delivery of branding assets, event posters, and social media creatives.',
      'Organized 4+ technical and non-technical events, coordinating with teams, leadership, and sponsors on promotion and execution.',
    ],
  },
];

export const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    id: 2,
    name: 'oraczen-agent-run-explorer-Tanish-Singh',
    description: 'Web tool for browsing and understanding AI agent execution traces.',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/oraczen-agent-run-explorer-Tanish-Singh',
    homepage: null,
    updated_at: '2026-10-04T00:00:00Z',
    fork: false,
  },
  {
    id: 3,
    name: 'OrderMitra',
    description: 'Full-stack AI-powered food delivery platform using PostgreSQL, Redis, RabbitMQ, and Socket.io with 95% test coverage.',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/OrderMitra',
    homepage: null,
    updated_at: '2026-09-15T00:00:00Z',
    fork: false,
  },
  {
    id: 4,
    name: 'MarketAi',
    description: 'AI-powered CSV/Excel data cleaner, visual analyzer, and n8n workflow platform.',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/MarketAi',
    homepage: null,
    updated_at: '2026-08-20T00:00:00Z',
    fork: false,
  },
  {
    id: 5,
    name: 'student-api',
    description: 'Structured Java Spring Boot interview and enterprise architecture guide.',
    language: 'Java',
    stargazers_count: 1,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/student-api',
    homepage: null,
    updated_at: '2026-06-30T00:00:00Z',
    fork: false,
  },
  {
    id: 6,
    name: 'Scaler_Ai_lab',
    description: 'MeetSync — full-stack scheduling and booking platform built with React 19, Prisma, and PostgreSQL.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/Scaler_Ai_lab',
    homepage: 'https://meetsync-six.vercel.app',
    updated_at: '2026-04-16T00:00:00Z',
    fork: false,
  },
  {
    id: 7,
    name: 'RabbttiAi',
    description: 'Sales Insight Automator delivering GPT-4 insights by email with Docker, Swagger, and CI.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/RabbttiAi',
    homepage: 'https://rabbtti-ai.vercel.app',
    updated_at: '2026-03-11T00:00:00Z',
    fork: false,
  },
  {
    id: 8,
    name: 'Diagnosify',
    description: 'AI-enhanced telepathology platform for remote diagnostic access and collaboration.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/tanishsingh03/Diagnosify',
    homepage: null,
    updated_at: '2024-11-10T00:00:00Z',
    fork: false,
  },
];
