'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function DialUpSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [connectionPhase, setConnectionPhase] = useState<
    'idle' | 'dialing' | 'handshake' | 'connected' | 'failed'
  >('idle');
  const [hasAudio, setHasAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Check if audio file exists
    fetch('/audio/dial-up.mp3')
      .then(() => setHasAudio(true))
      .catch(() => setHasAudio(false));
      
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const playSequence = async () => {
    setIsPlaying(true);
    setConnectionPhase('dialing');

    // Play real dial-up sound if available
    if (hasAudio) {
      audioRef.current = new Audio('/audio/dial-up.mp3');
      audioRef.current.play().catch(err => console.log('Audio play failed:', err));
    }

    // Simulate dial-up connection sequence
    await wait(1500);
    setConnectionPhase('handshake');

    await wait(2000);
    
    // Random success/failure
    if (Math.random() > 0.3) {
      setConnectionPhase('connected');
      playConnectedSound();
      await wait(2000);
    } else {
      setConnectionPhase('failed');
      playErrorSound();
      await wait(2000);
    }

    setConnectionPhase('idle');
    setIsPlaying(false);
  };

  const playConnectedSound = () => {
    if (!hasAudio) {
      // Fallback to Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.frequency.value = 800;
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      gainNode.gain.value = 0.1;

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.2);
    }
  };

  const playErrorSound = () => {
    if (!hasAudio) {
      // Fallback to Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.frequency.value = 200;
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      gainNode.gain.value = 0.1;

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.5);
    }
  };

  const stopSequence = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setConnectionPhase('idle');
  };

  const phaseText = {
    idle: 'Click to connect',
    dialing: 'iiiii-aaaa...',
    handshake: 'shhhhh-krrrr...',
    connected: '✓ Connected at 28.8 kbps',
    failed: '✗ Connection failed'
  };

  return (
    <div className="w-full space-y-4">
      {/* Modem visual */}
      <div className="border-4 border-black bg-gray-800 p-4 relative overflow-hidden">
        {/* LED indicators */}
        <div className="flex gap-2 mb-4">
          <LED
            label="PWR"
            color="green"
            isOn={true}
          />
          <LED
            label="DTR"
            color="yellow"
            isOn={isPlaying}
            blink={connectionPhase === 'dialing'}
          />
          <LED
            label="RX"
            color="red"
            isOn={connectionPhase === 'handshake' || connectionPhase === 'connected'}
            blink={connectionPhase === 'handshake'}
          />
          <LED
            label="TX"
            color="blue"
            isOn={connectionPhase === 'connected'}
          />
        </div>

        {/* Sound wave visualization */}
        <div className="h-20 bg-black border-2 border-gray-600 flex items-center justify-center overflow-hidden">
          {isPlaying ? (
            <div className="flex items-center gap-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-green-400"
                  animate={{
                    height: [
                      '10%',
                      `${Math.random() * 80 + 20}%`,
                      '10%',
                    ],
                  }}
                  transition={{
                    duration: 0.3,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="h-0.5 w-3/4 bg-green-800" />
          )}
        </div>

        {/* Status text */}
        <div className="mt-4 text-center">
          <p className="font-courier text-green-400 text-sm">
            {phaseText[connectionPhase]}
          </p>
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex gap-2">
        <button
          onClick={playSequence}
          disabled={isPlaying}
          className={`flex-1 py-2 px-4 border-2 border-black font-bold font-comic transition-all
            ${isPlaying 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-green-300 hover:bg-green-400 active:translate-y-1'
            }`}
        >
          {isPlaying ? '⏳ Connecting...' : '▶️ Connect'}
        </button>

        {isPlaying && (
          <button
            onClick={stopSequence}
            className="px-4 py-2 border-2 border-black bg-red-400 hover:bg-red-500 active:translate-y-1 font-bold font-comic transition-all"
          >
            ⏹️
          </button>
        )}
      </div>

      {/* Info */}
      <p className="text-center text-xs font-courier text-gray-600">
        Nostalgic dial-up modem sounds (simulated)
      </p>
    </div>
  );
}

function LED({
  label,
  color,
  isOn,
  blink = false,
}: {
  label: string;
  color: 'green' | 'yellow' | 'red' | 'blue';
  isOn: boolean;
  blink?: boolean;
}) {
  const colorClasses = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
  };

  const colorClassesOff = {
    green: 'bg-green-900',
    yellow: 'bg-yellow-900',
    red: 'bg-red-900',
    blue: 'bg-blue-900',
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <motion.div
        animate={blink && isOn ? { opacity: [1, 0.3, 1] } : {}}
        transition={{ duration: 0.5, repeat: Infinity }}
        className={`w-3 h-3 rounded-full border border-gray-600 ${
          isOn ? colorClasses[color] : colorClassesOff[color]
        }`}
      />
      <span className="text-[8px] text-gray-400 font-courier">{label}</span>
    </div>
  );
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
