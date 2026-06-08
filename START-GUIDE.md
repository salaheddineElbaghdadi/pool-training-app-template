# Pool Training App - Start Instructions

## EMFILE Error Solution

The "too many open files" error is a macOS file descriptor limit issue. Here are solutions:

### Option 1: Use Expo Go (Easiest - No Local Dev Server)

1. Install [Expo Go](https://expo.dev/go) on your phone
2. Build a dev build for your device:
   ```bash
   npx eas build --platform ios
   # or for Android:
   npx eas build --platform android
   ```
3. Scan QR code to install
4. No local bundler needed!

### Option 2: Restart Your Mac (Recommended)

The file descriptor limit persists until restart:
1. Close all terminal windows
2. Restart your Mac
3. Try running: `npm run start`

### Option 3: Disable File Watching (Temporary)

Run this command:
```bash
cd /Users/salah-eddine/dev_projects/pool-training-app
WATCHPACK_POLLING=true npx expo start -p 8082 --clear --non-interactive
```

If it asks about port, type: `y` (or yes)

### Option 4: Create Production Build

Build a standalone app that doesn't need dev server:
```bash
npx expo export
# Files will be in ./dist/
```

---

**Recommendation:** Use Option 2 (restart Mac) first, then try Option 1 (Expo Go) if you want a smoother dev experience long-term.
