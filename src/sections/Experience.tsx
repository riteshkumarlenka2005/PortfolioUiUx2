import React from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import { EXPERIENCE } from '@/data/constants';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
    return (
        <SectionWrapper id="experience" title="Journey" subtitle="Experience">
            <div className="relative max-w-4xl mx-auto">
                {/* Timeline Line */}
                <div className="absolute left-0 md:left-1/2 h-full w-px bg-neutral-200 dark:bg-neutral-800 transform -translate-x-1/2 hidden md:block" />

                <div className="space-y-12">
                    {EXPERIENCE.map((exp, index) => {
                        const isLeft = index % 2 === 0;
                        return (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row gap-8 ${isLeft ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Mobile Line */}
                                <div className="absolute left-4 top-16 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 md:hidden" />

                                {/* Content Side */}
                                <div className="flex-1 md:text-right pl-12 md:pl-0">
                                    <div
                                        className={`p-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm relative z-10 ${!isLeft ? 'md:text-left' : ''
                                            }`}
                                    >
                                        <div
                                            className={`flex flex-col mb-4 ${!isLeft ? 'md:items-start' : 'md:items-end'
                                                }`}
                                        >
                                            <h3 className="text-lg font-bold text-black dark:text-white">
                                                {exp.role}
                                            </h3>
                                            <span className="text-neutral-800 dark:text-neutral-200 font-medium text-sm">
                                                {exp.company}
                                            </span>
                                            <span className="text-neutral-500 text-xs mt-1">
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                                            {exp.description}
                                        </p>
                                        <ul
                                            className={`space-y-1 ${!isLeft ? 'md:text-left' : 'md:text-right'
                                                }`}
                                        >
                                            {exp.achievements.map((ach, i) => (
                                                <li
                                                    key={i}
                                                    className="text-xs text-neutral-500 dark:text-neutral-400"
                                                >
                                                    • {ach}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Center Icon */}
                                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black border-4 border-white dark:border-black z-20 mt-6 md:mt-0">
                                    {exp.type === 'work' && <Briefcase size={14} />}
                                    {exp.type === 'education' && <GraduationCap size={14} />}
                                    {exp.type === 'award' && <Award size={14} />}
                                </div>

                                {/* Spacer Side */}
                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Experience;
