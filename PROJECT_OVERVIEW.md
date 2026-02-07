# 🕰️ Web Evolution Showcase

## Концепція проєкту

Інтерактивний showcase, який показує еволюцію веб-культури через 4 знакові епохи (1997-2024), використовуючи культові технології та моменти кожної ери.

### Унікальна пропозиція

**Не просто історія веб-дизайну**, а **подорож через культові моменти**, які кожен пам'ятає:
- Dial-up звук
- MySpace Top 8
- iPhone Slide to Unlock
- ChatGPT typing

---

## 🎯 Цільова аудиторія

1. **Потенційні клієнти** (25-40 років) - ностальгія + демонстрація навичок
2. **HR/Recruiters** - технічні навички + креативність
3. **Веб-спільнота** - для натхнення та шерингу
4. **Будь-хто** - просто цікаво та весело

---

## 🏗️ Структура проєкту

### User Journey (5-7 хвилин):

```
┌─────────────────────────────────────┐
│  INTRO SCREEN                       │
│  "Тролінг" дизайном 1997 року       │
│  Час: 5-10 секунд                   │
└─────────────────────────────────────┘
           ↓ Gravity Collapse
┌─────────────────────────────────────┐
│  ERA 1: 1997-2000                   │
│  Dial-up, ICQ, AOL                  │
│  Час: 60-90 секунд                  │
└─────────────────────────────────────┘
           ↓ Disconnect → Flash
┌─────────────────────────────────────┐
│  ERA 2: 2003-2007                   │
│  Flash, MySpace, Glitter Text       │
│  Час: 60-90 секунд                  │
└─────────────────────────────────────┘
           ↓ Pinch → iPhone
┌─────────────────────────────────────┐
│  ERA 3: 2010-2015                   │
│  iPhone, Instagram, Flappy Bird     │
│  Час: 60-90 секунд                  │
└─────────────────────────────────────┘
           ↓ Portal / Matrix
┌─────────────────────────────────────┐
│  ERA 4: 2020-2024                   │
│  AI, WebGL, Glassmorphism           │
│  Час: 120+ секунд (інтерактив)      │
│  + CTA для контакту                 │
└─────────────────────────────────────┘
```

---

## 🎨 4 Епохи (короткий огляд)

### 📅 ERA 1: 1997-2000 "Dial-up Era"
- Dial-up звук підключення
- "You've got mail!" (AOL)
- ICQ "Uh-oh!" + квіточка
- Повільне завантаження картинок
- Under Construction GIF

### 📅 ERA 2: 2003-2007 "Flash & MySpace Era"
- Flash intro з preloader
- MySpace Top 8 Friends
- Autoplay музика
- Glitter text
- Glossy buttons

### 📅 ERA 3: 2010-2015 "Mobile & Social Era"
- "Slide to unlock" (iPhone)
- Instagram filters
- Facebook Like button
- Flappy Bird game
- Flat design

### 📅 ERA 4: 2020-2024 "AI & Immersive Era"
- ChatGPT typing
- AI Art generation
- TikTok infinite scroll
- Dark mode
- WebGL effects

---

## 💻 Технологічний стек

### Core Framework:
```json
{
  "next": "15.0.0",
  "react": "19.0.0",
  "typescript": "5.3.0",
  "tailwindcss": "4.0.0"
}
```

### Animations:
```json
{
  "framer-motion": "^11.0.0",
  "matter-js": "^0.19.0",
  "@types/matter-js": "^0.19.0"
}
```

### 3D Graphics (Era 4):
```json
{
  "three": "^0.160.0",
  "@react-three/fiber": "^8.15.0",
  "@react-three/drei": "^9.92.0",
  "@react-three/postprocessing": "^2.16.0"
}
```

### Audio:
```json
{
  "use-sound": "^4.0.1"
}
```

---

## 📂 Файлова структура

