import { describe, expect, it } from 'vitest';
import { GIFTS } from '../../data/gifts';
import { QUESTIONS } from '../../data/questions';
import {
  createInitialState,
  findTriggeredGift,
  gameReducer,
  normalizeLoadedState,
} from '../gameReducer';

describe('Chest Threshold Crossing Detection', () => {
  it('detects crossing 2k, 4k, 6k, 8k via overshoot or exact landing', () => {
    expect(findTriggeredGift(1750, 2350, [])).toBe(GIFTS[0].id);
    expect(findTriggeredGift(1400, 2000, [])).toBe(GIFTS[0].id);
    expect(findTriggeredGift(3500, 4100, [GIFTS[0].id])).toBe(GIFTS[1].id);
    expect(findTriggeredGift(5800, 6800, [GIFTS[0].id, GIFTS[1].id])).toBe(GIFTS[2].id);
    expect(findTriggeredGift(7500, 8100, [GIFTS[0].id, GIFTS[1].id, GIFTS[2].id])).toBe(
      GIFTS[3].id
    );
  });

  it('never double-fires an already opened chest', () => {
    expect(findTriggeredGift(1900, 2600, [GIFTS[0].id])).toBeNull();
    expect(findTriggeredGift(2000, 3000, [])).toBeNull();
  });
});

