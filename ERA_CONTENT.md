# 📅 Детальний контент кожної ери

## 🌐 INTRO SCREEN

### Концепт:
Тролінг-сторінка в стилі 1997 року

### Контент:

```html
<center>
  <h1>
    <blink>ВАШ САЙТ ТУТ!</blink>
  </h1>
  
  <marquee>
    🚧 Ласкаво просимо на наш сайт! 🚧
  </marquee>
  
  <table border="3" bgcolor="#FFFF00" width="80%">
    <tr>
      <td align="center">
        <h2>Ви шукаєте, хто зробить вам сайт?</h2>
        <p>Ми зробим. Це ж сайт, правда?</p>
      </td>
    </tr>
  </table>
  
  <p>
    📧 Email: webmaster@site.com<br>
    👁️ Відвідувачів: 00001 (ви перший!)
  </p>
</center>

<!-- Fade in після 4 секунд -->
<div class="delayed-reveal">
  <p>Але давайте пригадаємо...</p>
  <p>Як все починалось...</p>
  <p><b>↓ скрольте вниз ↓</b></p>
</div>
```

### Timing:
```typescript
const INTRO_TIMING = {
  showInitial: 0,        // Одразу показати
  showCTA: 4000,         // Через 4 сек
  enableScroll: 5000,    // Через 5 сек
};
```

---

## 📅 ERA 1: 1997-2000 "Dial-up Era"

### Header:
```
┌─────────────────────────────────────┐
│  📞 1997-2000                       │
│  Пам'ятаєте dial-up звук?           │
└─────────────────────────────────────┘
```

### Cultural Moments:

#### 1. Dial-up Connection Sound
```
🔊 ЗВУК: iiiii-aaaa-shhhhh-krrrr...

Інтерактив:
- Кнопка Play/Pause
- Візуалізація звукової хвилі
- Анімація "підключення"
- Текст: "Підключаємось... 28.8 kbps"
```

#### 2. Slow Image Loading
```
📸 ЗАВАНТАЖЕННЯ КАРТИНКИ

Візуал:
┌─────────────────────────────────┐
│ [Картинка завантажується]       │
│ ▓▓▓▓▓▓▓░░░░░░░░░░░░░ 35%       │
│ Залишилось: 4 хв 23 сек         │
└─────────────────────────────────┘

Технічно:
- Завантаження рядок за рядком
- Реальна затримка (симуляція)
- Прогрес-бар
```

#### 3. "You've Got Mail!" (AOL)
```
📧 AOL NOTIFICATION

Візуал:
┌─────────────────────────────────┐
│ 📬 New Mail!                    │
│                                 │
│ "You've got mail!"              │
│ [Play sound]                    │
└─────────────────────────────────┘
```

#### 4. ICQ "Uh-oh!"
```
🎮 ICQ MESSENGER

Візуал:
┌─────────────────────────────────┐
│ ICQ: 452-198-301                │
│                                 │
│ Status: 🌸 Online               │
│                                 │
│ [Uh-oh! sound]                  │
└─────────────────────────────────┘

Інтерактив:
- Квіточка змінює колір
- Зелена = Online
- Червона = Away
- Сірий = Offline
```

#### 5. Under Construction
```
🚧 SITE STATUS

<center>
  <img src="under-construction.gif">
  <h3>Цей розділ в розробці!</h3>
  <p>Завітайте пізніше...</p>
</center>
```

### Visual Style:

```css
/* Era 1 Styles */
.era1-container {
  background-color: #C0C0C0;
  font-family: 'Comic Sans MS', 'Times New Roman', serif;
  color: #000000;
}

.era1-link {
  color: #0000FF;
  text-decoration: underline;
}

.era1-link:visited {
  color: #800080;
}

.era1-blink {
  animation: blink 1s step-start infinite;
}

.era1-marquee {
  animation: marquee 10s linear infinite;
}
```

---

## 📅 ERA 2: 2003-2007 "Flash & MySpace"

### Header:
```
┌─────────────────────────────────────┐
│  ⚡ 2003-2007                       │
│  Золота ера Flash і MySpace         │
└─────────────────────────────────────┘
```

