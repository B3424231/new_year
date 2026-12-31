---
name: "Bagong Taon 2027 Broadcast Teletext"
description: "Pitch-black CRT Teletext broadcast frame and interactive pyrotechnics stage for the 2027 New Year countdown."
colors:
  phosphor-yellow: "#ffff00"
  teletext-cyan: "#00e5ff"
  broadcast-cobalt: "#0000c0"
  broadcast-cobalt-bright: "#1b36ff"
  signal-crimson: "#c80e31"
  signal-crimson-deep: "#a60b28"
  teletext-red: "#ff2a55"
  phosphor-green: "#00e676"
  neon-magenta: "#ff4dff"
  phosphor-amber: "#ff9f1c"
  crt-black: "#000000"
  phosphor-white: "#f5f7f8"
typography:
  display:
    fontFamily: "Silkscreen, monospace"
    fontSize: "clamp(1.9rem, 4.45vw, 4.15rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "0.03em"
  headline:
    fontFamily: "Silkscreen, monospace"
    fontSize: "clamp(1.2rem, 2.3vw, 1.85rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0em"
  body:
    fontFamily: "VT323, monospace"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0em"
  label:
    fontFamily: "Silkscreen, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
components:
  button-primary:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.phosphor-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  button-primary-hover:
    backgroundColor: "{colors.signal-crimson-deep}"
    textColor: "{colors.phosphor-white}"
  button-yellow:
    backgroundColor: "{colors.phosphor-yellow}"
    textColor: "{colors.crt-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  fastext-red:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.phosphor-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  fastext-green:
    backgroundColor: "{colors.phosphor-green}"
    textColor: "{colors.crt-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  fastext-yellow:
    backgroundColor: "{colors.phosphor-yellow}"
    textColor: "{colors.crt-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  fastext-cyan:
    backgroundColor: "{colors.teletext-cyan}"
    textColor: "{colors.crt-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  nav-tab:
    backgroundColor: "{colors.broadcast-cobalt}"
    textColor: "{colors.phosphor-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
  nav-tab-active:
    backgroundColor: "{colors.phosphor-yellow}"
    textColor: "{colors.crt-black}"
  top-action-btn:
    backgroundColor: "{colors.crt-black}"
    textColor: "{colors.phosphor-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
  top-action-btn-active:
    backgroundColor: "{colors.phosphor-green}"
    textColor: "{colors.crt-black}"
  arsenal-row:
    backgroundColor: "{colors.crt-black}"
    textColor: "{colors.phosphor-white}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "5px 10px"
  arsenal-row-selected:
    backgroundColor: "{colors.phosphor-yellow}"
    textColor: "{colors.crt-black}"
  swatch-tile:
    backgroundColor: "{colors.crt-black}"
    textColor: "{colors.phosphor-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 8px"
  swatch-tile-selected:
    backgroundColor: "{colors.phosphor-yellow}"
    textColor: "{colors.crt-black}"
  stage-badge:
    backgroundColor: "{colors.crt-black}"
    textColor: "{colors.teletext-cyan}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  countdown-box:
    backgroundColor: "{colors.crt-black}"
    textColor: "{colors.phosphor-yellow}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "12px 18px 14px"
    width: "740px"
  color-input:
    backgroundColor: "{colors.crt-black}"
    textColor: "{colors.phosphor-white}"
    rounded: "{rounded.none}"
    width: "36px"
    height: "22px"
---

# Design System: Bagong Taon 2027 Broadcast Teletext

## Overview

**Creative North Star: "Live Midnight Teletext Broadcast"**

This design system turns a New Year's Eve countdown and interactive pyrotechnics stage into a live CRT Teletext broadcast magazine. Pitch-black screen grounds, razor-sharp zero-radius panels, `1px` cyan hairlines, cobalt channel strips, and high-luminance phosphor accents frame an interactive night-sky canvas where street firecrackers and aerial fireworks fire on click or hold.

The shipped system rejects frosted glass overlays, rounded pill chrome, ambient drop shadows, gradient text, and emoji icon stand-ins. Where the surface brief envisioned double-height stretched display glyphs and a single edge-to-edge full-screen page, the build renders crisp 1:1 `Silkscreen` pixel typography (masked to a 6px mosaic cell grid on countdown digits) inside a desktop two-column split (live stage beside a fixed `396px` Teletext index column) that expands to a full-viewport canvas on `[H] HIDE HUD`.

