'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FacebookLike() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(1234567);
    const [showBurst, setShowBurst] = useState(false);

    const handleLike = () => {
        if (!liked) {
            setShowBurst(true);
            setTimeout(() => setShowBurst(false), 600);
        }
        setLiked(prev => {
            setLikeCount(c => prev ? c - 1 : c + 1);
            return !prev;
        });
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            {/* Facebook Post Card */}
            <div className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden">
                {/* Post Header */}
                <div className="flex items-center gap-3 p-3">
                    <div className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center text-white font-bold text-sm">
                        WE
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-900">Web Evolution</p>
                        <p className="text-xs text-gray-500">2 hrs · 🌐</p>
                    </div>
                </div>

                {/* Post Content */}
                <div className="px-3 pb-3">
                    <p className="text-sm text-gray-800 leading-relaxed">
                        Пам&apos;ятаєте коли &quot;лайк&quot; змінив інтернет? 👍
                        <br />
                        Один клік — і весь світ знає, що вам подобається.
                    </p>
                </div>

                {/* Like Count */}
                <div className="px-3 pb-2 flex items-center gap-1.5 text-gray-500 text-sm border-b border-gray-200">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#1877F2]">
                        <span className="text-white text-xs">👍</span>
                    </span>
                    <motion.span
                        key={likeCount}
                        initial={{ y: liked ? -10 : 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        {likeCount.toLocaleString()}
                    </motion.span>
                </div>

                {/* Action Buttons */}
                <div className="flex relative">
                    {/* Like Button */}
                    <button
                        onClick={handleLike}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-gray-100 ${liked ? 'text-[#1877F2]' : 'text-gray-600'
                            }`}
                    >
                        <motion.span
                            animate={liked ? { scale: [1, 1.4, 1], rotate: [0, -15, 0] } : {}}
                            transition={{ duration: 0.3 }}
                            className="text-lg"
                        >
                            👍
                        </motion.span>
                        {liked ? 'Liked' : 'Like'}
                    </button>

                    {/* Comment Button */}
                    <button className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                        💬 Comment
                    </button>

                    {/* Share Button */}
                    <button className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                        ↗️ Share
                    </button>

                    {/* Burst animation */}
                    <AnimatePresence>
                        {showBurst && (
                            <>
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ x: 60, y: 20, opacity: 1, scale: 1 }}
                                        animate={{
                                            x: 60 + Math.cos((i * Math.PI * 2) / 6) * 50,
                                            y: 20 + Math.sin((i * Math.PI * 2) / 6) * 40 - 20,
                                            opacity: 0,
                                            scale: 0.4,
                                        }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.5, ease: 'easeOut' }}
                                        className="absolute text-sm pointer-events-none"
                                    >
                                        👍
                                    </motion.span>
                                ))}
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
