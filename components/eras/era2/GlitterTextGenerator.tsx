'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const COLOR_PRESETS = [
    { name: 'Gold', colors: ['#FFD700', '#FFA500', '#FF8C00', '#FFD700'], bg: 'from-yellow-600 to-amber-500' },
    { name: 'Pink', colors: ['#FF69B4', '#FF1493', '#FF00FF', '#FF69B4'], bg: 'from-pink-500 to-rose-500' },
    { name: 'Blue', colors: ['#00BFFF', '#1E90FF', '#4169E1', '#00BFFF'], bg: 'from-blue-500 to-cyan-400' },
    { name: 'Green', colors: ['#00FF7F', '#32CD32', '#7FFF00', '#00FF7F'], bg: 'from-green-500 to-emerald-400' },
    { name: 'Rainbow', colors: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#8B00FF'], bg: 'from-red-500 via-yellow-500 to-purple-500' },
];

export default function GlitterTextGenerator() {
    const [text, setText] = useState('THANKS 4 VISITING!');
    const [selectedColor, setSelectedColor] = useState(0);
    const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);
    const [copied, setCopied] = useState(false);
    const previewRef = useRef<HTMLDivElement>(null);

    // Generate sparkle positions
    useEffect(() => {
        const newSparkles = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: 8 + Math.random() * 16,
            delay: Math.random() * 2,
        }));
        setSparkles(newSparkles);
    }, [text]);

    const currentColors = COLOR_PRESETS[selectedColor].colors;

    const gradientCSS = `linear-gradient(90deg, ${currentColors.join(', ')})`;

    const handleCopy = () => {
        const code = `<span style="background:${gradientCSS};-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:bold;font-size:24px;animation:glitter 1.5s ease-in-out infinite">${text}</span>`;
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="w-full space-y-4">
            {/* Input */}
            <div className="relative">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={30}
                    placeholder="Enter your text..."
                    className="w-full px-4 py-2.5 bg-gray-900/80 border-2 border-gray-600 rounded-lg text-white text-sm font-bold focus:outline-none focus:border-pink-500 transition-colors placeholder:text-gray-500"
                    style={{
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.1)',
                    }}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                    {text.length}/30
                </span>
            </div>

            {/* Color presets */}
            <div className="flex gap-2 justify-center flex-wrap">
                {COLOR_PRESETS.map((preset, idx) => (
                    <button
                        key={preset.name}
                        onClick={() => setSelectedColor(idx)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all duration-200 bg-gradient-to-r ${preset.bg} ${selectedColor === idx
                                ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900 scale-110 shadow-lg'
                                : 'opacity-60 hover:opacity-100'
                            }`}
                    >
                        <span className="text-white drop-shadow">{preset.name}</span>
                    </button>
                ))}
            </div>

            {/* Preview */}
            <div
                ref={previewRef}
                className="relative overflow-hidden bg-black/60 border-2 border-gray-600 rounded-lg p-6 min-h-[80px] flex items-center justify-center"
                style={{
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.6)',
                }}
            >
                {/* Sparkle particles */}
                {sparkles.map((sparkle) => (
                    <motion.div
                        key={sparkle.id}
                        className="absolute pointer-events-none"
                        style={{
                            left: `${sparkle.x}%`,
                            top: `${sparkle.y}%`,
                            fontSize: sparkle.size,
                        }}
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0.3, 1.2, 0.3],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: sparkle.delay,
                            ease: 'easeInOut',
                        }}
                    >
                        ✦
                    </motion.div>
                ))}

                {/* Glitter text */}
                {text && (
                    <motion.div
                        className="relative z-10 text-2xl md:text-3xl font-black text-center select-none"
                        style={{
                            background: gradientCSS,
                            backgroundSize: '200% 100%',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.5))',
                        }}
                        animate={{
                            backgroundPosition: ['0% 50%', '200% 50%'],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear',
                        }}
                    >
                        ✨ {text} ✨
                    </motion.div>
                )}
            </div>

            {/* Copy button */}
            <button
                onClick={handleCopy}
                className="w-full relative group overflow-hidden rounded-lg py-2"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-gray-500 via-gray-600 to-gray-700 group-hover:from-gray-400 group-hover:via-gray-500 group-hover:to-gray-600 transition-all" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                <div className="absolute inset-0 border border-white/20 rounded-lg" />
                <span className="relative text-white text-sm font-bold tracking-wide">
                    {copied ? '✅ Copied!' : '📋 Copy ✨ Code'}
                </span>
            </button>
        </div>
    );
}
