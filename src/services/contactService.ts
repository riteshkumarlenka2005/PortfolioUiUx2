import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import type { ContactFormData } from '@/types';

const COLLECTION_NAME = 'contacts';

interface SubmitResult {
    success: boolean;
    message: string;
    id?: string;
}

/**
 * Submit a contact form
 */
export async function submitContactForm(
    data: ContactFormData
): Promise<SubmitResult> {
    if (!isFirebaseConfigured() || !db) {
        // Simulate success for demo purposes when Firebase is not configured
        console.log('Firebase not configured, simulating contact submission:', data);
        return {
            success: true,
            message: 'Message received! (Demo mode - Firebase not configured)',
            id: 'demo-' + Date.now(),
        };
    }

    try {
        const contactsRef = collection(db, COLLECTION_NAME);
        const docRef = await addDoc(contactsRef, {
            ...data,
            createdAt: serverTimestamp(),
            read: false,
            responded: false,
        });

        return {
            success: true,
            message: 'Thank you! Your message has been sent successfully.',
            id: docRef.id,
        };
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return {
            success: false,
            message: 'Failed to send message. Please try again later.',
        };
    }
}
