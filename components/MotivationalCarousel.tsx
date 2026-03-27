import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CARDS = [
  {
    title: 'Focus',
    text: "Success isn't about greatness. It's about consistency. Consistent hard work gains success. Greatness will come."
  },
  {
    title: 'Discipline',
    text: "Motivation gets you going, but discipline keeps you growing. That’s the Law of Consistency."
  },
  {
    title: 'Resilience',
    text: "Do not judge me by my success, judge me by how many times I fell down and got back up again."
  },
  {
    title: 'Growth',
    text: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle."
  }
];

const MotivationalCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CARDS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);
  };

  const getCardStyle = (index: number) => {
    const total = CARDS.length;
    let offset = (index - activeIndex + total) % total;
    if (offset > total / 2) offset -= total;
    
    // 0 is center, -1 is left, 1 is right
    if (offset === 0) return 'center';
    if (offset === -1 || (offset === total - 1)) return 'left';
    if (offset === 1 || (offset === -(total - 1))) return 'right';
    return 'hidden';
  };

  const variants: Variants = {
    center: {
      x: '0%',
      scale: 1,
      opacity: 1,
      zIndex: 20,
      filter: 'blur(0px)',
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    left: {
      x: '-60%',
      scale: 0.85,
      opacity: 0.6,
      zIndex: 10,
      filter: 'blur(2px)',
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    right: {
      x: '60%',
      scale: 0.85,
      opacity: 0.6,
      zIndex: 10,
      filter: 'blur(2px)',
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    hidden: {
      x: '0%',
      scale: 0.5,
      opacity: 0,
      zIndex: 0,
      filter: 'blur(10px)',
      transition: { duration: 0.5, ease: "easeInOut" }
    }
  };

  return (
    <div className="relative w-full max-w-[500px] h-[350px] flex items-center justify-center">
      {/* Background Gradient Blob (Reference style) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-full blur-3xl transform scale-75" />

      {/* Cards Container */}
      <div className="relative w-full h-full flex items-center justify-center perspective-1000">
        {CARDS.map((card, index) => {
          const state = getCardStyle(index);
          return (
            <motion.div
              key={index}
              variants={variants}
              initial="hidden"
              animate={state}
              className="absolute w-[280px] md:w-[320px] bg-white dark:bg-neutral-900 rounded-3xl p-8 shadow-2xl border border-neutral-100 dark:border-neutral-800 flex flex-col items-center justify-center text-center gap-4"
              style={{
                boxShadow: state === 'center' ? '0 20px 50px -12px rgba(0, 0, 0, 0.25)' : 'none'
              }}
            >
              <h3 className="text-2xl font-bold text-black dark:text-white tracking-tight">
                {card.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed font-medium">
                {card.text}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between items-center px-4 pointer-events-none z-30">
        <button
          onClick={handlePrev}
          className="pointer-events-auto p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-black dark:text-white transition-colors border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="pointer-events-auto p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-black dark:text-white transition-colors border border-white/10"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default MotivationalCarousel;