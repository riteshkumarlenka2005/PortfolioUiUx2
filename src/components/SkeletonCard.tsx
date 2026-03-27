import React from 'react';
import { cn } from '@/utils/cn';

interface SkeletonCardProps {
    className?: string;
    variant?: 'default' | 'project' | 'blog' | 'gallery';
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({
    className,
    variant = 'default',
}) => {
    const baseStyles = 'animate-pulse bg-neutral-100 dark:bg-neutral-900 rounded-2xl overflow-hidden';

    if (variant === 'project') {
        return (
            <div className={cn(baseStyles, 'p-[2px]', className)}>
                <div className="h-full w-full bg-white dark:bg-[#0a0a0a] rounded-[22px] p-8 flex flex-col">
                    {/* Title skeleton */}
                    <div className="h-7 w-3/4 bg-neutral-200 dark:bg-neutral-800 rounded mb-3" />
                    {/* Problem skeleton */}
                    <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded mb-4" />
                    {/* Description skeleton */}
                    <div className="space-y-2 mb-6">
                        <div className="h-3 w-full bg-neutral-200 dark:bg-neutral-800 rounded" />
                        <div className="h-3 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
                    </div>
                    {/* Tech stack skeleton */}
                    <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-6 w-16 bg-neutral-200 dark:bg-neutral-800 rounded-full" />
                        ))}
                    </div>
                    {/* Footer skeleton */}
                    <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800 flex gap-4">
                        <div className="w-5 h-5 bg-neutral-200 dark:bg-neutral-800 rounded" />
                        <div className="w-5 h-5 bg-neutral-200 dark:bg-neutral-800 rounded" />
                    </div>
                </div>
            </div>
        );
    }

    if (variant === 'blog') {
        return (
            <div className={cn(baseStyles, 'p-6', className)}>
                {/* Image skeleton */}
                <div className="h-48 w-full bg-neutral-200 dark:bg-neutral-800 rounded-lg mb-4" />
                {/* Title skeleton */}
                <div className="h-6 w-3/4 bg-neutral-200 dark:bg-neutral-800 rounded mb-3" />
                {/* Excerpt skeleton */}
                <div className="space-y-2 mb-4">
                    <div className="h-3 w-full bg-neutral-200 dark:bg-neutral-800 rounded" />
                    <div className="h-3 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
                </div>
                {/* Meta skeleton */}
                <div className="flex justify-between">
                    <div className="h-4 w-24 bg-neutral-200 dark:bg-neutral-800 rounded" />
                    <div className="h-4 w-16 bg-neutral-200 dark:bg-neutral-800 rounded" />
                </div>
            </div>
        );
    }

    if (variant === 'gallery') {
        return (
            <div className={cn(baseStyles, 'aspect-square', className)}>
                <div className="h-full w-full bg-neutral-200 dark:bg-neutral-800" />
            </div>
        );
    }

    // Default variant
    return (
        <div className={cn(baseStyles, 'p-6', className)}>
            <div className="h-6 w-3/4 bg-neutral-200 dark:bg-neutral-800 rounded mb-4" />
            <div className="space-y-2">
                <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded" />
                <div className="h-4 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
                <div className="h-4 w-4/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
            </div>
        </div>
    );
};

export default SkeletonCard;
