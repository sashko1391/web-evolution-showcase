'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import DialUpSound from '@/components/shared/DialUpSound';
import SlowImageLoader from '@/components/eras/era1/SlowImageLoader';
import AOLNotification from '@/components/eras/era1/AOLNotification';
import ICQMessenger from '@/components/eras/era1/ICQMessenger';
import UnderConstruction from '@/components/eras/era1/UnderConstruction';

export default function Era1() {
  return (
    <section className="min-h-screen era1-bg era1-scrollbar py-12 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <div className="border-4 border-black bg-white p-4 mb-8">
          <h2 className="text-4xl font-bold text-center font-times">
            📞 1997-2000
          </h2>
          <p className="text-2xl text-center mt-2 font-comic">
            Пам'ятаєте dial-up звук?
          </p>
        </div>
      </motion.div>

      {/* Cultural Moments Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 1. Dial-up Sound */}
        <CulturalMoment
          title="🔊 Dial-up Connection"
          delay={0.2}
        >
          <DialUpSound />
          <p className="text-center mt-4 font-courier text-sm">
            Підключаємось... 28.8 kbps
          </p>
        </CulturalMoment>

        {/* 2. Slow Image Loading */}
        <CulturalMoment
          title="📸 Завантаження картинки"
          delay={0.4}
        >
          <SlowImageLoader />
        </CulturalMoment>

        {/* 3. AOL "You've Got Mail!" */}
        <CulturalMoment
          title="📧 AOL Messenger"
          delay={0.6}
        >
          <AOLNotification />
        </CulturalMoment>

        {/* 4. ICQ "Uh-oh!" */}
        <CulturalMoment
          title="🎮 ICQ Messenger"
          delay={0.8}
        >
          <ICQMessenger />
        </CulturalMoment>

        {/* 5. Under Construction */}
        <CulturalMoment
          title="🚧 Site Status"
          delay={1.0}
        >
          <UnderConstruction />
        </CulturalMoment>

        {/* 6. Visitor Counter */}
        <CulturalMoment
          title="👁️ Лічильник відвідувачів"
          delay={1.2}
        >
          <VisitorCounter />
        </CulturalMoment>
      </div>

      {/* Bottom decorations */}
      <div className="max-w-4xl mx-auto mt-12 text-center">
        <div className="retro-table p-4">
          <p className="font-comic text-lg">
            <span className="blink">⭐</span>
            {' '}Ця сторінка найкраще виглядає в 800x600{' '}
            <span className="blink">⭐</span>
          </p>
        </div>
      </div>
    </section>
  );
}

// Reusable Cultural Moment wrapper
function CulturalMoment({
  title,
  children,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
    >
      <h3 className="text-xl font-bold mb-4 text-center font-times border-b-2 border-black pb-2">
        {title}
      </h3>
      <div className="min-h-[200px] flex items-center justify-center">
        {children}
      </div>
    </motion.div>
  );
}

// Simple Visitor Counter
function VisitorCounter() {
  const [count, setCount] = useState(12847);
  
  return (
    <div className="text-center">
      <div className="inline-block border-4 border-black bg-black p-4">
        <div className="font-courier text-3xl font-bold text-green-400 tracking-wider">
          {count.toString().padStart(6, '0')}
        </div>
      </div>
      <p className="mt-4 font-comic text-sm">
        Ви відвідувач №{count}!
      </p>
    </div>
  );
}
