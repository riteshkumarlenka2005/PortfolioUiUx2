import React, { useRef } from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import { FALLBACK_PROJECTS } from '@/data/projects';
import { Github, ExternalLink } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Project } from '@/types';

// Gradient configurations
const CARD_STYLES = [
    {
        gradient: 'from-orange-400 via-pink-500 to-red-500',
        glowColor: 'bg-orange-500',
        shadow: 'hover:shadow-[0_0_30px_-5px_rgba(249,115,22,0.4)]',
    },
    {
        gradient: 'from-blue-400 via-cyan-400 to-white',
        glowColor: 'bg-cyan-400',
        shadow: 'hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.4)]',
    },
    {
        gradient: 'from-violet-600 via-purple-500 to-indigo-500',
        glowColor: 'bg-violet-500',
        shadow: 'hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.4)]',
    },
];

interface ProjectCardProps {
    project: Project;
    index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    const ref = useRef<HTMLDivElement>(null);
    const style = CARD_STYLES[index % CARD_STYLES.length];

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ['5deg', '-5deg']);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ['-5deg', '5deg']);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;
        x.set(mouseXFromCenter / width);
        y.set(mouseYFromCenter / height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative h-full perspective-1000"
        >
            {/* Gradient Border Container */}
            <div
                className={`relative h-full rounded-3xl p-[2px] bg-gradient-to-br ${style.gradient} transition-all duration-300 ${style.shadow}`}
                style={{ transform: 'translateZ(20px)' }}
            >
                {/* Card Content */}
                <div className="h-full w-full bg-white dark:bg-[#0a0a0a] rounded-[22px] p-8 flex flex-col relative overflow-hidden">
                    {/* Subtle Ambient Glow */}
                    <div
                        className={`absolute -top-12 -left-12 w-40 h-40 ${style.glowColor} opacity-10 blur-[60px] pointer-events-none group-hover:opacity-20 transition-opacity duration-500`}
                    />

                    <div className="relative z-10 mb-6">
                        <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
                            {project.title}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neutral-600 to-neutral-400 dark:from-neutral-400 dark:to-neutral-600 mb-4">
                            {project.problem}
                        </p>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                            {project.description}
                        </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="relative z-10 flex flex-wrap gap-2 mb-8 mt-auto">
                        {project.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="relative z-10 pt-6 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                        <div className="flex gap-4">
                            <a
                                href={project.links.repo}
                                className="text-neutral-400 hover:text-black dark:hover:text-white transition-colors hover-target"
                                aria-label="GitHub Repo"
                            >
                                <Github size={20} />
                            </a>
                            <a
                                href={project.links.demo}
                                className="text-neutral-400 hover:text-black dark:hover:text-white transition-colors hover-target"
                                aria-label="Live Demo"
                            >
                                <ExternalLink size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3D Depth Shadow */}
            <div
                className={`absolute inset-4 bg-gradient-to-br ${style.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}
                style={{ transform: 'translateZ(-30px)' }}
            />
        </motion.div>
    );
};

const Projects: React.FC = () => {
    return (
        <SectionWrapper id="projects" title="Featured Work" subtitle="Projects">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
                {FALLBACK_PROJECTS.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Projects;
