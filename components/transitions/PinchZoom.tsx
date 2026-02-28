'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function PinchZoom() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    // Era 2 dark content scales down
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.6, 0.3]);
    const borderRadius = useTransform(scrollYProgress, [0, 0.5, 1], [0, 30, 60]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 0.8, 0.5, 0]);

    // Background transitions from Dark Era2 blue to light Era3
    const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);

    // Phone frame appears
    const phoneScale = useTransform(scrollYProgress, [0.3, 0.7, 1], [0, 0.8, 1]);
    const phoneOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);

    return (
        <div ref={ref} className="relative h-[60vh] md:h-[80vh] overflow-hidden">
            {/* Dark background (Era 2) */}
            <div className="absolute inset-0" style={{ background: '#000033' }} />

            {/* Light background fading in (Era 3) */}
            <motion.div
                className="absolute inset-0"
                style={{ background: '#FAFAFA', opacity: bgOpacity }}
            />

            {/* Shrinking Era 2 content silhouette */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    className="w-[80%] h-[60%] max-w-xl"
                    style={{
                        scale,
                        borderRadius,
                        opacity,
                        background: 'linear-gradient(135deg, #000033, #1a0066)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    }}
                >
                    {/* Fake content inside */}
                    <div className="p-8 flex flex-col items-center justify-center h-full">
                        <div className="text-4xl mb-2">⚡</div>
                        <div className="text-white/40 text-sm font-mono">Flash Era</div>
                    </div>
                </motion.div>
            </div>

            {/* Phone frame appearing */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    style={{
                        scale: phoneScale,
                        opacity: phoneOpacity,
                    }}
                    className="relative"
                >
                    {/* Phone body */}
                    <div
                        className="w-48 md:w-56 rounded-[2.5rem] border-[3px] overflow-hidden"
                        style={{
                            aspectRatio: '9/16',
                            borderColor: '#333',
                            background: '#FAFAFA',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 0 0 2px rgba(255,255,255,0.5)',
                        }}
                    >
                        {/* Status bar */}
                        <div className="h-8 flex items-center justify-center">
                            <div className="w-16 h-1.5 bg-black/20 rounded-full" />
                        </div>

                        {/* Screen content */}
                        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
                            <div className="text-3xl mb-2">📱</div>
                            <div className="text-xs font-light text-center" style={{ color: '#757575' }}>
                                2010-2015
                            </div>
                            <div className="text-[10px] mt-1" style={{ color: '#9e9e9e' }}>
                                slide to unlock →
                            </div>
                        </div>

                        {/* Home button */}
                        <div className="h-12 flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full border-2 border-gray-300" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Caption */}
            <motion.div
                className="absolute bottom-8 left-0 right-0 text-center"
                style={{ opacity: phoneOpacity }}
            >
                <p className="text-sm font-light" style={{ color: '#9e9e9e' }}>
                    Все змінилось з одним дотиком
                </p>
            </motion.div>
        </div>
    );
}
