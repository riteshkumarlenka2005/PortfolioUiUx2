import {
    collection,
    getDocs,
    getDoc,
    doc,
    query,
    where,
    orderBy,
    limit,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { FALLBACK_PROJECTS } from '@/data/projects';
import type { Project } from '@/types';

const COLLECTION_NAME = 'projects';

/**
 * Get all projects
 */
export async function getProjects(): Promise<Project[]> {
    if (!isFirebaseConfigured() || !db) {
        console.log('Firebase not configured, using fallback projects');
        return FALLBACK_PROJECTS;
    }

    try {
        const projectsRef = collection(db, COLLECTION_NAME);
        const q = query(projectsRef, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_PROJECTS;
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Project[];
    } catch (error) {
        console.error('Error fetching projects:', error);
        return FALLBACK_PROJECTS;
    }
}

/**
 * Get featured projects only
 */
export async function getFeaturedProjects(): Promise<Project[]> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_PROJECTS.filter((p) => p.featured);
    }

    try {
        const projectsRef = collection(db, COLLECTION_NAME);
        const q = query(
            projectsRef,
            where('featured', '==', true),
            orderBy('createdAt', 'desc'),
            limit(6)
        );
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            return FALLBACK_PROJECTS.filter((p) => p.featured);
        }

        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Project[];
    } catch (error) {
        console.error('Error fetching featured projects:', error);
        return FALLBACK_PROJECTS.filter((p) => p.featured);
    }
}

/**
 * Get a single project by ID
 */
export async function getProjectById(id: string): Promise<Project | null> {
    if (!isFirebaseConfigured() || !db) {
        return FALLBACK_PROJECTS.find((p) => p.id === id) || null;
    }

    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return FALLBACK_PROJECTS.find((p) => p.id === id) || null;
        }

        return { id: docSnap.id, ...docSnap.data() } as Project;
    } catch (error) {
        console.error('Error fetching project:', error);
        return FALLBACK_PROJECTS.find((p) => p.id === id) || null;
    }
}
