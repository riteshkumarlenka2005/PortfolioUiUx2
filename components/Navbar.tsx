import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { Theme } from '../types';
import { useTheme } from '../hooks/useTheme';
import { motion, AnimatePresence } from 'framer-motion';

// Color mapping for the specific glow requirements
const GLOW_COLORS: Record<string, string> = {
  Home: 'hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]',
  Projects: 'hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]',
  Gallery: 'hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]',
  About: 'hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)]',
  Resources: 'hover:border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.5)]',
  Contacts: 'hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]',
};

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hexagon Component
  const HexagonLogo = () => (
    <div className="relative w-14 h-14 flex items-center justify-center group cursor-pointer hover-target">
      {/* Glow effect on logo hover */}
      <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-colors duration-500" 
           style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }} />
      
      {/* Hexagon Border SVG */}
      <svg 
        viewBox="0 0 100 100" 
        className="absolute inset-0 w-full h-full stroke-neutral-800 dark:stroke-neutral-200 fill-none stroke-[3] transition-colors duration-300"
        style={{ filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.1))' }}
      >
        <path d="M 25 2 L 75 2 L 98 50 L 75 98 L 25 98 L 2 50 Z" />
      </svg>
      
      {/* Inner Text */}
      <span className="relative z-10 font-bold text-xl tracking-wider font-mono text-neutral-900 dark:text-cyan-50 transition-colors">
        RKL
      </span>
      
      {/* Decorative tech bits */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-neutral-800 dark:bg-neutral-200" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-neutral-800 dark:bg-neutral-200" />
    </div>
  );

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-100/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md shadow-lg border-b border-neutral-200 dark:border-white/5 py-2'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LEFT: Logo Section */}
        <div className="flex-shrink-0">
          <a href="#hero">
            <HexagonLogo />
          </a>
        </div>

        {/* MIDDLE: Navigation Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`
                relative px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-300
                text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white
                border border-transparent
                ${GLOW_COLORS[item.label] || 'hover:border-neutral-500'}
                hover-target
              `}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* RIGHT: Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-6">
          
          {/* Theme Toggle Pill */}
          <div 
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 cursor-pointer p-1 transition-colors hover-target border border-neutral-300 dark:border-neutral-700 shadow-inner"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 700, damping: 30 }}
              className={`
                w-6 h-6 rounded-full shadow-md flex items-center justify-center
                ${theme === Theme.DARK ? 'bg-neutral-700 text-yellow-400 translate-x-8' : 'bg-white text-orange-500 translate-x-0'}
              `}
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === Theme.DARK ? 180 : 0 }}
              >
                 {theme === Theme.DARK ? <Moon size={14} fill="currentColor" /> : <Sun size={14} fill="currentColor" />}
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-900 dark:text-white p-2 hover-target"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-neutral-100 dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    text-lg font-medium py-3 px-4 rounded-lg border border-transparent transition-all duration-300
                    text-neutral-800 dark:text-neutral-200
                    ${GLOW_COLORS[item.label]}
                  `}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;