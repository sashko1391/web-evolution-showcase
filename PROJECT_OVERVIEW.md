# 🕰️ Web Evolution Showcase

## Концепція

Інтерактивний showcase еволюції веб-культури через 4 знакові епохи (1997–2024). Кожна ера автентично відтворює культові моменти інтернету, від dial-up модемів до ChatGPT.

**Не просто історія веб-дизайну**, а **подорож через моменти, які кожен пам'ятає.**

---

## 🎯 Цільова аудиторія

1. **Потенційні клієнти** (25–40 років) — ностальгія + демонстрація навичок
2. **HR / Recruiters** — технічні навички + креативність
3. **Веб-спільнота** — для натхнення та шерингу

---

## 🏗️ User Journey

```
┌─────────────────────────────────────┐
│  INTRO SCREEN                       │
│  "Тролінг" дизайном 1997 року       │
│  Rainbow text, cursor trail, blink  │
└─────────────┬───────────────────────┘
              ↓ Gravity Collapse ✅
┌─────────────────────────────────────┐
│  ERA 1: 1997-2000 — Dial-up Era    │
│  Модем, ICQ, AOL, повільні картинки │
│  6 інтерактивних моментів           │
└─────────────┬───────────────────────┘
              ↓ (перехід не реалізовано)
┌─────────────────────────────────────┐
│  ERA 2: 2003-2007 — Flash & MySpace │
│  Preloader, Top 8, Autoplay, Glitter│
│  4 інтерактивних моменти            │
└─────────────┬───────────────────────┘
              ↓ (перехід не реалізовано)
┌─────────────────────────────────────┐
│  ERA 3: 2010-2015 — Mobile & Social │
│  iPhone unlock, Instagram, Flappy   │
│  5 інтерактивних моментів           │
└─────────────┬───────────────────────┘
              ↓ (перехід не реалізовано)
┌─────────────────────────────────────┐
│  ERA 4: 2020-2024 — AI & Immersive  │
│  ChatGPT, AI Art, TikTok, Dark Mode │
│  4 інтерактивних моменти + CTA      │
└─────────────────────────────────────┘
```

---

## 🎨 Епохи — детальний огляд

### ERA 1: 1997-2000 "Dial-up Era" ✅
Стиль: `Comic Sans`, `#C0C0C0` фон, жовті таблиці, чорні рамки 4px, drop shadow 8px.

| Момент | Інтерактивність |
|--------|----------------|
| Dial-up Sound | LED індикатори, фази підключення, sound wave візуалізація |
| Slow Image Loader | Повільне завантаження рядками, progress bar |
| AOL Notification | "You've got mail!" popup, лічильник пошти |
| ICQ Messenger | Квіточка зі статусами Online/Away/Offline, "Uh-oh!" |
| Under Construction | Анімовані шестерні, блимаючі ліхтарі |
| Visitor Counter | Зелений термінальний дисплей |

### ERA 2: 2003-2007 "Flash & MySpace" ✅
Стиль: темний фон `#000033→#000`, металеві градієнти, glossy кнопки, помаранчеві акценти.

| Момент | Інтерактивність |
|--------|----------------|
| Flash Preloader | Metallic progress bar, 3D logo, lens flare, skip intro |
| MySpace Top 8 | Drag & drop reorder друзів, rank badges |
| Autoplay Music | Play/Pause/Stop, volume, progress bar, equalizer |
| Glitter Text | Input + live preview, 5 color presets, copy code |

### ERA 3: 2010-2015 "Mobile & Social" ✅
Стиль: `#FAFAFA` фон, `Helvetica Neue`, flat design, білі картки, м'які тіні.

| Момент | Інтерактивність |
|--------|----------------|
| Slide to Unlock | Framer Motion drag, shimmer text, iPhone frame |
| Instagram Filters | Зміна фільтрів на фото |
| Facebook Like | Like з burst анімацією, лічильник 1.2M+ |
| Twitter 140 | Textarea з circular progress, character limit |
| Flappy Bird | Повноцінна міні-гра |

### ERA 4: 2020-2024 "AI & Immersive" ✅
Стиль: glassmorphism, neon градієнти `#6e48ff→#ff4ea1→#00d4ff`, radial background, grid pattern.

| Момент | Інтерактивність |
|--------|----------------|
| ChatGPT Typing | Посимвольний typing, cursor blinking, chat UI |
| AI Image Generator | Canvas noise → gradient reveal, progress bar |
| TikTok Scroll | Вертикальний скрол відео-карток |
| Dark Mode Toggle | Sun/moon toggle з spring анімацією |

---

## 💻 Технологічний стек

| Технологія | Версія | Призначення |
|------------|--------|-------------|
| Next.js | 16.1.6 | App Router, SSR |
| React | 19.2.3 | UI |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4.1.18 | Styling |
| Framer Motion | ^12.33.0 | Анімації |
| Three.js | ^0.182.0 | 3D (встановлено, ще не використано) |
| @react-three/fiber | ^9.5.0 | React Three.js binding |
| matter-js | ^0.20.0 | Фізика (встановлено, ще не використано) |
| use-sound | ^5.0.0 | Audio (встановлено, ще не використано) |

---

## 🔊 Audio система

Всі аудіо-компоненти працюють без файлів завдяки Web Audio API fallback:

| Файл | Статус | Використовується в |
|------|--------|--------------------|
| `dial-up.mp3` | ✅ є | DialUpSound |
| `youve-got-mail.mp3` | ✅ є | AOLNotification |
| `icq-uh-oh.mp3` | ✅ є | ICQMessenger |
| `myspace-music.mp3` | ✅ є | AutoplayMusic |
| `click.mp3` | ✅ є | (не використовується) |

---

## 📊 Прогрес

**Загальний: ~75%**

- ✅ Intro Screen (100%)
- ✅ Era 1 — 6/6 компонентів (100%)
- ✅ Era 2 — 4/4 компоненти (100%)
- ✅ Era 3 — 5/5 компонентів (100%)
- ✅ Era 4 — 4/4 компоненти (100%)
- 🚧 Transitions — 1/4 (25%)
- ⏳ Bugfixes та polish
- ⏳ Deploy

---

## 📞 Контакт

**Email:** sashko1391@gmail.com
**Проєкт:** Web Evolution Showcase
