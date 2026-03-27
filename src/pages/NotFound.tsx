import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';

const NotFound: React.FC = () => {
    return (
        <MainLayout>
            <div className="min-h-screen flex items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-md"
                >
                    <h1 className="text-[150px] font-bold text-neutral-100 dark:text-neutral-900 leading-none mb-4">
                        404
                    </h1>
                    <h2 className="text-3xl font-bold text-black dark:text-white mb-4 -mt-20 relative z-10">
                        Page Not Found
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-8">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => window.history.back()}
                            className="flex items-center gap-2 px-6 py-3 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border border-neutral-200 dark:border-neutral-800 rounded-lg transition-colors hover-target"
                        >
                            <ArrowLeft size={18} />
                            Go Back
                        </button>
                        <Link
                            to="/"
                            className="flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors hover-target"
                        >
                            <Home size={18} />
                            Home
                        </Link>
                    </div>
                </motion.div>
            </div>
        </MainLayout>
    );
};

export default NotFound;
