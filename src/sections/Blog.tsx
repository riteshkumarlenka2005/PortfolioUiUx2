import React, { useState, useEffect } from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import BlogCard from '@/components/BlogCard';
import SkeletonCard from '@/components/SkeletonCard';
import { FALLBACK_BLOGS } from '@/data/blogs';
import type { BlogPost } from '@/types';
import { motion } from 'framer-motion';

const Blog: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading with fallback data
        const loadPosts = async () => {
            setLoading(true);
            // In production, this would call getBlogPosts from blogService
            await new Promise((resolve) => setTimeout(resolve, 500));
            setPosts(FALLBACK_BLOGS);
            setLoading(false);
        };
        loadPosts();
    }, []);

    return (
        <SectionWrapper id="blog" title="Resources & Insights" subtitle="Blog">
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...Array(3)].map((_, i) => (
                        <SkeletonCard key={i} variant="blog" />
                    ))}
                </div>
            ) : posts.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                >
                    <p className="text-neutral-500 dark:text-neutral-400">
                        No blog posts yet. Check back soon!
                    </p>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <BlogCard key={post.id} post={post} index={index} />
                    ))}
                </div>
            )}

            {/* View All Link */}
            {posts.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <a
                        href="/blog"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors hover-target"
                    >
                        View All Articles
                    </a>
                </motion.div>
            )}
        </SectionWrapper>
    );
};

export default Blog;