**Key Characteristics:**
- Pure CRT black surfaces (`#000000`) framed by crisp `1px` and `2px` cyan (`#00e5ff`), yellow (`#ffff00`), and red (`#ff2a55`) hairlines with strictly `0px` corner radii.
- Self-hosted pixel and terminal typography pairing `Silkscreen` display chrome, `VT323` broadcast copy, and `JetBrains Mono` structured titles.
- Color-blocked solid state inversions (yellow, cyan, green, or cobalt fills with high-contrast black or white ink) instead of translucent hover tints or shadows.
- Four-block color-coded Fastext footer (`[R]` / `[M]` / `[A]` / `[H]`) paired with 16x16 grid-aligned pixel SVG icons.

## Colors

High-saturation CRT phosphor primaries and broadcast signal accents radiate off pitch-black planes and deep cobalt strips without muddying intermediate grays.

### Primary
- **Phosphor Yellow** (`#ffff00`): Dominant broadcast highlight for countdown digits, active channel tabs, selected arsenal and burst-color tiles, primary section headers, barrage actions, and keyboard focus rings.
- **Teletext Cyan** (`#00e5ff`): Primary structural wireframe (`1px` outer borders, `2px` countdown box frame), live station clock, subpage and shot telemetry, active filter tabs, secondary section bars, custom scrollbars, and text selection highlight. Internal row and grid dividers use muted translucent cyan (`25%` and `35%` opacity) to avoid competing with outer panel edges.

### Secondary
- **Broadcast Cobalt** (`#0000c0`): Full-width channel navigation strip background, numeric key shortcut badges (`1`–`0`), the `LIVE DISPATCH` section bar, selected custom hex row fill, and interactive list-row hover wash.
- **Broadcast Cobalt Bright** (`#1b36ff`): Elevated hover fill exclusively for inactive channel tabs inside the cobalt navigation strip.

### Tertiary
- **Signal Crimson** (`#c80e31`): Accessible filled crimson (`≥4.5:1` with white ink) for high-priority `REVEAL MIDNIGHT NOW` and `[R]` Fastext actions.
- **Signal Crimson Deep** (`#a60b28`): Hover fill for solid crimson buttons.
- **Teletext Red** (`#ff2a55`): High-luminance alert red used strictly on dark backgrounds and borders (rehearsal countdown box outline, lock notice border, `5-Star Red` burst swatch, and canvas triangular firecracker strokes) rather than as a fill behind white text.
- **Phosphor Green** (`#00e676`): Active voice-state toggle in the top bar, `[M]` Sound Fastext footer key, `Aurora Green` swatch, and Piccolo firecracker accents.
- **Neon Magenta** (`#ff4dff`): `Delulu Neon` burst swatch and high-intensity aerial/pla-pla pyrotechnic accents.
- **Phosphor Amber** (`#ff9f1c`): `GROUND` category indicator in the pyro index, `Lucky Gold` burst accent, and street-level Kalye horizon line and lit windows.

### Neutral
- **CRT Black** (`#000000`): Universal base surface for the shell, stage backdrop, sidebar index, resting buttons, and foreground ink on inverted yellow/cyan/green controls. The interactive `<canvas>` sky uses a near-black phosphor base (`#03040a`) so stars and fireworks read with full contrast.
- **Phosphor White** (`#f5f7f8`): Primary readable copy, button outlines, resting swatch borders, and the tail of the station wordmark.

### Named Rules
**The Pitch-Black Phosphor Rule.** Every panel, resting row, and button well sits on pure `#000000` so bright yellow, cyan, green, and canvas sparks carry maximum contrast without gray haze.
**The Accessible Signal Crimson Rule.** White-ink red buttons always use `#c80e31` (`#a60b28` on hover), while bright `#ff2a55` is restricted to `1px`/`2px` borders, swatches, and canvas sparks.
**The Solid-Inversion Selection Rule.** Active navigation tabs, filters, arsenal items, and palette tiles invert solidly to `#ffff00`, `#00e5ff`, or `#00e676` fills with `#000000` ink rather than subtle border glows or translucent washes.

## Typography

