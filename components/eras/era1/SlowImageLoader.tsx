'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SlowImageLoader() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showImage, setShowImage] = useState(false);

  const startLoading = () => {
    setIsLoading(true);
    setLoadProgress(0);
    setShowImage(false);
  };

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setLoadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoading(false);
          setShowImage(true);
          return 100;
        }
        const increment = Math.random() * 8 + 2;
        return Math.min(prev + increment, 100);
      });
    }, 300);

    return () => clearInterval(interval);
  }, [isLoading]);

  const timeRemaining = isLoading 
    ? Math.ceil((100 - loadProgress) * 0.3) 
    : 0;

  return (
    <div className="w-full">
      {!showImage ? (
        <div className="space-y-4">
          <div className="w-full h-48 border-2 border-black bg-gray-200 relative overflow-hidden">
            {isLoading && (
              <div className="absolute inset-0">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-[5%] bg-gradient-to-r from-gray-400 to-gray-600"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: loadProgress > (i * 5) ? '100%' : 0 
                    }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </div>
            )}
            
            {!isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="font-courier text-sm text-gray-600">
                  [Картинка]
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="w-full h-6 border-2 border-black bg-white">
              <motion.div
                className="h-full bg-blue-600"
                style={{ width: `${loadProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            
            <div className="flex justify-between font-courier text-sm">
              <span>{Math.floor(loadProgress)}%</span>
              {isLoading && (
                <span>Залишилось: {timeRemaining} хв</span>
              )}
            </div>
          </div>

          {!isLoading && (
            <button
              onClick={startLoading}
              className="w-full py-2 px-4 border-2 border-black bg-gray-300 hover:bg-gray-400 active:translate-y-1 font-bold font-comic transition-all"
            >
              Завантажити картинку
            </button>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <div className="w-full h-48 border-2 border-black bg-gradient-to-br from-blue-200 to-purple-300 flex items-center justify-center">
            <p className="text-6xl">🖼️</p>
          </div>
          <p className="font-comic text-sm text-green-700">
            ✓ Завантажено!
          </p>
          <button
            onClick={startLoading}
            className="py-1 px-3 border-2 border-black bg-gray-300 hover:bg-gray-400 text-sm font-comic"
          >
            Завантажити знову
          </button>
        </motion.div>
      )}
    </div>
  );
}
