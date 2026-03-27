import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { FALLBACK_PROJECTS } from '@/data/projects';
import type { Project } from '@/types';

const ProjectDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In production, fetch from Firebase
        const foundProject = FALLBACK_PROJECTS.find((p) => p.id === id);
        setProject(foundProject || null);
        setLoading(false);
    }, [id]);

    if (loading) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-black dark:border-white border-t-transparent rounded-full animate-spin" />
                </div>
            </MainLayout>
        );
    }

    if (!project) {
        return (
            <MainLayout>
                <div className="min-h-screen flex flex-col items-center justify-center">
                    <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
                        Project Not Found
                    </h1>
                    <Link
                        to="/"
                        className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white flex items-center gap-2"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <article className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Back link */}
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8"
                    >
                        <Link
                            to="/#projects"
                            className="text-neutral-500 hover:text-black dark:hover:text-white flex items-center gap-2 text-sm hover-target"
                        >
                            <ArrowLeft size={16} />
                            Back to Projects
                        </Link>
                    </motion.div>

                    {/* Header */}
                    <motion.header
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-10"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
                            {project.title}
                        </h1>
                        <p className="text-xl text-neutral-600 dark:text-neutral-400">
                            {project.problem}
                        </p>
                    </motion.header>

                    {/* Tech Stack */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap gap-2 mb-10"
                    >
                        {project.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-2 text-sm font-medium bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </motion.div>

                    {/* Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mb-12"
                    >
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                            About This Project
                        </h2>
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-lg">
                            {project.description}
                        </p>
                    </motion.div>

                    {/* Features */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mb-12"
                    >
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                            Key Features
                        </h2>
                        <ul className="grid md:grid-cols-2 gap-3">
                            {project.features.map((feature, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-3 text-neutral-600 dark:text-neutral-300"
                                >
                                    <span className="w-2 h-2 mt-2 bg-black dark:bg-white rounded-full flex-shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex gap-4"
                    >
                        <a
                            href={project.links.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg font-medium hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors hover-target"
                        >
                            <Github size={20} />
                            View Source
                        </a>
                        <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors hover-target"
                        >
                            <ExternalLink size={20} />
                            Live Demo
                        </a>
                    </motion.div>
                </div>
            </article>
        </MainLayout>
    );
};

export default ProjectDetails;
