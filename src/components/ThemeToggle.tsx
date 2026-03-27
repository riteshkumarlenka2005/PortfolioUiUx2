import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Theme } from '@/types';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 cursor-pointer p-1 transition-colors hover-target border border-neutral-300 dark:border-neutral-700 shadow-inner"
            role="button"
            aria-label={`Switch to ${theme === Theme.DARK ? 'light' : 'dark'} mode`}
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    toggleTheme();
                }
            }}
        >
            <motion.div
                layout
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
                className={`
          w-6 h-6 rounded-full shadow-md flex items-center justify-center
          ${theme === Theme.DARK
                        ? 'bg-neutral-700 text-yellow-400 translate-x-8'
                        : 'bg-white text-orange-500 translate-x-0'
                    }
        `}
            >
                <motion.div
                    initial={false}
                    animate={{ rotate: theme === Theme.DARK ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {theme === Theme.DARK ? (
                        <Moon size={14} fill="currentColor" />
                    ) : (
                        <Sun size={14} fill="currentColor" />
                    )}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default ThemeToggle;
