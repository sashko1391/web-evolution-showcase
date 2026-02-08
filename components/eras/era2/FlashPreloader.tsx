'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FlashPreloaderProps {
  onComplete?: () => void;
}

export default function FlashPreloader({ onComplete }: FlashPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);

  useEffect(() => {
    // Progress animation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsComplete(true);
            if (onComplete) onComplete();
          }, 500);
          return 100;
        }
        return prev + 1.5; // Slower loading for dramatic effect
      });
    }, 80);

    // Show skip button after 5 seconds
    const skipTimer = setTimeout(() => {
      setShowSkip(true);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(skipTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsSkipped(true);
    setIsComplete(true);
    if (onComplete) onComplete();
  };

  if (isComplete) {
    return null; // Component disappears when complete
  }

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#000033] to-[#000000]" />

      {/* Animated particles/stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => {
          // Generate random values once for SSR consistency
          const randomLeft = Math.random() * 100;
          const randomTop = Math.random() * 100;
          const randomDuration = 2 + Math.random() * 2;
          const randomDelay = Math.random() * 2;
          
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${randomLeft}%`,
                top: `${randomTop}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                delay: randomDelay,
              }}
            />
          );
        })}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* 3D Logo with glow */}
        <motion.div
          initial={{ scale: 0, rotateY: 0 }}
          animate={{ 
            scale: 1, 
            rotateY: 360,
          }}
          transition={{ 
            scale: { duration: 1, ease: 'backOut' },
            rotateY: { duration: 2, ease: 'linear', repeat: Infinity }
          }}
          className="mb-12"
        >
          <div className="relative inline-block">
            {/* Glow effect */}
            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 opacity-50" />
            
            {/* Logo text */}
            <h1 className="relative text-6xl md:text-8xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              FLASH
            </h1>
          </div>
        </motion.div>

        {/* Lens flare effect */}
        <motion.div
          className="absolute top-1/2 left-0 w-32 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"
          animate={{
            x: ['-100%', '200vw'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 2,
          }}
          style={{
            filter: 'blur(2px)',
          }}
        />

        {/* Loading text */}
        <motion.p
          className="text-gray-400 text-xl mb-6 tracking-widest font-light"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          LOADING...
        </motion.p>

        {/* Metallic progress bar container */}
        <div className="w-80 md:w-96 mx-auto">
          <div className="relative">
            {/* Outer frame */}
            <div className="bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 p-1 rounded-lg shadow-2xl">
              {/* Inner frame */}
              <div className="bg-gradient-to-b from-gray-800 via-gray-900 to-black p-2 rounded-md">
                {/* Progress bar track */}
                <div className="relative h-8 bg-black rounded overflow-hidden border border-gray-700">
                  {/* Progress fill with metallic gradient */}
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded"
                    style={{
                      background: `linear-gradient(
                        to right,
                        #FF9900 0%,
                        #FF6600 25%,
                        #FF9900 50%,
                        #FF6600 75%,
                        #FF3300 100%
                      )`,
                      backgroundSize: '200% 100%',
                      width: `${progress}%`,
                      boxShadow: `
                        0 1px 0 rgba(255,255,255,0.5) inset,
                        0 -1px 0 rgba(0,0,0,0.5) inset,
                        0 0 20px rgba(255,102,0,0.6)
                      `,
                    }}
                    animate={{
                      backgroundPosition: ['0% 50%', '200% 50%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      }}
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  </motion.div>

                  {/* Progress text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold text-sm tracking-wider drop-shadow-lg">
                      {Math.round(progress)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reflection under the bar */}
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-b from-gray-700/30 to-transparent blur-sm" />
          </div>
        </div>

        {/* Skip Intro button */}
        <AnimatePresence>
          {showSkip && !isSkipped && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              <button
                onClick={handleSkip}
                className="group relative px-8 py-3 overflow-hidden rounded-lg"
              >
                {/* Glossy button background */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 group-hover:from-gray-500 group-hover:via-gray-600 group-hover:to-gray-700 transition-all duration-300" />
                
                {/* Inner glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Border highlight */}
                <div className="absolute inset-0 border border-white/20 rounded-lg" />
                
                {/* Text */}
                <span className="relative text-white font-bold tracking-wider text-sm flex items-center gap-2">
                  Skip Intro
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-purple-500/30" />
      <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-pink-500/30" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-orange-500/30" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-purple-500/30" />
    </div>
  );
}
