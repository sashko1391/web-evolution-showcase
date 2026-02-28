'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';

export default function PortalMatrix() {
    const ref = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-30%' });
    const [phase, setPhase] = useState<'idle' | 'matrix' | 'converge' | 'portal' | 'done'>('idle');
    const animFrameRef = useRef<number>(0);

    const startMatrix = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = canvas.offsetWidth * 2;
        canvas.height = canvas.offsetHeight * 2;
        ctx.scale(2, 2);

        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        const fontSize = 14;
        const columns = Math.floor(w / fontSize);
        const drops: number[] = Array(columns).fill(0);
        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF';

        let frameCount = 0;

        function draw() {
            ctx!.fillStyle = 'rgba(250, 250, 250, 0.1)';
            ctx!.fillRect(0, 0, w, h);

            ctx!.fillStyle = '#00FF41';
            ctx!.font = `${fontSize}px monospace`;
            ctx!.shadowColor = '#00FF41';
            ctx!.shadowBlur = 4;

            for (let i = 0; i < drops.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;

                // Vary brightness
                const brightness = Math.random() > 0.1 ? '#00FF41' : '#AAFFAA';
                ctx!.fillStyle = brightness;
                ctx!.fillText(char, x, y);

                if (y > h && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }

            ctx!.shadowBlur = 0;
            frameCount++;

            if (frameCount < 60) {
                animFrameRef.current = requestAnimationFrame(draw);
            }
        }

        draw();
    }, []);

    useEffect(() => {
        if (!isInView || phase !== 'idle') return;

        setPhase('matrix');
        startMatrix();

        const t1 = setTimeout(() => setPhase('converge'), 1200);
        const t2 = setTimeout(() => setPhase('portal'), 2000);
        const t3 = setTimeout(() => setPhase('done'), 3000);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            cancelAnimationFrame(animFrameRef.current);
        };
    }, [isInView, phase, startMatrix]);

    if (phase === 'done') {
        return <div ref={ref} className="h-4" />;
    }

    return (
        <div ref={ref} className="relative h-64 md:h-80 overflow-hidden" style={{ background: '#FAFAFA' }}>
            {/* Matrix rain canvas */}
            {(phase === 'matrix' || phase === 'converge') && (
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                    style={{ opacity: phase === 'converge' ? 0.6 : 1 }}
                />
            )}

            {/* Converging glow to center */}
            {phase === 'converge' && (
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Particles converging */}
                    {Array.from({ length: 12 }).map((_, i) => {
                        const angle = (i / 12) * Math.PI * 2;
                        const startX = Math.cos(angle) * 300;
                        const startY = Math.sin(angle) * 300;
                        return (
                            <motion.div
                                key={i}
                                className="absolute w-2 h-2 rounded-full"
                                style={{
                                    background: i % 2 === 0 ? '#6e48ff' : '#ff4ea1',
                                    boxShadow: `0 0 10px ${i % 2 === 0 ? '#6e48ff' : '#ff4ea1'}`,
                                    left: '50%',
                                    top: '50%',
                                }}
                                initial={{ x: startX, y: startY, opacity: 0, scale: 0 }}
                                animate={{ x: 0, y: 0, opacity: [0, 1, 1, 0.5], scale: [0, 1.5, 1, 0] }}
                                transition={{ duration: 0.8, ease: 'easeIn', delay: i * 0.03 }}
                            />
                        );
                    })}

                    {/* Center glow */}
                    <motion.div
                        className="w-4 h-4 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, #6e48ff, #ff4ea1)',
                            boxShadow: '0 0 30px rgba(110,72,255,0.8), 0 0 60px rgba(255,78,161,0.5)',
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 2, 4] }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                </motion.div>
            )}

            {/* Portal expanding */}
            {phase === 'portal' && (
                <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Radial gradient expanding from center */}
                    <motion.div
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, #1a1047 0%, #0a0e27 60%, #050816 100%)',
                        }}
                        initial={{ width: 0, height: 0 }}
                        animate={{ width: '200vw', height: '200vh' }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    />

                    {/* Neon ring */}
                    <motion.div
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                            border: '2px solid transparent',
                            borderImage: 'linear-gradient(135deg, #6e48ff, #ff4ea1) 1',
                            boxShadow: '0 0 30px rgba(110,72,255,0.6), 0 0 60px rgba(255,78,161,0.3)',
                        }}
                        initial={{ width: 10, height: 10, opacity: 1 }}
                        animate={{ width: 600, height: 600, opacity: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    />

                    {/* Center text */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center z-10"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 1.2] }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <span
                            className="text-2xl md:text-3xl font-bold"
                            style={{
                                background: 'linear-gradient(135deg, #6e48ff, #ff4ea1, #00d4ff)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            🤖 Welcome to the Future
                        </span>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
}
