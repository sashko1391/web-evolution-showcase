'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface GravityCollapseProps {
  text: string;
  onComplete?: () => void;
}

export default function GravityCollapse({ text, onComplete }: GravityCollapseProps) {
  const letters = text.split('');
  const [viewportHeight, setViewportHeight] = useState(800);

  useEffect(() => {
    setViewportHeight(window.innerHeight);
  }, []);

  return (
    <div className="inline-block">
      {letters.map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{
            y: viewportHeight + 100,
            rotate: Math.random() * 360 - 180,
            opacity: 0,
          }}
          transition={{
            duration: 1.5,
            delay: index * 0.05,
            ease: 'easeIn',
          }}
          onAnimationComplete={() => {
            if (index === letters.length - 1 && onComplete) {
              onComplete();
            }
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </div>
  );
}
