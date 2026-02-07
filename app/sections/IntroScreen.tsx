'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GravityCollapse from '@/components/transitions/GravityCollapse';
import CursorTrail from '@/components/shared/CursorTrail';
import DialUpSound from '@/components/shared/DialUpSound';

export default function IntroScreen() {
  const [showCTA, setShowCTA] = useState(false);
  const [canScroll, setCanScroll] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [gravityComplete, setGravityComplete] = useState(false);
  const [visitorCount, setVisitorCount] = useState(1);

  // Show CTA and enable scroll timers
  useEffect(() => {
    const ctaTimer = setTimeout(() => {
      setShowCTA(true);
    }, 4000);

    const scrollTimer = setTimeout(() => {
      setCanScroll(true);
    }, 5000);

    return () => {
      clearTimeout(ctaTimer);
      clearTimeout(scrollTimer);
    };
  }, []);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100 && !hasScrolled) {
        setHasScrolled(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolled]);

  // Increment visitor counter (fun effect)
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Cursor trail */}
      <CursorTrail />

      <div className="era1-container min-h-screen flex items-center justify-center p-8">
        <div className="center max-w-4xl w-full">
          
          {/* Spinning stars decoration */}
          <div className="text-4xl mb-4 flex justify-center gap-4">
            <span className="inline-block spin">⭐</span>
            <span className="inline-block spin" style={{ animationDelay: '0.5s' }}>⭐</span>
            <span className="inline-block spin" style={{ animationDelay: '1s' }}>⭐</span>
          </div>

          {/* Header with gravity effect */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {hasScrolled ? (
              <GravityCollapse 
                text="ВАШ САЙТ ТУТ!"
                onComplete={() => setGravityComplete(true)}
              />
            ) : (
              <span className="inline-block rainbow-text">ВАШ САЙТ ТУТ!</span>
            )}
          </h1>

          {/* Scrolling marquee */}
          <div className="overflow-hidden whitespace-nowrap mb-8">
            <div className="marquee text-2xl">
              🚧 Ласкаво просимо на наш сайт! 🚧 Створено в 1997 році! 🚧 Best viewed in Netscape Navigator! 🚧
            </div>
          </div>

          {/* Yellow table */}
          <div className="era1-table mx-auto mb-8 max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Ви шукаєте, хто зробить вам сайт?
            </h2>
            <p className="text-xl">
              Ми зробим. Це ж сайт, правда?
            </p>
          </div>

          {/* Dial-up sound button */}
          <div className="mb-8">
            <DialUpSound />
          </div>

          {/* Contact info */}
          <div className="mb-8 text-lg">
            <p>
              📧 Email: <a href="mailto:sashko1391@gmail.com" className="era1-link">sashko1391@gmail.com</a>
            </p>
            <p className="mt-2">
              👁️ Відвідувачів: <span className="hit-counter">{String(visitorCount).padStart(5, '0')}</span>
            </p>
          </div>

          {/* Best viewed in... */}
          <div className="mb-6 text-sm italic">
            <p>🖥️ Best viewed in 800x600 resolution</p>
            <p>🌐 Optimized for Netscape Navigator 4.0</p>
          </div>

          {/* Scroll indicator */}
          {canScroll && !hasScrolled && (
            <div className="mt-8 text-center">
              <p className="text-lg font-bold animate-bounce">
                👇 Скрольте щоб побачити магію! 👇
              </p>
            </div>
          )}

          {/* Delayed CTA */}
          <AnimatePresence>
            {showCTA && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="mt-12 space-y-4"
              >
                <p className="text-xl italic">
                  Але давайте пригадаємо...
                </p>
                <p className="text-xl italic">
                  Як все починалось...
                </p>
                <p className="text-2xl font-bold mt-6">
                  <span className={canScroll ? 'animate-bounce inline-block' : ''}>
                    ↓ скрольте вниз ↓
                  </span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Under construction - animated */}
          <div className="mt-12">
            <div className="inline-block construction-animated border-4 border-black p-4 font-bold">
              <p className="text-sm">🚧 UNDER CONSTRUCTION 🚧</p>
              <p className="text-xs mt-1">Site last updated: 1997</p>
            </div>
          </div>

          {/* Web ring */}
          <div className="mt-8 text-sm">
            <p className="mb-2 font-bold">Part of the Cool Websites WebRing!</p>
            <div className="flex justify-center gap-4">
              <span className="era1-link">← Previous</span>
              <span className="era1-link">Random</span>
              <span className="era1-link">Next →</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
