'use client';

import { motion } from 'framer-motion';

export default function UnderConstruction() {
  return (
    <div className="w-full text-center space-y-6">
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="inline-block"
      >
        <div className="relative">
          <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 border-4 border-black flex items-center justify-center text-6xl shadow-xl">
            🚧
          </div>
          
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full"
          />
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full"
          />
        </div>
      </motion.div>

      <div className="space-y-2">
        <motion.h3
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl font-bold font-comic text-red-600"
        >
          UNDER CONSTRUCTION
        </motion.h3>
        
        <p className="font-times text-lg">
          Цей розділ в розробці!
        </p>
        
        <p className="text-sm font-courier text-gray-600">
          Завітайте пізніше...
        </p>
      </div>

      <div className="flex items-center justify-center gap-4">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-2xl"
        >
          ⚙️
        </motion.span>
        
        <div className="border-2 border-black px-4 py-2 bg-yellow-200">
          <p className="font-courier text-xs">
            Прогрес: ████░░░░░░ 40%
          </p>
        </div>
        
        <motion.span
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-2xl"
        >
          🔧
        </motion.span>
      </div>

      <div className="retro-table p-2 inline-block">
        <p className="text-xs font-courier">
          📧 webmaster@site.com
        </p>
      </div>
    </div>
  );
}
