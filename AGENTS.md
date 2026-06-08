# AGENTS.md - Pool Training App

## Build/Lint/Test Commands

```bash
npm run start        # Start Expo dev server (with file watch fix)
npm run android      # Start Android development
npm run ios          # Start iOS development
npm run web          # Start web development
npm run lint         # Run ESLint (--max-warnings 0)
npm run typecheck    # Run TypeScript compiler check (no emit)
```

No test framework is currently configured. Tests can be added later with Jest or React Native Testing Library.

## Project Structure

```
app/           # Expo Router pages (file-based routing)
components/     # Reusable UI components
data/          # Static data (drills, assessment questions, achievements)
store/         # Zustand state management
types/         # TypeScript type definitions
utils/         # Utility functions (storage helpers)
```

## Code Style Guidelines

### Imports
- React hooks first: `import { useState, useEffect } from "react"`
- React Native components: `import { View, Text, StyleSheet } from "react-native"`
- Expo Router: `import { useRouter } from "expo-router"`
- Third-party: `import AsyncStorage from "@react-native-async-storage/async-storage"`
- Local imports use relative paths: `import { useActions } from "../store/useAppStore"`
- Type imports: `import { SkillLevel, Drill } from "../types"`

### Naming Conventions
- Components: PascalCase (`Button`, `StatCard`, `ProgressBar`)
- Component files: PascalCase with .tsx extension
- Custom hooks: camelCase with `use` prefix (`useProgress`, `useSession`)
- Functions: camelCase (`calculateSkillLevel`, `validateDrill`)
- Constants: UPPER_SNAKE_CASE (`DRILLS_KEY`, `SESSIONS_KEY`)
- Types/Interfaces: PascalCase (`Drill`, `UserProgress`, `DrillSession`)
- Prop interfaces: PascalCase + `Props` suffix (`ButtonProps`, `StatCardProps`)

### Component Props
- Define props using TypeScript interfaces
- Export reusable prop interfaces
- Use optional fields with `?` for non-required props
- Default values in function parameters: `variant = 'primary'`

### State Management
- Use Zustand for global state with `persist` middleware
- Separate `actions` object for mutations
- Create selector hooks: `useProgress()`, `useSession()`, `useActions()`
- Store keys use kebab-case: `'pool-training-storage'`

### Styles
- Use `StyleSheet.create()` for static styles
- Inline dynamic styles via arrays: `style={[baseStyle, variantStyles[variant]]}`
- Color palette:
  - Primary: `#00ff88` (green accent)
  - Background: `#0a0a0a`
  - Card/secondary: `#1a1a1a`
  - Text white: `#ffffff`
  - Text gray: `#999999`, `#666666`
- Border radius: 12-16 for cards, 60 for circular elements
- Font weights: `'bold'`, `'600'`, `'400'`

### TypeScript
- Strict mode enabled in tsconfig
- Explicit return types on functions
- Union types for constrained values: `SkillLevel = 1 | 2 | 3 | 4 | 5 | 6`
- Discriminated unions for variants: `Difficulty = "easy" | "medium" | "hard" | "expert"`
- Avoid `any` - use proper types or `unknown` with validation

### Error Handling
- Wrap async functions in try/catch blocks
- Log errors with `console.error`
- Return default values on error to prevent crashes
- Validate data from storage before use

### Storage
- Use AsyncStorage with helper functions in `utils/storage.ts`
- Use consistent key format: `pool_training_*`
- Serialize/deserialize with `JSON.stringify`/`JSON.parse`
- Initialize data on first app launch

### Component Patterns
- Default exports for components: `export default function Button() {}`
- Use SafeAreaView for mobile layout safety
- ScrollView for scrollable content with `contentContainerStyle`
- TouchableOpacity for interactive elements with `activeOpacity`

### File Organization
- Export components from `components/index.ts` barrel file
- Keep types in `types/index.ts`
- Static data in `data/*.ts`
- Store files in `store/` with descriptive names

### Routing (Expo Router)
- File-based routing in `app/` directory
- Use `router.replace()` for navigation redirects
- Use `router.push()` for navigation with history
- Define animations in `_layout.tsx`

### Formatting
- Use double quotes for strings
- Trailing commas in multi-line structures
- 2-space indentation
- No unused imports (ESLint enforces)
- Line length should be reasonable (~100 chars max)