### Cultural Moments:

#### 1. Flash Intro
```
⚡ FLASH PRELOADER

Візуал:
╔═══════════════════════════════════╗
║  LOADING...                       ║
║  ████████████░░░░░░ 67%          ║
║                                   ║
║  [Skip Intro →] (5s+)            ║
╚═══════════════════════════════════╝

Timeline:
0-5s: Loading bar
5-15s: 3D logo + lens flare
15s: Skip button
```

#### 2. MySpace Top 8
```
👥 MY TOP 8 FRIENDS

Візуал:
┌─────────────────────────────────┐
│ Who's in your Top 8?            │
│                                 │
│ ┌───┐ ┌───┐ ┌───┐ ┌───┐       │
│ │ 1 │ │ 2 │ │ 3 │ │ 4 │       │
│ └───┘ └───┘ └───┘ └───┘       │
│                                 │
│ [Drag to reorder]               │
└─────────────────────────────────┘
```

#### 3. Autoplay Music
```
🎵 PROFILE MUSIC

Візуал:
┌─────────────────────────────────┐
│ ♫ Now Playing:                  │
│ My Chemical Romance             │
│                                 │
│ ▶️ [Pause] ▓▓▓▓▓▓░░░          │
└─────────────────────────────────┘
```

#### 4. Glitter Text
```
✨ GLITTER TEXT GENERATOR

Візуал:
┌─────────────────────────────────┐
│ Enter text: [________________]  │
│                                 │
│ Preview:                        │
│ ✨THANKS 4 VISITING!✨         │
│                                 │
│ [Copy Code]                     │
└─────────────────────────────────┘
```

### Visual Style:

```css
/* Era 2 Styles */
.era2-container {
  background: linear-gradient(to bottom, #000033, #000000);
  font-family: 'Verdana', sans-serif;
  color: #FFFFFF;
}

.era2-glossy-button {
  background: linear-gradient(
    to bottom,
    #FF9900 0%,
    #FF6600 50%,
    #FF3300 100%
  );
  border-radius: 8px;
  box-shadow: 
    0 1px 0 rgba(255,255,255,0.5) inset,
    0 2px 4px rgba(0,0,0,0.3);
}

.era2-glitter {
  animation: glitter 1.5s ease-in-out infinite;
}
```

---

## 📅 ERA 3: 2010-2015 "Mobile & Social"

### Header:
```
┌─────────────────────────────────────┐
│  📱 2010-2015                       │
│  Епоха смартфонів і соцмереж        │
└─────────────────────────────────────┘
```

### Cultural Moments:

#### 1. Slide to Unlock
```
📱 iPHONE LOCK SCREEN

Візуал:
┌─────────────────────────────────┐
│         09:41                   │
│    Monday, Jan 9                │
│                                 │
│  [Slide to unlock ▶─────]       │
└─────────────────────────────────┘

Interaction:
- Touch/mouse drag
- iOS unlock sound
- Haptic feedback
```

#### 2. Instagram Filters
```
📸 INSTAGRAM POST

Візуал:
┌─────────────────────────────────┐
│ ┌─────────────────────────────┐ │
│ │ [Photo]                     │ │
│ └─────────────────────────────┘ │
│                                 │
│ Filters:                        │
│ [Normal] [Valencia] [Nashville] │
│                                 │
│ ❤️ 2,847 likes                 │
└─────────────────────────────────┘
```

#### 3. Facebook Like
```
👍 LIKE BUTTON

Візуал:
┌─────────────────────────────────┐
│ [ 👍 Like ] → [ 👍 Liked! ]     │
│                                 │
│ 1,234,567 likes                 │
└─────────────────────────────────┘
```

#### 4. Twitter 140 Chars
```
🐦 COMPOSE TWEET

Візуал:
┌─────────────────────────────────┐
│ What's happening?               │
│ ┌─────────────────────────────┐ │
│ │ Just had coffee ☕          │ │
│ └─────────────────────────────┘ │
│                                 │
│ Characters: 28 / 140 ✓          │
└─────────────────────────────────┘
```

