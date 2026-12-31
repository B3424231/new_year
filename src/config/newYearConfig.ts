export type SceneryId = 'kalye' | 'moon' | 'skyline';

export type PyroCategory = 'ground' | 'sky';

export type PyroId =
  | 'piccolo'
  | 'five-star'
  | 'judas-belt'
  | 'trompillo'
  | 'pla-pla'
  | 'volcano'
  | 'kwitis'
  | 'emotional-damage'
  | 'delulu-willow'
  | 'roman-candle';

export interface PyroDefinition {
  id: PyroId;
  keyShortcut: string;
  name: string;
  memeTitle: string;
  tagline: string;
  category: PyroCategory;
  badgeColor: string;
  fuseMs: number;
  shakeIntensity: number;
  callouts: string[];
}

export interface ColorPaletteOption {
  id: string;
  label: string;
  shortLabel: string;
  colors: string[];
  swatch: string;
}

export interface SceneryDefinition {
  id: SceneryId;
  pageCode: string;
  label: string;
  navLabel: string;
  description: string;
  groundRatio: number;
}

export const EVENT_CONFIG = {
  /** Target local midnight: Jan 1, 2027 00:00:00 */
  targetYear: 2027,
  targetMonthIndex: 0, // January (0-indexed)
  targetDay: 1,
  stationPage: 'P2027',
  stationBrandLead: 'BAGONG',
  stationBrandMid: 'TAON',
  stationBrandTail: '2027 LIVE',
  countdownHeader: 'MEDIA NOCHE COUNTDOWN · TARGET 01 JAN 2027',
  countdownHint: 'FIREWORKS UNLOCK AT 00:00:00 — USE [REVEAL MIDNIGHT] OR [10S TEST] TO SPAM EARLY',
  celebrationHeadline: 'HAPPY NEW YEAR 2027!',
  celebrationSubcopy: 'BROADCAST UNLOCKED · CLICK OR HOLD ANYWHERE TO SPAM PAPUTOK',
  greetingNote: 'Edit meme names, palettes, and greetings in src/config/newYearConfig.ts',
  rehearsalSeconds: 10,
} as const;

export const SCENERIES: SceneryDefinition[] = [
  {
    id: 'kalye',
    pageCode: '200',
    label: 'Kalye NYE Street',
    navLabel: '200 KALYE',
    description: 'Neighborhood rooftops, festive banderitas, streetlights & asphalt bounce zone.',
    groundRatio: 0.77,
  },
  {
    id: 'moon',
    pageCode: '300',
    label: 'Sky & Full Moon',
    navLabel: '300 MOONSKY',
    description: 'Wide open starfield, luminous full moon & calm horizon water reflection.',
    groundRatio: 0.84,
  },
  {
    id: 'skyline',
    pageCode: '400',
    label: 'Metro Skyline',
    navLabel: '400 SKYLINE',
    description: 'City towers with twinkling pixel windows & elevated rooftop launch deck.',
    groundRatio: 0.8,
  },
];

export const COLOR_PALETTES: ColorPaletteOption[] = [
  {
    id: 'fiesta',
    label: 'Fiesta Mix',
    shortLabel: 'FIESTA',
    colors: ['#ffff00', '#00e5ff', '#ff2a55', '#00e676', '#ff4dff'],
    swatch: '#ffff00',
  },
  {
    id: 'gold',
    label: 'Lucky Gold',
    shortLabel: 'GOLD',
    colors: ['#ffff00', '#ffcf33', '#fff5b8', '#ff9f1c'],
    swatch: '#ffcf33',
  },
  {
    id: 'crimson',
    label: '5-Star Red',
    shortLabel: 'RED',
    colors: ['#ff2a55', '#ff6b4a', '#ffd166', '#ffffff'],
    swatch: '#ff2a55',
  },
  {
    id: 'cyan',
    label: 'Teletext Cyan',
    shortLabel: 'CYAN',
    colors: ['#00e5ff', '#8ef4ff', '#ffffff', '#2979ff'],
    swatch: '#00e5ff',
  },
  {
    id: 'magenta',
    label: 'Delulu Neon',
    shortLabel: 'NEON',
    colors: ['#ff4dff', '#ff2a55', '#00e5ff', '#ffff00'],
    swatch: '#ff4dff',
  },
  {
    id: 'emerald',
    label: 'Aurora Green',
    shortLabel: 'GREEN',
    colors: ['#00e676', '#7dffb3', '#ffff00', '#ffffff'],
    swatch: '#00e676',
  },
];

