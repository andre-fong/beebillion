import { describe, expect, it } from 'vitest';
import { GIFTS } from '../../data/gifts';
import { QUESTIONS } from '../../data/questions';
import { ANSWER_TIER_ORDER, AnswerTierId, TIERS } from '../../data/tiers';
import {
  getMaxAllowedTypos,
  getNormalizedForms,
  levenshteinDistance,
  matchGiftAnswer,
  matchQuestionAnswer,
  normalizeText,
  singularizeNormalized,
} from '../matcher';

describe('String Normalization', () => {
  it('lowercases, strips diacritics, leading articles, spaces, hyphens, and apostrophes', () => {
    expect(normalizeText('The Café-au-lait!')).toBe('cafeaulait');
    expect(normalizeText("A Chef's Knife")).toBe('chefsknife');
    expect(normalizeText('An   Apple')).toBe('apple');
    expect(normalizeText('2-in-1 Wireless Charger')).toBe('2in1wirelesscharger');
  });

  it('handles singular and plural forms safely', () => {
    expect(singularizeNormalized('burgers')).toBe('burger');
    expect(singularizeNormalized('airpods')).toBe('airpod');
    expect(singularizeNormalized('berries')).toBe('berry');
    expect(singularizeNormalized('dishes')).toBe('dish');
    expect(singularizeNormalized('kiss')).toBe('kiss'); // preserves -ss
    expect(singularizeNormalized('bus')).toBe('bus'); // preserves short <=3 words
  });
});

describe('Length-Scaled Levenshtein Thresholds', () => {
  it('scales allowed typos by normalized input length', () => {
    expect(getMaxAllowedTypos(0)).toBe(0);
    expect(getMaxAllowedTypos(4)).toBe(0);
    expect(getMaxAllowedTypos(5)).toBe(1);
    expect(getMaxAllowedTypos(7)).toBe(1);
    expect(getMaxAllowedTypos(8)).toBe(2);
    expect(getMaxAllowedTypos(16)).toBe(2);
  });

  it('computes exact Levenshtein distance', () => {
    expect(levenshteinDistance('gabia', 'gambia')).toBe(1);
    expect(levenshteinDistance('ramn', 'ramen')).toBe(1);
    expect(levenshteinDistance('piza', 'pizza')).toBe(1);
    expect(levenshteinDistance('soupduplins', 'soupdumpling')).toBe(2);
  });
});

describe('Question Answer Matcher', () => {
  const q1 = QUESTIONS[0]; // active/outdoorsy date locations
  const q6 = QUESTIONS[5]; // autistic topics
  const q36 = QUESTIONS[35]; // wine or alcohol

  const findTierForLabel = (
    question: (typeof QUESTIONS)[number],
    label: string
  ): AnswerTierId | undefined =>
    ANSWER_TIER_ORDER.find((t) => question.answers[t].some((entry) => entry.label === label));

  it('submits direct canonical answers immediately and prompts confirmation for aliases', () => {
    const exact = matchQuestionAnswer('The Scarborough Bluffs!', q1);
    expect(exact.kind).toBe('exact');
    if (exact.kind === 'exact') {
      expect(exact.tier).toBe(findTierForLabel(q1, 'Scarborough Bluffs'));
      expect(exact.canonicalAnswer).toBe('Scarborough Bluffs');
    }

    const alias = matchQuestionAnswer('notl', q1);
    expect(alias.kind).toBe('autocorrect');
    if (alias.kind === 'autocorrect') {
      expect(alias.tier).toBe(findTierForLabel(q1, 'Niagara-on-the-Lake'));
      expect(alias.canonicalAnswer).toBe('Niagara-on-the-Lake');
      expect(alias.matchedTerm).toBe('notl');
      expect(alias.typedRaw).toBe('notl');
      expect(alias.distance).toBe(0);
    }

    const winery = matchQuestionAnswer('ravine vineyard estate winery', q1);
    expect(winery.kind).toBe('autocorrect');
    if (winery.kind === 'autocorrect') {
      expect(winery.tier).toBe(findTierForLabel(q1, 'Ravine Winery'));
      expect(winery.canonicalAnswer).toBe('Ravine Winery');
      expect(winery.distance).toBe(0);
    }

    const lotm = matchQuestionAnswer('klein moretti', q6);
    expect(lotm.kind).toBe('autocorrect');
    if (lotm.kind === 'autocorrect') {
      expect(lotm.tier).toBe(findTierForLabel(q6, 'Lord of the Mysteries'));
      expect(lotm.canonicalAnswer).toBe('Lord of the Mysteries');
      expect(lotm.distance).toBe(0);
    }

    const wine = matchQuestionAnswer('chardonnay', q36);
    expect(wine.kind).toBe('exact');
    if (wine.kind === 'exact') {
      expect(wine.tier).toBe(findTierForLabel(q36, 'Chardonnay'));
      expect(wine.canonicalAnswer).toBe('Chardonnay');
    }
  });

  it('triggers autocorrect for bounded typos and rejects <= 4 char typos', () => {
    // 4-char input ("elra"): 0 typos allowed -> miss
    expect(matchQuestionAnswer('elra', q1).kind).toBe('miss');

    // 5-char input ("elota"): 1 typo allowed -> matches "Elora"
    const elora = matchQuestionAnswer('elota', q1);
    expect(elora.kind).toBe('autocorrect');
    if (elora.kind === 'autocorrect') {
      expect(elora.canonicalAnswer).toBe('Elora');
    }

    // 8+ char input ("toburmory" -> 1 typo, "wonderlnd" -> 1 typo)
    const tobermory = matchQuestionAnswer('toburmory', q1);
    expect(tobermory.kind).toBe('autocorrect');
    if (tobermory.kind === 'autocorrect') {
      expect(tobermory.canonicalAnswer).toBe('Tobermory');
    }

    // Out-of-range garbage -> miss
    expect(matchQuestionAnswer('completely unrelated phrase', q1).kind).toBe('miss');
  });
});

