/**
 * Calculate the estimated read time for a given text
 * Based on average reading speed of 200 words per minute
 */
export function calculateReadTime(text: string, wordsPerMinute = 200): number {
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return Math.max(1, minutes);
}

/**
 * Format read time as a human-readable string
 */
export function formatReadTime(minutes: number): string {
    if (minutes < 1) return 'Less than 1 min read';
    if (minutes === 1) return '1 min read';
    return `${minutes} min read`;
}
