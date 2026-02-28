'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const TRACK = {
    title: 'Melody As Is',
    artist: 'SUNO',
    src: '/audio/myspace-music.mp3',
};

const EQ_BARS = 16;

export default function AutoplayMusic() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [eqLevels, setEqLevels] = useState<number[]>(Array(EQ_BARS).fill(0));
    const eqInterval = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const audio = new Audio(TRACK.src);
        audio.volume = volume;
        audio.preload = 'metadata';
        audioRef.current = audio;

        audio.addEventListener('loadedmetadata', () => {
            setDuration(audio.duration);
        });

        audio.addEventListener('timeupdate', () => {
            setCurrentTime(audio.currentTime);
            if (audio.duration) {
                setProgress((audio.currentTime / audio.duration) * 100);
            }
        });

        audio.addEventListener('ended', () => {
            setIsPlaying(false);
            setProgress(0);
            setCurrentTime(0);
        });

        return () => {
            audio.pause();
            audio.src = '';
            if (eqInterval.current) clearInterval(eqInterval.current);
        };
    }, []);

    // Fake equalizer animation based on play state
    useEffect(() => {
        if (isPlaying) {
            eqInterval.current = setInterval(() => {
                setEqLevels(
                    Array.from({ length: EQ_BARS }, () => 15 + Math.random() * 85)
                );
            }, 120);
        } else {
            if (eqInterval.current) clearInterval(eqInterval.current);
            setEqLevels(Array(EQ_BARS).fill(8));
        }
        return () => {
            if (eqInterval.current) clearInterval(eqInterval.current);
        };
    }, [isPlaying]);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(() => { });
        }
        setIsPlaying(!isPlaying);
    };

    const handleStop = () => {
        if (!audioRef.current) return;
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
        setProgress(0);
        setCurrentTime(0);
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const v = parseFloat(e.target.value);
        setVolume(v);
        if (audioRef.current) {
            audioRef.current.volume = v;
        }
    };

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!audioRef.current || !duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const pct = x / rect.width;
        audioRef.current.currentTime = pct * duration;
    };

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return `${m}:${sec.toString().padStart(2, '0')}`;
    };

    return (
        <div className="w-full">
            {/* Player chrome — glossy metallic skin */}
            <div
                className="rounded-xl overflow-hidden"
                style={{
                    background: 'linear-gradient(180deg, #4a4a5a 0%, #2a2a3a 10%, #1a1a2a 90%, #0a0a1a 100%)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15)',
                }}
            >
                {/* Top bar */}
                <div className="px-4 py-2 flex items-center justify-between"
                    style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 100%)' }}
                >
                    <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">MySpace Player</span>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-red-500/70" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
                        <div className="w-2 h-2 rounded-full bg-green-500/70" />
                    </div>
                </div>

                {/* Equalizer visualization */}
                <div className="px-4 py-3 flex items-end justify-center gap-[3px] h-16">
                    {eqLevels.map((level, i) => (
                        <motion.div
                            key={i}
                            className="w-2 rounded-t-sm"
                            style={{
                                background: `linear-gradient(to top, #FF6600, #FF9900, ${level > 70 ? '#FF3300' : '#FFCC00'})`,
                                boxShadow: isPlaying ? `0 0 4px rgba(255,102,0,0.4)` : 'none',
                            }}
                            animate={{ height: `${level}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    ))}
                </div>

                {/* Track info */}
                <div className="px-4 py-2 text-center">
                    <p className="text-white text-sm font-bold truncate">{TRACK.title}</p>
                    <p className="text-gray-400 text-xs">{TRACK.artist}</p>
                </div>

                {/* Progress bar */}
                <div className="px-4 pb-1">
                    <div
                        className="relative h-2 bg-black/60 rounded-full cursor-pointer overflow-hidden border border-gray-700/50"
                        onClick={handleSeek}
                    >
                        <motion.div
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, #FF6600, #FF9900)',
                                boxShadow: '0 0 6px rgba(255,102,0,0.5)',
                            }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                        <span>{formatTime(currentTime)}</span>
                        <span>{duration ? formatTime(duration) : '--:--'}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className="px-4 py-3 flex items-center justify-center gap-4">
                    {/* Play/Pause */}
                    <button
                        onClick={togglePlay}
                        className="relative group w-12 h-12 rounded-full flex items-center justify-center"
                        style={{
                            background: 'linear-gradient(180deg, #FF9900, #FF6600, #FF3300)',
                            boxShadow: '0 2px 8px rgba(255,102,0,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
                        }}
                    >
                        <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/10 transition-colors" />
                        <span className="text-white text-xl relative">
                            {isPlaying ? '⏸' : '▶'}
                        </span>
                    </button>

                    {/* Stop */}
                    <button
                        onClick={handleStop}
                        className="relative group w-9 h-9 rounded-full flex items-center justify-center"
                        style={{
                            background: 'linear-gradient(180deg, #555, #333)',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                        }}
                    >
                        <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/10 transition-colors" />
                        <span className="text-white text-sm relative">⏹</span>
                    </button>
                </div>

                {/* Volume */}
                <div className="px-4 pb-4 flex items-center gap-3">
                    <span className="text-gray-400 text-xs">🔈</span>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="flex-1 h-1.5 appearance-none bg-gray-700 rounded-full outline-none cursor-pointer era2-volume-slider"
                    />
                    <span className="text-gray-400 text-xs">🔊</span>
                </div>
            </div>
        </div>
    );
}