```
web-evolution-showcase/
├── app/
│   ├── page.tsx                      # Main scroll container
│   ├── layout.tsx                    # Root layout
│   ├── globals.css                   # Global styles
│   │
│   └── sections/
│       ├── IntroScreen.tsx           # 1997 troll intro
│       ├── Era1_DialUp.tsx           # 1997-2000
│       ├── Era2_Flash.tsx            # 2003-2007
│       ├── Era3_Mobile.tsx           # 2010-2015
│       └── Era4_AI.tsx               # 2020-2024
│
├── components/
│   ├── transitions/
│   │   ├── GravityCollapse.tsx       # Intro → Era1
│   │   ├── DisconnectFlash.tsx       # Era1 → Era2
│   │   ├── PinchZoom.tsx             # Era2 → Era3
│   │   └── PortalMatrix.tsx          # Era3 → Era4
│   │
│   ├── interactive/
│   │   ├── DialUpSound.tsx
│   │   ├── ICQFlower.tsx
│   │   ├── FlashPreloader.tsx
│   │   ├── MySpaceTop8.tsx
│   │   ├── SlideToUnlock.tsx
│   │   ├── InstagramFilter.tsx
│   │   ├── FlappyBird.tsx
│   │   ├── ChatGPTTyping.tsx
│   │   ├── AIImageGen.tsx
│   │   └── ThemeToggle.tsx
│   │
│   ├── era4-3d/
│   │   ├── FloatingBlobs.tsx
│   │   ├── ParticleSystem.tsx
│   │   └── PostProcessing.tsx
│   │
│   └── shared/
│       ├── ScrollProgress.tsx
│       └── Timeline.tsx
│
├── lib/
│   ├── hooks/
│   │   ├── useScrollProgress.ts
│   │   ├── useEraDetection.ts
│   │   └── useSound.ts
│   │
│   ├── shaders/
│   │   ├── crt-glitch.glsl
│   │   ├── portal.glsl
│   │   └── matrix-rain.glsl
│   │
│   └── physics/
│       └── gravity-letters.ts
│
├── public/
│   ├── audio/
│   │   ├── dial-up.mp3
│   │   ├── aol-mail.mp3
│   │   ├── icq-uhoh.mp3
│   │   ├── disconnect.mp3
│   │   └── ios-unlock.mp3
│   │
│   └── images/
│       ├── era1/
│       ├── era2/
│       ├── era3/
│       └── era4/
│
└── styles/
    ├── eras/
    │   ├── era1.css
    │   ├── era2.css
    │   ├── era3.css
    │   └── era4.css
    │
    └── transitions.css
```

---

## ⚙️ Конфігурація

### next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // GLSL shader loader
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: ['raw-loader', 'glslify-loader']
    });
    
    return config;
  },
  
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;
```

### tailwind.config.ts

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Era 1: 1997
        'retro-gray': '#C0C0C0',
        'retro-blue': '#0000FF',
        
        // Era 2: Flash
        'flash-purple': '#6600CC',
        'flash-pink': '#FF00FF',
        
        // Era 3: Flat
        'flat-blue': '#2196F3',
        
        // Era 4: Neon
        'neon-purple': '#6e48ff',
        'neon-pink': '#ff4ea1',
        'neon-blue': '#00d4ff',
      },
      
      animation: {
        'blink': 'blink 1s step-start infinite',
        'marquee': 'marquee 10s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 🎯 Розробка по днях

### День 1: Setup + Intro + Gravity
- ✅ Create Next.js project
- ✅ Setup Tailwind config
- ✅ Build IntroScreen component
- ✅ Implement GravityCollapse transition

### День 2: Era 1 + Transition 1
- ✅ Era1_DialUp component
- ✅ Interactive elements
- ✅ DisconnectFlash transition

### День 3: Era 2 + Transition 2
- ✅ Era2_Flash component
- ✅ MySpace Top 8
- ✅ PinchZoom transition

### День 4: Era 3 + Transition 3
- ✅ Era3_Mobile component
- ✅ Flappy Bird mini-game
- ✅ PortalMatrix transition

### День 5: Era 4 - WebGL Scene
- ✅ Setup Three.js
- ✅ Floating blobs
- ✅ Post-processing

### День 6: Era 4 - Interactive Demos
- ✅ ChatGPT typing
- ✅ AI image generator
- ✅ Dark mode toggle

### День 7: Polish + Deploy
- ✅ Fine-tune transitions
- ✅ Performance optimization
- ✅ Deploy to Vercel

---

## ⚡ Performance

### Цілі:

| Метрика | Target | Critical |
|---------|--------|----------|
| FCP | < 1.5s | < 2.5s |
| LCP | < 2.5s | < 4.0s |
| TTI | < 3.5s | < 5.0s |
| FPS | 60 | 30 |
| Bundle | < 400KB | < 600KB |

---

## 📱 Responsive Strategy

### Breakpoints:
```typescript
const breakpoints = {
  mobile: '320px - 767px',
  tablet: '768px - 1023px',
  desktop: '1024px+',
};
```

### Mobile Adaptations:
- Simplified animations
- Reduced particle count
- Static background fallback for Era 4

---

## 🚀 Deployment

### Vercel:
```bash
npm i -g vercel
vercel --prod
```

---

## 🎓 Learning Outcomes

### Technical Skills:
- ✅ Next.js 15 + App Router
- ✅ TypeScript
- ✅ Advanced CSS animations
- ✅ Framer Motion
- ✅ Matter.js physics
- ✅ Three.js + React Three Fiber
- ✅ GLSL shaders
- ✅ Web Audio API

---

**Version:** 1.0  
**Last Updated:** February 2026  
**Status:** Ready for Development 🚀
