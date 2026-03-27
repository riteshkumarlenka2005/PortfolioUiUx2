import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { FALLBACK_BLOGS } from '@/data/blogs';
import { formatDate } from '@/utils/formatDate';
import { formatReadTime } from '@/utils/calculateReadTime';
import type { BlogPost as BlogPostType } from '@/types';

const BlogPost: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<BlogPostType | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In production, fetch from Firebase
        const foundPost = FALLBACK_BLOGS.find((p) => p.slug === slug);
        setPost(foundPost || null);
        setLoading(false);
    }, [slug]);

    if (loading) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-black dark:border-white border-t-transparent rounded-full animate-spin" />
                </div>
            </MainLayout>
        );
    }

    if (!post) {
        return (
            <MainLayout>
                <div className="min-h-screen flex flex-col items-center justify-center">
                    <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
                        Post Not Found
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
                <div className="max-w-3xl mx-auto px-6">
                    {/* Back link */}
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8"
                    >
                        <Link
                            to="/#blog"
                            className="text-neutral-500 hover:text-black dark:hover:text-white flex items-center gap-2 text-sm hover-target"
                        >
                            <ArrowLeft size={16} />
                            Back to Resources
                        </Link>
                    </motion.div>

                    {/* Header */}
                    <motion.header
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-10"
                    >
                        {/* Tags */}
                        {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 rounded"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-6 text-sm text-neutral-500">
                            <span className="flex items-center gap-1">
                                <Calendar size={14} />
                                {formatDate(post.createdAt)}
                            </span>
                            {post.readTime && (
                                <span className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {formatReadTime(post.readTime)}
                                </span>
                            )}
                        </div>
                    </motion.header>

                    {/* Cover Image */}
                    {post.coverImageUrl && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-10 rounded-2xl overflow-hidden"
                        >
                            <img
                                src={post.coverImageUrl}
                                alt={post.title}
                                className="w-full h-auto"
                            />
                        </motion.div>
                    )}

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="prose prose-lg dark:prose-invert max-w-none"
                    >
                        {/* In production, render markdown content */}
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-lg">
                            {post.content}
                        </p>
                    </motion.div>
                </div>
            </article>
        </MainLayout>
    );
};

export default BlogPost;
