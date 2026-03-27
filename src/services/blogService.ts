import {
    collection,
    getDocs,
    query,
    where,
    orderBy,
    limit,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { FALLBACK_BLOGS } from '@/data/blogs';
import type { BlogPost } from '@/types';

const COLLECTION_NAME = 'blogs';

/**
 * Get all published blog posts
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
    if (!isFirebaseConfigured() || !db) {
        console.log('Firebase not configured, using fallback blogs');
        return FALLBACK_BLOGS;
    }

    try {
        const blogsRef = collection(db, COLLECTION_NAME);
        const q = query(
            blogsRef,
            where('published', '==', true),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_BLOGS;
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as BlogPost[];
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return FALLBACK_BLOGS;
    }
}

/**
 * Get recent blog posts
 */
export async function getRecentPosts(count = 3): Promise<BlogPost[]> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_BLOGS.slice(0, count);
    }

    try {
        const blogsRef = collection(db, COLLECTION_NAME);
        const q = query(
            blogsRef,
            where('published', '==', true),
            orderBy('createdAt', 'desc'),
            limit(count)
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_BLOGS.slice(0, count);
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as BlogPost[];
    } catch (error) {
        console.error('Error fetching recent blogs:', error);
        return FALLBACK_BLOGS.slice(0, count);
    }
}

/**
 * Get a single blog post by slug
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_BLOGS.find((p) => p.slug === slug) || null;
    }

    try {
        const blogsRef = collection(db, COLLECTION_NAME);
        const q = query(blogsRef, where('slug', '==', slug), limit(1));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_BLOGS.find((p) => p.slug === slug) || null;
        }

        const doc = snapshot.docs[0];
        return {
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
        } as BlogPost;
    } catch (error) {
        console.error('Error fetching blog post:', error);
        return FALLBACK_BLOGS.find((p) => p.slug === slug) || null;
    }
}

/**
 * Get blog posts by tag
 */
export async function getBlogPostsByTag(tag: string): Promise<BlogPost[]> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_BLOGS.filter((p) => p.tags?.includes(tag));
    }

    try {
        const blogsRef = collection(db, COLLECTION_NAME);
        const q = query(
            blogsRef,
            where('published', '==', true),
            where('tags', 'array-contains', tag),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_BLOGS.filter((p) => p.tags?.includes(tag));
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
        })) as BlogPost[];
    } catch (error) {
        console.error('Error fetching blogs by tag:', error);
        return FALLBACK_BLOGS.filter((p) => p.tags?.includes(tag));
    }
}
