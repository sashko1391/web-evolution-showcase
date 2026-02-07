'use client';

import { useEffect, useState } from 'react';

export default function DialUpSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);

  useEffect(() => {
    // Check if audio file exists
    fetch('/audio/dial-up.mp3')
      .then(() => setHasAudio(true))
      .catch(() => setHasAudio(false));
  }, []);

  const playSound = () => {
    if (!hasAudio) {
      alert('🔊 Уяви тут звук dial-up модему! 📞\n\niiiii-aaaa-shhhhh-krrrr...');
      return;
    }

    const audio = new Audio('/audio/dial-up.mp3');
    audio.play();
    setIsPlaying(true);
    
    audio.onended = () => setIsPlaying(false);
  };

  return (
    <button
      onClick={playSound}
      disabled={isPlaying}
      className="bg-retro-blue text-white px-4 py-2 border-2 border-black hover:bg-retro-purple disabled:opacity-50 font-bold"
      style={{ fontFamily: 'Comic Sans MS' }}
    >
      {isPlaying ? '🔊 Підключаємось...' : '📞 Почути dial-up звук!'}
    </button>
  );
}
