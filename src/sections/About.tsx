import React from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <SectionWrapper id="about" title="About Me" subtitle="Story">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-6 text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed"
                >
                    <p>
                        <strong className="text-black dark:text-white">
                            I solve expensive problems with elegant code.
                        </strong>
                    </p>
                    <p>
                        My journey started with a curiosity for how systems break, which
                        naturally evolved into a passion for building systems that don't.
                        Currently, I specialize in full-stack architecture, focusing on the
                        intersection of scalable backend infrastructure and intuitive
                        frontend experiences.
                    </p>
                    <p>
                        When I'm not deploying production code, I'm likely optimizing my Vim
                        config, reading system design papers, or contributing to open-source
                        tooling that helps other developers move faster.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-black dark:bg-white rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-300 opacity-5 dark:opacity-10" />
                    <div className="relative bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-800">
                        <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                            Current Focus
                        </h3>
                        <ul className="space-y-3">
                            {[
                                'Distributed Systems Architecture',
                                'WebAssembly Performance',
                                'Developer Experience (DX) Tooling',
                            ].map((item, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                                    className="flex items-center gap-3 text-neutral-600 dark:text-neutral-300"
                                >
                                    <div className="w-2 h-2 bg-black dark:bg-white rounded-full" />
                                    {item}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default About;
