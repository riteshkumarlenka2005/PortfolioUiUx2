import type { GalleryItem } from '@/types';

export const FALLBACK_GALLERY: GalleryItem[] = [
    {
        id: '1',
        title: 'System Architecture Diagram',
        description: 'High-level overview of the distributed microservices architecture',
        mediaType: 'image',
        fileUrl: '/placeholder-gallery-1.jpg',
        category: 'Architecture',
        tags: ['system-design', 'microservices'],
    },
    {
        id: '2',
        title: 'Conference Talk Recording',
        description: 'Talk on scaling real-time systems at TechConf 2025',
        mediaType: 'video',
        fileUrl: '/placeholder-video.mp4',
        thumbnailUrl: '/placeholder-video-thumb.jpg',
        category: 'Talks',
        tags: ['conference', 'real-time'],
    },
    {
        id: '3',
        title: 'Technical Whitepaper',
        description: 'Deep dive into event-driven architecture patterns',
        mediaType: 'document',
        fileUrl: '/whitepaper.pdf',
        category: 'Documentation',
        tags: ['whitepaper', 'architecture'],
    },
];
