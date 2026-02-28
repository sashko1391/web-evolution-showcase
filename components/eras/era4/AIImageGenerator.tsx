'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROMPTS = [
    'Кіт-космонавт, стиль Ван Гога',
    'Місто майбутнього, неон, кіберпанк',
    'Дракон з кристалів, фентезі арт',
    'Підводний палац, акварель',
];

// Generate a deterministic gradient based on prompt text
function getGradientForPrompt(prompt: string): string {
    const hash = prompt.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hue1 = hash % 360;
    const hue2 = (hash * 7) % 360;
    const hue3 = (hash * 13) % 360;
    return `linear-gradient(135deg, 
    hsl(${hue1}, 80%, 50%) 0%, 
    hsl(${hue2}, 70%, 40%) 50%, 
    hsl(${hue3}, 90%, 60%) 100%)`;
}

export default function AIImageGenerator() {
    const [prompt, setPrompt] = useState(PROMPTS[0]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [progress, setProgress] = useState(0);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [noiseOpacity, setNoiseOpacity] = useState(1);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Draw noise on canvas
    useEffect(() => {
        if (!isGenerating && !generatedImage) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = 280;
        canvas.height = 280;

        if (noiseOpacity > 0) {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            for (let i = 0; i < imageData.data.length; i += 4) {
                const val = Math.random() * 255;
                imageData.data[i] = val;
                imageData.data[i + 1] = val;
                imageData.data[i + 2] = val;
                imageData.data[i + 3] = noiseOpacity * 255;
            }
            ctx.putImageData(imageData, 0, 0);
        }
    }, [isGenerating, noiseOpacity, generatedImage]);

    const generate = () => {
        if (isGenerating) return;
        setIsGenerating(true);
        setProgress(0);
        setGeneratedImage(null);
        setNoiseOpacity(1);

        const gradient = getGradientForPrompt(prompt);
        let p = 0;

        const interval = setInterval(() => {
            p += Math.random() * 4 + 1;
            if (p >= 100) {
                p = 100;
                clearInterval(interval);
                setGeneratedImage(gradient);
                setIsGenerating(false);
            }
            setProgress(Math.min(100, Math.round(p)));
            setNoiseOpacity(Math.max(0, 1 - p / 100));
        }, 80);
    };

    const cyclePrompt = () => {
        const currentIndex = PROMPTS.indexOf(prompt);
        const nextIndex = (currentIndex + 1) % PROMPTS.length;
        setPrompt(PROMPTS[nextIndex]);
        setGeneratedImage(null);
        setProgress(0);
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            <div className="rounded-2xl overflow-hidden p-5"
                style={{
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}
            >
                {/* Prompt Input */}
                <div className="mb-4">
                    <label className="text-xs text-gray-400 mb-1.5 block font-medium">Prompt</label>
                    <div
                        className="rounded-xl px-4 py-3 text-sm text-gray-200 cursor-pointer flex items-center justify-between"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                        onClick={cyclePrompt}
                    >
                        <span>{prompt}</span>
                        <span className="text-gray-500 text-xs ml-2">↻</span>
                    </div>
                </div>

                {/* Generate Button */}
                <button
                    onClick={generate}
                    disabled={isGenerating}
                    className="w-full py-3 rounded-xl text-white font-bold text-sm transition-all duration-300 disabled:opacity-50 mb-4"
                    style={{
                        background: 'linear-gradient(135deg, #6e48ff, #ff4ea1)',
                        boxShadow: '0 0 20px rgba(110,72,255,0.4), 0 0 40px rgba(255,78,161,0.2)',
                    }}
                >
                    {isGenerating ? `Генерація... ${progress}%` : '✨ Generate'}
                </button>

                {/* Image Area */}
                <div className="relative aspect-square rounded-xl overflow-hidden"
                    style={{ background: 'rgba(0,0,0,0.3)' }}
                >
                    {/* Generated gradient image */}
                    <AnimatePresence>
                        {generatedImage && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0"
                                style={{ background: generatedImage }}
                            />
                        )}
                    </AnimatePresence>

                    {/* Noise overlay */}
                    {(isGenerating || noiseOpacity > 0) && (
                        <canvas
                            ref={canvasRef}
                            className="absolute inset-0 w-full h-full"
                            style={{ opacity: noiseOpacity, mixBlendMode: 'screen' }}
                        />
                    )}

                    {/* Progress bar */}
                    {isGenerating && (
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                            <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.2)' }}>
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ background: 'linear-gradient(90deg, #6e48ff, #ff4ea1)', width: `${progress}%` }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Placeholder */}
                    {!isGenerating && !generatedImage && (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-sm">
                            Натисніть Generate ✨
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
