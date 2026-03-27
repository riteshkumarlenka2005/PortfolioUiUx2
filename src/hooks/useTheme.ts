import { useEffect, useState } from 'react';
import { Theme } from '@/types';

export const useTheme = () => {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== 'undefined') {
            const savedTheme = localStorage.getItem('theme') as Theme;
            if (savedTheme) return savedTheme;
            return window.matchMedia('(prefers-color-scheme: dark)').matches
                ? Theme.DARK
                : Theme.LIGHT;
        }
        return Theme.DARK;
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(Theme.LIGHT, Theme.DARK);
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT));
    };

    const setSpecificTheme = (newTheme: Theme) => {
        setTheme(newTheme);
    };

    return { theme, toggleTheme, setTheme: setSpecificTheme };
};
