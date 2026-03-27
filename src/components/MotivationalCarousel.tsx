import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MOTIVATIONAL_CARDS } from '@/data/constants';

const MotivationalCarousel: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const CARDS = MOTIVATIONAL_CARDS;

    // Auto-slide
    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [activeIndex]);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % CARDS.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);
    };

    const getCardStyle = (index: number): 'center' | 'left' | 'right' | 'hidden' => {
        const total = CARDS.length;
        let offset = (index - activeIndex + total) % total;
        if (offset > total / 2) offset -= total;

        if (offset === 0) return 'center';
        if (offset === -1 || offset === total - 1) return 'left';
        if (offset === 1 || offset === -(total - 1)) return 'right';
        return 'hidden';
    };

    const variants: Variants = {
        center: {
            x: '0%',
            scale: 1,
            opacity: 1,
            zIndex: 20,
            filter: 'blur(0px)',
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
        },
        left: {
            x: '-60%',
            scale: 0.85,
            opacity: 0.6,
            zIndex: 10,
            filter: 'blur(2px)',
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
        },
        right: {
            x: '60%',
            scale: 0.85,
            opacity: 0.6,
            zIndex: 10,
            filter: 'blur(2px)',
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
        },
        hidden: {
            x: '0%',
            scale: 0.5,
            opacity: 0,
            zIndex: 0,
            filter: 'blur(10px)',
            transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
        },
    };

    return (
        <div className="relative w-full max-w-[500px] h-[350px] flex items-center justify-center">
            {/* Background Gradient Blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-full blur-3xl transform scale-75" />

            {/* Cards Container */}
            <div className="relative w-full h-full flex items-center justify-center perspective-1000">
                {CARDS.map((card, index) => {
                    const state = getCardStyle(index);
                    return (
                        <motion.div
                            key={index}
                            variants={variants}
                            initial="hidden"
                            animate={state}
                            className="absolute w-[280px] md:w-[320px] bg-white dark:bg-neutral-900 rounded-3xl p-8 shadow-2xl border border-neutral-100 dark:border-neutral-800 flex flex-col items-center justify-center text-center gap-4"
                            style={{
                                boxShadow: state === 'center'
                                    ? '0 20px 50px -12px rgba(0, 0, 0, 0.25)'
                                    : 'none',
                            }}
                        >
                            <h3 className="text-2xl font-bold text-black dark:text-white tracking-tight">
                                {card.title}
                            </h3>
                            <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed font-medium">
                                {card.text}
                            </p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Navigation Controls */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between items-center px-4 pointer-events-none z-30">
                <button
                    onClick={handlePrev}
                    className="pointer-events-auto p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-black dark:text-white transition-colors border border-white/10 hover-target"
                    aria-label="Previous card"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={handleNext}
                    className="pointer-events-auto p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-black dark:text-white transition-colors border border-white/10 hover-target"
                    aria-label="Next card"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Dots indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-30">
                {CARDS.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 hover-target ${index === activeIndex
                                ? 'bg-black dark:bg-white w-6'
                                : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400 dark:hover:bg-neutral-500'
                            }`}
                        aria-label={`Go to card ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default MotivationalCarousel;
