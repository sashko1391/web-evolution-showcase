'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AI_RESPONSE = `Чудове питання! 🚀 Сучасний сайт — це не просто HTML-сторінка, це цілий досвід. Починаємо з ідеї, додаємо дизайн, анімації, інтерактивність... І ось у вас вже не сайт, а мистецтво. Готові створити щось особливе?`;

interface Message {
    role: 'user' | 'assistant';
    content: string;
    isTyping?: boolean;
}

export default function ChatGPTTyping() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [typedText, setTypedText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Only scroll the chat container (not the page) when messages change
    useEffect(() => {
        if (!hasStarted) return;
        const container = chatContainerRef.current;
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }, [messages, typedText, hasStarted]);

    const startConversation = () => {
        if (hasStarted) return;
        setHasStarted(true);

        // Add user message
        setMessages([{ role: 'user', content: 'Як створити сайт?' }]);

        // Start AI typing after a brief pause
        setTimeout(() => {
            setIsTyping(true);
            let i = 0;
            setTypedText('');

            const typeInterval = setInterval(() => {
                if (i < AI_RESPONSE.length) {
                    setTypedText(AI_RESPONSE.slice(0, i + 1));
                    i++;
                } else {
                    clearInterval(typeInterval);
                    setIsTyping(false);
                    setMessages(prev => [
                        ...prev,
                        { role: 'assistant', content: AI_RESPONSE },
                    ]);
                    setTypedText('');
                }
            }, 30);

            return () => clearInterval(typeInterval);
        }, 800);
    };

    const resetConversation = () => {
        setMessages([]);
        setIsTyping(false);
        setHasStarted(false);
        setTypedText('');
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Chat Window */}
            <div className="rounded-2xl overflow-hidden"
                style={{
                    background: 'rgba(52, 53, 65, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm"
                            style={{
                                background: 'linear-gradient(135deg, #6e48ff, #ff4ea1)',
                            }}
                        >
                            🤖
                        </div>
                        <span className="text-white text-sm font-medium">AI Асистент</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-green-400 text-xs">Online</span>
                    </div>
                </div>

                {/* Messages */}
                <div ref={chatContainerRef} className="p-4 min-h-[200px] max-h-[260px] overflow-y-auto space-y-3"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.2) transparent' }}
                >
                    {!hasStarted && (
                        <div className="text-center text-gray-500 text-sm py-8">
                            Натисніть &quot;Надіслати&quot; щоб почати розмову
                        </div>
                    )}

                    <AnimatePresence>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${msg.role === 'user'
                                        ? 'text-white'
                                        : 'text-gray-200'
                                        }`}
                                    style={{
                                        background: msg.role === 'user'
                                            ? 'linear-gradient(135deg, #6e48ff, #8b5cf6)'
                                            : 'rgba(255,255,255,0.08)',
                                    }}
                                >
                                    {msg.content}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Typing indicator */}
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-start"
                        >
                            <div
                                className="max-w-[85%] rounded-2xl px-4 py-2 text-sm text-gray-200 leading-relaxed"
                                style={{ background: 'rgba(255,255,255,0.08)' }}
                            >
                                {typedText}
                                <span className="inline-block w-[2px] h-4 bg-white ml-0.5 align-middle"
                                    style={{ animation: 'typing-cursor 0.8s infinite' }}
                                />
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="px-4 py-3 flex gap-2"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <div className="flex-1 rounded-xl px-4 py-2 text-sm text-gray-400"
                        style={{ background: 'rgba(255,255,255,0.05)' }}
                    >
                        {!hasStarted ? 'Як створити сайт?' : 'Напишіть повідомлення...'}
                    </div>
                    <button
                        onClick={hasStarted && !isTyping ? resetConversation : startConversation}
                        disabled={isTyping}
                        className="px-4 py-2 rounded-xl text-white text-sm font-medium transition-all duration-300 disabled:opacity-50"
                        style={{
                            background: 'linear-gradient(135deg, #6e48ff, #ff4ea1)',
                        }}
                    >
                        {hasStarted && !isTyping ? '↻' : '➤'}
                    </button>
                </div>
            </div>
        </div>
    );
}
