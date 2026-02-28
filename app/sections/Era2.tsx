'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import FlashPreloader from '@/components/eras/era2/FlashPreloader';
import MySpaceTop8 from '@/components/eras/era2/MySpaceTop8';
import GlitterTextGenerator from '@/components/eras/era2/GlitterTextGenerator';
import AutoplayMusic from '@/components/eras/era2/AutoplayMusic';

export default function Era2() {
  const [showPreloader, setShowPreloader] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || triggered.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Only trigger if actually scrolled to the section (not on initial load)
        if (entry.isIntersecting && window.scrollY > 200 && !triggered.current) {
          triggered.current = true;
          setShowPreloader(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handlePreloaderComplete = () => {
    setPreloaderComplete(true);
    setShowPreloader(false);
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-gradient-to-b from-[#000033] to-[#000000] overflow-hidden">

      {/* Flash Preloader - shows on first scroll into Era 2 */}
      {showPreloader && !preloaderComplete && (
        <FlashPreloader onComplete={handlePreloaderComplete} />
      )}

      {/* Era 2 Content - visible after preloader completes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: preloaderComplete ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 container mx-auto px-4 py-20"
      >

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              ⚡ 2003-2007
            </span>
          </h2>
          <p className="text-gray-400 text-xl md:text-2xl">
            Золота ера Flash і MySpace
          </p>
        </motion.div>

        {/* Cultural Moments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {/* 1. Flash Preloader (replay) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-white mb-2">Flash Preloader</h3>
              <p className="text-gray-400 mb-4">
                Чекай, поки завантажиться... або skip
              </p>
              <button
                onClick={() => {
                  setPreloaderComplete(false);
                  setShowPreloader(true);
                }}
                className="px-6 py-2 bg-gradient-to-b from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white rounded-lg font-bold transition-all duration-300 shadow-lg shadow-orange-500/50"
              >
                Show Preloader
              </button>
            </div>
          </motion.div>

          {/* 2. MySpace Top 8 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-pink-500/50 transition-all duration-300"
          >
            <MySpaceTop8 />
          </motion.div>

          {/* 3. Autoplay Music */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300"
          >
            <div className="mb-4 text-center">
              <div className="text-4xl mb-2">🎵</div>
              <h3 className="text-lg font-bold text-white">Profile Music</h3>
              <p className="text-gray-400 text-xs mb-3">Autoplay твій улюблений трек</p>
            </div>
            <AutoplayMusic />
          </motion.div>

          {/* 4. Glitter Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300"
          >
            <div className="mb-4 text-center">
              <div className="text-4xl mb-2">✨</div>
              <h3 className="text-lg font-bold text-white">Glitter Text</h3>
              <p className="text-gray-400 text-xs mb-3">Створи блискучий текст</p>
            </div>
            <GlitterTextGenerator />
          </motion.div>

        </div>

        {/* Era Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="inline-block bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl px-8 py-4">
            <p className="text-gray-400 text-sm">
              Епоха Web 2.0, глянцевих кнопок та соціальних мереж
            </p>
          </div>
        </motion.div>

      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
    </section>
  );
}
