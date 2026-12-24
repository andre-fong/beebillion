import { describe, expect, it } from 'vitest';
import { GIFTS } from '../../data/gifts';
import { QUESTIONS } from '../../data/questions';
import {
  getMaxAllowedTypos,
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
  const q1 = QUESTIONS[0]; // comfort food

  it('submits exact answers and custom aliases immediately', () => {
    const exact = matchQuestionAnswer('The Soup Dumplings!', q1);
    expect(exact.kind).toBe('exact');
    if (exact.kind === 'exact') {
      expect(exact.tier).toBe('beebillion');
      expect(exact.canonicalAnswer).toBe('Soup Dumplings');
    }

    const alias = matchQuestionAnswer('xlb', q1);
    expect(alias.kind).toBe('exact');
    if (alias.kind === 'exact') {
      expect(alias.tier).toBe('beebillion');
      expect(alias.canonicalAnswer).toBe('Soup Dumplings');
    }

    const plural = matchQuestionAnswer('burger', q1);
    expect(plural.kind).toBe('exact');
    if (plural.kind === 'exact') {
      expect(plural.canonicalAnswer).toBe('Burgers');
    }
  });

  it('triggers autocorrect for bounded typos and rejects <= 4 char typos', () => {
    // 4-char input ("piza"): 0 typos allowed -> miss
    expect(matchQuestionAnswer('piza', q1).kind).toBe('miss');

    // 5-char input ("sushy"): 1 typo allowed -> matches "sushi"
    const sushi = matchQuestionAnswer('sushy', q1);
    expect(sushi.kind).toBe('autocorrect');
    if (sushi.kind === 'autocorrect') {
      expect(sushi.canonicalAnswer).toBe('Sushi');
    }

    // 8+ char input ("soupdumplin" -> 1 typo, "tteokboky" -> 1 typo, "buterchiken" -> 2 typos)
    const butter = matchQuestionAnswer('buterchiken', q1);
    expect(butter.kind).toBe('autocorrect');
    if (butter.kind === 'autocorrect') {
      expect(butter.canonicalAnswer).toBe('Butter Chicken');
    }

    // Out-of-range garbage -> miss
    expect(matchQuestionAnswer('completely unrelated phrase', q1).kind).toBe('miss');
  });
});

describe('Debug Mode Tier Shortcuts (temporary)', () => {
  const q1 = QUESTIONS[0];

  it('maps 1..6 to plankton..beebillion and rejects 0 and 7', () => {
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
        expect(res.canonicalAnswer).toBe(q1.answers[tier][0].label);
      }
    });

    expect(matchQuestionAnswer('0', q1).kind).toBe('miss');
    expect(matchQuestionAnswer('7', q1).kind).toBe('miss');
  });
});

describe('Gift Matcher (All 4 Christmas Presents)', () => {
  it('matches natural shorthand and aliases for every gift', () => {
    expect(matchGiftAnswer('wireless charger', GIFTS[0]).kind).toBe('exact');
    expect(matchGiftAnswer('2 in 1 charger', GIFTS[0]).kind).toBe('exact');
    expect(matchGiftAnswer('magsafe stand', GIFTS[0]).kind).toBe('exact');

    expect(matchGiftAnswer('airpod cover', GIFTS[1]).kind).toBe('exact');
    expect(matchGiftAnswer('earbuds case', GIFTS[1]).kind).toBe('exact');

    expect(matchGiftAnswer('cup warmer', GIFTS[2]).kind).toBe('exact');
    expect(matchGiftAnswer('heated coaster', GIFTS[2]).kind).toBe('exact');

    expect(matchGiftAnswer('hydroponic system', GIFTS[3]).kind).toBe('exact');
    expect(matchGiftAnswer('aerogarden', GIFTS[3]).kind).toBe('exact');
    expect(matchGiftAnswer('indoor herb garden', GIFTS[3]).kind).toBe('exact');
  });
});
