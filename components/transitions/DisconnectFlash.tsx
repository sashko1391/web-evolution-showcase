'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

export default function DisconnectFlash() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-20%' });
    const [phase, setPhase] = useState<'idle' | 'glitch' | 'static' | 'flash' | 'done'>('idle');

    useEffect(() => {
        if (!isInView || phase !== 'idle') return;

        setPhase('glitch');

        const t1 = setTimeout(() => setPhase('static'), 1000);
        const t2 = setTimeout(() => setPhase('flash'), 1800);
        const t3 = setTimeout(() => setPhase('done'), 2400);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, [isInView, phase]);

    if (phase === 'done') {
        return <div ref={ref} className="h-4" />;
    }

    return (
        <div ref={ref} className="relative h-48 md:h-64 overflow-hidden">
            {/* Background transition from grey to dark */}
            <div
                className="absolute inset-0 transition-colors duration-1000"
                style={{
                    background: phase === 'idle'
                        ? '#C0C0C0'
                        : phase === 'flash'
                            ? '#FFFFFF'
                            : 'linear-gradient(to bottom, #C0C0C0, #000033)',
                }}
            />

            {/* CRT Scanlines */}
            {(phase === 'glitch' || phase === 'static') && (
                <div
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{
                        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
                        animation: 'crt-flicker 0.1s infinite',
                    }}
                />
            )}

            {/* RGB Split / Glitch bars */}
            {phase === 'glitch' && (
                <>
                    <motion.div
                        className="absolute left-0 right-0 h-8 z-20"
                        style={{ background: 'rgba(255,0,0,0.15)', mixBlendMode: 'screen' }}
                        animate={{
                            y: [0, 100, 50, 200, 30, 150],
                            scaleX: [1, 1.02, 0.98, 1.01, 1, 0.99],
                        }}
                        transition={{ duration: 1, ease: 'linear' }}
                    />
                    <motion.div
                        className="absolute left-0 right-0 h-6 z-20"
                        style={{ background: 'rgba(0,255,255,0.12)', mixBlendMode: 'screen' }}
                        animate={{
                            y: [200, 50, 180, 10, 120, 60],
                            scaleX: [0.99, 1.01, 1, 1.02, 0.98, 1],
                        }}
                        transition={{ duration: 1, ease: 'linear' }}
                    />
                    {/* Horizontal glitch slices */}
                    {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                            key={i}
                            className="absolute left-0 right-0 z-20"
                            style={{
                                height: `${4 + Math.random() * 8}px`,
                                background: `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'}, ${0.1 + Math.random() * 0.2})`,
                            }}
                            animate={{
                                y: [i * 40, i * 40 + 20, i * 40 - 10],
                                x: [0, Math.random() * 20 - 10, 0],
                            }}
                            transition={{ duration: 0.3, repeat: 3, ease: 'linear' }}
                        />
                    ))}
                </>
            )}

            {/* Static Noise */}
            {phase === 'static' && (
                <motion.div
                    className="absolute inset-0 z-20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.6, 0.3, 0.7, 0.4, 0.8, 0] }}
                    transition={{ duration: 0.8, ease: 'linear' }}
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.7'/%3E%3C/svg%3E")`,
                        backgroundSize: '200px 200px',
                    }}
                />
            )}

            {/* Flash burst */}
            {phase === 'flash' && (
                <motion.div
                    className="absolute inset-0 z-30 bg-white"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                />
            )}

            {/* Center text */}
            {phase !== 'idle' && (
                <motion.div
                    className="absolute inset-0 z-20 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: phase === 'flash' ? 0 : 1 }}
                >
                    <p className="text-2xl md:text-3xl font-mono font-bold"
                        style={{
                            color: phase === 'glitch' ? '#000' : '#0f0',
                            textShadow: phase === 'static' ? '0 0 10px #0f0' : 'none',
                        }}
                    >
                        {phase === 'glitch' ? '⚡ DISCONNECT ⚡' : '> LOADING FLASH...'}
                    </p>
                </motion.div>
            )}
        </div>
    );
}
