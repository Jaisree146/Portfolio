export interface LabExperiment {
  id: string;
  code: string;
  track: 'system-design' | 'backend' | 'database' | 'ai-llm' | 'notes';
  trackLabel: string;
  title: string;
  question: string;
  approach: string;
  takeaways: string[];
  snippetTitle: string;
  snippet: string;
  tags: string[];
  accent: string;
}

export const LAB_TRACKS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'system-design', label: 'System Design' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Databases' },
  { id: 'ai-llm', label: 'AI & LLMs' },
  { id: 'notes', label: 'Learning Notes' },
] as const;

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'rag-graph',
    code: 'LAB-01',
    track: 'ai-llm',
    trackLabel: 'AI & LLMs',
    title: 'Grounded Assistance with LangGraph + Vector RAG (CivicPulse)',
    question:
      'How do you keep a municipal AI assistant grounded in real policy context instead of hallucinating answers?',
    approach:
      'Structure the LangGraph workflow into discrete steps: normalize query → run semantic search against a vector database → inject retrieved context → generate structured assistance with clear fallbacks.',
    takeaways: [
      'Separate retrieval quality checks from final generation prompts.',
      'Combine semantic search with deterministic RBAC/ticket lookups.',
      'Keep fallback paths explicit when similarity scores are low.',
    ],
    snippetTitle: 'assistant_state.py (conceptual)',
    snippet: `class CivicAssistantState(TypedDict):
    query: str
    retrieved_chunks: list[str]
    response: str | None
    needs_escalation: bool

# normalize -> vector_search_rag -> respond_or_escalate`,
    tags: ['LangGraph', 'RAG', 'Vector DBs', 'Semantic Search'],
    accent: '#22d3ee',
  },
  {
    id: 'rbac-jwt',
    code: 'LAB-02',
    track: 'backend',
    trackLabel: 'Backend',
    title: 'JWT Auth & RBAC Across Flask and Spring Boot',
    question:
      'How do you prevent privilege drift across multi-role platforms like CivicPulse and CareerForge?',
    approach:
      'Centralize token verification and role guards at the API boundary so every protected route validates identity and permission scope before executing business logic.',
    takeaways: [
      'Enforce authorization on the backend — never rely solely on hidden UI controls.',
      'Keep role definitions explicit (citizen/admin, candidate/recruiter).',
      'Return consistent HTTP 401 vs 403 semantics for debugging clarity.',
    ],
    snippetTitle: 'auth_boundary.txt',
    snippet: `Request + Bearer JWT
  -> Verify Signature & Expiry (401 on fail)
  -> Check Role Permission / RBAC (403 on fail)
  -> Service Layer / ORM Transaction`,
    tags: ['JWT', 'RBAC', 'Flask', 'Spring Boot'],
    accent: '#8b5cf6',
  },
  {
    id: 'careerforge-llm',
    code: 'LAB-03',
    track: 'ai-llm',
    trackLabel: 'AI & LLMs',
    title: 'Decoupling LLM Resume Analysis from Transactional CRUD (CareerForge)',
    question:
      'Why shouldn’t an applicant tracking transaction wait directly on a slow or unpredictable LLM API call?',
    approach:
      'Persist structured job postings and applications cleanly via Spring Boot + Hibernate + MySQL while isolating LLM resume analysis, job matching, and skill-gap prompts behind dedicated service interfaces.',
    takeaways: [
      'Database records stay consistent even if an external LLM provider times out.',
      'Prompt templates evolve independently from core Hibernate entities.',
      'Structured output parsing makes skill-gap comparisons easy to render in React.',
    ],
    snippetTitle: 'careerforge_boundary.txt',
    snippet: `Spring Boot Controller
  |-- HiringService (Hibernate -> MySQL)
  +-- ResumeAnalysisService (LLM API -> Structured Gap Map)`,
    tags: ['Java', 'Spring Boot', 'Hibernate', 'LLM APIs'],
    accent: '#34d399',
  },
  {
    id: 'wiperecov-stages',
    code: 'LAB-04',
    track: 'system-design',
    trackLabel: 'System Design',
    title: 'Verifiable Boundaries for Data Sanitization (WipeRecov)',
    question:
      'How do you unify DoD-based wiping, cryptographic erasure, and recovery safely inside one platform?',
    approach:
      'Enforce RBAC authorization before selecting a sanitization strategy, isolate irreversible execution stages inside the Python core, and follow every wipe with forensic verification.',
    takeaways: [
      'Separate inspection/recovery flows from destructive erasure modes.',
      'Gate every high-impact action with explicit RBAC policy checks.',
      'Verify outcomes independently via forensic checks rather than trusting exit status alone.',
    ],
    snippetTitle: 'sanitization_pipeline.txt',
    snippet: `[TypeScript UI] -> [RBAC Gate] -> [Python Engine:
  DoD Wipe | Cryptographic Erasure | Secure Erase | Recovery
] -> [Forensic Verification]`,
    tags: ['Python', 'RBAC', 'Security', 'Forensics'],
    accent: '#a78bfa',
  },
  {
    id: 'sql-vs-nosql',
    code: 'LAB-05',
    track: 'database',
    trackLabel: 'Databases',
    title: 'Choosing Between MySQL and MongoDB',
    question:
      'When do normalized relational schemas shine compared to flexible document collections?',
    approach:
      'Use MySQL (with SQLAlchemy or Hibernate) for structured workflows like CivicPulse complaints and CareerForge applications where foreign keys and transactional consistency matter. Use MongoDB when schemas evolve rapidly or store heterogeneous documents.',
    takeaways: [
      'Model data access patterns before picking a database engine.',
      'Relational constraints eliminate whole classes of orphan-record bugs.',
      'ORMs simplify mapping while still requiring awareness of query shape.',
    ],
    snippetTitle: 'storage_matrix.txt',
    snippet: `Structured Relations + ACID  -> MySQL (SQLAlchemy / Hibernate)
Flexible JSON Documents      -> MongoDB
Semantic Vector Similarity   -> Vector DB (RAG)`,
    tags: ['MySQL', 'MongoDB', 'SQLAlchemy', 'Hibernate'],
    accent: '#c084fc',
  },
  {
    id: 'aws-ecs-docker',
    code: 'LAB-06',
    track: 'notes',
    trackLabel: 'Learning Notes',
    title: 'Containerizing APIs with Docker for AWS ECS',
    question:
      'What makes moving a Flask or Spring Boot service from local dev to AWS ECS smoother?',
    approach:
      'Package runtime dependencies into reproducible Docker images, push versioned tags to AWS ECR, inject database/API secrets via environment variables, and run stateless services behind AWS ECS.',
    takeaways: [
      'Keep images lean and avoid baking secrets inside Dockerfiles.',
      'Pair ECS compute with managed persistence (RDS, S3, DynamoDB).',
      'Consistent local-to-cloud containers cut environment drift bugs.',
    ],
    snippetTitle: 'deployment_flow.txt',
    snippet: `GitHub -> Docker Build -> AWS ECR (Image)
       -> AWS ECS (Service) -> RDS / S3 / DynamoDB`,
    tags: ['Docker', 'AWS ECS', 'ECR', 'RDS', 'S3'],
    accent: '#38bdf8',
  },
];
