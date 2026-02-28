'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

const CANVAS_W = 288;
const CANVAS_H = 400;
const BIRD_SIZE = 20;
const GRAVITY = 0.35;
const JUMP_FORCE = -6;
const PIPE_WIDTH = 44;
const PIPE_GAP = 110;
const PIPE_SPEED = 2;
const PIPE_SPAWN_INTERVAL = 100; // frames

interface Pipe {
    x: number;
    topH: number;
    scored: boolean;
}

export default function FlappyBird() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);
    const [gameState, setGameState] = useState<'idle' | 'playing' | 'over'>('idle');
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);

    // Game state refs for animation loop
    const birdY = useRef(CANVAS_H / 2);
    const birdVel = useRef(0);
    const pipes = useRef<Pipe[]>([]);
    const frameCount = useRef(0);
    const scoreRef = useRef(0);
    const gameStateRef = useRef<'idle' | 'playing' | 'over'>('idle');

    const resetGame = useCallback(() => {
        birdY.current = CANVAS_H / 2;
        birdVel.current = 0;
        pipes.current = [];
        frameCount.current = 0;
        scoreRef.current = 0;
        setScore(0);
    }, []);

    const jump = useCallback(() => {
        if (gameStateRef.current === 'idle') {
            resetGame();
            gameStateRef.current = 'playing';
            setGameState('playing');
            birdVel.current = JUMP_FORCE;
        } else if (gameStateRef.current === 'playing') {
            birdVel.current = JUMP_FORCE;
        } else if (gameStateRef.current === 'over') {
            resetGame();
            gameStateRef.current = 'playing';
            setGameState('playing');
            birdVel.current = JUMP_FORCE;
        }
    }, [resetGame]);

    const gameOver = useCallback(() => {
        gameStateRef.current = 'over';
        setGameState('over');
        setBestScore(prev => Math.max(prev, scoreRef.current));
    }, []);

    // Game loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;

        const drawBird = (y: number) => {
            // Body
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(70, y, BIRD_SIZE / 2, 0, Math.PI * 2);
            ctx.fill();

            // Eye
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(76, y - 4, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(77, y - 4, 2, 0, Math.PI * 2);
            ctx.fill();

            // Beak
            ctx.fillStyle = '#FF6B35';
            ctx.beginPath();
            ctx.moveTo(80, y - 2);
            ctx.lineTo(88, y + 2);
            ctx.lineTo(80, y + 4);
            ctx.closePath();
            ctx.fill();

            // Wing
            ctx.fillStyle = '#FFA500';
            ctx.beginPath();
            ctx.ellipse(64, y + 2, 7, 5, -0.3, 0, Math.PI * 2);
            ctx.fill();
        };

        const drawPipe = (pipe: Pipe) => {
            // Top pipe
            const grad1 = ctx.createLinearGradient(pipe.x, 0, pipe.x + PIPE_WIDTH, 0);
            grad1.addColorStop(0, '#73BF2E');
            grad1.addColorStop(0.5, '#5DA524');
            grad1.addColorStop(1, '#4A8C1C');
            ctx.fillStyle = grad1;
            ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topH);
            // Top pipe cap
            ctx.fillStyle = '#5DA524';
            ctx.fillRect(pipe.x - 3, pipe.topH - 20, PIPE_WIDTH + 6, 20);
            ctx.strokeStyle = '#3D7015';
            ctx.lineWidth = 1;
            ctx.strokeRect(pipe.x - 3, pipe.topH - 20, PIPE_WIDTH + 6, 20);

            // Bottom pipe
            const bottomY = pipe.topH + PIPE_GAP;
            ctx.fillStyle = grad1;
            ctx.fillRect(pipe.x, bottomY, PIPE_WIDTH, CANVAS_H - bottomY);
            // Bottom pipe cap
            ctx.fillStyle = '#5DA524';
            ctx.fillRect(pipe.x - 3, bottomY, PIPE_WIDTH + 6, 20);
            ctx.strokeStyle = '#3D7015';
            ctx.strokeRect(pipe.x - 3, bottomY, PIPE_WIDTH + 6, 20);
        };

        const drawBackground = () => {
            // Sky gradient
            const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
            grad.addColorStop(0, '#4EC0CA');
            grad.addColorStop(0.7, '#70C5CE');
            grad.addColorStop(1, '#DED895');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

            // Ground
            ctx.fillStyle = '#DED895';
            ctx.fillRect(0, CANVAS_H - 40, CANVAS_W, 40);
            ctx.fillStyle = '#73BF2E';
            ctx.fillRect(0, CANVAS_H - 40, CANVAS_W, 8);
        };

        const drawScore = () => {
            ctx.fillStyle = '#fff';
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            ctx.font = 'bold 36px Arial';
            ctx.textAlign = 'center';
            ctx.strokeText(String(scoreRef.current), CANVAS_W / 2, 50);
            ctx.fillText(String(scoreRef.current), CANVAS_W / 2, 50);
        };

        const checkCollision = (): boolean => {
            const by = birdY.current;
            const bx = 70;
            const br = BIRD_SIZE / 2 - 2;

            // Floor / ceiling
            if (by + br > CANVAS_H - 40 || by - br < 0) return true;

            // Pipes
            for (const pipe of pipes.current) {
                if (bx + br > pipe.x && bx - br < pipe.x + PIPE_WIDTH) {
                    if (by - br < pipe.topH || by + br > pipe.topH + PIPE_GAP) {
                        return true;
                    }
                }
            }

            return false;
        };

        const loop = () => {
            drawBackground();

            if (gameStateRef.current === 'idle') {
                // Idle bird bobbing
                const bob = Math.sin(Date.now() / 300) * 8;
                drawBird(CANVAS_H / 2 + bob);

                ctx.fillStyle = '#fff';
                ctx.strokeStyle = '#000';
                ctx.lineWidth = 2;
                ctx.font = 'bold 20px Arial';
                ctx.textAlign = 'center';
                ctx.strokeText('Tap to Play', CANVAS_W / 2, CANVAS_H / 2 + 60);
                ctx.fillText('Tap to Play', CANVAS_W / 2, CANVAS_H / 2 + 60);
            } else if (gameStateRef.current === 'playing') {
                frameCount.current++;

                // Bird physics
                birdVel.current += GRAVITY;
                birdY.current += birdVel.current;

                // Spawn pipes
                if (frameCount.current % PIPE_SPAWN_INTERVAL === 0) {
                    const topH = 50 + Math.random() * (CANVAS_H - PIPE_GAP - 130);
                    pipes.current.push({ x: CANVAS_W, topH, scored: false });
                }

                // Update pipes
                for (let i = pipes.current.length - 1; i >= 0; i--) {
                    pipes.current[i].x -= PIPE_SPEED;

                    // Score
                    if (!pipes.current[i].scored && pipes.current[i].x + PIPE_WIDTH < 70) {
                        pipes.current[i].scored = true;
                        scoreRef.current++;
                        setScore(scoreRef.current);
                    }

                    // Remove offscreen
                    if (pipes.current[i].x + PIPE_WIDTH < -10) {
                        pipes.current.splice(i, 1);
                    }
                }

                // Draw pipes
                for (const pipe of pipes.current) {
                    drawPipe(pipe);
                }

                // Draw bird with rotation based on velocity
                ctx.save();
                ctx.translate(70, birdY.current);
                const angle = Math.min(Math.max(birdVel.current * 3, -30), 90) * (Math.PI / 180);
                ctx.rotate(angle);
                ctx.translate(-70, -birdY.current);
                drawBird(birdY.current);
                ctx.restore();

                drawScore();

                // Collision
                if (checkCollision()) {
                    gameOver();
                }
            } else if (gameStateRef.current === 'over') {
                // Draw last frame
                for (const pipe of pipes.current) {
                    drawPipe(pipe);
                }
                drawBird(birdY.current);
                drawScore();

                // Game over overlay
                ctx.fillStyle = 'rgba(0,0,0,0.4)';
                ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

                ctx.fillStyle = '#fff';
                ctx.strokeStyle = '#000';
                ctx.lineWidth = 3;
                ctx.font = 'bold 32px Arial';
                ctx.textAlign = 'center';
                ctx.strokeText('Game Over', CANVAS_W / 2, CANVAS_H / 2 - 30);
                ctx.fillText('Game Over', CANVAS_W / 2, CANVAS_H / 2 - 30);

                ctx.font = 'bold 18px Arial';
                ctx.strokeText(`Score: ${scoreRef.current}`, CANVAS_W / 2, CANVAS_H / 2 + 10);
                ctx.fillText(`Score: ${scoreRef.current}`, CANVAS_W / 2, CANVAS_H / 2 + 10);

                ctx.font = '16px Arial';
                ctx.strokeText('Tap to Restart', CANVAS_W / 2, CANVAS_H / 2 + 50);
                ctx.fillText('Tap to Restart', CANVAS_W / 2, CANVAS_H / 2 + 50);
            }

            animRef.current = requestAnimationFrame(loop);
        };

        animRef.current = requestAnimationFrame(loop);

        return () => cancelAnimationFrame(animRef.current);
    }, [gameOver]);

    // Input handlers
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.code === 'Space' || e.code === 'ArrowUp') {
                e.preventDefault();
                jump();
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [jump]);

    return (
        <div className="w-full flex flex-col items-center">
            <div className="relative rounded-xl overflow-hidden shadow-xl border-2 border-gray-300">
                <canvas
                    ref={canvasRef}
                    width={CANVAS_W}
                    height={CANVAS_H}
                    onClick={jump}
                    onTouchStart={(e) => {
                        e.preventDefault();
                        jump();
                    }}
                    className="cursor-pointer block"
                    style={{ imageRendering: 'pixelated' }}
                />
            </div>

            {/* Score display */}
            <div className="flex items-center gap-6 mt-3 text-sm">
                <span className="text-gray-500">
                    Score: <strong className="text-gray-800">{score}</strong>
                </span>
                <span className="text-gray-500">
                    Best: <strong className="text-amber-600">{bestScore}</strong>
                </span>
            </div>

            <p className="text-xs text-gray-400 mt-1">
                Click / Space / ↑ to flap
            </p>
        </div>
    );
}
