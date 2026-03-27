export type MediaType = 'image' | 'video' | 'document';

export interface GalleryItem {
    id: string;
    title: string;
    description?: string;
    mediaType: MediaType;
    fileUrl: string;
    thumbnailUrl?: string;
    category?: string;
    tags?: string[];
    createdAt?: Date;
    order?: number;
}
