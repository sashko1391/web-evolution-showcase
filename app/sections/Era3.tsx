'use client';

import { motion } from 'framer-motion';
import SlideToUnlock from '@/components/eras/era3/SlideToUnlock';
import InstagramFilter from '@/components/eras/era3/InstagramFilter';
import FacebookLike from '@/components/eras/era3/FacebookLike';
import TwitterCompose from '@/components/eras/era3/TwitterCompose';
import FlappyBird from '@/components/eras/era3/FlappyBird';

export default function Era3() {
    return (
        <section className="relative min-h-screen overflow-hidden" style={{ background: '#FAFAFA' }}>
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center pt-20 pb-12 px-4"
            >
                <h2 className="text-5xl md:text-7xl font-light mb-4" style={{ fontFamily: "'Helvetica Neue', sans-serif", color: '#212121' }}>
                    <span className="text-[#2196F3]">📱</span> 2010-2015
                </h2>
                <p className="text-xl md:text-2xl font-light" style={{ color: '#757575' }}>
                    Епоха смартфонів і соцмереж
                </p>
                <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-[#2196F3]" />
            </motion.div>

            {/* Cultural Moments Grid */}
            <div className="max-w-6xl mx-auto px-4 pb-20 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 1. Slide to Unlock */}
                <Era3Card title="📱 Slide to Unlock" subtitle="iPhone змінив все" delay={0.1}>
                    <SlideToUnlock />
                </Era3Card>

                {/* 2. Instagram Filters */}
                <Era3Card title="📸 Instagram Filters" subtitle="Кожне фото — мистецтво" delay={0.2}>
                    <InstagramFilter />
                </Era3Card>

                {/* 3. Facebook Like */}
                <Era3Card title="👍 Facebook Like" subtitle="Один клік змінив спілкування" delay={0.3}>
                    <FacebookLike />
                </Era3Card>

                {/* 4. Twitter 140 */}
                <Era3Card title="🐦 Twitter 140" subtitle="Скажи все за 140 символів" delay={0.4}>
                    <TwitterCompose />
                </Era3Card>

                {/* 5. Flappy Bird - full width */}
                <div className="md:col-span-2">
                    <Era3Card title="🎮 Flappy Bird" subtitle="Гра, яка зламала інтернет" delay={0.5}>
                        <FlappyBird />
                    </Era3Card>
                </div>
            </div>

            {/* Era Info */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center pb-16"
            >
                <div className="inline-block bg-white rounded-xl px-8 py-4 shadow-sm border border-gray-100">
                    <p className="text-sm" style={{ color: '#9e9e9e' }}>
                        Епоха flat design, мобільних додатків і соціальних медіа
                    </p>
                </div>
            </motion.div>
        </section>
    );
}

// Reusable Era 3 card wrapper
function Era3Card({
    title,
    subtitle,
    children,
    delay = 0,
}: {
    title: string;
    subtitle: string;
    children: React.ReactNode;
    delay?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.08)] border border-gray-100 hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-shadow duration-300"
        >
            <div className="mb-4">
                <h3 className="text-xl font-semibold mb-1" style={{ color: '#212121', fontFamily: "'Helvetica Neue', sans-serif" }}>
                    {title}
                </h3>
                <p className="text-sm" style={{ color: '#9e9e9e' }}>{subtitle}</p>
            </div>
            <div className="flex justify-center">
                {children}
            </div>
        </motion.div>
    );
}
