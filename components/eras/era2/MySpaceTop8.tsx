'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface Friend {
    id: number;
    name: string;
    emoji: string;
    color: string;
}

const DEFAULT_FRIENDS: Friend[] = [
    { id: 1, name: 'Леонід Данилович', emoji: '🤵', color: 'from-yellow-400 to-orange-500' },
    { id: 2, name: 'xXDarkAngelXx', emoji: '🖤', color: 'from-purple-500 to-pink-600' },
    { id: 3, name: '~*Katie*~', emoji: '💖', color: 'from-pink-400 to-rose-500' },
    { id: 4, name: 'sk8erboi_99', emoji: '🛹', color: 'from-green-400 to-emerald-600' },
    { id: 5, name: 'MCR_fan♥', emoji: '🎸', color: 'from-red-500 to-red-800' },
    { id: 6, name: '♫ DJ_Mike ♫', emoji: '🎧', color: 'from-blue-400 to-indigo-600' },
    { id: 7, name: 'SuNsHiNe_92', emoji: '☀️', color: 'from-amber-300 to-yellow-500' },
    { id: 8, name: 'emo_queen', emoji: '🥀', color: 'from-gray-600 to-gray-900' },
];

export default function MySpaceTop8() {
    const [friends, setFriends] = useState<Friend[]>(DEFAULT_FRIENDS);
    const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
    const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

    const handleDragStart = (idx: number) => {
        setDraggedIdx(idx);
    };

    const handleDragOver = (e: React.DragEvent, idx: number) => {
        e.preventDefault();
        setDragOverIdx(idx);
    };

    const handleDrop = (idx: number) => {
        if (draggedIdx === null || draggedIdx === idx) {
            setDraggedIdx(null);
            setDragOverIdx(null);
            return;
        }

        const updated = [...friends];
        const [dragged] = updated.splice(draggedIdx, 1);
        updated.splice(idx, 0, dragged);
        setFriends(updated);
        setDraggedIdx(null);
        setDragOverIdx(null);
    };

    const handleDragEnd = () => {
        setDraggedIdx(null);
        setDragOverIdx(null);
    };

    return (
        <div className="w-full">
            {/* MySpace-style header */}
            <div className="bg-gradient-to-r from-[#003366] to-[#336699] p-3 rounded-t-lg border-b-2 border-[#6699CC]">
                <h4 className="text-white font-bold text-sm tracking-wide">
                    👥 {`My`} Top 8 Friends
                </h4>
            </div>

            {/* Friends grid */}
            <div className="bg-gradient-to-b from-[#b0c4de]/20 to-[#003366]/10 p-4 rounded-b-lg">
                <div className="grid grid-cols-4 gap-3">
                    {friends.map((friend, idx) => (
                        <motion.div
                            key={friend.id}
                            draggable
                            onDragStart={() => handleDragStart(idx)}
                            onDragOver={(e) => handleDragOver(e as unknown as React.DragEvent, idx)}
                            onDrop={() => handleDrop(idx)}
                            onDragEnd={handleDragEnd}
                            layout
                            whileHover={{ scale: 1.08, y: -4 }}
                            whileTap={{ scale: 0.95 }}
                            className={`relative cursor-grab active:cursor-grabbing transition-all duration-200 ${dragOverIdx === idx ? 'ring-2 ring-pink-400 ring-offset-2 ring-offset-transparent' : ''
                                } ${draggedIdx === idx ? 'opacity-40' : ''}`}
                        >
                            {/* Rank badge */}
                            <div className="absolute -top-1.5 -left-1.5 z-10 w-5 h-5 rounded-full bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center shadow-lg">
                                <span className="text-white text-[10px] font-bold">{idx + 1}</span>
                            </div>

                            {/* Card */}
                            <div className="bg-gradient-to-b from-white/90 to-gray-200/90 rounded-lg overflow-hidden border border-gray-400/50 shadow-md hover:shadow-xl transition-shadow">
                                {/* Avatar area */}
                                <div className={`h-16 bg-gradient-to-br ${friend.color} flex items-center justify-center`}>
                                    <span className="text-3xl drop-shadow-lg">{friend.emoji}</span>
                                </div>

                                {/* Name */}
                                <div className="p-1.5 text-center">
                                    <p className="text-[10px] font-bold text-gray-800 truncate leading-tight">
                                        {friend.name}
                                    </p>
                                    <p className="text-[8px] text-blue-600 underline cursor-pointer mt-0.5">
                                        view profile
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <p className="text-center text-gray-400 text-[10px] mt-3 italic">
                    ✋ Drag to reorder your Top 8!
                </p>
            </div>
        </div>
    );
}
