import React, { useState, useEffect } from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import GalleryItem from '@/components/GalleryItem';
import Modal from '@/components/Modal';
import SkeletonCard from '@/components/SkeletonCard';
import { FALLBACK_GALLERY } from '@/data/gallery';
import type { GalleryItem as GalleryItemType } from '@/types';
import { motion } from 'framer-motion';

const Gallery: React.FC = () => {
    const [items, setItems] = useState<GalleryItemType[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState<GalleryItemType | null>(null);
    const [filter, setFilter] = useState<'all' | 'image' | 'video' | 'document'>('all');

    useEffect(() => {
        // Simulate loading with fallback data
        const loadItems = async () => {
            setLoading(true);
            // In production, this would call getGalleryItems from galleryService
            await new Promise((resolve) => setTimeout(resolve, 500));
            setItems(FALLBACK_GALLERY);
            setLoading(false);
        };
        loadItems();
    }, []);

    const filteredItems = filter === 'all'
        ? items
        : items.filter((item) => item.mediaType === filter);

    const filters = [
        { key: 'all', label: 'All' },
        { key: 'image', label: 'Images' },
        { key: 'video', label: 'Videos' },
        { key: 'document', label: 'Documents' },
    ] as const;

    return (
        <SectionWrapper id="gallery" title="Gallery" subtitle="Showcase">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-10">
                {filters.map((f) => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover-target ${filter === f.key
                                ? 'bg-black dark:bg-white text-white dark:text-black'
                                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                            }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Gallery Grid */}
            {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[...Array(8)].map((_, i) => (
                        <SkeletonCard key={i} variant="gallery" />
                    ))}
                </div>
            ) : filteredItems.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                >
                    <p className="text-neutral-500 dark:text-neutral-400">
                        No items found in this category.
                    </p>
                </motion.div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredItems.map((item, index) => (
                        <GalleryItem
                            key={item.id}
                            item={item}
                            index={index}
                            onClick={() => setSelectedItem(item)}
                        />
                    ))}
                </div>
            )}

            {/* Modal for full view */}
            <Modal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                size="xl"
            >
                {selectedItem && (
                    <div className="p-4">
                        {selectedItem.mediaType === 'image' && (
                            <img
                                src={selectedItem.fileUrl}
                                alt={selectedItem.title}
                                className="w-full h-auto rounded-lg"
                            />
                        )}
                        {selectedItem.mediaType === 'video' && (
                            <video
                                src={selectedItem.fileUrl}
                                controls
                                className="w-full h-auto rounded-lg"
                            />
                        )}
                        {selectedItem.mediaType === 'document' && (
                            <div className="text-center py-10">
                                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                                    {selectedItem.title}
                                </p>
                                <a
                                    href={selectedItem.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium hover-target"
                                >
                                    Download Document
                                </a>
                            </div>
                        )}
                        {selectedItem.description && (
                            <p className="mt-4 text-neutral-600 dark:text-neutral-400">
                                {selectedItem.description}
                            </p>
                        )}
                    </div>
                )}
            </Modal>
        </SectionWrapper>
    );
};

export default Gallery;
