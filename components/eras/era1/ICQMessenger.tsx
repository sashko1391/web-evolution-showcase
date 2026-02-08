'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Status = 'online' | 'away' | 'offline';

const statusConfig = {
  online: {
    color: 'bg-green-500',
    icon: '🌸',
    label: 'Online',
    textColor: 'text-green-700'
  },
  away: {
    color: 'bg-yellow-500',
    icon: '🌼',
    label: 'Away',
    textColor: 'text-yellow-700'
  },
  offline: {
    color: 'bg-gray-400',
    icon: '🥀',
    label: 'Offline',
    textColor: 'text-gray-700'
  }
};

export default function ICQMessenger() {
  const [status, setStatus] = useState<Status>('online');
  const [showMessage, setShowMessage] = useState(false);

  const icqNumber = '452-198-301';

  const changeStatus = () => {
    const statuses: Status[] = ['online', 'away', 'offline'];
    const currentIndex = statuses.indexOf(status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    setStatus(nextStatus);

    if (nextStatus === 'online') {
      // Play ICQ "Uh-oh!" sound
      const audio = new Audio('/audio/icq-uh-oh.mp3');
      audio.play().catch(() => {
        // Fallback: synthesize "Uh-oh" sound
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // First note "Uh"
        const osc1 = audioContext.createOscillator();
        const gain1 = audioContext.createGain();
        osc1.connect(gain1);
        gain1.connect(audioContext.destination);
        osc1.frequency.value = 600;
        gain1.gain.value = 0.2;
        osc1.start();
        osc1.stop(audioContext.currentTime + 0.15);
        
        // Second note "oh"
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        osc2.frequency.value = 400;
        gain2.gain.value = 0.2;
        osc2.start(audioContext.currentTime + 0.15);
        osc2.stop(audioContext.currentTime + 0.35);
      });
      
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 2000);
    }
  };

  const config = statusConfig[status];

  return (
    <div className="w-full">
      <div className="border-2 border-black bg-gradient-to-b from-gray-200 to-gray-300">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-3 py-1 flex items-center justify-between">
          <span className="text-white text-sm font-bold">ICQ</span>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-gray-300 border border-black" />
            <div className="w-4 h-4 bg-gray-300 border border-black" />
            <div className="w-4 h-4 bg-red-500 border border-black" />
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="text-center">
            <p className="text-xs text-gray-600 font-courier">ICQ#</p>
            <p className="text-2xl font-bold font-courier tracking-wider">
              {icqNumber}
            </p>
          </div>

          <div className="flex items-center justify-center">
            <motion.div
              key={status}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', bounce: 0.6 }}
              className={`w-20 h-20 ${config.color} rounded-full flex items-center justify-center text-4xl shadow-lg border-4 border-white`}
            >
              {config.icon}
            </motion.div>
          </div>

          <div className="text-center">
            <p className={`font-bold ${config.textColor}`}>
              Status: {config.label}
            </p>
          </div>

          <button
            onClick={changeStatus}
            className="w-full py-2 px-4 border-2 border-black bg-gray-300 hover:bg-gray-400 active:translate-y-1 font-bold text-sm transition-all"
          >
            Змінити статус
          </button>

          {showMessage && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="border-2 border-yellow-500 bg-yellow-100 p-3 text-center"
            >
              <p className="font-bold text-sm">Uh-oh!</p>
              <p className="text-xs mt-1">New message received</p>
            </motion.div>
          )}
        </div>
      </div>

      <p className="text-center text-xs font-courier text-gray-600 mt-2">
        Click to cycle: Online → Away → Offline
      </p>
    </div>
  );
}
