# 🎬 Transitions Implementation Guide

## Загальні принципи

### Timing:
- Кожен transition: 2-4 секунди
- Smooth 60fps animations
- Користувач може skip (ESC key)

### Orchestration:
```typescript
const TRANSITION_FLOW = {
  detect: 'Scroll position triggers',
  lock: 'Prevent scroll during transition',
  animate: 'Run transition sequence',
  unlock: 'Enable scroll to next era',
};
```

---

## 1️⃣ INTRO → ERA 1: Gravity Collapse

### Physics Setup (Matter.js):

```typescript
import Matter from 'matter-js';

interface LetterBody {
  element: HTMLElement;
  body: Matter.Body;
}

function createGravityEffect(text: string) {
  // Create engine
  const engine = Matter.Engine.create();
  const world = engine.world;
  world.gravity.y = 2.5; // Stronger gravity
  
  // Split text into letters
  const letters = text.split('');
  const letterBodies: LetterBody[] = [];
  
  // Create rigid body for each letter
  letters.forEach((letter, index) => {
    const element = document.querySelector(`#letter-${index}`);
    if (!element) return;
    
    const rect = element.getBoundingClientRect();
    
    const body = Matter.Bodies.rectangle(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      rect.width,
      rect.height,
      {
        restitution: 0.6, // Bounciness
        friction: 0.01,
        frictionAir: 0.01,
        angle: (Math.random() - 0.5) * 0.3,
      }
    );
    
    Matter.World.add(world, body);
    letterBodies.push({ element, body });
  });
  
  // Add floor
  const floor = Matter.Bodies.rectangle(
    window.innerWidth / 2,
    window.innerHeight + 50,
    window.innerWidth,
    100,
    { isStatic: true }
  );
  Matter.World.add(world, floor);
  
  // Animation loop
  const runner = Matter.Runner.create();
  Matter.Runner.run(runner, engine);
  
  // Update DOM positions
  function updatePositions() {
    letterBodies.forEach(({ element, body }) => {
      element.style.transform = `
        translate(${body.position.x}px, ${body.position.y}px)
        rotate(${body.angle}rad)
      `;
      
      // Fade out when falling
      const opacity = Math.max(0, 1 - (body.position.y / window.innerHeight));
      element.style.opacity = String(opacity);
    });
    
    requestAnimationFrame(updatePositions);
  }
  
  updatePositions();
  
  return {
    stop: () => {
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
    }
  };
}
```

### Component:

```typescript
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function GravityCollapse() {
  const [hasStarted, setHasStarted] = useState(false);
  const text = "Ви шукаєте, хто зробить вам сайт?";
  
  useEffect(() => {
    if (!hasStarted) return;
    
    const cleanup = createGravityEffect(text);
    
    return () => cleanup.stop();
  }, [hasStarted]);
  
  return (
    <div className="relative h-screen overflow-hidden">
      {text.split('').map((letter, i) => (
        <motion.span
          key={i}
          id={`letter-${i}`}
          className="inline-block"
          style={{
            position: hasStarted ? 'fixed' : 'relative',
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </div>
  );
}
```

---

## 2️⃣ ERA 1 → ERA 2: Disconnect → Flash

### CRT Glitch Shader:

```glsl
// crt-glitch.glsl
uniform float time;
uniform float glitchIntensity;
uniform sampler2D tDiffuse;
varying vec2 vUv;

float random(vec2 co) {
  return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  
  // Horizontal scanlines
  float scanline = sin(uv.y * 800.0 + time * 10.0) * 0.04;
  
  // RGB split
  float offset = glitchIntensity * 0.01;
  vec3 color;
  color.r = texture2D(tDiffuse, uv + vec2(offset, 0.0)).r;
  color.g = texture2D(tDiffuse, uv).g;
  color.b = texture2D(tDiffuse, uv - vec2(offset, 0.0)).b;
  
  // Add noise
  float noise = random(uv + time) * glitchIntensity * 0.1;
  color += noise;
  
  // Flicker
  float flicker = step(0.9, random(vec2(time)));
  color *= 1.0 - flicker * 0.5;
  
  // Apply scanlines
  color *= 1.0 - scanline;
  
  gl_FragColor = vec4(color, 1.0);
}
```

### Component:

```typescript
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import useSound from 'use-sound';

export function DisconnectFlash() {
  const [phase, setPhase] = useState<'normal' | 'disconnect' | 'glitch' | 'preloader' | 'flash'>('normal');
  const [playDisconnect] = useSound('/audio/disconnect.mp3');
  
  useEffect(() => {
    const sequence = async () => {
      // Phase 1: Disconnect
      playDisconnect();
      setPhase('disconnect');
      await wait(500);
      
      // Phase 2: CRT Glitch
      setPhase('glitch');
      await wait(1500);
      
      // Phase 3: Preloader
      setPhase('preloader');
      await wait(1000);
      
      // Phase 4: Flash
      setPhase('flash');
    };
    
    sequence();
  }, []);
  
  return (
    <div className="relative h-screen">
      {phase === 'glitch' && <CRTGlitchEffect />}
      {phase === 'preloader' && <FlashPreloader />}
      {phase === 'flash' && <FlashIntro />}
    </div>
  );
}

function FlashPreloader() {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => Math.min(100, p + 5));
    }, 50);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <div className="text-center">
        <div className="text-white text-2xl mb-4">LOADING...</div>
        
        {/* Metallic progress bar */}
        <div className="w-64 h-8 bg-gray-800 rounded overflow-hidden border-2 border-gray-600">
          <motion.div
            className="h-full bg-gradient-to-r from-gray-400 via-white to-gray-400"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        
        <div className="text-white mt-2">{progress}%</div>
      </div>
    </div>
  );
}

function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

---

## 3️⃣ ERA 2 → ERA 3: Pinch Zoom → iPhone

### Pinch Gesture Animation:

```typescript
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import useSound from 'use-sound';

export function PinchZoom() {
  const { scrollYProgress } = useScroll();
  const [unlocked, setUnlocked] = useState(false);
  const [playUnlock] = useSound('/audio/ios-unlock.mp3');
  
  // Era 2 scales down
  const era2Scale = useTransform(
    scrollYProgress,
    [0.4, 0.5],
    [1, 0.25]
  );
  
  const era2Opacity = useTransform(
    scrollYProgress,
    [0.45, 0.5],
    [1, 0.3]
  );
  
  // iPhone frame appears
  const iPhoneOpacity = useTransform(
    scrollYProgress,
    [0.45, 0.5],
    [0, 1]
  );
  
  const iPhoneX = useTransform(
    scrollYProgress,
    [0.45, 0.5],
    [300, 0]
  );
  
  return (
    <div className="relative h-screen overflow-hidden">
      
      {/* Era 2 content shrinking */}
      <motion.div
        style={{
          scale: era2Scale,
          opacity: era2Opacity,
        }}
        className="absolute inset-0"
      >
        <Era2Content />
      </motion.div>
      
      {/* iPhone frame sliding in */}
      <motion.div
        style={{
          opacity: iPhoneOpacity,
          x: iPhoneX,
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="iphone-frame">
          {!unlocked && (
            <SlideToUnlock onUnlock={() => {
              playUnlock();
              setUnlocked(true);
            }} />
          )}
          
          {unlocked && (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0.4 }}
            >
              <iOSHomeScreen />
            </motion.div>
          )}
        </div>
      </motion.div>
      
    </div>
  );
}

function SlideToUnlock({ onUnlock }: { onUnlock: () => void }) {
  return (
    <div className="absolute bottom-20 left-0 right-0">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 200 }}
        dragElastic={0.2}
        onDragEnd={(e, info) => {
          if (info.point.x > 200) {
            onUnlock();
          }
        }}
        className="slide-to-unlock"
      >
        <div className="slider-track">
          <motion.div className="slider-thumb">▶</motion.div>
          <div className="slider-text">slide to unlock</div>
        </div>
      </motion.div>
    </div>
  );
}
```

---

## 4️⃣ ERA 3 → ERA 4: Portal / Matrix

### Portal Shader:

```glsl
// portal.glsl
uniform float portalProgress;
uniform sampler2D tDiffuse;
varying vec2 vUv;

void main() {
  vec2 center = vec2(0.5, 0.5);
  vec2 uv = vUv;
  
  float dist = distance(uv, center);
  
  // Create spiral
  float angle = atan(uv.y - center.y, uv.x - center.x);
  float spiral = portalProgress * 10.0 * (1.0 - dist);
  angle += spiral;
  
  // Distort UV
  vec2 distortedUV = center + vec2(
    cos(angle) * dist,
    sin(angle) * dist
  );
  
  // Sample texture
  vec3 color = texture2D(tDiffuse, distortedUV).rgb;
  
  // Add glow
  float glow = smoothstep(0.5, 0.0, dist);
  color += vec3(0.0, 0.5, 1.0) * glow * portalProgress;
  
  // Vignette
  float vignette = smoothstep(0.8, 0.3, dist);
  color *= vignette;
  
  gl_FragColor = vec4(color, 1.0);
}
```

### Matrix Rain:

```typescript
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d')!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops: number[] = Array(Math.floor(columns)).fill(1);
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
    
    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#0F0';
      ctx.font = fontSize + 'px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        drops[i]++;
      }
    }
    
    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0" />;
}
```

### Full Transition:

```typescript
export function PortalMatrix() {
  const [phase, setPhase] = useState<'normal' | 'glitch' | 'matrix' | 'portal' | 'tunnel' | 'era4'>('normal');
  
  useEffect(() => {
    const sequence = async () => {
      setPhase('glitch');
      await wait(1000);
      
      setPhase('matrix');
      await wait(1500);
      
      setPhase('portal');
      await wait(2000);
      
      setPhase('tunnel');
      await wait(1500);
      
      setPhase('era4');
    };
    
    sequence();
  }, []);
  
  return (
    <>
      {phase === 'glitch' && <DigitalGlitch />}
      {phase === 'matrix' && <MatrixRain />}
      {phase === 'portal' && <PortalEffect />}
      {phase === 'tunnel' && <Tunnel3D />}
      {phase === 'era4' && <Era4Scene />}
    </>
  );
}

function Tunnel3D() {
  return (
    <Canvas className="fixed inset-0">
      <PerspectiveCamera position={[0, 0, 0]} fov={75} />
      
      {/* Neon tunnel */}
      <TunnelMesh />
      
      {/* Particle trails */}
      <Points count={100}>
        <Float speed={10} />
      </Points>
      
      {/* Camera animation */}
      <AnimateCamera />
    </Canvas>
  );
}
```

---

## 🎯 Transition Orchestration

### Master Controller:

```typescript
export function TransitionController() {
  const { scrollYProgress } = useScroll();
  const [currentEra, setCurrentEra] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange(value => {
      const triggers = [0.2, 0.4, 0.6, 0.8];
      
      triggers.forEach((trigger, index) => {
        if (value > trigger && value < trigger + 0.05 && currentEra === index) {
          startTransition(index);
        }
      });
    });
    
    return unsubscribe;
  }, [scrollYProgress, currentEra]);
  
  async function startTransition(fromEra: number) {
    setIsTransitioning(true);
    
    // Lock scroll
    document.body.style.overflow = 'hidden';
    
    // Run transition
    await runTransition(fromEra, fromEra + 1);
    
    // Update era
    setCurrentEra(fromEra + 1);
    
    // Unlock scroll
    document.body.style.overflow = 'auto';
    setIsTransitioning(false);
  }
  
  return null;
}
```

### Utilities:

```typescript
// Scroll lock/unlock
export function lockScroll() {
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.width = '100%';
}

export function unlockScroll() {
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.width = '';
}

// Wait helper
export function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Skip transition on ESC
export function useSkipTransition(callback: () => void) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        callback();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [callback]);
}
```

---

## 📋 Testing Checklist

### Performance:
- [ ] All transitions run at 60fps
- [ ] No memory leaks
- [ ] Smooth on mobile devices
- [ ] Works on low-end devices

### Functionality:
- [ ] ESC key skips transition
- [ ] Scroll locked during transition
- [ ] Transitions trigger at correct scroll points
- [ ] Audio synced correctly

### Visual:
- [ ] No flicker or glitches
- [ ] Smooth blending between phases
- [ ] Colors accurate
- [ ] Animations feel natural

---

**Кінець TRANSITIONS_GUIDE.md**
