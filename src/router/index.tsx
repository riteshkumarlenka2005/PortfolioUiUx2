import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from '@/App';
import BlogPost from '@/pages/BlogPost';
import ProjectDetails from '@/pages/ProjectDetails';
import NotFound from '@/pages/NotFound';

const Router: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/project/:id" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
};

export default Router;
