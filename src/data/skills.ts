export interface SkillNode {
  name: string;
  note: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  code: string;
  color: string;
  glow: string;
  description: string;
  anchor: { x: number; y: number };
  skills: SkillNode[];
}

/**
 * Technical Arsenal populated directly from Jaisree B G's resume.
 * Intentionally free of arbitrary percentage bars.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    code: 'SEC-01',
    color: '#a78bfa',
    glow: 'rgba(167, 139, 250, 0.35)',
    description: 'Core programming languages used for DSA, backend services, AI pipelines, and full-stack web apps.',
    anchor: { x: 18, y: 26 },
    skills: [
      { name: 'Java', note: 'Oracle Certified Foundations Associate · Spring Boot' },
      { name: 'Python', note: 'Flask APIs, AI/LangGraph workflows & WipeRecov' },
      { name: 'C', note: 'Foundational systems programming & problem solving' },
      { name: 'JavaScript', note: 'Interactive web logic & async browser workflows' },
      { name: 'TypeScript', note: 'Type-safe React.js frontends & WipeRecov UI' },
      { name: 'SQL', note: 'Relational queries, constraints & schema modeling' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    code: 'SEC-02',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.38)',
    description: 'API design, ORM persistence, JWT authentication, and role-based access control.',
    anchor: { x: 50, y: 20 },
    skills: [
      { name: 'Spring Boot & Security', note: 'Microservices, RBAC & BCrypt (CareerForge · Ticket Booking)' },
      { name: 'Flask', note: 'Python REST APIs & AI service layer (CivicPulse)' },
      { name: 'REST, WebSocket & STOMP', note: 'Sync APIs & real-time chat services' },
      { name: 'Apache Kafka', note: 'Asynchronous event-driven inter-service messaging' },
      { name: 'JWT Authentication', note: 'Access/refresh tokens, logout invalidation & RBAC' },
      { name: 'JPA / Hibernate & SQLAlchemy', note: 'ORM mapping & row-level transactional locking' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    code: 'SEC-03',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.35)',
    description: 'Responsive, accessible user interfaces built with modern component patterns.',
    anchor: { x: 82, y: 28 },
    skills: [
      { name: 'React.js', note: 'Component architecture, hooks & interactive UIs' },
      { name: 'TypeScript', note: 'Strongly typed props, state & API payloads' },
      { name: 'HTML5', note: 'Semantic document structure & accessibility' },
      { name: 'CSS3', note: 'Responsive layouts, motion & visual polish' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Agentic Systems',
    code: 'SEC-04',
    color: '#22d3ee',
    glow: 'rgba(34, 211, 238, 0.38)',
    description: 'LLM integration, grounded retrieval, semantic search, and agentic orchestration.',
    anchor: { x: 26, y: 74 },
    skills: [
      { name: 'LLMs', note: 'LLM API integration for analysis & assistance' },
      { name: 'RAG', note: 'Context-aware information retrieval pipelines' },
      { name: 'LangGraph', note: 'Stateful AI assistant & workflow orchestration' },
      { name: 'Agentic & Multi-Agent AI', note: 'Coordinated agents (HireMind: Resume, Git, Interviewer, Eval)' },
      { name: 'Computer Vision', note: 'Visual interview-session signal analysis (HireMind)' },
      { name: 'Prompt Engineering', note: 'Structured, reliable prompting patterns' },
      { name: 'Vector DBs & Semantic Search', note: 'Embedding-backed similarity retrieval' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    code: 'SEC-05',
    color: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.35)',
    description: 'Relational and document persistence across full-stack platforms.',
    anchor: { x: 54, y: 78 },
    skills: [
      { name: 'PostgreSQL', note: 'Microservices booking, locks & chat persistence' },
      { name: 'MySQL', note: 'Transactional persistence for CivicPulse & CareerForge' },
      { name: 'MongoDB', note: 'Flexible document storage for modern apps' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Developer Tools',
    code: 'SEC-06',
    color: '#34d399',
    glow: 'rgba(52, 211, 153, 0.34)',
    description: 'AWS cloud services, containerization, and collaborative version control.',
    anchor: { x: 82, y: 70 },
    skills: [
      { name: 'AWS', note: 'EC2, RDS, S3, DynamoDB, ECR & ECS' },
      { name: 'Docker', note: 'Containerized builds & reproducible deployments' },
      { name: 'Git', note: 'Branching workflows & version control' },
      { name: 'GitHub', note: 'Repository hosting & collaborative engineering' },
    ],
  },
];

export const CONSTELLATION_EDGES: Array<[string, string]> = [
  ['languages', 'backend'],
  ['languages', 'frontend'],
  ['languages', 'ai'],
  ['backend', 'databases'],
  ['backend', 'cloud'],
  ['backend', 'frontend'],
  ['ai', 'databases'],
  ['ai', 'cloud'],
  ['frontend', 'cloud'],
];
