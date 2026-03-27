import { Experience, NavItem, Project, SkillCategory } from './types';

// Updated to match the requested Navbar layout strictly
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#projects' }, // Fallback to projects for now
  { label: 'About', href: '#about' },
  { label: 'Resources', href: '#skills' }, // Fallback to skills
  { label: 'Contacts', href: '#contact' },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit'],
    icon: 'Layout',
  },
  {
    title: 'Backend & Systems',
    skills: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    icon: 'Server',
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS (Lambda, S3)', 'Terraform', 'CI/CD Pipelines', 'Kubernetes'],
    icon: 'Cloud',
  },
  {
    title: 'Core Concepts',
    skills: ['System Design', 'Algorithms', 'Microservices', 'Event-Driven Architecture'],
    icon: 'Cpu',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nebula Stream',
    problem: 'Real-time data visualization suffers from latency in high-throughput enterprise environments.',
    description: 'A high-performance WebSocket orchestration layer capable of handling 50k+ concurrent connections with sub-100ms latency.',
    techStack: ['Go', 'React', 'WebSockets', 'Redis', 'D3.js'],
    features: [
      'Custom binary protocol for reduced payload size',
      'Horizontal auto-scaling via Kubernetes',
      'Real-time heatmap analytics',
    ],
    links: {
      demo: '#',
      repo: '#',
    },
    featured: true,
  },
  {
    id: '2',
    title: 'DevSync CLI',
    problem: 'Developer onboarding and environment synchronization take too long in distributed teams.',
    description: 'An open-source CLI tool that standardizes development environments across Mac, Linux, and Windows using container orchestration.',
    techStack: ['Rust', 'Docker API', 'TypeScript'],
    features: [
      'One-command environment setup',
      'Encrypted secrets management',
      'Cross-platform compatibility',
    ],
    links: {
      demo: '#',
      repo: '#',
    },
    featured: true,
  },
  {
    id: '3',
    title: 'EcoChain Supply',
    problem: 'Supply chain transparency is often compromised by mutable legacy databases.',
    description: 'A decentralized ledger for tracking sustainable materials in fashion supply chains, increasing audit efficiency by 40%.',
    techStack: ['Solidity', 'Next.js', 'PostgreSQL', 'Prisma'],
    features: [
      'Immutable transaction logs',
      'QR code product passport generation',
      'Role-based access control for auditors',
    ],
    links: {
      demo: '#',
      repo: '#',
    },
    featured: false,
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    role: 'Senior Product Engineer',
    company: 'TechFlow Solutions',
    duration: '2022 - Present',
    description: 'Leading the core platform team in modernizing legacy monoliths into scalable microservices.',
    achievements: [
      'Reduced API latency by 60% through aggressive caching strategies.',
      'Mentored 3 junior developers to promotion level.',
      'Architected the new authentication gateway serving 1M+ users.',
    ],
    type: 'work',
  },
  {
    id: '2',
    role: 'Software Engineer Intern',
    company: 'Innovate AI',
    duration: 'Summer 2021',
    description: 'Worked on the data ingestion pipeline for large language model training sets.',
    achievements: [
      'Optimized Python ETL scripts achieving a 2x speedup.',
      'Implemented automated data validation testing.',
    ],
    type: 'work',
  },
  {
    id: '3',
    role: 'BS Computer Science',
    company: 'University of Technology',
    duration: '2018 - 2022',
    description: 'Graduated Summa Cum Laude (GPA 3.98/4.0).',
    achievements: [
      'President of the Algorithms Club.',
      'Winner, National Hackathon 2021.',
    ],
    type: 'education',
  },
];