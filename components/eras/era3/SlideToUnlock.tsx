'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export default function SlideToUnlock() {
    const [unlocked, setUnlocked] = useState(false);
    const x = useMotionValue(0);
    const sliderRef = useRef<HTMLDivElement>(null);

    const trackWidth = 260;
    const thumbWidth = 50;
    const maxDrag = trackWidth - thumbWidth - 8;

    const textOpacity = useTransform(x, [0, maxDrag * 0.5], [1, 0]);
    const thumbOpacity = useTransform(x, [0, maxDrag], [1, 0.8]);

    const handleDragEnd = () => {
        if (x.get() > maxDrag * 0.85) {
            setUnlocked(true);
        } else {
            x.set(0);
        }
    };

    const handleReset = () => {
        setUnlocked(false);
        x.set(0);
    };

    return (
        <div className="w-full flex flex-col items-center">
            {!unlocked ? (
                /* iPhone Lock Screen */
                <div
                    className="relative w-72 rounded-[2rem] overflow-hidden shadow-2xl"
                    style={{
                        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
                        border: '3px solid #333',
                    }}
                >
                    {/* Status bar */}
                    <div className="flex justify-between items-center px-5 pt-3 text-white/70 text-xs">
                        <span>●●●○○ AT&T</span>
                        <span>🔋 85%</span>
                    </div>

                    {/* Time */}
                    <div className="text-center pt-6 pb-2">
                        <div className="text-white text-6xl font-extralight tracking-tight">
                            09:41
                        </div>
                        <div className="text-white/60 text-lg font-light mt-1">
                            Monday, January 9
                        </div>
                    </div>

                    {/* Spacer */}
                    <div className="h-24" />

                    {/* Slide to Unlock */}
                    <div className="px-5 pb-8">
                        <div
                            ref={sliderRef}
                            className="relative h-[52px] rounded-full overflow-hidden"
                            style={{
                                background: 'rgba(255,255,255,0.15)',
                                backdropFilter: 'blur(10px)',
                                width: `${trackWidth}px`,
                                margin: '0 auto',
                            }}
                        >
                            {/* Shimmer text */}
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                                style={{ opacity: textOpacity }}
                            >
                                <div className="relative overflow-hidden">
                                    <span className="text-white/50 text-base font-light tracking-wider pl-8">
                                        slide to unlock
                                    </span>
                                    <motion.div
                                        className="absolute inset-0"
                                        style={{
                                            background:
                                                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)',
                                            backgroundSize: '60px 100%',
                                            backgroundRepeat: 'no-repeat',
                                        }}
                                        animate={{
                                            backgroundPosition: ['-60px 0', '260px 0'],
                                        }}
                                        transition={{
                                            duration: 2.5,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        }}
                                    />
                                </div>
                            </motion.div>

                            {/* Draggable thumb */}
                            <motion.div
                                drag="x"
                                dragConstraints={{ left: 0, right: maxDrag }}
                                dragElastic={0}
                                dragMomentum={false}
                                onDragEnd={handleDragEnd}
                                style={{ x, opacity: thumbOpacity }}
                                className="absolute left-1 top-1 w-[44px] h-[44px] rounded-full bg-white/90 shadow-lg flex items-center justify-center cursor-grab active:cursor-grabbing z-10"
                            >
                                <span className="text-gray-500 text-xl font-bold select-none">▶</span>
                            </motion.div>
                        </div>
                    </div>
                </div>
            ) : (
                /* Unlocked State */
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.4, duration: 0.6 }}
                    className="text-center"
                >
                    <div
                        className="w-72 rounded-[2rem] overflow-hidden shadow-2xl py-12 px-6"
                        style={{
                            background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
                            border: '3px solid #333',
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 0.2 }}
                            className="text-6xl mb-4"
                        >
                            🔓
                        </motion.div>
                        <p className="text-white text-xl font-light">Unlocked!</p>
                        <p className="text-white/50 text-sm mt-2">Ласкаво просимо</p>
                    </div>
                    <button
                        onClick={handleReset}
                        className="mt-4 px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        Заблокувати знову
                    </button>
                </motion.div>
            )}
        </div>
    );
}