export const PYRO_ARSENAL: PyroDefinition[] = [
  {
    id: 'piccolo',
    keyShortcut: '1',
    name: 'Piccolo',
    memeTitle: 'Piccolo (Throw & Run!)',
    tagline: 'Rapid micro snaps for non-stop spam',
    category: 'ground',
    badgeColor: '#00e676',
    fuseMs: 360,
    shakeIntensity: 0,
    callouts: ['PAK!', 'TAKBO!', 'PICCOLO SPAM!', 'HOY SA TABI!'],
  },
  {
    id: 'five-star',
    keyShortcut: '2',
    name: '5 Stars',
    memeTitle: '5 Stars (Tago sa Loob!)',
    tagline: 'Red triangle shockwave & heavy boom',
    category: 'ground',
    badgeColor: '#ff2a55',
    fuseMs: 720,
    shakeIntensity: 5,
    callouts: ['TAGO NA!', '5 STARS BOSS!', 'LINDOL BA YAN?!', 'BOOM!'],
  },
  {
    id: 'judas-belt',
    keyShortcut: '3',
    name: 'Judas Belt',
    memeTitle: 'Sinturon ni Hudas (16x)',
    tagline: 'Machine-gun street firecracker chain',
    category: 'ground',
    badgeColor: '#ff9f1c',
    fuseMs: 340,
    shakeIntensity: 3,
    callouts: ['RATATATAT!', '100x COMBO!', 'USOK LEVEL 99!', 'NO CHILL!'],
  },
  {
    id: 'trompillo',
    keyShortcut: '4',
    name: 'Trompillo',
    memeTitle: 'Trompillo (Spin Cycle)',
    tagline: 'Wild ground spinner slinging sparks',
    category: 'ground',
    badgeColor: '#00e5ff',
    fuseMs: 180,
    shakeIntensity: 1,
    callouts: ['SPIN TO WIN!', 'BEYBLADE NYE!', 'IKOT PA!'],
  },
  {
    id: 'pla-pla',
    keyShortcut: '5',
    name: 'Pla-Pla Boss',
    memeTitle: 'Pla-Pla (Gising Lahat!)',
    tagline: 'Overkill banger + big meme callouts',
    category: 'ground',
    badgeColor: '#ff4dff',
    fuseMs: 920,
    shakeIntensity: 9,
    callouts: ['GISING BUONG BARANGAY!', 'BARANGAY TANOD?!', 'RIP SPEAKERS!'],
  },
  {
    id: 'volcano',
    keyShortcut: '6',
    name: 'Volcano Fountain',
    memeTitle: 'Mt. Budget Volcano',
    tagline: '2.4s street fountain cone eruption',
    category: 'ground',
    badgeColor: '#ff9f1c',
    fuseMs: 220,
    shakeIntensity: 2,
    callouts: ['ERUPTION NA!', 'FOUNTAIN FLEX!', 'SIZZLE MAX!'],
  },
  {
    id: 'kwitis',
    keyShortcut: '7',
    name: 'Kwitis',
    memeTitle: 'Kwitis (Lilipad Ba?)',
    tagline: 'Wobbly screaming skyrocket burst',
    category: 'sky',
    badgeColor: '#ffff00',
    fuseMs: 0,
    shakeIntensity: 1,
    callouts: ['LILIPAD PALA!', 'WHISTLE EXPRESS!', 'SAFE LANDING!'],
  },
  {
    id: 'emotional-damage',
    keyShortcut: '8',
    name: 'Emotional Damage',
    memeTitle: 'Emotional Damage Bloom',
    tagline: 'Double-ring giant chrysanthemum',
    category: 'sky',
    badgeColor: '#ff2a55',
    fuseMs: 0,
    shakeIntensity: 3,
    callouts: ['EMOTIONAL DAMAGE!', '2027 GLOW UP!', 'MAIN CHARACTER!'],
  },
  {
    id: 'delulu-willow',
    keyShortcut: '9',
    name: 'Delulu Willow',
    memeTitle: 'Delulu Stardust Willow',
    tagline: 'Slow-falling shimmering willow rain',
    category: 'sky',
    badgeColor: '#00e5ff',
    fuseMs: 0,
    shakeIntensity: 2,
    callouts: ['MANIFESTING 2027!', 'PLOT TWIST WILLOW!', 'GOLDEN HOUR!'],
  },
  {
    id: 'roman-candle',
    keyShortcut: '0',
    name: 'Roman Candle',
    memeTitle: 'Roman Candle (5-Shot)',
    tagline: 'Rapid 5-ball aerial repeater tube',
    category: 'sky',
    badgeColor: '#ff4dff',
    fuseMs: 0,
    shakeIntensity: 2,
    callouts: ['5-SHOT COMBO!', 'PEW PEW PEW!', 'NO RELOAD NEEDED!'],
  },
];

export const BROADCAST_TICKERS: string[] = [
  '302 BARANGAY ADVISOR: KEEP FINGERS ON MOUSE, NOT ON PICCOLO',
  '304 WEATHER: 100% CHANCE OF SPARKS & MEME SMOKE TONIGHT',
  '305 TIP: CLICK CUSTOM COLOR SWATCH TO TINT ANY FIREWORK',
  '308 PSA: HOLD POINTER DOWN OR TOGGLE [AUTO-SPAM] FOR MAXIMUM CHAOS',
  '312 ARCHIVE: 2026 OFFICIALLY LEAVING THE CHAT AT 00:00:00',
];
