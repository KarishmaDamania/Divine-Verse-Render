---
name: Shlok mobile app
description: Structure and gotchas for the cinematic Hindu-shlok Expo app (artifacts/mobile).
---

# Shlok mobile app (artifacts/mobile)

A cinematic devotional Expo app that renders sacred shloks (Sanskrit + transliteration + Hindi अर्थ + English) with AI imagery, Ken Burns zoom, drifting particles, and staggered reveals.

## One mobile app per project
The platform allows only ONE mobile artifact per project (`createArtifact` rejects a second with "Only one mobile app per project is allowed").

**How to apply:** To add another shlok/journey, do NOT make a new artifact. Add it as another entry in `collections` (constants/shlokData.ts) and let the home menu (`app/index.tsx`) + the parameterized `app/experience/[id].tsx` route render it. Each collection carries its own intro shlok, verses, theme color, and cover image.

## Audio is intentionally visual-only
AudioBar shows "Recitation coming soon" and a shimmer — there is no real playback. expo-audio/expo-av were removed earlier due to a version-mismatch crash. Real TTS was never generated (ElevenLabs quota was exhausted). Do not re-add audio playback without confirming the package/version works.

## Reanimated needs the worklets plugin
babel.config.js must include `react-native-worklets/plugin` or Reanimated v4 throws "Constructor function failed" at runtime.

## expo-router gotchas
- Keep a `app/+not-found.tsx` route — without it, navigating to an unmatched/deep-link URL can crash the router (`<ContextNavigator>` error).
- **Why:** Renaming the data module's exports (e.g. `verses`/`fullShlok` → `collections`) during a restructure caused a transient hot-reload crash in `<ContextNavigator>`; a full workflow restart cleared it. If you see that error right after editing shared exports, restart the workflow before deeper debugging.

## Verify & deploy
- Typecheck: `pnpm --filter @workspace/mobile run typecheck`.
- Restart workflow `artifacts/mobile: expo` after changes.
- Image gen: `generateImageAsync`, aspectRatio "9:16" for verses, save to `artifacts/mobile/assets/images/`.
- require()'d images are typed loosely — cast to `number` at the `Image`/source usage to satisfy TS.
- Live URL only updates on REPUBLISH; dev fixes do not reach the deployed app automatically.
