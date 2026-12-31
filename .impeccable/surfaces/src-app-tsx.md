---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface Brief — Bagong Taon 2027 Broadcast Stage

- **Mode:** Experience
- **Scope:** Full single-page interactive New Year's Eve 2027 countdown and pyrotechnics playground (`src/App.tsx` + engine & config modules).
- **Audience & Job:** Friends, family, and revelers arriving on New Year's Eve 2026 / Jan 1, 2027 to watch the live countdown to 00:00:00 (with spoken countdown voice in the final 10 seconds), test midnight early if desired, and spam meme-named fireworks and street firecrackers across switchable sceneries with custom colors and synthesized sound.
- **Open Decisions:** None; all copy, meme names, palettes, and scenery metadata live in `src/config/newYearConfig.ts`.

## Direction contract

THESIS: A live Broadcast Teletext magazine screen (`P2027 BAGONG TAON LIVE`) owns the celebration instead of a generic glassmorphism countdown card over dark space—turning the countdown, scenery switcher, color controls, spoken countdown voice, and meme-named *paputok* arsenal into crisp teletext broadcast pages framing an edge-to-edge interactive `<canvas>` night sky.

OWN-WORLD: Pitch CRT black (`#000000`) with zero-radius razor-sharp panels, `1px` cyan (`#00e5ff`) and white (`#f5f7f8`) hairlines, cobalt blue (`#0000c0`) channel navigation strip, double-height mosaic-grid phosphor yellow (`#ffff00`) display countdown (`Silkscreen`), crisp terminal telemetry (`VT323` and `JetBrains Mono`), signal red (`#c80e31` / `#ff2a55`) `REVEAL MIDNIGHT` / danger alerts, phosphor green (`#00e676`) audio/voice flags, and four-color Fastext footer action keys (`[R]` / `[M]` / `[A]` / `[H]`).

STORY: Within two seconds, the visitor sees the `P2027` live broadcast page counting down to January 1, 2027 over their selected night scenery (`Kalye Street`, `Sky & Full Moon`, or `Metro Skyline`), hears the spoken 10-second countdown voice via `10S VOICE TEST` (or at `00:00:00`) or hits `REVEAL MIDNIGHT NOW`, picks from 10 funny ground firecrackers or aerial fireworks (*Piccolo*, *5 Stars*, *Judas Belt*, *Trompillo*, *Pla-Pla*, *Mt. Budget Volcano*, *Kwitis*, *Emotional Damage*, *Delulu Willow*, *Roman Candle 5-Shot*), chooses burst colors, and spams rapid clicks or holds anywhere on the live canvas.

FIRST VIEWPORT: Top broadcast masthead (`BAGONG TAON 2027 LIVE` + `P2027` + live local clock), second cobalt-and-status row (`100 COUNTDOWN` / `200 KALYE` / `300 MOONSKY` / `400 SKYLINE` + `SUBPAGE 01/03` / `[V] VOICE` / `10S TEST` or `BARRAGE`), main live `<canvas>` broadcast stage showing the active scenery and compact opaque countdown (`DD:HH:MM:SS`) alongside a flat rule-separated right-hand Teletext index column (`PYRO ARSENAL [1-0]` with `ALL`/`GROUND`/`SKY` filters, `BURST COLOR` grid + custom hex, and `LIVE DISPATCH`), anchored at the bottom by the 4-block Fastext shortcut footer (`[R]` / `[M]` / `[A]` / `[H]`).

FORM: Broadcast Teletext Countdown (`challenger-teletext` / catalog `broadcast-programming-teletext-service`, selected by user in the direction round; seed:195cdc1e9182e5dc). Signature interaction: instant press/hold pyrotechnic spamming where ground firecrackers bounce and erupt on the scenery's pavement horizon while aerial shells whistle/bloom across the sky alongside spoken 10-to-1 countdown voice and Web Audio effects.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
