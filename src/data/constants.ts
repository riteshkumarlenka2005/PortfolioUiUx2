import type { NavItem, SkillCategory, Experience } from '@/types';

// Site Metadata
export const SITE_CONFIG = {
    name: 'RKL',
    title: 'RKL | Software Engineer',
    description: 'Architecting digital reality through scalable systems and intuitive design.',
    author: 'RKL',
    email: 'contact@rkl.dev',
    location: 'San Francisco, CA',
    timezone: 'UTC-8',
};

// Navigation Items
export const NAV_ITEMS: NavItem[] = [
    { label: 'Home', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'About', href: '#about' },
    { label: 'Resources', href: '#blog' },
    { label: 'Contacts', href: '#contact' },
];

// Glow colors for navbar hover effects
export const GLOW_COLORS: Record<string, string> = {
    Home: 'hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]',
    Projects: 'hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]',
    Gallery: 'hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]',
    About: 'hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)]',
    Resources: 'hover:border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.5)]',
    Contacts: 'hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]',
};

// Skills Categories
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

// Experience Data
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

// Motivational Cards for Carousel
export const MOTIVATIONAL_CARDS = [
    {
        title: 'Focus',
        text: "Success isn't about greatness. It's about consistency. Consistent hard work gains success. Greatness will come.",
    },
    {
        title: 'Discipline',
        text: "Motivation gets you going, but discipline keeps you growing. That's the Law of Consistency.",
    },
    {
        title: 'Resilience',
        text: 'Do not judge me by my success, judge me by how many times I fell down and got back up again.',
    },
    {
        title: 'Growth',
        text: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
    },
];

// Social Links
export const SOCIAL_LINKS = [
    { platform: 'GitHub', url: 'https://github.com/rkl', icon: 'Github' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/rkl', icon: 'Linkedin' },
    { platform: 'Email', url: 'mailto:contact@rkl.dev', icon: 'Mail' },
];
