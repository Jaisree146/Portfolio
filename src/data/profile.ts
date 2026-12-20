export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  credentialId: string;
  holder: string;
}

export interface ProfileData {
  name: string;
  fullName: string;
  monogram: string;
  role: string;
  education: string;
  cgpa: string;
  higherSecondary: string;
  institution: string;
  graduation: string;
  location: string;
  phone: string;
  welcomeLine: string;
  introHeading: string;
  introTagline: string;
  primaryCta: string;
  interests: string[];
  terminalBio: {
    whoAmI: string;
    whatIBuild: string[];
    interests: string[];
    philosophy: string[];
    currentFocus: string;
  };
  certifications: CertificationItem[];
  contact: {
    email: string;
    emailPlaceholder: boolean;
    phone: string;
    github: SocialLink;
    linkedin: SocialLink;
    leetcode: SocialLink;
    resume: {
      label: string;
      href: string;
      filename: string;
      isPlaceholder: boolean;
    };
    availabilityNote: string;
  };
}

/**
 * Central profile configuration populated from Jaisree B G's resume and verified links.
 */
export const PROFILE: ProfileData = {
  name: 'Jaisree',
  fullName: 'Jaisree B G',
  monogram: 'J',
  role: 'Software Systems Engineer',
  education: 'M.Sc. Software Systems (Integrated)',
  cgpa: '9.5',
  higherSecondary: 'CJM Higher Secondary School, Erode · Class XII (2023) · 98%',
  institution: 'Kongu Engineering College, Erode',
  graduation: '2028',
  location: 'Erode, Tamil Nadu, India',
  phone: '+91 79047-40547',
  welcomeLine: 'Welcome to my universe.',
  introHeading: "Hi, I'm Jaisree.",
  introTagline:
    'I build scalable systems, explore AI, and turn ideas into impactful solutions.',
  primaryCta: 'Explore My Universe',
  interests: [
    'Backend Engineering',
    'Java & Spring Boot',
    'Full-stack Development',
    'Artificial Intelligence & LLMs',
    'RAG & Agentic AI',
    'System Design',
    'Cloud Technologies (AWS)',
  ],
  terminalBio: {
    whoAmI:
      'Software Systems postgraduate student at Kongu Engineering College, Erode (2023–2028, CGPA 9.5) with a strong foundation in software engineering, DSA, backend development, and cloud technologies.',
    whatIBuild: [
      'Full-stack applications and REST APIs using Java, Spring Boot, Hibernate, Flask, React.js, TypeScript, MySQL, and MongoDB.',
      'AI-driven applications and agentic workflows with LLMs, RAG, vector databases, semantic search, and LangGraph.',
      'Cloud-ready systems containerized with Docker and deployed with AWS services (EC2, RDS, S3, DynamoDB, ECR, ECS).',
    ],
    interests: [
      'Backend Engineering',
      'Java & Spring Boot',
      'Full-stack Development',
      'LLMs & Prompt Engineering',
      'RAG & Agentic AI',
      'Vector Databases & Semantic Search',
      'System Design & DSA',
      'AWS Cloud (EC2, RDS, S3, ECS)',
    ],
    philosophy: [
      'Model the domain, RBAC rules, and data invariants before optimizing the surface layer.',
      'Prefer clean, scalable, and observable architectures over clever abstractions.',
      'Treat AI as an engineered subsystem — grounded with RAG retrieval, semantic search, and LangGraph workflows.',
      'Build reliably, verify thoroughly, and keep learning across backend, cloud, and AI.',
    ],
    currentFocus:
      'Building CareerForge, WipeRecov, Movie Ticket Booking (Spring Boot microservices + Kafka), and HireMind (multi-agent mock interviewer).',
  },
  certifications: [
    {
      id: 'oracle-java-foundations',
      title: 'Oracle Certified Foundations Associate',
      subtitle: 'Java Certified Foundations Associate',
      issuer: 'Oracle University · Oracle Corporation',
      date: 'May 15, 2026',
      credentialId: '103460723JAVA8OJA',
      holder: 'JAISREE B G',
    },
  ],
  contact: {
    email: 'jaisreehari1234@gmail.com',
    emailPlaceholder: false,
    phone: '79047-40547',
    github: {
      label: 'GitHub',
      href: 'https://github.com/Jaisree146',
      handle: 'github.com/Jaisree146',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jaisree',
      handle: 'linkedin.com/in/jaisree',
      isPlaceholder: true,
    },
    leetcode: {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Jaisree_krish/',
      handle: 'leetcode.com/u/Jaisree_krish',
      isPlaceholder: false,
    },
    resume: {
      label: 'Download Resume',
      href: '#contact-resume-placeholder',
      filename: 'Jaisree_BG_Resume.pdf',
      isPlaceholder: true,
    },
    availabilityNote:
      'Open to software engineering internships and backend/AI collaborations — comfortable ramping up quickly and ready to learn anything based on the requirement.',
  },
};
