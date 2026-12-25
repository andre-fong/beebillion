import { DEBUG_MODE } from '../data/config';
import { GiftItem } from '../data/gifts';
import { AnswerEntry, RelationshipQuestion } from '../data/questions';
import { ANSWER_TIER_ORDER, AnswerTierId, TIERS } from '../data/tiers';

export type MatchResult<T = AnswerEntry> =
  | {
      kind: 'exact';
      tier: AnswerTierId;
      canonicalAnswer: string;
      entry: T;
      matchedTerm: string;
    }
  | {
      kind: 'autocorrect';
      tier: AnswerTierId;
      canonicalAnswer: string;
      entry: T;
      matchedTerm: string;
      typedRaw: string;
      distance: number;
    }
  | {
      kind: 'miss';
    };

export interface NormalizedForms {
  normalized: string;
  singular: string;
  all: string[];
}

/**
 * Stage 1: String Normalization
 * - Lowercases and strips diacritics (NFD)
 * - Drops leading articles ("the", "a", "an")
 * - Strips spaces, hyphens, apostrophes, and all non-alphanumeric punctuation
 * - Produces a singularized variant by dropping trailing "es" or "s"
 */
export function normalizeText(raw: string): string {
  const withoutDiacritics = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (!withoutDiacritics) return '';

  const withoutArticle = withoutDiacritics
    .replace(/^(the|a|an)\s+(?=.+)/i, '')
    .trim();

  const base = withoutArticle.length > 0 ? withoutArticle : withoutDiacritics;
  return base.replace(/[^a-z0-9]/g, '');
}

export function singularizeNormalized(normalized: string): string {
  if (normalized.length <= 3) return normalized;
  if (normalized.endsWith('ss')) return normalized;
  if (normalized.endsWith('ies') && normalized.length > 4) {
    return normalized.slice(0, -3) + 'y';
  }
  if (normalized.endsWith('es') && normalized.length > 4) {
    // Handle common -es endings like dishes, boxes, watches, potatoes, cases
    const stem = normalized.slice(0, -2);
    if (/(s|x|z|ch|sh|o)$/.test(stem)) {
      return stem;
    }
    return normalized.slice(0, -1);
  }
  if (normalized.endsWith('s')) {
    return normalized.slice(0, -1);
  }
  return normalized;
}

export function getNormalizedForms(raw: string): NormalizedForms {
  const normalized = normalizeText(raw);
  const singular = singularizeNormalized(normalized);
  const all = normalized && singular !== normalized ? [normalized, singular] : normalized ? [normalized] : [];
  return { normalized, singular, all };
}

/**
 * Length-scaled Levenshtein typo tolerance based on normalized typed length:
 * - <= 4 chars: 0 typos allowed
 * - 5–7 chars: 1 typo allowed
 * - 8+ chars: 2 typos allowed
 */
export function getMaxAllowedTypos(normalizedLength: number): number {
  if (normalizedLength <= 4) return 0;
  if (normalizedLength <= 7) return 1;
  return 2;
}

export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  let prev = new Array<number>(n + 1);
  let curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,      // deletion
        curr[j - 1] + 1,  // insertion
        prev[j - 1] + cost // substitution
      );
    }
    [prev, curr] = [curr, prev];
  }

  return prev[n];
}

interface Candidate<T> {
  tier: AnswerTierId;
  canonicalAnswer: string;
  entry: T;
  term: string;
  isCanonical: boolean;
  forms: NormalizedForms;
}

