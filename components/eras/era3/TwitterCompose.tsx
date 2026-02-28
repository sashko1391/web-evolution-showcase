'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MAX_CHARS = 140;

export default function TwitterCompose() {
    const [text, setText] = useState('');
    const [tweeted, setTweeted] = useState(false);
    const [lastTweet, setLastTweet] = useState('');

    const remaining = MAX_CHARS - text.length;
    const isOverLimit = remaining < 0;
    const isNearLimit = remaining <= 20 && remaining > 0;
    const canTweet = text.trim().length > 0 && !isOverLimit;

    const handleTweet = () => {
        if (!canTweet) return;
        setLastTweet(text);
        setText('');
        setTweeted(true);
        setTimeout(() => setTweeted(false), 3000);
    };

    const getCounterColor = () => {
        if (isOverLimit) return '#e0245e';
        if (remaining <= 10) return '#e0245e';
        if (isNearLimit) return '#ffad1f';
        return '#657786';
    };

    const progressPct = Math.min((text.length / MAX_CHARS) * 100, 100);

    return (
        <div className="w-full max-w-sm mx-auto">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🐦</span>
                        <span className="font-bold text-[#1DA1F2] text-sm">Compose Tweet</span>
                    </div>
                    <span className="text-xs text-gray-400">140 characters max</span>
                </div>

                {/* Compose Area */}
                <div className="p-4">
                    <div className="flex gap-3">
                        {/* Avatar */}
                        <div className="w-10 h-10 rounded-full bg-[#1DA1F2] flex-shrink-0 flex items-center justify-center text-white text-sm font-bold">
                            🥚
                        </div>

                        {/* Input */}
                        <div className="flex-1">
                            <textarea
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="What's happening?"
                                className="w-full resize-none border-none outline-none text-gray-800 text-base placeholder-gray-400 bg-transparent"
                                rows={3}
                                style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
                    {/* Actions */}
                    <div className="flex items-center gap-3 text-[#1DA1F2] text-lg">
                        <span className="cursor-pointer hover:opacity-70 transition-opacity">📷</span>
                        <span className="cursor-pointer hover:opacity-70 transition-opacity">📊</span>
                        <span className="cursor-pointer hover:opacity-70 transition-opacity">📍</span>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Circular progress / counter */}
                        {text.length > 0 && (
                            <div className="flex items-center gap-2">
                                {/* SVG circle */}
                                <div className="relative w-7 h-7">
                                    <svg className="w-7 h-7 -rotate-90" viewBox="0 0 28 28">
                                        <circle
                                            cx="14"
                                            cy="14"
                                            r="11"
                                            fill="none"
                                            stroke="#e1e8ed"
                                            strokeWidth="2.5"
                                        />
                                        <circle
                                            cx="14"
                                            cy="14"
                                            r="11"
                                            fill="none"
                                            stroke={getCounterColor()}
                                            strokeWidth="2.5"
                                            strokeDasharray={`${(progressPct / 100) * 69.1} 69.1`}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    {remaining <= 20 && (
                                        <div
                                            className="absolute inset-0 flex items-center justify-center text-[10px] font-bold"
                                            style={{ color: getCounterColor() }}
                                        >
                                            {remaining}
                                        </div>
                                    )}
                                </div>

                                {/* Divider */}
                                <div className="w-px h-6 bg-gray-200" />
                            </div>
                        )}

                        {/* Tweet button */}
                        <button
                            onClick={handleTweet}
                            disabled={!canTweet}
                            className={`px-5 py-1.5 rounded-full font-bold text-sm text-white transition-all duration-200 ${canTweet
                                    ? 'bg-[#1DA1F2] hover:bg-[#1a91da] active:scale-95 shadow-sm'
                                    : 'bg-[#1DA1F2]/50 cursor-not-allowed'
                                }`}
                        >
                            Tweet
                        </button>
                    </div>
                </div>

                {/* Tweeted confirmation */}
                <AnimatePresence>
                    {tweeted && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <div className="bg-[#1DA1F2]/5 border-t border-[#1DA1F2]/20 p-3">
                                <p className="text-xs text-[#1DA1F2] font-semibold mb-1">✓ Tweet posted!</p>
                                <p className="text-xs text-gray-600 italic">&quot;{lastTweet}&quot;</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
