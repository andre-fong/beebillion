export type TierId =
  | 'miss'
  | 'plankton'
  | 'tooClever'
  | 'schooler'
  | 'rare'
  | 'deepCut'
  | 'beebillion';

export type AnswerTierId = Exclude<TierId, 'miss'>;

export interface TierMeta {
  id: TierId;
  label: string;
  shortLabel: string;
  points: number;
  depthMeters: number;
  color: string;
  inkColor: string;
  tagline: string;
  emoji: string;
  rank: number;
}

export const TIERS: Record<TierId, TierMeta> = {
  miss: {
    id: 'miss',
    label: 'NOTHING LANDED',
    shortLabel: 'MISS',
    points: 0,
    depthMeters: 0,
    color: '#7B92AA',
    inkColor: '#9AB0C7',
    tagline: 'Never made it onto the reef.',
    emoji: '⬜',
    rank: 0,
  },
  plankton: {
    id: 'plankton',
    label: 'PLANKTON',
    shortLabel: 'PLANKTON',
    points: 10,
    depthMeters: 100,
    color: '#9AB4CC',
    inkColor: '#B8CDE0',
    tagline: 'Classic surface pick. Still counts.',
    emoji: '🩶',
    rank: 1,
  },
  tooClever: {
    id: 'tooClever',
    label: 'TOO CLEVER',
    shortLabel: 'TOO CLEVER',
    points: 15,
    depthMeters: 150,
    color: '#4ADE80',
    inkColor: '#4ADE80',
    tagline: 'The obvious obscure pick — we all thought of it.',
    emoji: '🟩',
    rank: 2,
  },
  schooler: {
    id: 'schooler',
    label: 'SCHOOLER',
    shortLabel: 'SCHOOLER',
    points: 30,
    depthMeters: 300,
    color: '#52D4EE',
    inkColor: '#52D4EE',
    tagline: 'Solid — swims with the school.',
    emoji: '🟦',
    rank: 3,
  },
  rare: {
    id: 'rare',
    label: 'RARE',
    shortLabel: 'RARE',
    points: 60,
    depthMeters: 600,
    color: '#F04E6E',
    inkColor: '#F04E6E',
    tagline: 'Genuinely uncommon. Nice pull.',
    emoji: '🟥',
    rank: 4,
  },
  deepCut: {
    id: 'deepCut',
    label: 'DEEP CUT',
    shortLabel: 'DEEP CUT',
    points: 85,
    depthMeters: 850,
    color: '#9D82FF',
    inkColor: '#9D82FF',
    tagline: 'True obscurity. Few go this deep.',
    emoji: '🟪',
    rank: 5,
  },
  beebillion: {
    id: 'beebillion',
    label: 'ONE IN A BEEBILLION',
    shortLabel: 'BEEBILLION',
    points: 100,
    depthMeters: 1000,
    color: '#FFD24A',
    inkColor: '#FFD24A',
    tagline: 'Unbelievable dive. Golden krill unlocked.',
    emoji: '🌟',
    rank: 6,
  },
};

export const ANSWER_TIER_ORDER: AnswerTierId[] = [
  'plankton',
  'tooClever',
  'schooler',
  'rare',
  'deepCut',
  'beebillion',
];

export const ANSWER_TIERS: TierMeta[] = ANSWER_TIER_ORDER.map((id) => TIERS[id]);
