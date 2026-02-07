'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IntroScreen from './sections/IntroScreen';

export default function Home() {
  return (
    <main className="relative">
      <IntroScreen />
      
      {/* Era 1 placeholder */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen bg-gray-900 flex items-center justify-center"
      >
        <p className="text-white text-2xl">
          📞 Era 1 (1997-2000) coming soon...
        </p>
      </motion.div>
    </main>
  );
}
