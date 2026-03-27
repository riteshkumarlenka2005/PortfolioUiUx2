import type { Project } from '@/types';

export const FALLBACK_PROJECTS: Project[] = [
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
        category: 'Backend',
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
        category: 'DevTools',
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
        category: 'Blockchain',
    },
];
