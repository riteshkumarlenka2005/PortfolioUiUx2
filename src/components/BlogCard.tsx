import React from 'react';
import { motion } from 'framer-motion';
import { formatRelativeTime } from '@/utils/formatDate';
import { formatReadTime } from '@/utils/calculateReadTime';
import type { BlogPost } from '@/types';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';

interface BlogCardProps {
    post: BlogPost;
    index?: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, index = 0 }) => {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 hover:shadow-lg"
        >
            <a href={`/blog/${post.slug}`} className="block hover-target">
                {/* Cover Image */}
                {post.coverImageUrl && (
                    <div className="aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                        <img
                            src={post.coverImageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="p-6">
                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {post.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Title */}
                    <h3 className="text-xl font-bold text-black dark:text-white mb-2 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                        {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4 line-clamp-2">
                        {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-500">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                                <Calendar size={12} />
                                {formatRelativeTime(post.createdAt)}
                            </span>
                            {post.readTime && (
                                <span className="flex items-center gap-1">
                                    <Clock size={12} />
                                    {formatReadTime(post.readTime)}
                                </span>
                            )}
                        </div>
                        <ArrowUpRight
                            size={16}
                            className="text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors"
                        />
                    </div>
                </div>
            </a>
        </motion.article>
    );
};

export default BlogCard;
