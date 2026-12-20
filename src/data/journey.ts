export interface JourneyEntry {
  id: string;
  period: string;
  category: 'education' | 'internship' | 'hackathon' | 'achievement' | 'leadership' | 'certification';
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  accent: string;
  editableNote?: string;
}

/**
 * Journey timeline populated directly from Jaisree B G's resume and Oracle certificate.
 */
export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: 'presidio-swe',
    period: 'June 2026 – July 2026',
    category: 'internship',
    title: 'Software Engineer Intern',
    organization: 'Presidio',
    summary:
      'Gained hands-on engineering experience spanning Git workflows, frontend, backend, cloud deployment, and LLM integrations.',
    highlights: [
      'Hands-on work across Git, frontend, backend & cloud development',
      'Worked with LLM integrations & contributed to a capstone project',
      'Exposure to AWS services & cloud deployment workflows',
      'Explored diverse software architecture patterns',
    ],
    accent: '#22d3ee',
  },
  {
    id: 'oracle-java-cert',
    period: 'May 15, 2026',
    category: 'certification',
    title: 'Oracle Certified Foundations Associate — Java',
    organization: 'Oracle University · Oracle Corporation',
    summary:
      'Earned the Java Certified Foundations Associate credential from Oracle Corporation, validating core Java language fundamentals.',
    highlights: [
      'Credential ID: 103460723JAVA8OJA',
      'Verified certificate displayed in the Credentials showcase',
    ],
    accent: '#fb7185',
  },
  {
    id: 'sih-internal-2026',
    period: '2026 · 1st Place',
    category: 'hackathon',
    title: '1st Place — Smart India Hackathon (SIH) Internal Hackathon 2026',
    organization: 'Kongu Engineering College',
    summary:
      'Secured First Place in the Smart India Hackathon (SIH) Internal Hackathon 2026 through collaborative problem solving and prototype execution.',
    highlights: [
      '1st Place among participating internal hackathon teams',
      'End-to-end engineering, architecture framing & demo delivery',
    ],
    accent: '#a78bfa',
  },
  {
    id: 'coding-club-secretary',
    period: 'Leadership · Campus Community',
    category: 'leadership',
    title: 'Additional Secretary — Coding Club',
    organization: 'Kongu Engineering College',
    summary:
      'Serving as Additional Secretary of the Coding Club at Kongu Engineering College, supporting peer programming initiatives and technical community events.',
    highlights: [
      'Coordinating coding activities & student engagement',
      'Building a collaborative problem-solving culture on campus',
    ],
    accent: '#38bdf8',
  },
  {
    id: 'academic-excellence-3x',
    period: '3× Recipient · Academic Distinction',
    category: 'achievement',
    title: 'Academic Excellence Award (3×)',
    organization: 'Kongu Engineering College',
    summary:
      'Received the Academic Excellence Award 3 times at Kongu Engineering College for consistently high academic performance (CGPA: 9.5) alongside hands-on engineering projects.',
    highlights: [
      'Awarded 3 times for sustained academic distinction',
      'Balanced top-tier coursework (CGPA 9.5) with full-stack, backend & AI builds',
    ],
    accent: '#facc15',
  },
  {
    id: 'techno-cultural-fest',
    period: 'Achievement · 3rd Place',
    category: 'achievement',
    title: '3rd Place — College Techno-Cultural Fest',
    organization: 'Kongu Engineering College',
    summary:
      'Awarded 3rd Place at the College Techno-Cultural Fest, demonstrating creative execution and competitive performance.',
    highlights: [
      '3rd Place recognition in campus fest competition',
    ],
    accent: '#fbbf24',
  },
  {
    id: 'msc-software-systems',
    period: '2023 – 2028 · CGPA: 9.5',
    category: 'education',
    title: 'M.Sc. Software Systems (Integrated)',
    organization: 'Kongu Engineering College, Erode',
    summary:
      'Pursuing an integrated postgraduate degree in Software Systems with a strong focus on software engineering, DSA, backend development, cloud technologies, and AI.',
    highlights: [
      'Current CGPA: 9.5',
      'Strong foundation in DSA, DBMS, Backend & Cloud Engineering',
    ],
    accent: '#34d399',
  },
  {
    id: 'higher-secondary',
    period: '2023 · 98%',
    category: 'education',
    title: 'Higher Secondary Education (Class XII)',
    organization: 'CJM Higher Secondary School, Erode',
    summary:
      'Completed Higher Secondary Education with 98% aggregate.',
    highlights: ['Aggregate Score: 98%', 'Graduated 2023'],
    accent: '#c084fc',
  },
];
