# 🎱 Pool Training App — React Native Starter Template

**The complete pool training mobile app, ready to customize and deploy.**

Built with Expo, TypeScript, and Zustand. Dark-themed, production-ready, and packed with features that pool coaches and academies need.

---

## ✨ What You Get

A full-featured pool (billiards) training app with:

### 📱 6 Complete Screens
- **Splash Screen** — Auto-routing with loading animation
- **3-Step Onboarding** — Welcome flow with skip option
- **Skill Assessment** — 5-question quiz auto-assigns skill level (Beginner → Master)
- **Dashboard** — Stats overview, progress tracking, recent activity, achievements
- **Drill Library** — 15 drills across 6 categories with filtering
- **Active Drill Session** — Live shot tracking (Made/Missed), streak counter, accuracy %

### 🧩 5 Reusable Components
- `Button` — Primary/secondary variants with full TypeScript props
- `Card` — Dark-themed container component
- `StatCard` — Icon + label + value stat display
- `ProgressBar` — Animated progress indicator
- `PoolTable` — Interactive SVG-style pool table visualization with pockets and balls

### 🗄️ Production-Ready Architecture
- **Zustand** state management with AsyncStorage persistence
- **TypeScript** throughout — strict types, discriminated unions, no `any`
- **Expo Router** file-based routing with screen transitions
- **Data validation** — runtime validation for drills, sessions, and steps
- **Achievement system** — 9 unlockable achievements with progress tracking

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the dev server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

---

## 🎯 Who Is This For?

- **Pool/Billiards coaches** — Give your students a digital training companion
- **Billiard academies** — White-label as your academy's training app
- **Sports app developers** — Use as a foundation for any skill-tracking app
- **React Native learners** — Study a production-quality Expo + TypeScript codebase

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Expo 50** | Cross-platform framework |
| **Expo Router v3** | File-based navigation |
| **TypeScript 5** | Type safety |
| **Zustand 4** | State management + persistence |
| **React Native 0.73** | UI framework |
| **AsyncStorage** | Local data persistence |
| **react-native-chart-kit** | Data visualization |
| **react-native-svg** | Vector graphics |

---

## 📂 Project Structure

```
app/                # Expo Router screens (file-based routing)
  _layout.tsx       # Root layout with screen transitions
  index.tsx         # Splash screen with auto-routing
  onboarding.tsx    # 3-step welcome flow
  assessment.tsx    # 5-question skill assessment
  dashboard.tsx     # Main dashboard with stats + activity
  drills.tsx        # Drill library with category filters
  drill/[id].tsx    # Active drill session screen

components/         # Reusable UI components
  Button.tsx        # Primary/secondary button
  Card.tsx          # Dark-themed card container
  StatCard.tsx      # Stat display with icon
  ProgressBar.tsx   # Animated progress bar
  PoolTable.tsx     # Pool table visualization

store/              # Zustand state management
  useAppStore.ts    # Global store + selectors + actions

types/              # TypeScript type definitions
  index.ts          # Drill, Session, Progress, Assessment types

data/               # Static data
  drills.ts         # 15 drills with categories and steps
  assessment.ts     # Assessment questions
  achievements.ts   # Achievement definitions

utils/              # Utility functions
  storage.ts        # AsyncStorage persistence + validation
```

---

## 🎨 Design System

- **Background:** Dark (#0a0a0a) with green accent (#00ff88)
- **Cards:** Semi-transparent dark (#1a1a1a)
- **Typography:** White text, gray secondary (#666666, #999999)
- **Difficulty colors:** Green (easy) → Yellow (medium) → Orange (hard) → Red (expert)
- **Border radius:** 12-16px for cards, 60px for circular elements

---

## 🔧 Customization Guide

### Adding New Drills
Edit `data/drills.ts` — each drill follows the `Drill` interface:
```typescript
{
  id: 'drill-16',
  title: 'Your New Drill',
  description: 'What the player will practice',
  category: 'fundamentals',  // fundamentals | aiming | position | pattern | safety | advanced
  difficulty: 'medium',       // easy | medium | hard | expert
  skillLevel: 3,              // 1-6
  estimatedTime: 20,          // minutes
  shots: 30,                  // shots per session
  steps: [
    { step: 1, description: 'First step instruction' },
    { step: 2, description: 'Second step instruction' }
  ]
}
```

### White-Labeling
- Change app name in `app.json` → `name` and `expo.name`
- Replace colors in component styles (search for `#00ff88` for accent, `#0a0a0a` for background)
- Update onboarding text in `app/onboarding.tsx`
- Modify achievements in `data/achievements.ts`

### Adding a Backend
The app uses local AsyncStorage. To add cloud sync:
1. Add an API client in `utils/api.ts`
2. Update `store/useAppStore.ts` → `completeSession` to POST to your API
3. Add auth flow (Supabase Auth recommended)

---

## 📦 What's Included

```
✅ Full source code (TypeScript)
✅ 6 screens with complete UI
✅ 15 detailed pool training drills
✅ Zustand store with persistence
✅ Achievement system
✅ Skill assessment flow
✅ Onboarding flow
✅ Reusable component library
✅ TypeScript types and interfaces
✅ Dark theme design system
✅ AGENTS.md for AI-assisted development
```

---

## 📄 License

This template is licensed under MIT — use it for personal projects, client work, or commercial products. See [LICENSE](./LICENSE) for details.

---

## 👤 Creator

Built by [Salah-Eddine EL BAGHDADI](https://github.com/salaheddineElbaghdadi) — AI Consultant, full-stack developer, and pool enthusiast who's built 5+ pool training applications.

---

**Start building your pool training empire today. 🎱**
