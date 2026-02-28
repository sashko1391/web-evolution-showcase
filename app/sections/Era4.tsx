'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ChatGPTTyping from '@/components/eras/era4/ChatGPTTyping';
import AIImageGenerator from '@/components/eras/era4/AIImageGenerator';
import TikTokScroll from '@/components/eras/era4/TikTokScroll';
import DarkModeToggle from '@/components/eras/era4/DarkModeToggle';

function CulturalMoment({
    title,
    icon,
    children,
    delay = 0,
    hoverColor = 'rgba(110,72,255,0.5)',
}: {
    title: string;
    icon: string;
    children: React.ReactNode;
    delay?: number;
    hoverColor?: string;
}) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="rounded-3xl p-6 md:p-8 transition-all duration-500"
            style={{
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${isHovered ? hoverColor : 'rgba(255,255,255,0.08)'}`,
                boxShadow: isHovered
                    ? `0 8px 32px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.1), 0 0 60px ${hoverColor.replace('0.5', '0.15')}`
                    : '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.1)',
            }}
        >
            <div className="text-center mb-5">
                <span className="text-4xl md:text-5xl">{icon}</span>
                <h3 className="text-lg md:text-xl font-bold text-white mt-2">{title}</h3>
            </div>
            {children}
        </motion.div>
    );
}

export default function Era4() {
    return (
        <section
            className="relative min-h-screen overflow-hidden py-20 px-4"
            style={{
                background: 'radial-gradient(ellipse at 50% 0%, #1a1047 0%, #0a0e27 60%, #050816 100%)',
            }}
        >
            {/* Decorative glow orbs */}
            <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full blur-[120px] pointer-events-none"
                style={{ background: 'rgba(110,72,255,0.15)' }}
            />
            <div className="absolute top-[40%] right-[5%] w-80 h-80 rounded-full blur-[120px] pointer-events-none"
                style={{ background: 'rgba(255,78,161,0.1)' }}
            />
            <div className="absolute bottom-20 left-[30%] w-72 h-72 rounded-full blur-[120px] pointer-events-none"
                style={{ background: 'rgba(0,212,255,0.08)' }}
            />

            {/* Animated grid pattern */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative z-10 max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="text-center mb-16 md:mb-20"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-block mb-4 px-5 py-2 rounded-full text-sm font-medium"
                        style={{
                            background: 'rgba(110,72,255,0.15)',
                            border: '1px solid rgba(110,72,255,0.3)',
                            color: '#a78bfa',
                        }}
                    >
                        ERA 4 · THE FUTURE
                    </motion.div>

                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
                        <span
                            className="era4-gradient-text"
                            style={{
                                background: 'linear-gradient(135deg, #6e48ff 0%, #ff4ea1 50%, #00d4ff 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundSize: '200% 200%',
                                animation: 'gradient-shift 4s ease infinite',
                            }}
                        >
                            🤖 2020-2024
                        </span>
                    </h2>
                    <p className="text-gray-400 text-xl md:text-2xl font-light">
                        Майбутнє вже тут
                    </p>

                    {/* Decorative line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="mx-auto mt-8 h-px w-48"
                        style={{
                            background: 'linear-gradient(90deg, transparent, rgba(110,72,255,0.5), transparent)',
                        }}
                    />
                </motion.div>

                {/* Cultural Moments Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {/* 1. ChatGPT Typing */}
                    <CulturalMoment
                        title="AI Асистент"
                        icon="🤖"
                        delay={0.1}
                        hoverColor="rgba(110,72,255,0.5)"
                    >
                        <ChatGPTTyping />
                    </CulturalMoment>

                    {/* 2. AI Image Generator */}
                    <CulturalMoment
                        title="AI Генерація"
                        icon="🎨"
                        delay={0.2}
                        hoverColor="rgba(255,78,161,0.5)"
                    >
                        <AIImageGenerator />
                    </CulturalMoment>

                    {/* 3. TikTok Scroll */}
                    <CulturalMoment
                        title="For You Page"
                        icon="🎬"
                        delay={0.3}
                        hoverColor="rgba(0,212,255,0.5)"
                    >
                        <TikTokScroll />
                    </CulturalMoment>

                    {/* 4. Dark Mode Toggle */}
                    <CulturalMoment
                        title="Dark Mode"
                        icon="🌙"
                        delay={0.4}
                        hoverColor="rgba(162,155,254,0.5)"
                    >
                        <DarkModeToggle />
                    </CulturalMoment>
                </div>

                {/* Final CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center mt-20 md:mt-28"
                >
                    <div
                        className="inline-block rounded-3xl p-8 md:p-12 max-w-2xl mx-auto"
                        style={{
                            background: 'rgba(255,255,255,0.03)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                        }}
                    >
                        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-2">
                            І ось де ми зараз. <span className="text-white font-bold">2024 рік.</span>
                        </p>
                        <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
                            Створюємо не просто сайти, а досвіди, які запам'ятовуються.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-2xl text-white font-bold text-lg transition-all duration-300"
                            style={{
                                background: 'linear-gradient(135deg, #6e48ff, #ff4ea1)',
                                boxShadow: '0 0 30px rgba(110,72,255,0.4), 0 0 60px rgba(255,78,161,0.2)',
                            }}
                        >
                            Готові створити щось вражаюче? ✨
                        </motion.button>
                    </div>

                    {/* Bottom info */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="mt-12"
                    >
                        <p className="text-gray-600 text-sm">
                            Епоха AI, glassmorphism та безмежних можливостей
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