describe('Game State Machine Flow', () => {
  it('plays through chest crossing -> chest reveal -> untimed gift -> 0m gain -> resume', () => {
    let s = createInitialState();
    s = gameReducer(s, { type: 'BEGIN_DESCENT' });
    expect(s.phase).toBe('ROUND_PREVIEW');

    // Jump depth to 1,750m to test crossing 2,000m with a Rare (600m) answer
    s = { ...s, depthMeters: 1750, score: 175 };
    s = gameReducer(s, { type: 'PREVIEW_COMPLETE' });
    expect(s.phase).toBe('ROUND_ACTIVE');

    s = gameReducer(s, {
      type: 'SUBMIT_ROUND_ANSWER',
      tier: 'rare',
      canonicalAnswer: 'Dumplings',
      typedRaw: 'dumplings',
    });
    expect(s.phase).toBe('SINKING');
    expect(s.sinkingPayload?.triggeredGiftId).toBe(GIFTS[0].id);

    s = gameReducer(s, { type: 'SINK_COMPLETE' });
    expect(s.phase).toBe('ROUND_REVEAL');
    expect(s.depthMeters).toBe(2350);
    expect(s.score).toBe(235);

    s = gameReducer(s, { type: 'ADVANCE_AFTER_REVEAL' });
    expect(s.phase).toBe('CHEST_REVEAL');
    expect(s.activeGiftId).toBe(GIFTS[0].id);

    s = gameReducer(s, { type: 'CHEST_REVEAL_COMPLETE' });
    expect(s.phase).toBe('GIFT_PROMPT');

    // Progressive hints unlock after 3 wrong tries
    s = gameReducer(s, { type: 'GIFT_WRONG_ATTEMPT' });
    s = gameReducer(s, { type: 'GIFT_WRONG_ATTEMPT' });
    s = gameReducer(s, { type: 'GIFT_WRONG_ATTEMPT' });
    expect(s.giftWrongAttempts).toBe(3);

    s = gameReducer(s, { type: 'SHOW_NEXT_GIFT_HINT' });
    expect(s.giftHintsShown).toBe(1);

    // Accepting the gift adds ZERO depth and ZERO score
    s = gameReducer(s, { type: 'ACCEPT_GIFT', typedRaw: 'wireless charger' });
    expect(s.phase).toBe('GIFT_ACCEPTED');
    expect(s.depthMeters).toBe(2350);
    expect(s.score).toBe(235);
    expect(s.openedGiftIds).toContain(GIFTS[0].id);

    // Advancing resumes standard rounds
    s = gameReducer(s, { type: 'ADVANCE_AFTER_GIFT' });
    expect(s.phase).toBe('ROUND_PREVIEW');
    expect(s.roundNumber).toBe(2);
  });

  it('activates Golden Krill on One in a Beebillion and surfaces after 4th gift', () => {
    let s = createInitialState();
    s = gameReducer(s, { type: 'BEGIN_DESCENT' });
    s = {
      ...s,
      depthMeters: 7500,
      score: 750,
      openedGiftIds: [GIFTS[0].id, GIFTS[1].id, GIFTS[2].id],
    };
    s = gameReducer(s, { type: 'PREVIEW_COMPLETE' });
    s = gameReducer(s, {
      type: 'SUBMIT_ROUND_ANSWER',
      tier: 'beebillion',
      canonicalAnswer: 'Soup Dumplings',
      typedRaw: 'soup dumplings',
    });
    s = gameReducer(s, { type: 'SINK_COMPLETE' });
    expect(s.isGoldenKrill).toBe(true);
    expect(s.lastReveal?.triggeredGiftId).toBe(GIFTS[3].id);

    s = gameReducer(s, { type: 'OPEN_CHEST' });
    s = gameReducer(s, { type: 'CHEST_REVEAL_COMPLETE' });
    s = gameReducer(s, { type: 'ACCEPT_GIFT', typedRaw: 'hydroponics system' });
    expect(s.openedGiftIds.length).toBe(4);
    expect(s.depthMeters).toBe(8500);

    // Advancing after 4th gift transitions to SURFACING -> END_SUMMARY
    s = gameReducer(s, { type: 'ADVANCE_AFTER_GIFT' });
    expect(s.phase).toBe('SURFACING');
    s = gameReducer(s, { type: 'SURFACE_COMPLETE' });
    expect(s.phase).toBe('END_SUMMARY');

    // Continue Playing resumes from 8,500m with remaining unplayed prompts
    s = gameReducer(s, { type: 'CONTINUE_PLAYING' });
    expect(s.phase).toBe('ROUND_PREVIEW');
    expect(s.isContinuePlaying).toBe(true);
    expect(s.depthMeters).toBe(8500);
  });

  it('recycles prompts if exhausted before 8,000m and finishes cleanly during Continue Playing', () => {
    let s = createInitialState();
    s = gameReducer(s, { type: 'BEGIN_DESCENT' });
    // Simulate queue running empty while still < 8,000m
    s = {
      ...s,
      depthMeters: 1200,
      questionQueue: [],
      playedQuestionIds: QUESTIONS.map((q) => q.id),
    };
    s = gameReducer(s, { type: 'PREVIEW_COMPLETE' });
    s = gameReducer(s, { type: 'ROUND_TIMEOUT', typedRaw: '' });
    s = gameReducer(s, { type: 'ADVANCE_AFTER_REVEAL' });
    expect(s.phase).toBe('ROUND_PREVIEW');
    expect(s.currentQuestionId).toBeTruthy();

    // During Continue Playing, exhausting all remaining prompts finishes cleanly
    s = {
      ...s,
      isContinuePlaying: true,
      openedGiftIds: GIFTS.map((g) => g.id),
      questionQueue: [],
      phase: 'ROUND_REVEAL',
      lastReveal: {
        prevDepth: 8500,
        newDepth: 8500,
        tier: 'miss',
        canonicalAnswer: 'test',
        typedRaw: '',
        points: 0,
        depthGain: 0,
        note: '',
        featuredBestAnswer: '',
        triggeredGiftId: null,
      },
    };
    s = gameReducer(s, { type: 'ADVANCE_AFTER_REVEAL' });
    expect(s.phase).toBe('SURFACING');
    expect(s.allPromptsExhausted).toBe(true);
  });

  it('normalizes mid-sink persisted states cleanly', () => {
    const loaded = normalizeLoadedState({
      phase: 'SINKING',
      depthMeters: 500,
      score: 50,
      sinkingPayload: {
        prevDepth: 500,
        newDepth: 1100,
        tier: 'rare',
        canonicalAnswer: 'Dumplings',
        typedRaw: 'dumplings',
        points: 60,
        depthGain: 600,
        note: 'yum',
        featuredBestAnswer: 'Soup Dumplings',
        triggeredGiftId: null,
      },
    });
    expect(loaded.depthMeters).toBe(1100);
    expect(loaded.score).toBe(110);
    expect(loaded.hasSavedProgress).toBe(true);
  });
});
