import React, { useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const cursorDot = cursorDotRef.current;

        if (!cursor || !cursorDot) return;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Dot follows immediately
            cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
        };

        const handleMouseEnter = () => {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';
        };

        const handleMouseLeave = () => {
            cursor.style.opacity = '0';
            cursorDot.style.opacity = '0';
        };

        // Handle hover states
        const handleHoverStart = () => {
            cursor.classList.add('scale-150');
            cursorDot.classList.add('scale-0');
        };

        const handleHoverEnd = () => {
            cursor.classList.remove('scale-150');
            cursorDot.classList.remove('scale-0');
        };

        // Animation loop for smooth following
        const animate = () => {
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;

            cursorX += dx * 0.15;
            cursorY += dy * 0.15;

            cursor.style.transform = `translate(${cursorX - 16}px, ${cursorY - 16}px)`;

            requestAnimationFrame(animate);
        };

        animate();

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseenter', handleMouseEnter);
        document.addEventListener('mouseleave', handleMouseLeave);

        // Add hover listeners to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .hover-target');
        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', handleHoverStart);
            el.addEventListener('mouseleave', handleHoverEnd);
        });

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseenter', handleMouseEnter);
            document.removeEventListener('mouseleave', handleMouseLeave);
            interactiveElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleHoverStart);
                el.removeEventListener('mouseleave', handleHoverEnd);
            });
        };
    }, []);

    // Don't render on touch devices
    if (typeof window !== 'undefined' && 'ontouchstart' in window) {
        return null;
    }

    return (
        <>
            {/* Main cursor ring */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-black dark:border-white pointer-events-none z-[9999] transition-transform duration-150 ease-out opacity-0 mix-blend-difference"
                style={{ willChange: 'transform' }}
            />
            {/* Cursor dot */}
            <div
                ref={cursorDotRef}
                className="fixed top-0 left-0 w-2 h-2 rounded-full bg-black dark:bg-white pointer-events-none z-[9999] transition-transform duration-75 ease-out opacity-0"
                style={{ willChange: 'transform' }}
            />
        </>
    );
};

export default CustomCursor;
