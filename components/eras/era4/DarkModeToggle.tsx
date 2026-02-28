'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DarkModeToggle() {
    const [isDark, setIsDark] = useState(true);

    return (
        <div className="w-full max-w-sm mx-auto">
            {/* Toggle Button */}
            <div className="flex justify-center mb-5">
                <button
                    onClick={() => setIsDark(!isDark)}
                    className="relative w-20 h-10 rounded-full transition-all duration-500"
                    style={{
                        background: isDark
                            ? 'linear-gradient(135deg, #1a1a2e, #16213e)'
                            : 'linear-gradient(135deg, #74b9ff, #a29bfe)',
                        boxShadow: isDark
                            ? '0 0 20px rgba(110,72,255,0.3), inset 0 1px 1px rgba(255,255,255,0.1)'
                            : '0 0 20px rgba(116,185,255,0.3), inset 0 1px 1px rgba(255,255,255,0.3)',
                    }}
                >
                    <motion.div
                        className="absolute top-1 w-8 h-8 rounded-full flex items-center justify-center text-lg"
                        animate={{
                            left: isDark ? '2.5rem' : '0.25rem',
                            rotate: isDark ? 360 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        style={{
                            background: isDark
                                ? 'linear-gradient(135deg, #2d3436, #636e72)'
                                : 'linear-gradient(135deg, #fdcb6e, #f39c12)',
                            boxShadow: isDark
                                ? '0 0 12px rgba(255,255,255,0.15)'
                                : '0 0 12px rgba(253,203,110,0.5)',
                        }}
                    >
                        {isDark ? '🌙' : '☀️'}
                    </motion.div>

                    {/* Stars in dark mode */}
                    <AnimatePresence>
                        {isDark && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    className="absolute top-2 left-2 w-1 h-1 bg-white rounded-full"
                                />
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 0.7, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="absolute top-4 left-5 w-0.5 h-0.5 bg-white rounded-full"
                                />
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 0.5, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="absolute top-6 left-3 w-0.5 h-0.5 bg-white rounded-full"
                                />
                            </>
                        )}
                    </AnimatePresence>
                </button>
            </div>

            {/* Sample Card */}
            <motion.div
                animate={{
                    backgroundColor: isDark ? 'rgba(15, 15, 30, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl p-5 border"
                style={{
                    backdropFilter: 'blur(20px)',
                }}
            >
                <motion.div
                    animate={{ color: isDark ? '#ffffff' : '#1a1a2e' }}
                    transition={{ duration: 0.5 }}
                    className="font-bold text-base mb-2"
                >
                    Сучасний дизайн
                </motion.div>

                <motion.p
                    animate={{ color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(26,26,46,0.6)' }}
                    transition={{ duration: 0.5 }}
                    className="text-sm leading-relaxed mb-4"
                >
                    Dark mode — не просто тренд, а необхідність для комфорту очей та естетики.
                </motion.p>

                {/* Stats Row */}
                <div className="flex gap-3">
                    {[
                        { label: 'Users', value: '87%' },
                        { label: 'Rating', value: '4.9' },
                        { label: 'Speed', value: '0.3s' },
                    ].map((stat) => (
                        <motion.div
                            key={stat.label}
                            animate={{
                                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                            }}
                            transition={{ duration: 0.5 }}
                            className="flex-1 rounded-xl p-2.5 text-center"
                        >
                            <motion.div
                                animate={{ color: isDark ? '#ff4ea1' : '#6e48ff' }}
                                transition={{ duration: 0.5 }}
                                className="text-lg font-bold"
                            >
                                {stat.value}
                            </motion.div>
                            <motion.div
                                animate={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}
                                transition={{ duration: 0.5 }}
                                className="text-xs mt-0.5"
                            >
                                {stat.label}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
