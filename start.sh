#!/bin/bash

echo "🔧 Pool Training App - Start Script"
echo "=================================="

# Kill any stale node processes related to pool-training
echo "🧹 Cleaning up stale processes..."
pkill -f "pool-training-app" 2>/dev/null || true

# Set extremely high file descriptor limit
echo "📊 Setting file descriptor limit..."
ulimit -n 131072

echo "Starting Expo with minimal file watching..."
echo "Press Ctrl+C to stop"
echo ""

# Start Expo with polling and minimal watchers
EXPO_USE_FAST_RESOLVE=1 \
WATCHPACK_POLLING=true \
WATCHMAN_DISABLE_WATCH=true \
npx expo start --clear --no-dev --minify 2>&1

# If that fails, try normal start
# WATCHPACK_POLLING=true npx expo start --clear
