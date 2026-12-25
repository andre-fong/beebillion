import { APP_CONFIG } from '../data/config';
import { GIFTS, getGiftById } from '../data/gifts';
import { QUESTIONS, getQuestionById } from '../data/questions';
import { TIERS, TierId } from '../data/tiers';

export type GamePhase =
  | 'TITLE'
  | 'ROUND_PREVIEW'
  | 'ROUND_ACTIVE'
  | 'SINKING'
  | 'ROUND_REVEAL'
  | 'CHEST_REVEAL'
  | 'GIFT_PROMPT'
  | 'GIFT_ACCEPTED'
  | 'SURFACING'
  | 'END_SUMMARY';

export interface RoundRecord {
  id: string;
  kind: 'round' | 'gift';
  roundNumber: number;
  questionId?: string;
  giftId?: string;
  promptText: string;
  typedRaw: string;
  canonicalAnswer: string;
  tier: TierId;
  points: number;
  depthGain: number;
  note?: string;
  featuredBestAnswer?: string;
  timestamp: number;
}

export interface RevealPayload {
  prevDepth: number;
  newDepth: number;
  tier: TierId;
  canonicalAnswer: string;
  typedRaw: string;
  points: number;
  depthGain: number;
  note: string;
  featuredBestAnswer: string;
  triggeredGiftId: string | null;
}

export interface GameState {
  phase: GamePhase;
  depthMeters: number;
  score: number;
  roundNumber: number;
  isContinuePlaying: boolean;
  isGoldenKrill: boolean;
  muted: boolean;
  questionQueue: string[];
  playedQuestionIds: string[];
  currentQuestionId: string | null;
  history: RoundRecord[];
  sinkingPayload: RevealPayload | null;
  lastReveal: RevealPayload | null;
  openedGiftIds: string[];
  activeGiftId: string | null;
  giftWrongAttempts: number;
  giftHintsShown: number;
  allPromptsExhausted: boolean;
  hasSavedProgress: boolean;
  returnPhaseAfterSurface: 'END_SUMMARY';
}

export type GameAction =
  | { type: 'BEGIN_DESCENT' }
  | { type: 'RESUME_DIVE' }
  | { type: 'PREVIEW_COMPLETE' }
  | { type: 'SUBMIT_ROUND_ANSWER'; tier: TierId; canonicalAnswer: string; typedRaw: string }
  | { type: 'ROUND_TIMEOUT'; typedRaw: string }
  | { type: 'SINK_COMPLETE' }
  | { type: 'OPEN_CHEST' }
  | { type: 'CHEST_REVEAL_COMPLETE' }
  | { type: 'GIFT_WRONG_ATTEMPT' }
  | { type: 'SHOW_NEXT_GIFT_HINT' }
  | { type: 'ACCEPT_GIFT'; typedRaw: string }
  | { type: 'ADVANCE_AFTER_REVEAL' }
  | { type: 'ADVANCE_AFTER_GIFT' }
  | { type: 'SURFACE_NOW' }
  | { type: 'SURFACE_COMPLETE' }
  | { type: 'CONTINUE_PLAYING' }
  | { type: 'TOGGLE_MUTE' }
  | { type: 'RESTART_DIVE' };

export function findTriggeredGift(
  prevDepth: number,
  newDepth: number,
  openedGiftIds: string[]
): string | null {
  const crossed = GIFTS.find(
    (g) => !openedGiftIds.includes(g.id) && prevDepth < g.depthMeters && newDepth >= g.depthMeters
  );
  return crossed ? crossed.id : null;
}

