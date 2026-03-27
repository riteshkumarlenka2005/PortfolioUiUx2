// Re-export all types
export * from './project';
export * from './gallery';
export * from './blog';
export * from './contact';

// Common types
export enum Theme {
    LIGHT = 'light',
    DARK = 'dark',
}

export interface NavItem {
    label: string;
    href: string;
    icon?: string;
}

export interface SkillCategory {
    title: string;
    skills: string[];
    icon: string;
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
    achievements: string[];
    type: 'work' | 'education' | 'award';
}

export interface SocialLink {
    platform: string;
    url: string;
    icon: string;
}
