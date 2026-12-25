import React, { useEffect, useRef, useState } from 'react';
import { APP_CONFIG } from '../data/config';
import { MatchResult } from '../engine/matcher';
import { InfinityIcon } from './Icons';

interface InputBarProps {
  mode: 'round' | 'gift';
  giftGlowColor?: string;
  secondsLeft?: number;
  totalSeconds?: number;
  placeholder?: string;
  onEvaluate: (raw: string) => MatchResult<unknown>;
  onAcceptExact: (
    match: Extract<MatchResult<unknown>, { kind: 'exact' | 'autocorrect' }>,
    typedRaw: string
  ) => void;
  onReject: (typedRaw: string) => void;
  onAutocorrectPrompt: () => void;
  onValueChange?: (value: string) => void;
}

export const InputBar: React.FC<InputBarProps> = ({
  mode,
  giftGlowColor = '#ffd24a',
  secondsLeft = APP_CONFIG.roundSeconds,
  totalSeconds = APP_CONFIG.roundSeconds,
  placeholder = 'type one answer...',
  onEvaluate,
  onAcceptExact,
  onReject,
  onAutocorrectPrompt,
  onValueChange,
}) => {
  const [value, setValue] = useState('');
  const [rejectedText, setRejectedText] = useState<string | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<{
    typedRaw: string;
    match: Extract<MatchResult<unknown>, { kind: 'autocorrect' }>;
  } | null>(null);
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const sonarSweepRef = useRef<HTMLDivElement | null>(null);
  const timeFillRef = useRef<HTMLDivElement | null>(null);

  const isTimed = mode === 'round';
  const isCritical = isTimed && secondsLeft <= 3;
  const isCriticalRef = useRef(isCritical);
  isCriticalRef.current = isCritical;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Continuous 360° sonar sweep (2.5s/rev normally, 5x faster 0.5s/rev at <= 3s)
  // and smooth continuous timer bar depletion inside the same rAF loop.
  useEffect(() => {
    if (!isTimed) return;
    let rafId = 0;
    let lastMs = 0;
    const startMs = performance.now();
    const totalMs = totalSeconds * 1000;
    let angle = 0;

    const tick = (nowMs: number) => {
      const dt = lastMs === 0 ? 0.016 : Math.min(0.05, (nowMs - lastMs) / 1000);
      lastMs = nowMs;
      const degPerSec = isCriticalRef.current ? 360 / 0.5 : 360 / 2.5;
      angle = (angle + degPerSec * dt) % 360;
      if (sonarSweepRef.current) {
        sonarSweepRef.current.style.transform = `rotate(${angle}deg)`;
      }
      if (timeFillRef.current) {
        const remainingRatio = Math.max(0, Math.min(1, 1 - (nowMs - startMs) / totalMs));
        timeFillRef.current.style.width = `${remainingRatio * 100}%`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isTimed, totalSeconds]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;

    if (
      pendingConfirm &&
      trimmed.toLowerCase() === pendingConfirm.match.canonicalAnswer.toLowerCase()
    ) {
      const m = pendingConfirm.match;
      const orig = pendingConfirm.typedRaw;
      setPendingConfirm(null);
      setRejectedText(null);
      onAcceptExact(m, orig);
      return;
    }

    const res = onEvaluate(trimmed);
    if (res.kind === 'exact') {
      setPendingConfirm(null);
      setRejectedText(null);
      onAcceptExact(res, trimmed);
    } else if (res.kind === 'autocorrect') {
      setRejectedText(null);
      setPendingConfirm({ typedRaw: trimmed, match: res });
      setValue(res.canonicalAnswer);
      onValueChange?.(res.canonicalAnswer);
      onAutocorrectPrompt();
    } else {
      setPendingConfirm(null);
      setRejectedText(trimmed);
      setShaking(false);
      window.requestAnimationFrame(() => setShaking(true));
      onReject(trimmed);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setValue(next);
    onValueChange?.(next);
    if (pendingConfirm) setPendingConfirm(null);
    if (rejectedText) setRejectedText(null);
  };

  const ready = value.trim().length > 0;

  return (
    <>
      <div className="input-scrim" aria-hidden="true" />
      <div className="input-dock">
        {rejectedText && (
          <div className="input-feedback error" role="status">
            &ldquo;{rejectedText}&rdquo;: no echo. try again
          </div>
        )}

        {pendingConfirm && (
          <div className="input-feedback autocorrect" role="status">
            &ldquo;{pendingConfirm.typedRaw}&rdquo; → &ldquo;{pendingConfirm.match.canonicalAnswer}&rdquo;
            <span className="input-feedback-sub">submit again to confirm · or edit</span>
          </div>
        )}

        <form
          className={`input-bar${shaking ? ' shake' : ''}`}
          onSubmit={handleSubmit}
          onAnimationEnd={() => setShaking(false)}
        >
          {isTimed ? (
            <div
              className="timer-ring"
              aria-label={`${secondsLeft} seconds remaining`}
            >
              <div className="timer-sonar-inner" aria-hidden="true" />
              <div
                ref={sonarSweepRef}
                className="timer-sonar-sweep"
                aria-hidden="true"
              />
              <span className={`timer-ring-num${isCritical ? ' danger' : ''}`}>
                {secondsLeft}
              </span>
            </div>
          ) : (
            <div
              className="gift-lock-badge"
              style={{ '--gift-glow-color': giftGlowColor } as React.CSSProperties}
              title="Untimed Gift Prompt"
            >
              <InfinityIcon size={24} color={giftGlowColor} />
            </div>
          )}

          <div className="input-field-wrap">
            <input
              ref={inputRef}
              type="text"
              className={`answer-input${isCritical ? ' danger' : ''}`}
              value={value}
              onChange={handleChange}
              placeholder={placeholder}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={64}
            />
            {isTimed && (
              <div className="input-time-track" aria-hidden="true">
                <div
                  ref={timeFillRef}
                  className={`input-time-fill${isCritical ? ' danger' : ''}`}
                  style={{ width: '100%' }}
                />
              </div>
            )}
          </div>

          <button type="submit" className={`dive-btn${ready ? ' ready' : ''}`}>
            {pendingConfirm ? 'CONFIRM' : 'DIVE'}
          </button>
        </form>
      </div>
    </>
  );
};
