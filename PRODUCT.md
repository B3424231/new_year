# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (static client-side web application, no backend)

## Users

Friends, family, and visitors celebrating New Year's Eve 2027 in a browser—before midnight while waiting for 00:00:00, and during/after midnight when launching fireworks and firecrackers together.

## Product Purpose

Deliver a playful, fast, zero-backend 2027 New Year countdown and interactive pyrotechnics playground. Before midnight, visitors watch the live countdown to January 1, 2027 (with an optional preview toggle to test midnight early); once midnight hits, the scene unlocks rapid-fire clicking and holding to spam aerial fireworks and street firecrackers across switchable backdrops with selectable burst colors and optional sound effects.

## Positioning

Unlike static countdown clocks or generic confetti overlays, the experience pairs a live 2027 countdown with an interactive fireworks-and-firecrackers toybox featuring funny meme-inspired names alongside iconic street firecrackers (such as Piccolo and 5 Stars), custom burst color selection, and switchable sceneries (neighborhood street vs. moonlit sky and skyline).

## Operating Context

- Viewed on desktop and mobile browsers on New Year's Eve 2026 / New Year's Day 2027 (and shared via link).
- Visitors interact directly by clicking, tapping, or holding anywhere on the scene to spam launches, switching pyro presets, changing colors, and toggling scenery or sound.
- Everything runs locally in the browser with zero server dependency.

## Capabilities and Constraints

- **Countdown & Midnight State:** Live countdown to `2027-01-01T00:00:00` local time, transitioning automatically into celebration mode at midnight, plus a "Preview Midnight" toggle for testing before midnight.
- **Fireworks & Firecrackers Arsenal:** Supports both aerial fireworks and ground/street firecrackers (including *Piccolo*, *5 Stars*, *Judas Belt*, *Fountain/Trompillo*, *Kwitis*, and meme-named variants), rapid-fire spam without frame drops, and user-selected burst color palettes.
- **Selectable Scenery:** Switchable backdrops including neighborhood street, open night sky with moon, and city skyline, with ground collision/bounce zones matched to each scene.
- **Audio:** Procedural Web Audio API effects (muted by default, unlocked on user action via a sound toggle).
- **Single-File Customization:** All 2027 greeting copy, meme firework names, color palettes, and scenery metadata live in one editable config file (`src/config/newYearConfig.ts`) using clean sample copy.
- **Accessibility & Performance:** Bounded particle count for spam stability and reduced-motion sensitivity support.

## Evidence on Hand

- No pre-existing assets, photos, or brand guidelines supplied; sample 2027 copy and meme names are authored in a single customizable config file (`src/config/newYearConfig.ts`) for easy user edits.
- Must not fabricate external user counters, shared global feeds, or server-backed leaderboards since there is no backend.

## Product Principles

1. **Spam-first responsiveness:** Rapid clicks and pointer holds must feel immediate and stay smooth under heavy bursts.
2. **Playful cultural humor:** Pyro presets combine recognizable street firecrackers (Piccolo, 5 Stars) with funny meme-inspired names rather than generic labels.
3. **Scene-matched physics:** Ground firecrackers bounce and flash on street surfaces while aerial shells bloom across open sky and moonlit horizons.
4. **Zero-friction customization:** Names, copy, palettes, and presets stay cleanly editable in one config file without touching rendering code.
