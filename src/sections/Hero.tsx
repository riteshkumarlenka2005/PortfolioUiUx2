import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticleBackground from '@/three/ParticleBackground';
import ScrambleText from '@/components/ScrambleText';
import MotivationalCarousel from '@/components/MotivationalCarousel';

const Hero: React.FC = () => {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden"
        >
            {/* 3D Background */}
            <ParticleBackground />

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                {/* Main Grid Layout */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
                    {/* LEFT SIDE - Content */}
                    <div className="w-full lg:w-1/2 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        >
                            <span className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-black dark:text-white uppercase bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-full border border-neutral-200 dark:border-neutral-800">
                                Available for New Opportunities
                            </span>
                        </motion.div>

                        <div className="mb-8">
                            <h1 className="text-5xl md:text-8xl font-bold text-black dark:text-white tracking-tighter leading-[1] mb-2">
                                <ScrambleText text="Architecting" delay={0.2} />
                            </h1>
                            <h1 className="text-5xl md:text-8xl font-bold text-neutral-500 dark:text-neutral-400 tracking-tighter leading-[1]">
                                <ScrambleText text="Digital Reality" delay={0.8} />
                            </h1>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1.4, ease: [0.4, 0, 0.2, 1] }}
                            className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl leading-relaxed"
                        >
                            I am a full-stack engineer obsessed with the{' '}
                            <span className="text-black dark:text-white font-medium">
                                illusion of simplicity
                            </span>{' '}
                            in complex systems. I build high-performance engines that power the
                            web.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1.6, ease: [0.4, 0, 0.2, 1] }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <a
                                href="#projects"
                                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium overflow-hidden hover-target"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    View Projects <ArrowRight size={18} />
                                </span>
                                <div className="absolute inset-0 bg-neutral-800 dark:bg-neutral-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </a>

                            <a
                                href="#"
                                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-black dark:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg font-medium overflow-hidden hover-target"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Download CV <Download size={18} />
                                </span>
                                <div className="absolute inset-0 bg-neutral-100 dark:bg-neutral-900 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </a>
                        </motion.div>
                    </div>

                    {/* RIGHT SIDE - Motivational Carousel */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 1, ease: [0.4, 0, 0.2, 1] }}
                        className="w-full lg:w-1/2 flex justify-center lg:justify-end"
                    >
                        <MotivationalCarousel />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
