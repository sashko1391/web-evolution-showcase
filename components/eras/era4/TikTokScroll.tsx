'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoCard {
    id: number;
    username: string;
    description: string;
    likes: string;
    comments: string;
    shares: string;
    gradient: string;
    emoji: string;
}

const VIDEOS: VideoCard[] = [
    {
        id: 1,
        username: '@web_dev_ua',
        description: 'Як я зробив цей сайт за 7 днів 🔥 #webdev #react',
        likes: '2.4M',
        comments: '12K',
        shares: '8.1K',
        gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
        emoji: '💻',
    },
    {
        id: 2,
        username: '@design_master',
        description: 'AI генерує дизайн за 10 секунд 🤯 #ai #design',
        likes: '1.8M',
        comments: '9.2K',
        shares: '5.6K',
        gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
        emoji: '🎨',
    },
    {
        id: 3,
        username: '@code_tips',
        description: 'Темна тема або світла? Результат вас здивує 😱 #darkmode',
        likes: '956K',
        comments: '4.1K',
        shares: '2.3K',
        gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
        emoji: '🌙',
    },
];

export default function TikTokScroll() {
    const [likedVideos, setLikedVideos] = useState<Set<number>>(new Set());
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleLike = (id: number) => {
        setLikedVideos(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const goNext = () => {
        setActiveIndex(prev => Math.min(prev + 1, VIDEOS.length - 1));
    };

    const goPrev = () => {
        setActiveIndex(prev => Math.max(prev - 1, 0));
    };

    const video = VIDEOS[activeIndex];

    return (
        <div className="w-full max-w-xs mx-auto">
            {/* Phone Frame */}
            <div className="rounded-[2rem] overflow-hidden relative"
                style={{
                    background: '#000',
                    border: '3px solid rgba(255,255,255,0.15)',
                    aspectRatio: '9/14',
                }}
            >
                {/* Video Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={video.id}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ background: video.gradient }}
                    >
                        <span className="text-7xl">{video.emoji}</span>
                    </motion.div>
                </AnimatePresence>

                {/* Right Side Actions */}
                <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-10">
                    {/* Like Button */}
                    <button onClick={() => toggleLike(video.id)} className="flex flex-col items-center">
                        <motion.div
                            animate={likedVideos.has(video.id) ? { scale: [1, 1.4, 1] } : {}}
                            transition={{ duration: 0.3 }}
                        >
                            <span className="text-2xl">
                                {likedVideos.has(video.id) ? '❤️' : '🤍'}
                            </span>
                        </motion.div>
                        <span className="text-white text-xs mt-0.5 font-medium">{video.likes}</span>
                    </button>

                    {/* Comment */}
                    <div className="flex flex-col items-center">
                        <span className="text-2xl">💬</span>
                        <span className="text-white text-xs mt-0.5 font-medium">{video.comments}</span>
                    </div>

                    {/* Share */}
                    <div className="flex flex-col items-center">
                        <span className="text-2xl">↗️</span>
                        <span className="text-white text-xs mt-0.5 font-medium">{video.shares}</span>
                    </div>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-4 left-3 right-14 z-10">
                    <p className="text-white font-bold text-sm drop-shadow-lg">{video.username}</p>
                    <p className="text-white/90 text-xs mt-1 leading-relaxed drop-shadow-lg">{video.description}</p>
                </div>

                {/* Navigation Arrows */}
                <div className="absolute inset-0 flex flex-col z-20">
                    <button
                        onClick={goPrev}
                        className="flex-1 w-full cursor-pointer"
                        style={{ background: activeIndex > 0 ? 'transparent' : 'none' }}
                        disabled={activeIndex === 0}
                    />
                    <button
                        onClick={goNext}
                        className="flex-1 w-full cursor-pointer"
                        style={{ background: activeIndex < VIDEOS.length - 1 ? 'transparent' : 'none' }}
                        disabled={activeIndex === VIDEOS.length - 1}
                    />
                </div>

                {/* Scroll Indicators */}
                <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex flex-col gap-1 z-10">
                    {VIDEOS.map((_, i) => (
                        <div
                            key={i}
                            className="w-1 rounded-full transition-all duration-300"
                            style={{
                                height: i === activeIndex ? '16px' : '6px',
                                background: i === activeIndex
                                    ? 'white'
                                    : 'rgba(255,255,255,0.4)',
                            }}
                        />
                    ))}
                </div>

                {/* Top bar */}
                <div className="absolute top-3 left-0 right-0 flex justify-center gap-4 z-10">
                    <span className="text-white/50 text-xs font-medium">Following</span>
                    <span className="text-white text-xs font-bold border-b border-white pb-0.5">For You</span>
                </div>
            </div>

            <p className="text-center text-gray-500 text-xs mt-3">
                Натисніть верх/низ для перегортання
            </p>
        </div>
    );
}