function matchAgainstPool<T>(raw: string, candidates: Candidate<T>[]): MatchResult<T> {
  const inputForms = getNormalizedForms(raw);
  if (inputForms.all.length === 0) {
    return { kind: 'miss' };
  }

  // Stage 2: Exact normalized match (canonical or alias), favoring highest tier and canonical label on ties
  let bestExact: Candidate<T> | null = null;
  for (const cand of candidates) {
    if (cand.forms.all.length === 0) continue;
    const matched = inputForms.all.some((f) => cand.forms.all.includes(f));
    if (matched) {
      const betterRank = !bestExact || TIERS[cand.tier].rank > TIERS[bestExact.tier].rank;
      const sameRankCanonical =
        bestExact !== null &&
        TIERS[cand.tier].rank === TIERS[bestExact.tier].rank &&
        cand.isCanonical &&
        !bestExact.isCanonical;
      if (betterRank || sameRankCanonical) {
        bestExact = cand;
      }
    }
  }

  if (bestExact) {
    if (!bestExact.isCanonical) {
      return {
        kind: 'autocorrect',
        tier: bestExact.tier,
        canonicalAnswer: bestExact.canonicalAnswer,
        entry: bestExact.entry,
        matchedTerm: bestExact.term,
        typedRaw: raw.trim(),
        distance: 0,
      };
    }
    return {
      kind: 'exact',
      tier: bestExact.tier,
      canonicalAnswer: bestExact.canonicalAnswer,
      entry: bestExact.entry,
      matchedTerm: bestExact.term,
    };
  }

  // Stage 3: Bounded length-scaled Levenshtein autocorrect
  const maxTypos = getMaxAllowedTypos(inputForms.normalized.length);
  if (maxTypos === 0) {
    return { kind: 'miss' };
  }

  let bestFuzzy: {
    cand: Candidate<T>;
    distance: number;
    lengthDelta: number;
  } | null = null;

  for (const cand of candidates) {
    if (cand.forms.all.length === 0) continue;
    for (const inForm of inputForms.all) {
      for (const cForm of cand.forms.all) {
        const lengthDelta = Math.abs(inForm.length - cForm.length);
        if (lengthDelta > maxTypos) continue;

        const dist = levenshteinDistance(inForm, cForm);
        if (dist === 0 || dist > maxTypos) continue;

        if (
          !bestFuzzy ||
          dist < bestFuzzy.distance ||
          (dist === bestFuzzy.distance && TIERS[cand.tier].rank > TIERS[bestFuzzy.cand.tier].rank) ||
          (dist === bestFuzzy.distance &&
            TIERS[cand.tier].rank === TIERS[bestFuzzy.cand.tier].rank &&
            lengthDelta < bestFuzzy.lengthDelta)
        ) {
          bestFuzzy = { cand, distance: dist, lengthDelta };
        }
      }
    }
  }

  if (bestFuzzy) {
    return {
      kind: 'autocorrect',
      tier: bestFuzzy.cand.tier,
      canonicalAnswer: bestFuzzy.cand.canonicalAnswer,
      entry: bestFuzzy.cand.entry,
      matchedTerm: bestFuzzy.cand.term,
      typedRaw: raw.trim(),
      distance: bestFuzzy.distance,
    };
  }

  return { kind: 'miss' };
}

export function matchQuestionAnswer(raw: string, question: RelationshipQuestion): MatchResult<AnswerEntry> {
  if (DEBUG_MODE) {
    const trimmed = raw.trim();
    if (/^[1-6]$/.test(trimmed)) {
      const tier = ANSWER_TIER_ORDER[Number(trimmed) - 1];
      const entry = question.answers[tier][0] ?? { label: TIERS[tier].label, aliases: [] };
      return {
        kind: 'exact',
        tier,
        canonicalAnswer: entry.label,
        entry,
        matchedTerm: trimmed,
      };
    }
  }

  const candidates: Candidate<AnswerEntry>[] = [];
  for (const tier of ANSWER_TIER_ORDER) {
    for (const entry of question.answers[tier]) {
      candidates.push({
        tier,
        canonicalAnswer: entry.label,
        entry,
        term: entry.label,
        isCanonical: true,
        forms: getNormalizedForms(entry.label),
      });
      for (const alias of entry.aliases) {
        candidates.push({
          tier,
          canonicalAnswer: entry.label,
          entry,
          term: alias,
          isCanonical: false,
          forms: getNormalizedForms(alias),
        });
      }
    }
  }
  return matchAgainstPool(raw, candidates);
}

export function matchGiftAnswer(raw: string, gift: GiftItem): MatchResult<GiftItem> {
  const candidates: Candidate<GiftItem>[] = [
    {
      tier: gift.mappedTier,
      canonicalAnswer: gift.canonicalAnswer,
      entry: gift,
      term: gift.canonicalAnswer,
      isCanonical: true,
      forms: getNormalizedForms(gift.canonicalAnswer),
    },
    ...gift.aliases.map((alias) => ({
      tier: gift.mappedTier,
      canonicalAnswer: gift.canonicalAnswer,
      entry: gift,
      term: alias,
      isCanonical: false,
      forms: getNormalizedForms(alias),
    })),
  ];
  return matchAgainstPool(raw, candidates);
}
