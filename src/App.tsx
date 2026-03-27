import React, { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Skills from '@/sections/Skills';
import Projects from '@/sections/Projects';
import Gallery from '@/sections/Gallery';
import Blog from '@/sections/Blog';
import Experience from '@/sections/Experience';
import Contact from '@/sections/Contact';

const App: React.FC = () => {
    // Initialize smooth scroll behavior
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
        return () => {
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return (
        <MainLayout>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Gallery />
            <Blog />
            <Experience />
            <Contact />
        </MainLayout>
    );
};

export default App;