function shuffleIds(ids: string[]): string[] {
  const result = [...ids];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getAllQuestionIds(): string[] {
  return shuffleIds(QUESTIONS.map((q) => q.id));
}

/**
 * Computes a refill queue when a player somehow exhausts all unique prompts
 * before reaching 8,000m (prioritizes missed or lowest-scoring prompts, breaking ties randomly).
 */
function buildRecycleQueue(history: RoundRecord[], lastQuestionId: string | null = null): string[] {
  const bestScoreByQ = new Map<string, number>();
  for (const q of QUESTIONS) {
    bestScoreByQ.set(q.id, -1);
  }
  for (const rec of history) {
    if (rec.kind === 'round' && rec.questionId) {
      const prev = bestScoreByQ.get(rec.questionId) ?? -1;
      if (rec.points > prev) {
        bestScoreByQ.set(rec.questionId, rec.points);
      }
    }
  }
  const recycled = shuffleIds(QUESTIONS.map((q) => q.id)).sort(
    (a, b) => (bestScoreByQ.get(a) ?? -1) - (bestScoreByQ.get(b) ?? -1)
  );
  if (lastQuestionId && recycled.length > 1 && recycled[0] === lastQuestionId) {
    const [first, ...rest] = recycled;
    return [...rest, first];
  }
  return recycled;
}

function pullNextQuestion(state: GameState): {
  nextQuestionId: string | null;
  nextQueue: string[];
  exhausted: boolean;
} {
  let queue = [...state.questionQueue];

  if (queue.length === 0) {
    if (state.isContinuePlaying) {
      // During Continue Playing, end cleanly once every unique prompt is done
      return { nextQuestionId: null, nextQueue: [], exhausted: true };
    }
    const played = new Set(state.playedQuestionIds);
    const remainingUnplayed = QUESTIONS.map((q) => q.id).filter(
      (id) => !played.has(id) && id !== state.currentQuestionId
    );
    if (remainingUnplayed.length > 0) {
      queue = shuffleIds(remainingUnplayed);
    } else if (state.openedGiftIds.length < GIFTS.length) {
      // Before 8,000m, recycle missed/lowest-scoring prompts so all 4 chests stay reachable
      queue = buildRecycleQueue(state.history, state.currentQuestionId);
    } else {
      return { nextQuestionId: null, nextQueue: [], exhausted: true };
    }
  }

  const [nextQuestionId, ...nextQueue] = queue;
  return { nextQuestionId: nextQuestionId ?? null, nextQueue, exhausted: false };
}

export function createInitialState(muted = false): GameState {
  return {
    phase: 'TITLE',
    depthMeters: 0,
    score: 0,
    roundNumber: 0,
    isContinuePlaying: false,
    isGoldenKrill: false,
    muted,
    questionQueue: getAllQuestionIds(),
    playedQuestionIds: [],
    currentQuestionId: null,
    history: [],
    sinkingPayload: null,
    lastReveal: null,
    openedGiftIds: [],
    activeGiftId: null,
    giftWrongAttempts: 0,
    giftHintsShown: 0,
    allPromptsExhausted: false,
    hasSavedProgress: false,
    returnPhaseAfterSurface: 'END_SUMMARY',
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'TOGGLE_MUTE':
      return { ...state, muted: !state.muted };

    case 'RESTART_DIVE':
      return createInitialState(state.muted);

    case 'BEGIN_DESCENT': {
      const fresh = createInitialState(state.muted);
      const { nextQuestionId, nextQueue } = pullNextQuestion(fresh);
      return {
        ...fresh,
        phase: 'ROUND_PREVIEW',
        roundNumber: 1,
        currentQuestionId: nextQuestionId,
        questionQueue: nextQueue,
        hasSavedProgress: true,
      };
    }

    case 'RESUME_DIVE': {
      if (!state.hasSavedProgress) {
        return gameReducer(state, { type: 'BEGIN_DESCENT' });
      }
      if (state.activeGiftId && !state.openedGiftIds.includes(state.activeGiftId)) {
        return { ...state, phase: 'GIFT_PROMPT' };
      }
      if (state.lastReveal?.triggeredGiftId && !state.openedGiftIds.includes(state.lastReveal.triggeredGiftId)) {
        return { ...state, phase: 'ROUND_REVEAL' };
      }
      if (state.openedGiftIds.length >= GIFTS.length && !state.isContinuePlaying) {
        return { ...state, phase: 'END_SUMMARY' };
      }
      const next = state.currentQuestionId
        ? { nextQuestionId: state.currentQuestionId, nextQueue: state.questionQueue, exhausted: false }
        : pullNextQuestion(state);
      if (next.exhausted || !next.nextQuestionId) {
        return { ...state, phase: 'END_SUMMARY', allPromptsExhausted: true };
      }
      return {
        ...state,
        phase: 'ROUND_PREVIEW',
        currentQuestionId: next.nextQuestionId,
        questionQueue: next.nextQueue,
        roundNumber: state.roundNumber === 0 ? 1 : state.roundNumber,
      };
    }

    case 'PREVIEW_COMPLETE':
      if (state.phase !== 'ROUND_PREVIEW') return state;
      return { ...state, phase: 'ROUND_ACTIVE' };

    case 'SUBMIT_ROUND_ANSWER': {
      if (state.phase !== 'ROUND_ACTIVE') return state;
      const question = getQuestionById(state.currentQuestionId);
      const tierMeta = TIERS[action.tier];
      const prevDepth = state.depthMeters;
      const newDepth = prevDepth + tierMeta.depthMeters;
      const triggeredGiftId = findTriggeredGift(prevDepth, newDepth, state.openedGiftIds);

      const payload: RevealPayload = {
        prevDepth,
        newDepth,
        tier: action.tier,
        canonicalAnswer: action.canonicalAnswer,
        typedRaw: action.typedRaw,
        points: tierMeta.points,
        depthGain: tierMeta.depthMeters,
        note: question?.note?.trim() || tierMeta.tagline,
        featuredBestAnswer: question?.featuredBestAnswer || '',
        triggeredGiftId,
      };

      const record: RoundRecord = {
        id: `round-${state.roundNumber}-${Date.now()}`,
        kind: 'round',
        roundNumber: state.roundNumber,
        questionId: question?.id,
        promptText: question?.promptText || 'Mystery Prompt',
        typedRaw: action.typedRaw,
        canonicalAnswer: action.canonicalAnswer,
        tier: action.tier,
        points: tierMeta.points,
        depthGain: tierMeta.depthMeters,
        note: payload.note,
        featuredBestAnswer: payload.featuredBestAnswer,
        timestamp: Date.now(),
      };

      const playedSet = new Set(state.playedQuestionIds);
      if (question) playedSet.add(question.id);

      return {
        ...state,
        phase: 'SINKING',
        sinkingPayload: payload,
        lastReveal: payload,
        history: [...state.history, record],
        playedQuestionIds: Array.from(playedSet),
        hasSavedProgress: true,
      };
    }

    case 'ROUND_TIMEOUT': {
      if (state.phase !== 'ROUND_ACTIVE') return state;
      const question = getQuestionById(state.currentQuestionId);
      const missMeta = TIERS.miss;
      const payload: RevealPayload = {
        prevDepth: state.depthMeters,
        newDepth: state.depthMeters,
        tier: 'miss',
        canonicalAnswer: action.typedRaw.trim() || '–',
        typedRaw: action.typedRaw,
        points: 0,
        depthGain: 0,
        note: missMeta.tagline,
        featuredBestAnswer: question?.featuredBestAnswer || '',
        triggeredGiftId: null,
      };

      const record: RoundRecord = {
        id: `round-${state.roundNumber}-${Date.now()}`,
        kind: 'round',
        roundNumber: state.roundNumber,
        questionId: question?.id,
        promptText: question?.promptText || 'Mystery Prompt',
        typedRaw: action.typedRaw,
        canonicalAnswer: payload.canonicalAnswer,
        tier: 'miss',
        points: 0,
        depthGain: 0,
        note: question?.note?.trim() || missMeta.tagline,
        featuredBestAnswer: payload.featuredBestAnswer,
        timestamp: Date.now(),
      };

      const playedSet = new Set(state.playedQuestionIds);
      if (question) playedSet.add(question.id);

      return {
        ...state,
        phase: 'ROUND_REVEAL',
        sinkingPayload: null,
        lastReveal: payload,
        history: [...state.history, record],
        playedQuestionIds: Array.from(playedSet),
        hasSavedProgress: true,
      };
    }

    case 'SINK_COMPLETE': {
      if (state.phase !== 'SINKING' || !state.sinkingPayload) return state;
      const p = state.sinkingPayload;
      const willExhaust =
        state.isContinuePlaying && state.questionQueue.length === 0;
      return {
        ...state,
        phase: 'ROUND_REVEAL',
        depthMeters: p.newDepth,
        score: state.score + p.points,
        isGoldenKrill: state.isGoldenKrill || p.tier === 'beebillion',
        sinkingPayload: null,
        lastReveal: p,
        activeGiftId: p.triggeredGiftId,
        allPromptsExhausted: willExhaust || state.allPromptsExhausted,
      };
    }

    case 'OPEN_CHEST': {
      if (state.phase !== 'ROUND_REVEAL' || !state.lastReveal?.triggeredGiftId) return state;
      return {
        ...state,
        phase: 'CHEST_REVEAL',
        activeGiftId: state.lastReveal.triggeredGiftId,
        giftWrongAttempts: 0,
        giftHintsShown: 0,
      };
    }

    case 'CHEST_REVEAL_COMPLETE': {
      if (state.phase !== 'CHEST_REVEAL' || !state.activeGiftId) return state;
      return {
        ...state,
        phase: 'GIFT_PROMPT',
      };
    }

    case 'GIFT_WRONG_ATTEMPT': {
      if (state.phase !== 'GIFT_PROMPT') return state;
      return {
        ...state,
        giftWrongAttempts: state.giftWrongAttempts + 1,
      };
    }

    case 'SHOW_NEXT_GIFT_HINT': {
      if (state.phase !== 'GIFT_PROMPT') return state;
      const gift = getGiftById(state.activeGiftId);
      if (!gift) return state;
      return {
        ...state,
        giftHintsShown: Math.min(gift.hints.length, state.giftHintsShown + 1),
      };
    }

    case 'ACCEPT_GIFT': {
      if (state.phase !== 'GIFT_PROMPT') return state;
      const gift = getGiftById(state.activeGiftId);
      if (!gift) return state;

      const nextOpened = state.openedGiftIds.includes(gift.id)
        ? state.openedGiftIds
        : [...state.openedGiftIds, gift.id];

      // Zero depth gain and zero score gain from gift prompts
      const record: RoundRecord = {
        id: `gift-${gift.id}-${Date.now()}`,
        kind: 'gift',
        roundNumber: state.roundNumber,
        giftId: gift.id,
        promptText: gift.promptText,
        typedRaw: action.typedRaw,
        canonicalAnswer: gift.canonicalAnswer,
        tier: gift.mappedTier,
        points: 0,
        depthGain: 0,
        note: gift.giftNote,
        timestamp: Date.now(),
      };

      const revealPayload: RevealPayload = {
        prevDepth: state.depthMeters,
        newDepth: state.depthMeters,
        tier: gift.mappedTier,
        canonicalAnswer: gift.canonicalAnswer,
        typedRaw: action.typedRaw,
        points: 0,
        depthGain: 0,
        note: gift.giftNote,
        featuredBestAnswer: gift.name,
        triggeredGiftId: null,
      };

      return {
        ...state,
        phase: 'GIFT_ACCEPTED',
        openedGiftIds: nextOpened,
        isGoldenKrill: state.isGoldenKrill || gift.mappedTier === 'beebillion',
        history: [...state.history, record],
        lastReveal: revealPayload,
        hasSavedProgress: true,
      };
    }

    case 'ADVANCE_AFTER_REVEAL': {
      if (state.phase !== 'ROUND_REVEAL') return state;
      if (state.lastReveal?.triggeredGiftId) {
        return gameReducer(state, { type: 'OPEN_CHEST' });
      }
      if (state.isContinuePlaying && state.questionQueue.length === 0) {
        return {
          ...state,
          phase: 'SURFACING',
          allPromptsExhausted: true,
        };
      }
      const next = pullNextQuestion(state);
      if (next.exhausted || !next.nextQuestionId) {
        return {
          ...state,
          phase: 'SURFACING',
          allPromptsExhausted: true,
        };
      }
      return {
        ...state,
        phase: 'ROUND_PREVIEW',
        roundNumber: state.roundNumber + 1,
        currentQuestionId: next.nextQuestionId,
        questionQueue: next.nextQueue,
        lastReveal: null,
      };
    }

    case 'ADVANCE_AFTER_GIFT': {
      if (state.phase !== 'GIFT_ACCEPTED') return state;
      if (state.openedGiftIds.length >= GIFTS.length) {
        // After 4th gift is opened, ascend smoothly into End-of-Game Summary
        return {
          ...state,
          phase: 'SURFACING',
          activeGiftId: null,
          lastReveal: null,
        };
      }
      const next = pullNextQuestion(state);
      if (next.exhausted || !next.nextQuestionId) {
        return {
          ...state,
          phase: 'SURFACING',
          activeGiftId: null,
          allPromptsExhausted: true,
        };
      }
      return {
        ...state,
        phase: 'ROUND_PREVIEW',
        roundNumber: state.roundNumber + 1,
        currentQuestionId: next.nextQuestionId,
        questionQueue: next.nextQueue,
        activeGiftId: null,
        lastReveal: null,
      };
    }

    case 'SURFACE_NOW':
      if (state.phase === 'TITLE' || state.phase === 'END_SUMMARY' || state.phase === 'SURFACING') {
        return state;
      }
      return {
        ...state,
        phase: 'SURFACING',
        sinkingPayload: null,
      };

    case 'SURFACE_COMPLETE':
      if (state.phase !== 'SURFACING') return state;
      return {
        ...state,
        phase: 'END_SUMMARY',
      };

    case 'CONTINUE_PLAYING': {
      const remainingUnplayed = shuffleIds(
        QUESTIONS.filter((q) => !state.playedQuestionIds.includes(q.id)).map((q) => q.id)
      );

      if (remainingUnplayed.length === 0) {
        return {
          ...state,
          allPromptsExhausted: true,
          phase: 'END_SUMMARY',
        };
      }

      const [nextQuestionId, ...nextQueue] = remainingUnplayed;
      return {
        ...state,
        phase: 'ROUND_PREVIEW',
        isContinuePlaying: true,
        roundNumber: state.roundNumber + 1,
        currentQuestionId: nextQuestionId,
        questionQueue: nextQueue,
        activeGiftId: null,
        lastReveal: null,
        sinkingPayload: null,
        allPromptsExhausted: false,
      };
    }

    default:
      return state;
  }
}

export function normalizeLoadedState(raw: Partial<GameState>): GameState {
  const base = createInitialState(Boolean(raw.muted));
  const merged: GameState = {
    ...base,
    ...raw,
    openedGiftIds: Array.isArray(raw.openedGiftIds) ? raw.openedGiftIds : [],
    playedQuestionIds: Array.isArray(raw.playedQuestionIds) ? raw.playedQuestionIds : [],
    questionQueue: Array.isArray(raw.questionQueue) ? raw.questionQueue : base.questionQueue,
    history: Array.isArray(raw.history) ? raw.history : [],
    sinkingPayload: null,
  };

  // Convert transient animation phases into stable resume states on reload
  let phase: GamePhase = merged.phase;
  if (phase === 'SINKING' && raw.sinkingPayload) {
    const p = raw.sinkingPayload;
    merged.depthMeters = p.newDepth;
    merged.score += p.points;
    merged.isGoldenKrill = merged.isGoldenKrill || p.tier === 'beebillion';
    merged.lastReveal = p;
    merged.activeGiftId = p.triggeredGiftId;
    phase = 'ROUND_REVEAL';
  } else if (phase === 'SINKING') {
    phase = 'ROUND_PREVIEW';
  } else if (phase === 'CHEST_REVEAL') {
    phase = 'GIFT_PROMPT';
  } else if (phase === 'SURFACING') {
    phase = 'END_SUMMARY';
  } else if (phase === 'ROUND_ACTIVE') {
    phase = 'ROUND_PREVIEW';
  }

  const hasProgress =
    merged.depthMeters > 0 ||
    merged.score > 0 ||
    merged.history.length > 0 ||
    merged.openedGiftIds.length > 0;

  // Keep underlying state ready for RESUME_DIVE
  return {
    ...merged,
    phase: 'TITLE',
    hasSavedProgress: hasProgress,
    activeGiftId: phase === 'GIFT_PROMPT' || phase === 'ROUND_REVEAL' ? merged.activeGiftId : null,
  };
}

export function loadPersistedState(): GameState {
  try {
    const raw = window.localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return normalizeLoadedState(parsed);
  } catch {
    return createInitialState();
  }
}

export function savePersistedState(state: GameState): void {
  try {
    const toSave: Partial<GameState> = {
      phase: state.phase,
      depthMeters: state.depthMeters,
      score: state.score,
      roundNumber: state.roundNumber,
      isContinuePlaying: state.isContinuePlaying,
      isGoldenKrill: state.isGoldenKrill,
      muted: state.muted,
      questionQueue: state.questionQueue,
      playedQuestionIds: state.playedQuestionIds,
      currentQuestionId: state.currentQuestionId,
      history: state.history,
      sinkingPayload: state.sinkingPayload,
      lastReveal: state.lastReveal,
      openedGiftIds: state.openedGiftIds,
      activeGiftId: state.activeGiftId,
      giftWrongAttempts: state.giftWrongAttempts,
      giftHintsShown: state.giftHintsShown,
      allPromptsExhausted: state.allPromptsExhausted,
      hasSavedProgress: state.hasSavedProgress,
    };
    window.localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(toSave));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function clearPersistedState(): void {
  try {
    window.localStorage.removeItem(APP_CONFIG.storageKey);
  } catch {
    // Ignore
  }
}

export function getRemainingUniquePromptCount(state: GameState): number {
  const played = new Set(state.playedQuestionIds);
  return QUESTIONS.filter((q) => !played.has(q.id)).length;
}
