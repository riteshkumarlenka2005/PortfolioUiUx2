import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  // Use MotionValues for direct, lag-free updates without triggering React re-renders
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      // Update motion values directly for 1:1 movement
      cursorX.set(e.clientX - 8);
      cursorY.set(e.clientY - 8);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hover-target')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        // Use style prop with motion values for instant hardware-accelerated updates
        style={{
          x: cursorX,
          y: cursorY,
        }}
        // Animate only the scale property through React state
        animate={{
          scale: isHovering ? 4 : 1,
        }}
        transition={{
          // Spring animation applied ONLY to scale for the hover effect
          scale: {
            type: 'spring',
            stiffness: 150,
            damping: 15,
            mass: 0.1,
          },
        }}
        // Always bg-white with mix-blend-difference:
        // On White BG: |255 - 255| = 0 (Black Cursor) -> Visible
        // On Black BG: |255 - 0| = 255 (White Cursor) -> Visible
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
    </>
  );
};

export default CustomCursor;