'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FilterDef {
    name: string;
    style: React.CSSProperties;
}

const FILTERS: FilterDef[] = [
    { name: 'Normal', style: {} },
    { name: 'Valencia', style: { filter: 'sepia(0.15) saturate(1.5) contrast(0.9) brightness(1.1)' } },
    { name: 'Nashville', style: { filter: 'sepia(0.25) contrast(1.2) brightness(1.05) saturate(1.3)' } },
    { name: 'X-Pro II', style: { filter: 'contrast(1.3) saturate(1.4) sepia(0.1) brightness(0.95)' } },
    { name: 'Lo-Fi', style: { filter: 'contrast(1.5) saturate(1.3) brightness(0.9)' } },
    { name: 'Inkwell', style: { filter: 'grayscale(1) contrast(1.1) brightness(1.05)' } },
];

export default function InstagramFilter() {
    const [activeFilter, setActiveFilter] = useState(0);
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(2847);
    const [showHeart, setShowHeart] = useState(false);

    const handleDoubleClick = () => {
        if (!liked) {
            setLiked(true);
            setLikeCount(c => c + 1);
        }
        setShowHeart(true);
        setTimeout(() => setShowHeart(false), 800);
    };

    const handleLikeToggle = () => {
        setLiked(prev => {
            setLikeCount(c => prev ? c - 1 : c + 1);
            return !prev;
        });
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            {/* Instagram Card */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                {/* Header */}
                <div className="flex items-center gap-3 p-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                            <span className="text-xs">📷</span>
                        </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">webevolution</span>
                </div>

                {/* Photo with filter */}
                <div
                    className="relative w-full aspect-square cursor-pointer overflow-hidden"
                    onDoubleClick={handleDoubleClick}
                    style={FILTERS[activeFilter].style}
                >
                    {/* Gradient photo placeholder */}
                    <div
                        className="w-full h-full"
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%)',
                        }}
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-white/30 text-8xl select-none">🌅</div>
                        </div>
                    </div>

                    {/* Double-tap heart */}
                    <AnimatePresence>
                        {showHeart && (
                            <motion.div
                                initial={{ scale: 0, opacity: 1 }}
                                animate={{ scale: 1.2, opacity: 1 }}
                                exit={{ scale: 1.5, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            >
                                <span className="text-7xl drop-shadow-lg">❤️</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Filter strip */}
                <div className="flex gap-1 px-3 py-2 overflow-x-auto">
                    {FILTERS.map((f, i) => (
                        <button
                            key={f.name}
                            onClick={() => setActiveFilter(i)}
                            className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full transition-all duration-200 ${activeFilter === i
                                    ? 'bg-blue-500 text-white font-semibold'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {f.name}
                        </button>
                    ))}
                </div>

                {/* Actions */}
                <div className="px-3 pb-1 flex items-center gap-4">
                    <button onClick={handleLikeToggle} className="transition-transform active:scale-125">
                        <motion.span
                            animate={liked ? { scale: [1, 1.3, 1] } : {}}
                            transition={{ duration: 0.3 }}
                            className="text-2xl"
                        >
                            {liked ? '❤️' : '🤍'}
                        </motion.span>
                    </button>
                    <span className="text-2xl">💬</span>
                    <span className="text-2xl">📤</span>
                </div>

                {/* Likes */}
                <div className="px-3 pb-3">
                    <p className="text-sm font-semibold text-gray-900">
                        {likeCount.toLocaleString()} likes
                    </p>
                    <p className="text-xs text-gray-400 mt-1">2 HOURS AGO</p>
                </div>
            </div>
        </div>
    );
}
