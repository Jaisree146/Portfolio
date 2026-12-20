export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'api' | 'ai' | 'data' | 'infra';
}

export interface ArchitectureFlow {
  from: string;
  to: string;
  label: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  status?: string;
  recognition?: string;
  accent: string;
  accentSecondary: string;
  orbitalTag: string;
  summary: string;
  overview: string;
  problemStatement: string;
  engineeringDecisions: string[];
  techStack: string[];
  features: string[];
  challenges: ProjectChallenge[];
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
    flows: ArchitectureFlow[];
  };
  links: {
    github: string;
    githubLabel?: string;
    githubIsPlaceholder: boolean;
    demo?: string;
    demoLabel?: string;
    demoIsPlaceholder?: boolean;
  };
  visualMotif: 'pulse' | 'career' | 'erasure' | 'microservices' | 'multiagent';
}

/**
 * Projects populated from Jaisree B G's resume, verified links, and active builds.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'civicpulse',
    code: 'SYS-01',
    title: 'CivicPulse',
    subtitle: 'AI-Powered Municipal Complaint Management System',
    category: 'Full-Stack · Agentic AI · Cloud',
    status: 'Demo Available',
    accent: '#22d3ee',
    accentSecondary: '#8b5cf6',
    orbitalTag: 'RAG + AWS ECS',
    summary:
      'A full-stack municipal complaint management platform featuring JWT auth, RBAC, RAG + vector semantic search, a LangGraph-powered AI assistant, Docker, and AWS ECS deployment.',
    overview:
      'CivicPulse streamlines how citizens submit municipal complaints and how staff manage resolution workflows. Built with React.js and TypeScript on the frontend, Flask + SQLAlchemy + MySQL on the backend with JWT-based RBAC, and a RAG + vector database + LangGraph assistant for intelligent, context-aware assistance. Containerized with Docker and deployed using AWS ECS.',
    problemStatement:
      'Conventional municipal complaint portals force citizens to navigate rigid department categories manually and leave staff sifting through unstructured or ambiguous reports without context-aware retrieval of civic procedures.',
    engineeringDecisions: [
      'Enforced secure JWT authentication and role-based access control (RBAC) across citizen and administrative workflows.',
      'Modeled relational complaint state cleanly using SQLAlchemy ORM over MySQL, decoupled from vector similarity search.',
      'Combined RAG, vector databases, and semantic search with LangGraph so the AI assistant retrieves relevant context before responding.',
      'Containerized services with Docker to support reproducible deployment on AWS ECS.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Flask',
      'MySQL',
      'SQLAlchemy',
      'JWT',
      'RAG',
      'Vector Databases',
      'LangGraph',
      'Docker',
      'AWS ECS',
    ],
    features: [
      'Full-stack complaint management platform with secure JWT authentication and role-based access control.',
      'RAG pipeline backed by vector databases and semantic search for context-aware information retrieval.',
      'LangGraph-powered AI assistant for intelligent, stateful user assistance.',
      'Structured REST APIs built with Flask and SQLAlchemy over MySQL.',
      'Dockerized services supporting deployment on AWS ECS.',
    ],
    challenges: [
      {
        challenge: 'Keeping the AI assistant accurate and grounded in relevant civic information.',
        solution:
          'Integrated RAG with vector databases and semantic search inside a LangGraph-orchestrated assistant flow so responses draw from retrieved context.',
      },
      {
        challenge: 'Securing multi-role municipal workflows and keeping deployment consistent across environments.',
        solution:
          'Implemented JWT authentication with role-based access control at the Flask REST API layer and packaged the application with Docker for AWS ECS.',
      },
    ],
    architecture: {
      caption:
        'Layered architecture connecting the React.js + TypeScript UI, Flask/SQLAlchemy REST API with JWT RBAC, LangGraph + RAG assistant with vector search, MySQL, and Docker/AWS ECS.',
      nodes: [
        { id: 'ui', label: 'React + TS', sublabel: 'Role-Aware UI', layer: 'client' },
        { id: 'api', label: 'Flask + JWT', sublabel: 'REST API & RBAC', layer: 'api' },
        { id: 'graph', label: 'LangGraph', sublabel: 'AI Assistant', layer: 'ai' },
        { id: 'rag', label: 'Vector DB', sublabel: 'RAG & Semantic Search', layer: 'ai' },
        { id: 'db', label: 'MySQL', sublabel: 'SQLAlchemy ORM', layer: 'data' },
        { id: 'aws', label: 'AWS ECS', sublabel: 'Docker Deployment', layer: 'infra' },
      ],
      flows: [
        { from: 'ui', to: 'api', label: 'JWT-authenticated REST calls' },
        { from: 'api', to: 'graph', label: 'Assistant queries & context' },
        { from: 'graph', to: 'rag', label: 'Semantic vector retrieval' },
        { from: 'api', to: 'db', label: 'SQLAlchemy transactional CRUD' },
        { from: 'aws', to: 'api', label: 'Container runtime (Docker)' },
      ],
    },
    links: {
      github: 'https://github.com/Jaisree146',
      githubLabel: 'View on GitHub',
      githubIsPlaceholder: true,
      demo: 'https://drive.google.com/file/d/1oEJ5WyV0AJKtW1P5RiMdJK7CazUU0w-C/view?usp=drive_link',
      demoLabel: 'Watch Demo Video',
      demoIsPlaceholder: false,
    },
    visualMotif: 'pulse',
  },
  {
    id: 'careerforge',
    code: 'SYS-02',
    title: 'CareerForge',
    subtitle: 'AI-Powered Job & Recruitment Platform',
    category: 'Full-Stack · Java & Spring Boot · AI',
    status: 'In Development',
    accent: '#34d399',
    accentSecondary: '#38bdf8',
    orbitalTag: 'Spring Boot + AI',
    summary:
      'A Spring Boot monolithic recruitment platform combining secure RBAC, job management, and application tracking with AI-driven resume analysis, job matching, and skill-gap insights.',
    overview:
      'CareerForge is a recruitment platform built with Java, Spring Boot, Hibernate, MySQL, React.js, TypeScript, LLM APIs, and Docker. It pairs core hiring workflows — secure authentication, role-based access control, job postings, and application tracking — with AI-assisted resume evaluation, job matching, and skill-gap analysis.',
    problemStatement:
      'Job seekers often struggle to see why their profiles miss role requirements, while recruiters spend heavy manual effort screening resumes and tracking applicants across disconnected tools.',
    engineeringDecisions: [
      'Architected as a clean Spring Boot monolith so authentication, job management, application tracking, and AI integration stay cohesive and maintainable.',
      'Used Hibernate ORM with MySQL to model relational hiring entities cleanly with clear entity boundaries.',
      'Isolated LLM API integrations for resume analysis, job matching, and skill-gap evaluation behind dedicated backend services.',
      'Containerized the application workflow with Docker for consistent local and deployment setups.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Java',
      'Spring Boot',
      'Hibernate',
      'MySQL',
      'LLM APIs',
      'Docker',
    ],
    features: [
      'Secure authentication and role-based access control for candidates and recruiters.',
      'Job management and end-to-end application tracking workflows.',
      'AI-driven resume analysis via LLM API integration.',
      'Automated job matching and personalized skill-gap analysis.',
      'Hibernate ORM persistence backed by MySQL and containerized with Docker.',
    ],
    challenges: [
      {
        challenge: 'Keeping structured hiring state clean alongside non-deterministic LLM resume analysis.',
        solution:
          'Separated transactional Spring Boot + Hibernate CRUD operations from LLM API calls so recruitment records remain consistent regardless of AI latency or output format.',
      },
      {
        challenge: 'Managing distinct permissions cleanly for recruiters and applicants.',
        solution:
          'Designed explicit role-based access control (RBAC) across Spring Boot endpoints and corresponding React.js + TypeScript views.',
      },
    ],
    architecture: {
      caption:
        'Monolithic Spring Boot recruitment architecture with React.js + TypeScript frontend, Hibernate/MySQL persistence, LLM API integration, and Docker packaging.',
      nodes: [
        { id: 'ui', label: 'React + TS', sublabel: 'Candidate & Recruiter UI', layer: 'client' },
        { id: 'auth', label: 'Auth + RBAC', sublabel: 'Secure Role Guard', layer: 'api' },
        { id: 'boot', label: 'Spring Boot', sublabel: 'Jobs & Tracking Core', layer: 'api' },
        { id: 'llm', label: 'LLM APIs', sublabel: 'Resume & Skill-Gap AI', layer: 'ai' },
        { id: 'db', label: 'MySQL', sublabel: 'Hibernate ORM', layer: 'data' },
        { id: 'docker', label: 'Docker', sublabel: 'Containerized Setup', layer: 'infra' },
      ],
      flows: [
        { from: 'ui', to: 'auth', label: 'Authenticated requests' },
        { from: 'auth', to: 'boot', label: 'Verified role context' },
        { from: 'boot', to: 'llm', label: 'Resume & job matching prompts' },
        { from: 'boot', to: 'db', label: 'Hibernate entity persistence' },
        { from: 'docker', to: 'boot', label: 'Reproducible runtime' },
      ],
    },
    links: {
      github: 'https://github.com/Jaisree146',
      githubLabel: 'View GitHub Profile',
      githubIsPlaceholder: true,
      demo: '',
      demoIsPlaceholder: true,
    },
    visualMotif: 'career',
  },
  {
    id: 'wiperecov',
    code: 'SYS-05',
    title: 'WipeRecov',
    subtitle: 'A Unified Data Wiping and Data Recovery Platform',
    category: 'Security · Systems Engineering',
    status: 'Completed · Demo Available',
    accent: '#a78bfa',
    accentSecondary: '#38bdf8',
    orbitalTag: 'Security + Forensics',
    summary:
      'A unified data wiping and recovery platform supporting DoD-based wiping, cryptographic erasure, and secure erase techniques with RBAC and forensic verification.',
    overview:
      'WipeRecov is a Python and TypeScript platform engineered to unify standardized data sanitization and recovery workflows under strict governance. It supports DoD-based wiping, cryptographic erasure, and secure erase techniques alongside role-based access control and forensic verification.',
    problemStatement:
      'Standard file deletion leaves underlying data traces recoverable, exposing sensitive information during storage reuse or disposal — while unguarded wiping tools risk unauthorized destruction without verification trails.',
    engineeringDecisions: [
      'Unified standardized sanitization techniques (DoD-based wiping, cryptographic erasure, secure erase) alongside recovery workflows behind one structured platform.',
      'Incorporated role-based access control (RBAC) so sensitive wipe and recovery operations require appropriate authorization.',
      'Paired erasure actions with forensic verification stages to confirm sanitization outcomes.',
      'Separated the Python backend engine from the TypeScript interface for clear operational modularity.',
    ],
    techStack: [
      'Python',
      'TypeScript',
      'DoD-Based Wiping',
      'Cryptographic Erasure',
      'Secure Erase',
      'RBAC',
      'Forensic Verification',
    ],
    features: [
      'Supports standardized sanitization methods: DoD-based wiping, cryptographic erasure, and secure erase.',
      'Unified workflows spanning both secure data wiping and data recovery.',
      'Role-based access control (RBAC) gating destructive and recovery operations.',
      'Forensic verification stage validating sanitization completion.',
    ],
    challenges: [
      {
        challenge: 'Supporting multiple distinct erasure standards without tangling control logic.',
        solution:
          'Structured each sanitization method (DoD-based wiping, cryptographic erasure, secure erase) behind clear operational policies inside the Python engine.',
      },
      {
        challenge: 'Ensuring irreversible sanitization actions remain authorized and verifiable.',
        solution:
          'Gated execution with role-based access control and followed operations with a dedicated forensic verification step.',
      },
    ],
    architecture: {
      caption:
        'Modular WipeRecov workflow separating the TypeScript interface, RBAC policy gate, Python wiping/recovery engine, and forensic verification.',
      nodes: [
        { id: 'ui', label: 'TypeScript UI', sublabel: 'Operator Console', layer: 'client' },
        { id: 'rbac', label: 'RBAC Gate', sublabel: 'Access & Policy Control', layer: 'api' },
        { id: 'engine', label: 'Python Core', sublabel: 'Wipe & Recovery Modes', layer: 'ai' },
        { id: 'methods', label: 'Standards', sublabel: 'DoD · Crypto · Secure', layer: 'data' },
        { id: 'verify', label: 'Verification', sublabel: 'Forensic Check', layer: 'infra' },
      ],
      flows: [
        { from: 'ui', to: 'rbac', label: 'Operation request & role' },
        { from: 'rbac', to: 'engine', label: 'Authorized wipe/recovery job' },
        { from: 'engine', to: 'methods', label: 'Selected sanitization method' },
        { from: 'engine', to: 'verify', label: 'Post-op forensic check' },
      ],
    },
    links: {
      github: 'https://github.com/Jaisree146',
      githubLabel: 'View GitHub Profile',
      githubIsPlaceholder: true,
      demo: 'https://drive.google.com/file/d/1vweat9D45tTl-f6yzYA0SOe9fVY9A3k9/view?usp=drive_link',
      demoLabel: 'Watch Demo Video',
      demoIsPlaceholder: false,
    },
    visualMotif: 'erasure',
  },
  {
    id: 'movie-booking-system',
    code: 'SYS-04',
    title: 'Movie Ticket Booking System',
    subtitle: 'Microservices Reservation & Real-Time Support Platform',
    category: 'Backend · Microservices · Kafka',
    status: 'In Development',
    accent: '#38bdf8',
    accentSecondary: '#c084fc',
    orbitalTag: '3 Services + Kafka',
    summary:
      'A Java 21 & Spring Boot microservices platform comprising Auth, Booking, and WebSocket Chat services communicating synchronously via REST and asynchronously via Apache Kafka.',
    overview:
      'Currently developing a distributed movie ticket booking platform built around three independent Spring Boot microservices backed by PostgreSQL: Auth Service (Java 21, Spring Security, BCrypt, JWT access & refresh tokens, RBAC & approval lifecycle), Booking Service (movies, theatres, screens, seats, shows, pricing, transactions, row-level locking, idempotency, seat hold expiry, pagination/sorting), and Chat Service (real-time WebSocket + STOMP customer support messaging).',
    problemStatement:
      'Cinema ticketing combines strict identity approvals (customers vs. theatre representatives vs. admins), high-contention seat booking correctness, and real-time customer support — concerns that benefit from clear service boundaries, strong transactional invariants, and asynchronous event messaging.',
    engineeringDecisions: [
      'Split responsibilities into three independent microservices — Auth, Booking, and Chat — so identity, high-contention reservations, and real-time messaging scale and evolve separately.',
      'Auth Service enforces CUSTOMER (ACTIVE by default), THEATRE_REP (PENDING until admin approval → ACTIVE), and ADMIN roles with BCrypt hashing, JWT access/refresh tokens, logout, and token invalidation.',
      'Booking Service targets production-grade backend rigor: database transactions, concurrency control, row-level locking, race-condition prevention, idempotency, seat reservation expiry, pagination/sorting, and centralized exception handling.',
      'Combined synchronous REST APIs with asynchronous Apache Kafka events for decoupled inter-service communication.',
    ],
    techStack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'Apache Kafka',
      'WebSocket',
      'STOMP',
      'JWT & BCrypt',
      'REST APIs',
    ],
    features: [
      'Auth Service: Customer & Theatre Rep registration, BCrypt hashing, JWT access & refresh tokens, RBAC (CUSTOMER, THEATRE_REP, ADMIN), PENDING → ACTIVE approval flow, logout & token invalidation.',
      'Booking Service: Movie, theatre, screen, seat, show scheduling, ticket pricing, availability, booking/cancellation, and booking history.',
      'Concurrency & Reliability: DB transactions, row-level locking, race-condition prevention, idempotency, seat reservation with expiry, pagination/sorting, and exception handling.',
      'Chat Service: Real-time customer support conversations, chat room management, and message history using Spring Boot, WebSocket, STOMP, and PostgreSQL.',
      'Inter-Service Communication: REST APIs for synchronous calls and Apache Kafka for asynchronous event flows.',
    ],
    challenges: [
      {
        challenge: 'Preventing double bookings and race conditions when multiple customers reserve the same seat concurrently.',
        solution:
          'Designing Booking Service around database transactions, concurrency control, row-level locking, idempotency keys, and timed seat reservation expiry.',
      },
      {
        challenge: 'Gating theatre representative management cleanly until admin verification while keeping sessions revocable.',
        solution:
          'Modeling explicit account states (PENDING vs. ACTIVE) inside Auth Service alongside BCrypt password hashing, JWT access/refresh tokens, and token invalidation on logout.',
      },
    ],
    architecture: {
      caption:
        'Three independent Spring Boot microservices (Auth, Booking, Chat) on PostgreSQL, bridged by synchronous REST APIs and asynchronous Apache Kafka events.',
      nodes: [
        { id: 'roles', label: 'Clients', sublabel: 'Customer · Rep · Admin', layer: 'client' },
        { id: 'auth', label: 'Auth Service', sublabel: 'JWT · BCrypt · RBAC', layer: 'api' },
        { id: 'book', label: 'Booking Svc', sublabel: 'Locks · Idempotency · Expiry', layer: 'api' },
        { id: 'chat', label: 'Chat Service', sublabel: 'WebSocket · STOMP', layer: 'ai' },
        { id: 'kafka', label: 'Apache Kafka', sublabel: 'Async Event Bus', layer: 'infra' },
        { id: 'pg', label: 'PostgreSQL', sublabel: 'Per-Service Persistence', layer: 'data' },
      ],
      flows: [
        { from: 'roles', to: 'auth', label: 'Login, refresh, RBAC & approvals' },
        { from: 'roles', to: 'book', label: 'Browse, lock seats & book tickets' },
        { from: 'roles', to: 'chat', label: 'Real-time STOMP support chat' },
        { from: 'auth', to: 'kafka', label: 'Account / status events (async)' },
        { from: 'book', to: 'kafka', label: 'Booking / expiry events (async)' },
        { from: 'book', to: 'pg', label: 'Row-level locked transactions' },
      ],
    },
    links: {
      github: 'https://github.com/Jaisree146',
      githubLabel: 'View GitHub Profile',
      githubIsPlaceholder: true,
      demo: '',
      demoIsPlaceholder: true,
    },
    visualMotif: 'microservices',
  },
  {
    id: 'hiremind',
    code: 'SYS-03',
    title: 'HireMind',
    subtitle: 'Multi-Agent Mock Interview Application',
    category: 'Agentic AI · Multi-Agent · Computer Vision',
    status: 'In Development',
    accent: '#fb7185',
    accentSecondary: '#a78bfa',
    orbitalTag: '4 Agents + CV',
    summary:
      'A multi-agent mock interview platform orchestrating specialized Resume, Git, Interviewer, and Evaluation agents paired with a Computer Vision module for holistic practice feedback.',
    overview:
      'HireMind is a multi-agent mock interview application designed to mirror real technical hiring conversations instead of generic static question lists. It coordinates four specialized AI agents — Resume Agent, Git Agent, Interviewer Agent, and Evaluation Agent — alongside a Computer Vision component to evaluate both technical answers and interview delivery.',
    problemStatement:
      'Most mock interview tools ask generic, disconnected questions that ignore what a candidate actually built on their resume and GitHub repositories, and they rarely combine multi-aspect evaluation with visual interview awareness.',
    engineeringDecisions: [
      'Decomposed interview intelligence into four focused agents (Resume, Git, Interviewer, Evaluation) instead of a single overloaded prompt.',
      'Grounded the Interviewer Agent in evidence extracted by both the Resume Agent and Git Agent so follow-up questions probe authentic project details.',
      'Separated the Evaluation Agent from the Interviewer Agent to produce unbiased, structured post-session feedback across responses.',
      'Integrated a Computer Vision module alongside conversational agents to broaden feedback beyond text transcripts alone.',
    ],
    techStack: [
      'Multi-Agent Systems',
      'Resume Agent',
      'Git Agent',
      'Interviewer Agent',
      'Evaluation Agent',
      'Computer Vision',
      'LLMs',
      'Agentic AI',
    ],
    features: [
      'Resume Agent: Analyzes candidate resume details to surface claimed skills, roles, and project context.',
      'Git Agent: Inspects repository signals to help ground interview questions in real engineering work.',
      'Interviewer Agent: Drives personalized, context-aware mock interview questioning.',
      'Evaluation Agent: Reviews candidate responses to deliver structured evaluation and improvement feedback.',
      'Computer Vision Module: Adds visual interview-session analysis alongside conversational evaluation.',
    ],
    challenges: [
      {
        challenge: 'Keeping interview questions genuinely tied to a candidate’s real engineering history.',
        solution:
          'Combined outputs from the Resume Agent and Git Agent as shared context before handing control to the Interviewer Agent.',
      },
      {
        challenge: 'Evaluating multiple interview dimensions cleanly without muddling the live conversation.',
        solution:
          'Dedicated an independent Evaluation Agent for response assessment while pairing it with the Computer Vision analysis pipeline.',
      },
    ],
    architecture: {
      caption:
        'Multi-agent HireMind pipeline where Resume & Git agents inform the Interviewer agent, feeding the Evaluation agent alongside a Computer Vision module.',
      nodes: [
        { id: 'resume', label: 'Resume Agent', sublabel: 'Skills & Experience', layer: 'client' },
        { id: 'git', label: 'Git Agent', sublabel: 'Repository Signals', layer: 'client' },
        { id: 'interviewer', label: 'Interviewer', sublabel: 'Adaptive Dialogue Agent', layer: 'ai' },
        { id: 'cv', label: 'Computer Vision', sublabel: 'Visual Session Signals', layer: 'infra' },
        { id: 'eval', label: 'Evaluation', sublabel: 'Structured Feedback Agent', layer: 'data' },
      ],
      flows: [
        { from: 'resume', to: 'interviewer', label: 'Parsed profile & project claims' },
        { from: 'git', to: 'interviewer', label: 'Code & repo evidence context' },
        { from: 'interviewer', to: 'eval', label: 'Interview Q&A transcript' },
        { from: 'cv', to: 'eval', label: 'Visual delivery signals' },
      ],
    },
    links: {
      github: 'https://github.com/Jaisree146',
      githubLabel: 'View GitHub Profile',
      githubIsPlaceholder: true,
      demo: '',
      demoIsPlaceholder: true,
    },
    visualMotif: 'multiagent',
  },
];
