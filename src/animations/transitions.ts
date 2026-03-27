import type { Transition } from 'framer-motion';

// Smooth default transition
export const smoothTransition: Transition = {
    type: 'tween',
    ease: [0.4, 0, 0.2, 1],
    duration: 0.5,
};

// Spring transition for interactive elements
export const springTransition: Transition = {
    type: 'spring',
    stiffness: 400,
    damping: 30,
};

// Soft spring for subtle movements
export const softSpringTransition: Transition = {
    type: 'spring',
    stiffness: 150,
    damping: 20,
};

// Fast transition for micro-interactions
export const fastTransition: Transition = {
    type: 'tween',
    ease: 'easeOut',
    duration: 0.2,
};

// Slow transition for page elements
export const slowTransition: Transition = {
    type: 'tween',
    ease: [0.4, 0, 0.2, 1],
    duration: 0.8,
};

// Stagger children transition
export const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.3,
        },
    },
};

// Stagger item transition
export const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: smoothTransition,
    },
};
