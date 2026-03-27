import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, FileText } from 'lucide-react';
import type { GalleryItem as GalleryItemType } from '@/types';
import { cn } from '@/utils/cn';

interface GalleryItemProps {
    item: GalleryItemType;
    index?: number;
    onClick?: () => void;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ item, index = 0, onClick }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative aspect-square bg-neutral-100 dark:bg-neutral-900 rounded-xl overflow-hidden cursor-pointer hover-target"
            onClick={onClick}
        >
            {/* Loading skeleton */}
            {!isLoaded && item.mediaType === 'image' && (
                <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            )}

            {/* Image/Thumbnail */}
            {item.mediaType === 'image' && (
                <img
                    src={item.fileUrl}
                    alt={item.title}
                    className={cn(
                        'w-full h-full object-cover transition-all duration-500 group-hover:scale-110',
                        !isLoaded && 'opacity-0'
                    )}
                    loading="lazy"
                    onLoad={() => setIsLoaded(true)}
                />
            )}

            {/* Video thumbnail */}
            {item.mediaType === 'video' && (
                <>
                    <img
                        src={item.thumbnailUrl || item.fileUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play size={24} className="text-white ml-1" fill="white" />
                        </div>
                    </div>
                </>
            )}

            {/* Document placeholder */}
            {item.mediaType === 'document' && (
                <div className="w-full h-full flex items-center justify-center bg-neutral-200 dark:bg-neutral-800">
                    <FileText size={48} className="text-neutral-400" />
                </div>
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h4 className="text-white font-medium text-sm">{item.title}</h4>
                    {item.description && (
                        <p className="text-white/70 text-xs mt-1 line-clamp-1">
                            {item.description}
                        </p>
                    )}
                </div>
            </div>

            {/* Category badge */}
            {item.category && (
                <div className="absolute top-3 right-3 px-2 py-1 text-xs font-medium bg-black/50 backdrop-blur-sm text-white rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.category}
                </div>
            )}
        </motion.div>
    );
};

export default GalleryItem;
