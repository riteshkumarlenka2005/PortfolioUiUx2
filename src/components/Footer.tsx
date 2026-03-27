import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/constants';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black pt-20 pb-10 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
                    {/* Column 1: Brand Identity */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="flex items-center gap-2">
                            {/* Hexagon Icon (Small Version) */}
                            <div className="relative w-8 h-8 flex items-center justify-center">
                                <svg
                                    viewBox="0 0 100 100"
                                    className="absolute inset-0 w-full h-full stroke-neutral-900 dark:stroke-white fill-none stroke-[6]"
                                >
                                    <path d="M 25 2 L 75 2 L 98 50 L 75 98 L 25 98 L 2 50 Z" />
                                </svg>
                                <span className="text-[10px] font-bold font-mono text-neutral-900 dark:text-white">
                                    RKL
                                </span>
                            </div>
                            <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                                {SITE_CONFIG.name}
                            </span>
                        </div>

                        <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed max-w-sm">
                            {SITE_CONFIG.description}
                        </p>
                    </div>

                    {/* Column 2: Quick Navigation */}
                    <div>
                        <h4 className="font-bold text-neutral-900 dark:text-white mb-6 text-sm uppercase tracking-wider">
                            Explore
                        </h4>
                        <ul className="space-y-3">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-2 group w-fit"
                                    >
                                        {item.label}
                                        <ArrowUpRight
                                            size={12}
                                            className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-neutral-400"
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Connect */}
                    <div>
                        <h4 className="font-bold text-neutral-900 dark:text-white mb-6 text-sm uppercase tracking-wider">
                            Connect
                        </h4>
                        <div className="flex gap-4 mb-6">
                            <a
                                href={`mailto:${SITE_CONFIG.email}`}
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 hover:scale-110"
                                aria-label="Email"
                            >
                                <Mail size={16} />
                            </a>
                            <a
                                href="https://github.com/rkl"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 hover:scale-110"
                                aria-label="GitHub"
                            >
                                <Github size={16} />
                            </a>
                            <a
                                href="https://linkedin.com/in/rkl"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 hover:scale-110"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={16} />
                            </a>
                        </div>
                        <div className="text-xs text-neutral-400">
                            <p>Based in {SITE_CONFIG.location}</p>
                            <p>{SITE_CONFIG.timezone} • Local Time</p>
                        </div>
                    </div>
                </div>

                {/* Separator */}
                <div className="h-px bg-gradient-to-r from-transparent via-neutral-200 dark:via-neutral-800 to-transparent mb-8" />

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500 dark:text-neutral-500">
                    <p>© {currentYear} {SITE_CONFIG.name}. All rights reserved.</p>
                    <div className="flex gap-6">
                        <span className="cursor-pointer hover:text-black dark:hover:text-white transition-colors">
                            Privacy Policy
                        </span>
                        <span className="cursor-pointer hover:text-black dark:hover:text-white transition-colors">
                            Terms of Service
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
