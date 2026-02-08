'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AOLNotification() {
  const [showNotification, setShowNotification] = useState(false);
  const [mailCount, setMailCount] = useState(3);

  const playNotification = () => {
    // Play "You've got mail!" sound if available
    const audio = new Audio('/audio/youve-got-mail.mp3');
    audio.play().catch(() => {
      // Fallback: synthesize voice-like sound
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 400;
      gainNode.gain.value = 0.15;
      
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.5);
    });
    
    setShowNotification(true);
    setMailCount(prev => prev + 1);
    
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <div className="w-full space-y-4">
      <div className="border-2 border-black bg-white p-4">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-gray-300">
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
            @
          </div>
          <span className="font-bold font-comic">America Online</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-courier">📬 Inbox:</span>
            <span className="font-bold">{mailCount} new messages</span>
          </div>

          <button
            onClick={playNotification}
            className="w-full py-2 px-4 border-2 border-black bg-blue-500 hover:bg-blue-600 text-white font-bold font-comic active:translate-y-1 transition-all"
          >
            Check Mail
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="border-4 border-yellow-400 bg-white p-4 shadow-lg"
          >
            <div className="text-center space-y-2">
              <div className="text-4xl">📧</div>
              <p className="font-bold text-xl font-comic text-blue-600">
                You've got mail!
              </p>
              <div className="text-sm font-courier text-gray-600">
                (Iconic AOL sound would play here)
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-center text-xs font-courier text-gray-600">
        Click "Check Mail" to see the notification
      </p>
    </div>
  );
}
