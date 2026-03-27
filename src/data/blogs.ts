import type { BlogPost } from '@/types';

export const FALLBACK_BLOGS: BlogPost[] = [
    {
        id: '1',
        title: 'Building Scalable Real-Time Systems',
        slug: 'building-scalable-real-time-systems',
        excerpt: 'Learn the architectural patterns and best practices for building systems that handle millions of concurrent connections.',
        content: `
# Building Scalable Real-Time Systems

Real-time systems require careful consideration of latency, throughput, and fault tolerance...

## Key Principles

1. **Event-Driven Architecture**
2. **Horizontal Scaling**
3. **Connection Pooling**

Stay tuned for more content!
    `,
        author: 'RKL',
        tags: ['architecture', 'real-time', 'scaling'],
        readTime: 8,
        published: true,
        createdAt: new Date('2025-12-15'),
    },
    {
        id: '2',
        title: 'The Art of Clean Code',
        slug: 'the-art-of-clean-code',
        excerpt: 'Practical tips for writing maintainable, readable, and testable code that your future self will thank you for.',
        content: `
# The Art of Clean Code

Writing clean code is not just about making things work—it's about making things understandable...

## Core Principles

1. **Single Responsibility**
2. **Meaningful Names**
3. **Small Functions**

More insights coming soon!
    `,
        author: 'RKL',
        tags: ['clean-code', 'best-practices', 'software-engineering'],
        readTime: 6,
        published: true,
        createdAt: new Date('2025-11-20'),
    },
    {
        id: '3',
        title: 'TypeScript Tips for React Developers',
        slug: 'typescript-tips-for-react-developers',
        excerpt: 'Level up your React development with these advanced TypeScript patterns and techniques.',
        content: `
# TypeScript Tips for React Developers

TypeScript brings type safety to React, but there's so much more you can do...

## Advanced Patterns

1. **Discriminated Unions**
2. **Generic Components**
3. **Type Guards**

Check back for the full article!
    `,
        author: 'RKL',
        tags: ['typescript', 'react', 'frontend'],
        readTime: 10,
        published: true,
        createdAt: new Date('2025-10-05'),
    },
];
