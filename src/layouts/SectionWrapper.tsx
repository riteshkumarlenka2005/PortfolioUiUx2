import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface SectionWrapperProps {
    id: string;
    title?: string;
    subtitle?: string;
    children: ReactNode;
    className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
    id,
    title,
    subtitle,
    children,
    className = '',
}) => {
    return (
        <section id={id} className={cn('py-24 md:py-32 relative', className)}>
            <div className="max-w-7xl mx-auto px-6">
                {(title || subtitle) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        className="mb-16 md:mb-24"
                    >
                        {title && (
                            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <div className="w-20 h-1 bg-black dark:bg-white rounded-full" />
                        )}
                    </motion.div>
                )}
                {children}
            </div>
        </section>
    );
};

export default SectionWrapper;
