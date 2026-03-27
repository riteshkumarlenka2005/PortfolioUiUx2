import { useEffect, useRef, useState, RefObject } from 'react';

interface UseIntersectionOptions {
    threshold?: number | number[];
    root?: Element | null;
    rootMargin?: string;
    freezeOnceVisible?: boolean;
}

interface IntersectionResult {
    ref: RefObject<HTMLElement>;
    isIntersecting: boolean;
    entry: IntersectionObserverEntry | null;
}

export const useIntersection = (
    options: UseIntersectionOptions = {}
): IntersectionResult => {
    const {
        threshold = 0,
        root = null,
        rootMargin = '0px',
        freezeOnceVisible = false,
    } = options;

    const ref = useRef<HTMLElement>(null);
    const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
    const frozen = entry?.isIntersecting && freezeOnceVisible;

    useEffect(() => {
        const node = ref.current;
        if (!node || frozen) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setEntry(entry);
            },
            { threshold, root, rootMargin }
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [threshold, root, rootMargin, frozen]);

    return {
        ref,
        isIntersecting: entry?.isIntersecting ?? false,
        entry,
    };
};
