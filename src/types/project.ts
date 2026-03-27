export interface Project {
    id: string;
    title: string;
    problem: string;
    description: string;
    techStack: string[];
    features: string[];
    imageUrl?: string;
    category?: string;
    links: {
        demo: string;
        repo: string;
    };
    featured: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
