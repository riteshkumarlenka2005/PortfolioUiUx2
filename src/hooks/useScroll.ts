import { useState, useEffect } from 'react';

interface ScrollPosition {
    x: number;
    y: number;
    direction: 'up' | 'down' | null;
    isAtTop: boolean;
    isAtBottom: boolean;
}

export const useScroll = (threshold = 0): ScrollPosition => {
    const [scrollPosition, setScrollPosition] = useState<ScrollPosition>({
        x: 0,
        y: 0,
        direction: null,
        isAtTop: true,
        isAtBottom: false,
    });

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const direction = currentScrollY > lastScrollY ? 'down' : 'up';
            const isAtTop = currentScrollY <= threshold;
            const isAtBottom =
                window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 10;

            setScrollPosition({
                x: window.scrollX,
                y: currentScrollY,
                direction,
                isAtTop,
                isAtBottom,
            });

            lastScrollY = currentScrollY;
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, [threshold]);

    return scrollPosition;
};
