export type PlanetId = 'backend' | 'ai' | 'web' | 'systems' | 'cloud';

export interface UniversePlanet {
  id: PlanetId;
  label: string;
  shortLabel: string;
  code: string;
  tagline: string;
  targetSection: string;
  color: string;
  glowColor: string;
  secondaryColor: string;
  orbitRadius: number;
  size: number;
  speed: number;
  initialAngle: number;
  tilt: number;
  hasRing?: boolean;
  highlights: string[];
}

export const UNIVERSE_PLANETS: UniversePlanet[] = [
  {
    id: 'backend',
    label: 'Backend Engineering',
    shortLabel: 'Backend',
    code: 'ORB-01',
    tagline: 'Java, Spring Boot, Hibernate, Flask, JWT & REST APIs',
    targetSection: 'projects',
    color: '#8b5cf6',
    glowColor: '#a78bfa',
    secondaryColor: '#4c1d95',
    orbitRadius: 3.15,
    size: 0.44,
    speed: 0.24,
    initialAngle: 0.4,
    tilt: 0.08,
    highlights: ['Spring Boot', 'Flask & JWT', 'MySQL & MongoDB'],
  },
  {
    id: 'ai',
    label: 'AI and LLMs',
    shortLabel: 'AI & LLMs',
    code: 'ORB-02',
    tagline: 'LLMs, RAG, Vector DBs, semantic search & LangGraph workflows',
    targetSection: 'lab',
    color: '#22d3ee',
    glowColor: '#67e8f9',
    secondaryColor: '#155e75',
    orbitRadius: 4.35,
    size: 0.48,
    speed: 0.175,
    initialAngle: 1.9,
    tilt: -0.1,
    hasRing: true,
    highlights: ['LangGraph', 'RAG', 'Vector DBs'],
  },
  {
    id: 'web',
    label: 'Web Development',
    shortLabel: 'Web Dev',
    code: 'ORB-03',
    tagline: 'React, TypeScript, Tailwind CSS & accessible interfaces',
    targetSection: 'about',
    color: '#38bdf8',
    glowColor: '#7dd3fc',
    secondaryColor: '#1e3a8a',
    orbitRadius: 5.55,
    size: 0.39,
    speed: 0.135,
    initialAngle: 3.3,
    tilt: 0.06,
    highlights: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'systems',
    label: 'System Design',
    shortLabel: 'Sys Design',
    code: 'ORB-04',
    tagline: 'Data modeling, workflow boundaries, reliability & trade-off analysis',
    targetSection: 'skills',
    color: '#c084fc',
    glowColor: '#e9d5ff',
    secondaryColor: '#581c87',
    orbitRadius: 6.7,
    size: 0.52,
    speed: 0.1,
    initialAngle: 4.7,
    tilt: -0.05,
    hasRing: true,
    highlights: ['Architecture', 'Schemas', 'Concurrency'],
  },
  {
    id: 'cloud',
    label: 'Cloud Technologies',
    shortLabel: 'Cloud',
    code: 'ORB-05',
    tagline: 'AWS (EC2, RDS, S3, DynamoDB, ECR, ECS) & Docker deployment',
    targetSection: 'journey',
    color: '#34d399',
    glowColor: '#6ee7b7',
    secondaryColor: '#065f46',
    orbitRadius: 7.85,
    size: 0.36,
    speed: 0.075,
    initialAngle: 5.8,
    tilt: 0.09,
    highlights: ['AWS ECS', 'Docker', 'Git & GitHub'],
  },
];