describe('Question Bank Integrity', () => {
  it('loads all 37 custom questions with unique ids and exact Q1 count of 48', () => {
    expect(QUESTIONS).toHaveLength(37);
    const ids = new Set(QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(37);

    const q1 = QUESTIONS[0];
    const q1Count = Object.values(q1.answers).reduce((sum, list) => sum + list.length, 0);
    expect(q1Count).toBe(48);
  });

  it('has answers in every populated tier and zero intra-question collisions across all tiers', () => {
    const requiredTiers = ['plankton', 'tooClever', 'schooler', 'rare', 'deepCut'] as const;

    for (const q of QUESTIONS) {
      for (const tier of requiredTiers) {
        expect(q.answers[tier].length).toBeGreaterThan(0);
      }

      const ownerByNorm = new Map<string, string>();
      for (const tier of ANSWER_TIER_ORDER) {
        for (const entry of q.answers[tier]) {
          const entryNorms = new Set<string>();
          for (const term of [entry.label, ...entry.aliases]) {
            for (const form of getNormalizedForms(term).all) {
              entryNorms.add(form);
            }
          }
          for (const norm of entryNorms) {
            const existing = ownerByNorm.get(norm);
            expect(existing, `Collision on "${norm}" in ${q.id} between "${existing}" and "${entry.label}"`).toBeUndefined();
            ownerByNorm.set(norm, entry.label);
          }
        }
      }
    }
  });
});

describe('Debug Mode Tier Shortcuts (temporary)', () => {
  const q1 = QUESTIONS[0];

  it('maps 1..6 to plankton..beebillion (falling back to tier label when beebillion is empty) and rejects 0 and 7', () => {
    const expected = [
      'plankton',
      'tooClever',
      'schooler',
      'rare',
      'deepCut',
      'beebillion',
    ] as const;

    expected.forEach((tier, idx) => {
      const res = matchQuestionAnswer(String(idx + 1), q1);
      expect(res.kind).toBe('exact');
      if (res.kind === 'exact') {
        expect(res.tier).toBe(tier);
        const expectedLabel = q1.answers[tier][0]?.label ?? TIERS[tier].label;
        expect(res.canonicalAnswer).toBe(expectedLabel);
      }
    });

    expect(matchQuestionAnswer('0', q1).kind).toBe('miss');
    expect(matchQuestionAnswer('7', q1).kind).toBe('miss');
  });
});

describe('Gift Matcher (All 4 Christmas Presents)', () => {
  it('submits canonical gift names immediately and prompts confirmation for aliases', () => {
    expect(matchGiftAnswer('2-in-1 Wireless Charger', GIFTS[0]).kind).toBe('exact');
    expect(matchGiftAnswer('airpods case', GIFTS[1]).kind).toBe('exact');
    expect(matchGiftAnswer('mug warmer', GIFTS[2]).kind).toBe('exact');
    expect(matchGiftAnswer('hydroponics growing system', GIFTS[3]).kind).toBe('exact');

    const aliasChecks: Array<[string, (typeof GIFTS)[number]]> = [
      ['wireless charger', GIFTS[0]],
      ['2 in 1 charger', GIFTS[0]],
      ['magsafe stand', GIFTS[0]],
      ['airpod cover', GIFTS[1]],
      ['earbuds case', GIFTS[1]],
      ['cup warmer', GIFTS[2]],
      ['heated coaster', GIFTS[2]],
      ['hydroponic system', GIFTS[3]],
      ['aerogarden', GIFTS[3]],
      ['indoor herb garden', GIFTS[3]],
    ];

    for (const [input, gift] of aliasChecks) {
      const res = matchGiftAnswer(input, gift);
      expect(res.kind).toBe('autocorrect');
      if (res.kind === 'autocorrect') {
        expect(res.canonicalAnswer).toBe(gift.canonicalAnswer);
        expect(res.distance).toBe(0);
      }
    }
  });
});
