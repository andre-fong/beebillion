export interface DepthZone {
  minDepth: number;
  label: string;
}

export interface OceanFact {
  depth: number;
  text: string;
  side: 'left' | 'right';
}

/**
 * TEMPORARY DEBUG MODE:
 * When true, typing "1".."6" in standard rounds accepts an answer in
 * plankton (1), tooClever (2), schooler (3), rare (4), deepCut (5), beebillion (6).
 * Remove or set to false before gifting.
 */
export const DEBUG_MODE = true;

export const APP_CONFIG = {
  title: 'BEEBILLION',
  eyebrow: '✦ WINTER EDITION ✦',
  subtitle: 'THE CHRISTMAS DIVE',
  tagline: '25 seconds each · rarer answers sink deeper · 4 presents hidden below',
  endSubtitle: 'CHRISTMAS DIVE COMPLETE',
  allDoneSubtitle: 'ALL PROMPTS COMPLETE',
  dedication: 'Merry Christmas — you beat 100% of everyone in my ocean.',
  roundSeconds: 25,
  previewSeconds: 3,
  dangerThresholdSeconds: 5,
  metersPerPoint: 10,
  maxGiftDepth: 8000,
  hintUnlockMisses: 3,
  storageKey: 'beebillion_dive_v1',
} as const;

export const DEPTH_ZONES: DepthZone[] = [
  { minDepth: 0, label: 'THE SUNLIGHT ZONE' },
  { minDepth: 1000, label: 'THE TWILIGHT ZONE' },
  { minDepth: 2000, label: 'THE MIDNIGHT ZONE' },
  { minDepth: 4000, label: 'THE ABYSSAL ZONE' },
  { minDepth: 6000, label: 'THE HADAL ZONE' },
  { minDepth: 8000, label: 'THE BEEBILLION TRENCH' },
];

export const OCEAN_FACTS: OceanFact[] = [
  { depth: 350, text: 'light begins to fade', side: 'left' },
  { depth: 750, text: 'most sunlight stops here', side: 'right' },
  { depth: 1150, text: 'siphonophore drift zone', side: 'right' },
  { depth: 1650, text: 'lanternfish rise at dusk', side: 'left' },
  { depth: 2450, text: 'anglerfish territory', side: 'right' },
  { depth: 3200, text: 'sperm whales duel giant squid here', side: 'left' },
  { depth: 3750, text: 'pressure exceeds 370 atmospheres', side: 'right' },
  { depth: 4700, text: 'the water is 1°C and utterly black', side: 'right' },
  { depth: 5600, text: 'colossal squid eyes: football-sized', side: 'left' },
  { depth: 6500, text: 'hydrothermal vents whisper below', side: 'right' },
  { depth: 7100, text: 'marine snow drifts down', side: 'left' },
  { depth: 8600, text: 'uncharted trench waters', side: 'right' },
  { depth: 9800, text: 'past the trench — only us down here', side: 'left' },
];

export const READING_BRACKETS = [
  { minScore: 0, maxScore: 299, title: 'SURFACE SKIMMER', blurb: 'Warm hands, light toes in the arctic waves.' },
  { minScore: 300, maxScore: 599, title: 'REEF DRIFTER', blurb: 'Swimming smoothly through shared memories.' },
  { minScore: 600, maxScore: 849, title: 'TWILIGHT DIVER', blurb: 'Pulling up inside jokes most people miss.' },
  { minScore: 850, maxScore: 1099, title: 'MIDNIGHT EXPLORER', blurb: 'Unmatched instinct in our little universe.' },
  { minScore: 1100, maxScore: Infinity, title: 'ONE IN A BEEBILLION', blurb: 'Absolute legend of the Christmas trench.' },
] as const;

export function getZoneForDepth(depthMeters: number): DepthZone {
  let current = DEPTH_ZONES[0];
  for (const zone of DEPTH_ZONES) {
    if (depthMeters >= zone.minDepth) {
      current = zone;
    }
  }
  return current;
}
