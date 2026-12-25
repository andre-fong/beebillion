import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { OceanCanvas } from './canvas/OceanCanvas';
import { ChestRevealModal } from './components/ChestRevealModal';
import { DepthRuler } from './components/DepthRuler';
import { EndSummary } from './components/EndSummary';
import { HudBar } from './components/HudBar';
import { InputBar } from './components/InputBar';
import { PromptCard } from './components/PromptCard';
import { RevealPanel } from './components/RevealPanel';
import { TitleScreen } from './components/TitleScreen';
import { APP_CONFIG } from './data/config';
import { GIFTS, getGiftById } from './data/gifts';
import { getQuestionById } from './data/questions';
import { soundEngine } from './engine/audio';
import {
  clearPersistedState,
  gameReducer,
  getRemainingUniquePromptCount,
  loadPersistedState,
  savePersistedState,
} from './engine/gameReducer';
import { matchGiftAnswer, matchQuestionAnswer } from './engine/matcher';

export const App: React.FC = () => {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadPersistedState);
  const [displayDepth, setDisplayDepth] = useState(state.depthMeters);
  const [previewSecondsLeft, setPreviewSecondsLeft] = useState<number>(APP_CONFIG.previewSeconds);
  const [roundSecondsLeft, setRoundSecondsLeft] = useState<number>(APP_CONFIG.roundSeconds);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const liveInputRef = useRef('');
  const lastDangerTickRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Keep Web Audio mute synced with persisted state
  useEffect(() => {
    soundEngine.setMuted(state.muted);
  }, [state.muted]);

  // Persist dive state on every transition
  useEffect(() => {
    if (state.hasSavedProgress || state.muted) {
      savePersistedState(state);
    }
  }, [state]);

  // Sync displayDepth when not actively sinking/surfacing
  useEffect(() => {
    if (state.phase === 'TITLE' || state.phase === 'END_SUMMARY') {
      setDisplayDepth(state.phase === 'END_SUMMARY' ? state.depthMeters : 0);
    } else if (state.phase !== 'SINKING' && state.phase !== 'SURFACING') {
      setDisplayDepth(state.depthMeters);
    }
  }, [state.phase, state.depthMeters]);

  // 3-second Round Preview countdown beat before input unlocks
  useEffect(() => {
    if (state.phase !== 'ROUND_PREVIEW') return;
    setPreviewSecondsLeft(APP_CONFIG.previewSeconds);
    let remaining = APP_CONFIG.previewSeconds;
    soundEngine.playPreviewTick(remaining);

    const interval = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(interval);
        dispatch({ type: 'PREVIEW_COMPLETE' });
      } else {
        setPreviewSecondsLeft(remaining);
        soundEngine.playPreviewTick(remaining);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [state.phase, state.roundNumber]);

  // 60-second active round timer + 3 sonar (A-A) pings spanned across the final 5s
  useEffect(() => {
    if (state.phase !== 'ROUND_ACTIVE') {
      lastDangerTickRef.current = null;
      return;
    }
    setRoundSecondsLeft(APP_CONFIG.roundSeconds);
    liveInputRef.current = '';
    const deadline = Date.now() + APP_CONFIG.roundSeconds * 1000;

    const interval = window.setInterval(() => {
      const msLeft = deadline - Date.now();
      const secs = Math.max(0, Math.ceil(msLeft / 1000));
      setRoundSecondsLeft(secs);

      // Fire exactly 3 evenly spaced A-A sonar pings across the final 5s (~5.0s, ~3.33s, ~1.67s)
      const sonarSlot =
        msLeft <= 5000 && msLeft > 0 ? Math.floor((5000 - msLeft) / 1667) : -1;
      if (sonarSlot >= 0 && sonarSlot <= 2 && lastDangerTickRef.current !== sonarSlot) {
        lastDangerTickRef.current = sonarSlot;
        soundEngine.playTimerTick(secs);
      }

      if (msLeft <= 0) {
        window.clearInterval(interval);
        soundEngine.playTierReveal('miss');
        dispatch({ type: 'ROUND_TIMEOUT', typedRaw: liveInputRef.current });
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [state.phase, state.roundNumber]);

  // Audio cue when revealing round or gift result
  useEffect(() => {
    if (state.phase === 'ROUND_REVEAL' && state.lastReveal && state.lastReveal.tier !== 'miss') {
      soundEngine.playTierReveal(state.lastReveal.tier);
    } else if (state.phase === 'GIFT_ACCEPTED' && state.lastReveal) {
      soundEngine.playTierReveal(state.lastReveal.tier);
    } else if (state.phase === 'SURFACING') {
      soundEngine.playSurfaceAscent();
    } else if (state.phase === 'END_SUMMARY') {
      soundEngine.playEndFanfare();
    }
  }, [state.phase, state.activeGiftId, state.lastReveal]);

  const handleBeginDescent = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playBeginDescent();
    clearPersistedState();
    dispatch({ type: 'BEGIN_DESCENT' });
  }, []);

  const handleResumeDive = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playBeginDescent();
    dispatch({ type: 'RESUME_DIVE' });
  }, []);

  const handleRestartDive = useCallback(() => {
    soundEngine.playDescendClick();
    clearPersistedState();
    dispatch({ type: 'RESTART_DIVE' });
    setDisplayDepth(0);
  }, []);

  const handleToggleMute = useCallback(() => {
    soundEngine.unlock();
    dispatch({ type: 'TOGGLE_MUTE' });
  }, []);

  const handleDisplayDepthChange = useCallback((d: number) => {
    if (stateRef.current.phase === 'SINKING') {
      setDisplayDepth(d);
    }
  }, []);

  const handleThresholdCross = useCallback((tierIndex: number) => {
    soundEngine.playThresholdCross(tierIndex);
  }, []);

  const handleChestCross = useCallback((_giftId: string) => {
    soundEngine.playInWorldChestPop();
  }, []);

  const handleSinkComplete = useCallback(() => {
    dispatch({ type: 'SINK_COMPLETE' });
  }, []);

  const handleSurfaceComplete = useCallback(() => {
    dispatch({ type: 'SURFACE_COMPLETE' });
  }, []);

  const currentQuestion = getQuestionById(state.currentQuestionId);
  const activeGift = getGiftById(state.activeGiftId);
  const isDanger =
    state.phase === 'ROUND_ACTIVE' && roundSecondsLeft <= APP_CONFIG.dangerThresholdSeconds;
  const isSpotlightSink =
    state.phase === 'SINKING' &&
    (state.sinkingPayload?.tier === 'deepCut' ||
      state.sinkingPayload?.tier === 'beebillion');

  const remainingUniquePrompts = getRemainingUniquePromptCount(state);
  const showHud =
    state.phase !== 'TITLE' && state.phase !== 'END_SUMMARY' && state.phase !== 'SURFACING';

  const revealCtaLabel = (() => {
    if (state.phase === 'ROUND_REVEAL') {
      if (state.lastReveal?.triggeredGiftId) return 'OPEN CHEST ✦';
      if (state.isContinuePlaying && state.questionQueue.length === 0) return 'SURFACE ▲';
      return 'DESCEND ▼';
    }
    if (state.phase === 'GIFT_ACCEPTED') {
      if (state.openedGiftIds.length >= GIFTS.length) return 'SURFACE ▲';
      return 'DESCEND ▼';
    }
    return 'DESCEND ▼';
  })();

  const handleRevealCta = useCallback(() => {
    soundEngine.playDescendClick();
    if (stateRef.current.phase === 'ROUND_REVEAL') {
      dispatch({ type: 'ADVANCE_AFTER_REVEAL' });
    } else if (stateRef.current.phase === 'GIFT_ACCEPTED') {
      dispatch({ type: 'ADVANCE_AFTER_GIFT' });
    }
  }, []);

  // Keyboard convenience: Enter/Space advances from Reveal / Gift Accepted cards
  useEffect(() => {
    if (state.phase !== 'ROUND_REVEAL' && state.phase !== 'GIFT_ACCEPTED') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (showHowToPlay) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleRevealCta();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.phase, showHowToPlay, handleRevealCta]);

  return (
    <div className="app-root">
      <OceanCanvas
        phase={state.phase}
        targetDepth={state.depthMeters}
        sinkingPayload={state.sinkingPayload}
        sinkingPromptNumber={state.roundNumber}
        sinkingPromptText={currentQuestion?.promptText ?? ''}
        isGoldenKrill={state.isGoldenKrill}
        openedGiftIds={state.openedGiftIds}
        onDisplayDepthChange={handleDisplayDepthChange}
        onThresholdCross={handleThresholdCross}
        onChestCross={handleChestCross}
        onSinkComplete={handleSinkComplete}
        onSurfaceComplete={handleSurfaceComplete}
      />

      <div className="crt-scanlines" aria-hidden="true" />
      <div className={`danger-vignette${isDanger ? ' active' : ''}`} aria-hidden="true" />
      <div className={`sink-spotlight${isSpotlightSink ? ' active' : ''}`} aria-hidden="true" />

      {state.phase === 'TITLE' && (
        <TitleScreen
          hasSavedProgress={state.hasSavedProgress}
          savedDepth={state.depthMeters}
          savedGiftsCount={state.openedGiftIds.length}
          muted={state.muted}
          onBeginDescent={handleBeginDescent}
          onResumeDive={handleResumeDive}
          onToggleMute={handleToggleMute}
          showHowToPlay={showHowToPlay}
          onOpenHowToPlay={() => setShowHowToPlay(true)}
          onCloseHowToPlay={() => setShowHowToPlay(false)}
        />
      )}

      {showHud && (
        <>
          <HudBar
            displayDepth={state.phase === 'SINKING' ? displayDepth : state.depthMeters}
            score={state.score}
            roundNumber={state.roundNumber}
            isContinuePlaying={state.isContinuePlaying}
            openedGiftIds={state.openedGiftIds}
            muted={state.muted}
            onToggleMute={handleToggleMute}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onSurfaceNow={() => {
              soundEngine.playDescendClick();
              dispatch({ type: 'SURFACE_NOW' });
            }}
            onRestartDive={handleRestartDive}
          />
          <DepthRuler
            displayDepth={state.phase === 'SINKING' ? displayDepth : state.depthMeters}
            openedGiftIds={state.openedGiftIds}
          />
        </>
      )}

      {/* Standard Round Preview & Active Input */}
      {(state.phase === 'ROUND_PREVIEW' || state.phase === 'ROUND_ACTIVE') && currentQuestion && (
        <>
          <div className={`stage-layer prompt-stage${state.depthMeters < 100 ? ' shallow' : ''}`}>
            <PromptCard
              mode="round"
              promptNumber={state.roundNumber}
              promptText={currentQuestion.promptText}
              isPreview={state.phase === 'ROUND_PREVIEW'}
              previewSecondsLeft={previewSecondsLeft}
            />
          </div>

          {state.phase === 'ROUND_ACTIVE' && (
            <InputBar
              key={`round-${state.roundNumber}-${currentQuestion.id}`}
              mode="round"
              secondsLeft={roundSecondsLeft}
              totalSeconds={APP_CONFIG.roundSeconds}
              placeholder="type one answer..."
              onEvaluate={(raw) => matchQuestionAnswer(raw, currentQuestion)}
              onAcceptExact={(match, typedRaw) => {
                soundEngine.playSubmitDrop();
                dispatch({
                  type: 'SUBMIT_ROUND_ANSWER',
                  tier: match.tier,
                  canonicalAnswer: match.canonicalAnswer,
                  typedRaw,
                });
              }}
              onReject={() => soundEngine.playRejectEcho()}
              onAutocorrectPrompt={() => soundEngine.playAutocorrectPrompt()}
              onValueChange={(v) => {
                liveInputRef.current = v;
              }}
            />
          )}
        </>
      )}

      {/* Standard Round Reveal */}
      {state.phase === 'ROUND_REVEAL' && state.lastReveal && (
        <div className="stage-layer">
          <RevealPanel
            mode="round"
            payload={state.lastReveal}
            ctaLabel={revealCtaLabel}
            isChestCta={Boolean(state.lastReveal.triggeredGiftId)}
            onCtaClick={handleRevealCta}
          />
        </div>
      )}

      {/* Centered Gift Chest Opening Animation */}
      {state.phase === 'CHEST_REVEAL' && activeGift && (
        <ChestRevealModal
          gift={activeGift}
          onComplete={() => dispatch({ type: 'CHEST_REVEAL_COMPLETE' })}
        />
      )}

      {/* Untimed Gift Prompt */}
      {state.phase === 'GIFT_PROMPT' && activeGift && (
        <>
          <div className="stage-layer prompt-stage">
            <PromptCard
              mode="gift"
              promptNumber={activeGift.order}
              promptText={activeGift.promptText}
              gift={activeGift}
              giftWrongAttempts={state.giftWrongAttempts}
              giftHintsShown={state.giftHintsShown}
              onShowNextHint={() => {
                soundEngine.playDescendClick();
                dispatch({ type: 'SHOW_NEXT_GIFT_HINT' });
              }}
            />
          </div>

          <InputBar
            key={`gift-${activeGift.id}`}
            mode="gift"
            giftGlowColor={activeGift.glowColor}
            placeholder="guess the gift..."
            onEvaluate={(raw) => matchGiftAnswer(raw, activeGift)}
            onAcceptExact={(_match, typedRaw) => {
              soundEngine.playSubmitDrop();
              dispatch({ type: 'ACCEPT_GIFT', typedRaw });
            }}
            onReject={() => {
              soundEngine.playRejectEcho();
              dispatch({ type: 'GIFT_WRONG_ATTEMPT' });
            }}
            onAutocorrectPrompt={() => soundEngine.playAutocorrectPrompt()}
          />
        </>
      )}

      {/* Gift Accepted Celebration (0m depth added) */}
      {state.phase === 'GIFT_ACCEPTED' && state.lastReveal && (
        <div className="stage-layer">
          <RevealPanel
            mode="gift"
            payload={state.lastReveal}
            ctaLabel={revealCtaLabel}
            onCtaClick={handleRevealCta}
          />
        </div>
      )}

      {/* End-of-Game Summary */}
      {state.phase === 'END_SUMMARY' && (
        <EndSummary
          score={state.score}
          depthMeters={state.depthMeters}
          history={state.history}
          openedGiftIds={state.openedGiftIds}
          remainingUniquePrompts={remainingUniquePrompts}
          onContinuePlaying={() => {
            soundEngine.playBeginDescent();
            dispatch({ type: 'CONTINUE_PLAYING' });
          }}
          onPlayAgain={handleRestartDive}
        />
      )}

      {/* How to Play modal accessible from HUD menu too */}
      {showHowToPlay && state.phase !== 'TITLE' && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowHowToPlay(false)}
        >
          <div className="modal-card krillion-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">HOW TO PLAY</h2>
            <div className="modal-body">
              <p style={{ marginTop: 0 }}>
                Type one answer before the <strong>60-second</strong> clock hits zero. Rarer picks
                sink deeper (<strong>10m per point</strong>).
              </p>
              <p>
                Every <strong>2,000m</strong> (up to <strong>8,000m</strong>), a side chest unlocks an{' '}
                <strong>untimed</strong> Christmas present prompt! Hints unlock after 3 misses if
                needed.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button
                type="button"
                className="krillion-cta"
                style={{ padding: '9px 20px', fontSize: '12px' }}
                onClick={() => setShowHowToPlay(false)}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