#### 5. Flappy Bird
```
🎮 FLAPPY BIRD

Візуал:
┌─────────────────────────────────┐
│ ┌─────────────────────────────┐ │
│ │    [Bird]    [Pipe]         │ │
│ │              [Pipe]         │ │
│ │  Score: 3  Best: 5          │ │
│ └─────────────────────────────┘ │
│                                 │
│ [Tap to flap]                   │
└─────────────────────────────────┘
```

### Visual Style:

```css
/* Era 3 Styles */
.era3-container {
  background: #FAFAFA;
  font-family: 'Helvetica Neue', sans-serif;
  color: #212121;
}

.era3-flat-button {
  background: #2196F3;
  border: none;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.era3-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

---

## 📅 ERA 4: 2020-2024 "AI & Immersive"

### Header:
```
┌─────────────────────────────────────┐
│  🤖 2020-2024                       │
│  Майбутнє вже тут                   │
└─────────────────────────────────────┘
```

### Cultural Moments:

#### 1. ChatGPT Typing
```
🤖 AI ASSISTANT

Візуал:
┌─────────────────────────────────┐
│ You: Як створити сайт?          │
│                                 │
│ AI: [typing...] ▌               │
│ Почнемо з вашої ідеї! Сучасний │
│ сайт — це досвід...             │
└─────────────────────────────────┘
```

#### 2. AI Art Generation
```
🎨 MIDJOURNEY STYLE

Візуал:
┌─────────────────────────────────┐
│ Prompt:                         │
│ [Кіт-космонавт, Ван Гог]        │
│                                 │
│ [Generate]                      │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ [Generated Image]           │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

#### 3. TikTok Scroll
```
🎬 FOR YOU PAGE

Візуал:
┌─────────────────────────────────┐
│ ┌─────────────────────────────┐ │
│ │ [Video 1]                   │ │
│ │ ❤️ 2.4M  💬 12K            │ │
│ └─────────────────────────────┘ │
│         ↓ scroll ↓              │
│ ┌─────────────────────────────┐ │
│ │ [Video 2]                   │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

#### 4. Dark Mode
```
🌙 THEME SWITCHER

Візуал:
┌─────────────────────────────────┐
│ [ ☀️ Light ] [ 🌙 Dark ]        │
│                                 │
│ [Content adapts instantly]      │
└─────────────────────────────────┘
```

### Visual Style:

```css
/* Era 4 Styles */
.era4-container {
  background: radial-gradient(
    circle,
    #0a0e27 0%,
    #1a1047 100%
  );
  font-family: 'Inter', 'system-ui', sans-serif;
  color: #ffffff;
}

.era4-glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 1px rgba(255, 255, 255, 0.1);
}

.era4-gradient-text {
  background: linear-gradient(
    135deg,
    #6e48ff 0%,
    #ff4ea1 50%,
    #00d4ff 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-shift 3s ease infinite;
}

.era4-neon-button {
  background: linear-gradient(135deg, #6e48ff, #ff4ea1);
  box-shadow: 
    0 0 20px rgba(110, 72, 255, 0.5),
    0 0 40px rgba(255, 78, 161, 0.3);
}
```

### WebGL Scene:

```typescript
<Canvas>
  {/* Floating Blobs */}
  <Float speed={2}>
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color="#6e48ff"
        distort={0.5}
        speed={2}
      />
    </mesh>
  </Float>
  
  {/* Particles */}
  <Points count={100} />
  
  {/* Post-processing */}
  <EffectComposer>
    <Bloom intensity={1.5} />
    <ChromaticAberration />
  </EffectComposer>
</Canvas>
```

### Final CTA:

```
┌─────────────────────────────────────┐
│  І ось де ми зараз. 2024 рік.      │
│                                     │
│  Створюємо не просто сайти,         │
│  а досвіди, які запам'ятовуються.   │
│                                     │
│  [Готові створити щось вражаюче?]   │
└─────────────────────────────────────┘
```

---

**Кінець ERA_CONTENT.md**
