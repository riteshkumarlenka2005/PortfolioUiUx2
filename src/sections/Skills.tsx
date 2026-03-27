import React from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import { SKILLS } from '@/data/constants';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
    // Flatten skills for the marquee
    const allSkills = SKILLS.flatMap((cat) => cat.skills);
    // Duplicate for infinite loop
    const marqueeSkills = [...allSkills, ...allSkills, ...allSkills];

    return (
        <SectionWrapper
            id="skills"
            title="Technical Arsenal"
            subtitle="Skills"
            className="overflow-hidden"
        >
            {/* Category Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                {SKILLS.map((category, index) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                        <h3 className="text-lg font-bold text-black dark:text-white mb-4">
                            {category.title}
                        </h3>
                        <ul className="space-y-2">
                            {category.skills.map((skill) => (
                                <li
                                    key={skill}
                                    className="text-sm text-neutral-600 dark:text-neutral-400"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            {/* Infinite Marquee */}
            <div className="w-full relative">
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-black to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-black to-transparent z-10" />

                <div className="flex overflow-hidden py-10">
                    <div className="flex animate-scroll gap-12 whitespace-nowrap">
                        {marqueeSkills.map((skill, i) => (
                            <span
                                key={i}
                                className="text-4xl md:text-6xl font-bold stroke-text opacity-30 hover:opacity-100 transition-opacity duration-300 cursor-default text-transparent"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Skills;
