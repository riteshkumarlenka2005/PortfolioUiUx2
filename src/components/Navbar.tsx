import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS, GLOW_COLORS } from '@/data/constants';
import { useTheme } from '@/hooks/useTheme';
import { useScroll } from '@/hooks/useScroll';
import { cn } from '@/utils/cn';
import ThemeToggle from './ThemeToggle';

const Navbar: React.FC = () => {
    useTheme();
    const { y: scrollY } = useScroll();
    const [isOpen, setIsOpen] = useState(false);
    const scrolled = scrollY > 20;

    // Close mobile menu on resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Hexagon Logo Component
    const HexagonLogo = () => (
        <div className="relative w-14 h-14 flex items-center justify-center group cursor-pointer hover-target">
            <div
                className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-colors duration-500"
                style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
            />

            <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full stroke-neutral-800 dark:stroke-neutral-200 fill-none stroke-[3] transition-colors duration-300"
                style={{ filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.1))' }}
            >
                <path d="M 25 2 L 75 2 L 98 50 L 75 98 L 25 98 L 2 50 Z" />
            </svg>

            <span className="relative z-10 font-bold text-xl tracking-wider font-mono text-neutral-900 dark:text-cyan-50 transition-colors">
                RKL
            </span>

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-neutral-800 dark:bg-neutral-200 transition-colors" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-neutral-800 dark:bg-neutral-200 transition-colors" />
        </div>
    );

    return (
        <nav
            className={cn(
                'fixed top-0 w-full z-50 transition-all duration-300',
                scrolled
                    ? 'bg-neutral-100/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md shadow-lg border-b border-neutral-200 dark:border-white/5 py-2'
                    : 'bg-transparent border-transparent py-6'
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* LEFT: Logo Section */}
                <div className="flex-shrink-0">
                    <a href="#hero">
                        <HexagonLogo />
                    </a>
                </div>

                {/* MIDDLE: Navigation Buttons (Desktop) */}
                <div className="hidden md:flex items-center gap-2">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className={cn(
                                'relative px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-300',
                                'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white',
                                'border border-transparent hover-target',
                                GLOW_COLORS[item.label] || 'hover:border-neutral-500'
                            )}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* RIGHT: Theme Toggle & Mobile Menu */}
                <div className="flex items-center gap-6">
                    <ThemeToggle />

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-neutral-900 dark:text-white p-2 hover-target"
                        aria-label="Toggle mobile menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="md:hidden bg-neutral-100 dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-2xl"
                    >
                        <div className="px-6 py-6 flex flex-col gap-2">
                            {NAV_ITEMS.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        'text-lg font-medium py-3 px-4 rounded-lg border border-transparent transition-all duration-300',
                                        'text-neutral-800 dark:text-neutral-200',
                                        GLOW_COLORS[item.label]
                                    )}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