**Display Font:** Silkscreen (with monospace fallback)
**Body Font:** VT323 (with monospace fallback)
**Label/Mono Font:** JetBrains Mono (with monospace fallback)

**Character:** Three self-hosted monospaced fonts mirror authentic European/international Teletext character generators—crisp geometric pixel blocks for numerals and broadcast chrome paired with dense terminal scan-text for commentary and meme titles.

### Hierarchy
- **Display** (`700`, `clamp(1.9rem, 4.45vw, 4.15rem)`, `0.94` line-height, `0.03em` tracking): `Silkscreen` uppercase numerals masked to a 6px mosaic cell grid for the `DD:HH:MM:SS` midnight countdown clock.
- **Headline** (`700`, `clamp(1.2rem, 2.3vw, 1.85rem)` masthead / `clamp(1.25rem, 2.8vw, 1.95rem)` midnight banner, `1`–`1.08` line-height, `-0.02em` tracking): `Silkscreen` wordmark (`BAGONG TAON 2027 LIVE`) and midnight celebration banner title.
- **Title** (`700`, `0.78rem` `JetBrains Mono`, `1.15` line-height, `0em` tracking): Pyro arsenal meme names (`Piccolo (Throw & Run!)`), paired with `1.05rem` `Silkscreen` for the `P2027` page number and `0.92rem` for the live local clock.
- **Body** (`400`, `1.125rem`–`1.2rem` `VT323`, `1`–`1.1` line-height, `0em` tracking): Broadcast descriptions, lock alerts, pyro taglines, ticker headlines, telemetry rows, and scenery notes (sized at `18px`–`19.2px` equivalent to compensate for `VT323`'s compact x-height).
- **Label** (`700`, `0.75rem`–`0.78rem` `Silkscreen`, `1`–`1.2` line-height, uppercase): Section headers, channel tabs (`0.78rem`), Fastext footer buttons (`0.76rem`), filter tabs, keycap badges, category flags, and action buttons (`0.75rem`), alongside `0.75rem` `JetBrains Mono` at `0.14em` tracking for `DAYS · HRS · MIN · SEC`.

### Named Rules
**The Tabular Clockwork Rule.** All ticking countdown digits, live clocks, subpage counters, and shot telemetry apply `tabular-nums` so numbers never shift horizontally on update.
**The Self-Hosted Pixel Voice Rule.** All three faces (`Silkscreen`, `VT323`, `JetBrains Mono`) load locally as `.woff2` assets; never substitute platform system sans-serif or unhosted display fonts.

## Layout

The application mounts as a full-viewport vertical flex shell (`100dvh` minimum height) stacked across four disciplined bands: top broadcast masthead (`8px 16px 7px` padding), cobalt channel navigation bar (`0 16px`), two-column main stage grid (`minmax(0, 1fr)` interactive canvas stage paired with a fixed `396px` Teletext sidebar separated by a `10px` gap and `8px 16px` outer padding), and a four-column equal-width Fastext footer (`8px` gap, `0 16px 12px` padding).

The spacing rhythm steps tightly across `4px` (header bar and badge vertical padding), `8px` (button groups, footer grid gaps, dispatch box padding), `10px` (main workspace gap and list-row horizontal padding), `12px` (channel button padding and mobile margins), and `16px` (desktop shell horizontal margins). Toggling `[H] HIDE HUD` collapses the outer chrome and sidebar completely, expanding the live canvas stage to `1fr` across `100dvh` with a single fixed `SHOW HUD [H]` button anchored `14px` from the top-right corner.

At `≤959px`, outer horizontal padding tightens to `12px`, the cobalt channel bar wraps its utility actions onto a full-width second row with flexible buttons, the main grid stacks vertically with the canvas stage holding at least `60dvh` above the sidebar, and the Fastext footer reflows into a `2x2` grid.

## Elevation & Depth

This system uses **zero box shadows**. Depth and visual separation rely on opaque `#000000` planes, crisp `1px` and `2px` solid borders (`#00e5ff`, `#ffff00`, `#ff2a55`), full-width color-blocked section bars, solid state-inversion fills, and a fixed CRT horizontal scanline overlay (`2px` transparent / `2px` `22%` black bands at `z-index: 40`, `pointer-events: none`) spanning the viewport.

### Named Rules
**The Flat-Screen Wireframe Rule.** Surfaces remain strictly planar with zero drop shadows or blurred halos; hierarchy comes exclusively from border weight (`1px` outer frames vs. `2px` active stage overlays), color-blocked header strips, and solid fill inversions.

## Shapes

Every UI element enforces a strict `0px` corner radius across panels, overlays, buttons, keycap badges, color swatches, and native color pickers. Custom iconography in `TeletextIcons.tsx` extends the exact same rectilinear mosaic geometry: each 16x16 icon is composed strictly of snapped SVG `<rect>` blocks with no diagonal Bezier curves or circular strokes.

## Components

### Buttons
Crisp unrounded Teletext broadcast keys with uppercase `Silkscreen` labels, inline 16x16 pixel SVG icons, `120ms` ease-out transitions, and high-contrast `#ffff00` `2px` focus outlines (`2px` offset).
- **Shape:** Zero-radius square corners (`0px`).
- **Primary (`REVEAL MIDNIGHT NOW`):** Signal crimson (`#c80e31`) fill, phosphor white (`#f5f7f8`) text, `1px` yellow (`#ffff00`) border, `8px 14px` padding (`0.75rem`).
- **Yellow Action (`10S VOICE TEST` / `CLEAR SKY + SPAM`):** Phosphor yellow (`#ffff00`) fill, CRT black (`#000000`) text, `1px` yellow border, `8px 14px` padding.
- **Top Channel Action (`[V] VOICE` / `10S TEST` / `BARRAGE`):** CRT black (`#000000`) fill, `1px` muted cyan left divider, `7px 12px` padding; `[V] VOICE` activates in solid phosphor green (`#00e676`) with black text, while `BARRAGE` activates in solid phosphor yellow (`#ffff00`) with black text.
- **HUD Restore (`SHOW HUD [H]`):** Fixed top-right (`14px`) CRT black key with `2px` cyan (`#00e5ff`) border, cyan text, and `8px 12px` padding.
- **Hover / Focus:** On pointer hover devices, primary CTAs shift to deep crimson (`#a60b28`) and lift `1px` vertically (`translateY(-1px)`); top actions shift to cobalt (`#0000c0`) with yellow text (`BARRAGE` shifts to cyan with black text). Under `prefers-reduced-motion: reduce`, positional lift is removed while `120ms` color transitions remain.

### Chips / Stage Badges
Compact broadcast telemetry tags pinned along the top of the interactive stage canvas (`top: 8px; left/right: 10px`).
- **Style:** CRT black (`#000000`) fill, `1px` cyan (`#00e5ff`) border, `4px 10px` padding, `0.75rem` `Silkscreen` text (`tabular-nums`), and `10px` internal item gap.
- **State:** Shifts border and ink to phosphor yellow (`#ffff00`) once midnight celebration unlocks.

### Cards / Containers
Flat planar enclosures divided by solid color title bars and edge-to-edge `1px` rules—never nested cards.
- **Corner Style:** Strictly square (`0px`).
- **Countdown Broadcast Box:** Centered upper-stage overlay (`max-width: 740px`), opaque CRT black (`#000000`) fill, `2px` cyan (`#00e5ff`) border (`#ff2a55` during 10-second rehearsal), `12px 18px 14px` padding, led by a full-width yellow header bar (`4px 10px`).
- **Midnight Celebration Banner:** Centered upper-stage overlay (`max-width: 560px`), opaque CRT black fill, `2px` yellow (`#ffff00`) border, `12px 16px` padding, entering with a `240ms` scale-and-fade entrance (opacity-only fade under `prefers-reduced-motion: reduce`).
- **Teletext Index Sidebar:** Fixed `396px` desktop column (`1px` cyan border, `#000000` fill) partitioned into full-width `1px`-separated sections (`PYRO ARSENAL`, `BURST COLOR`, `LIVE DISPATCH`), each headed by a full-bleed color bar (yellow, cyan, or cobalt with yellow text).

### List Items & Filter Tabs
Dense, keyboard-addressed index rows (`1`–`0`) for selecting firecrackers and aerial shells.
- **Filter Tabs:** Equal 3-column grid (`ALL` / `GROUND` / `SKY`), `#000000` resting fill with cyan ink and `25%` cyan dividers; active tab flips solidly to `#00e5ff` fill with `#000000` ink.
- **Arsenal Row:** 3-column grid (`22px` cobalt keycap | flexible `JetBrains Mono` meme name + `VT323` tagline | uppercase category tag in amber for `GROUND` or cyan for `SKY`), `5px 10px` padding, separated by `25%` cyan bottom rules. Hovers in cobalt (`#0000c0`) and selects in solid yellow (`#ffff00`) with black ink across all cells.
- **Random Mix Toggle:** Full-width `#000000` row with cyan ink (`7px 10px` padding) inverting to solid cyan (`#00e5ff`) with black ink when active.

### Inputs / Burst Color Controls
Direct-manipulation palette grid paired with a native color well.
- **Palette Grid:** Equal 3-column matrix of `0px`-radius tiles (`7px 8px` padding), each holding a `12x12px` swatch square with a `1px` white border. Hovers in cobalt (`#0000c0`); selects in solid yellow (`#ffff00`) with black ink and black swatch outline.
- **Custom Hex Picker:** Full-width action row (`6px 10px` padding) housing a `12x12px` preview square, hex string label, and a `36x22px` native `<input type="color">` framed by a `1px` white border on black. Switches row background to cobalt (`#0000c0`) with yellow ink when active.

### Navigation
Broadcast masthead and cobalt channel tuner at the top of every screen.
- **Masthead:** Pitch-black top band (`8px 16px 7px` padding, `1px` cyan bottom rule) displaying the three-color `BAGONG TAON 2027 LIVE` wordmark (`#ffff00` / `#00e5ff` / `#f5f7f8`) on the left and tabular `P2027` + local `HH:MM:SS` clock on the right.
- **Cobalt Channel Bar:** Full-width `#0000c0` strip (`1px` cyan bottom border) holding channel page buttons (`100 COUNTDOWN` when pre-midnight, `200 KALYE`, `300 MOONSKY`, `400 SKYLINE`) at `7px 12px` padding. Inactive tabs brighten to `#1b36ff` on hover; the active channel flips to `#ffff00` with `#000000` ink.

### Four-Block Fastext Footer
Bottom action rail modeled directly on classic TV Fastext color keys (`repeat(4, minmax(0, 1fr))`, `8px` gap).
- **Color Assignment:** Four equal-width `0px`-radius buttons (`8px 10px` padding, `1px` black border, `0.76rem` `Silkscreen` 700, `16x16px` pixel SVG icon) mapped left-to-right to Signal Crimson (`[R]` Reveal / Lock / Barrage with white ink), Phosphor Green (`[M]` Sound toggle with black ink), Phosphor Yellow (`[A]` Auto-Spam toggle with black ink), and Teletext Cyan (`[H]` Hide HUD with black ink).

## Do's and Don'ts

### Do:
- **Do** keep every panel, button, badge, and swatch strictly square (`0px` radius) and partition zones using `1px` or `2px` solid hairlines and full-bleed color title bars.
- **Do** invert active controls completely (`#ffff00`, `#00e5ff`, or `#00e676` fill with `#000000` ink) and use Signal Crimson (`#c80e31`, `#a60b28` hover) for filled red buttons with `#f5f7f8` text.
- **Do** apply `tabular-nums` to all countdown digits, clocks, subpage readouts, and launch counters, and disable positional hover lifts under `prefers-reduced-motion: reduce`.
- **Do** style browser surfaces (`::selection`, `:focus-visible`, scrollbars) from the Teletext cyan/yellow/black palette and author icons as 16x16 `<rect>` pixel-grid SVGs.

### Don't:
- **Don't** add `border-radius`, `box-shadow`, translucent frosted glass (`backdrop-filter`), or gradient text fills to Teletext UI chrome.
- **Don't** nest bordered cards inside the Teletext sidebar; separate index sections with edge-to-edge `1px` cyan rules and colored header strips.
- **Don't** substitute emoji glyphs, third-party curved icon libraries, or unhosted platform display fonts for the self-hosted `Silkscreen` / `VT323` / `JetBrains Mono` faces and pixel SVGs.
- **Don't** place white text over bright Teletext Red (`#ff2a55`); reserve `#ff2a55` for dark-ground borders, swatches, and canvas fireworks.
