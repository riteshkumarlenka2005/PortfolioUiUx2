export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImageUrl?: string;
    author: string;
    tags?: string[];
    readTime?: number;
    published: boolean;
    createdAt: Date;
    updatedAt?: Date;
}

export interface BlogCategory {
    id: string;
    name: string;
    slug: string;
    description?: string;
}
