import {
    collection,
    getDocs,
    query,
    orderBy,
    where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { FALLBACK_GALLERY } from '@/data/gallery';
import type { GalleryItem, MediaType } from '@/types';

const COLLECTION_NAME = 'gallery';

/**
 * Get all gallery items
 */
export async function getGalleryItems(): Promise<GalleryItem[]> {
    if (!isFirebaseConfigured() || !db) {
        console.log('Firebase not configured, using fallback gallery');
        return FALLBACK_GALLERY;
    }

    try {
        const galleryRef = collection(db, COLLECTION_NAME);
        const q = query(galleryRef, orderBy('order', 'asc'));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_GALLERY;
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as GalleryItem[];
    } catch (error) {
        console.error('Error fetching gallery:', error);
        return FALLBACK_GALLERY;
    }
}

/**
 * Get gallery items by type
 */
export async function getGalleryItemsByType(
    mediaType: MediaType
): Promise<GalleryItem[]> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_GALLERY.filter((item) => item.mediaType === mediaType);
    }

    try {
        const galleryRef = collection(db, COLLECTION_NAME);
        const q = query(
            galleryRef,
            where('mediaType', '==', mediaType),
            orderBy('order', 'asc')
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_GALLERY.filter((item) => item.mediaType === mediaType);
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as GalleryItem[];
    } catch (error) {
        console.error('Error fetching gallery by type:', error);
        return FALLBACK_GALLERY.filter((item) => item.mediaType === mediaType);
    }
}

/**
 * Get gallery items by category
 */
export async function getGalleryItemsByCategory(
    category: string
): Promise<GalleryItem[]> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_GALLERY.filter((item) => item.category === category);
    }

    try {
        const galleryRef = collection(db, COLLECTION_NAME);
        const q = query(
            galleryRef,
            where('category', '==', category),
            orderBy('order', 'asc')
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_GALLERY.filter((item) => item.category === category);
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as GalleryItem[];
    } catch (error) {
        console.error('Error fetching gallery by category:', error);
        return FALLBACK_GALLERY.filter((item) => item.category === category);
    }
}
