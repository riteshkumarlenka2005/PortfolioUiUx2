export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  problem: string; // The one-line problem statement
  description: string;
  techStack: string[];
  features: string[];
  links: {
    demo: string;
    repo: string;
  };
  featured: boolean;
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