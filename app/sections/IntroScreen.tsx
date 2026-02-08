'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CursorTrail from '@/components/shared/CursorTrail';
import GravityCollapse from '@/components/transitions/GravityCollapse';

export default function IntroScreen() {
  const [showCTA, setShowCTA] = useState(false);
  const [visitorCount, setVisitorCount] = useState(1);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCTA(true), 4000);
    const countInterval = setInterval(() => {
      setVisitorCount(prev => prev + 1);
    }, 5000);

    const handleScroll = () => {
      if (window.scrollY > 100 && !hasScrolled) {
        setHasScrolled(true);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      clearInterval(countInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasScrolled]);

  return (
    <section className="min-h-screen bg-[#C0C0C0] era1-scrollbar flex items-center justify-center p-4 relative overflow-hidden">
      <CursorTrail />
      
      <div className="absolute top-10 left-10 text-4xl spin-slow">⭐</div>
      <div className="absolute top-20 right-20 text-3xl spin-slow" style={{ animationDelay: '0.5s' }}>⭐</div>
      <div className="absolute bottom-20 left-1/4 text-5xl spin-slow" style={{ animationDelay: '1s' }}>⭐</div>
      <div className="absolute bottom-10 right-1/3 text-3xl spin-slow" style={{ animationDelay: '1.5s' }}>⭐</div>

      <div className="max-w-4xl w-full text-center space-y-8">
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold font-comic"
        >
          {hasScrolled ? (
            <GravityCollapse text="ВАШ САЙТ ТУТ!" />
          ) : (
            <>
              <span className="blink">✨</span>
              <span className="rainbow-text">ВАШ САЙТ ТУТ!</span>
              <span className="blink">✨</span>
            </>
          )}
        </motion.h1>

        <div className="overflow-hidden bg-black border-4 border-yellow-400 p-2">
          <div className="marquee text-yellow-400 text-2xl font-bold whitespace-nowrap">
            🚧 Ласкаво просимо на наш сайт! Ми створюємо веб-сторінки з 1997 року! 🚧
          </div>
        </div>

        <div className="retro-table p-8 mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-4 font-times">
            Ви шукаєте, хто зробить вам сайт?
          </h2>
          <p className="text-xl font-comic">
            Ми зробимо. Це ж сайт, правда? 😄
          </p>
        </div>

        <div className="space-y-2 font-courier">
          <p className="text-lg">
            📧 Email: <a href="mailto:sashko1391@gmail.com" className="era1-link">sashko1391@gmail.com</a>
          </p>
          <p className="text-lg">
            👁️ Відвідувачів: <span className="font-bold">{String(visitorCount).padStart(5, '0')}</span> (ви №{visitorCount}!)
          </p>
        </div>

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="construction-blink"
        >
          <div className="inline-block border-4 border-black bg-yellow-400 p-4">
            <p className="text-2xl font-bold">🚧 UNDER CONSTRUCTION 🚧</p>
          </div>
        </motion.div>

        <div className="border-2 border-black bg-white p-4 inline-block">
          <p className="text-sm font-courier mb-2">Це сайт №42 в</p>
          <p className="font-bold text-blue-600">🌐 Ukrainian Web Ring 🌐</p>
          <div className="flex gap-2 mt-2 justify-center text-xs">
            <a href="#" className="era1-link">← Previous</a>
            <span>|</span>
            <a href="#" className="era1-link">Random</a>
            <span>|</span>
            <a href="#" className="era1-link">Next →</a>
          </div>
        </div>

        {showCTA && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-4"
          >
            <p className="text-xl font-comic">Але давайте пригадаємо...</p>
            <p className="text-2xl font-bold font-times">Як все починалось...</p>
            <p className="text-3xl blink">↓ скрольте вниз ↓</p>
          </motion.div>
        )}

        <div className="retro-table p-2 inline-block text-xs">
          <p>Best viewed in 800x600 | Internet Explorer 4.0 | Netscape Navigator</p>
        </div>
      </div>
    </section>
  );
}
