import React, { useEffect, useRef, useState } from 'react';
import { APP_CONFIG } from '../data/config';
import { MatchResult } from '../engine/matcher';
import { GiftIcon } from './Icons';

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

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const isTimed = mode === 'round';
  const isDanger = isTimed && secondsLeft <= APP_CONFIG.dangerThresholdSeconds;

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const ratio = isTimed ? Math.max(0, Math.min(1, secondsLeft / totalSeconds)) : 1;
  const dashOffset = circumference * (1 - ratio);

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
            <div className="timer-ring" aria-label={`${secondsLeft} seconds remaining`}>
              <svg viewBox="0 0 52 52">
                <circle
                  cx="26"
                  cy="26"
                  r={radius}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.2)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="26"
                  cy="26"
                  r={radius}
                  fill="none"
                  stroke={isDanger ? '#F04E6E' : '#4CD3E8'}
                  strokeWidth="2.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 160ms linear, stroke 150ms ease' }}
                />
              </svg>
              <span className={`timer-ring-num${isDanger ? ' danger' : ''}`}>
                {secondsLeft}
              </span>
            </div>
          ) : (
            <div
              className="gift-lock-badge"
              style={{ '--gift-glow-color': giftGlowColor } as React.CSSProperties}
              title="Untimed Gift Prompt"
            >
              <GiftIcon size={20} color={giftGlowColor} />
            </div>
          )}

          <div className="input-field-wrap">
            <input
              ref={inputRef}
              type="text"
              className={`answer-input${isDanger ? ' danger' : ''}`}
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
                  className={`input-time-fill${isDanger ? ' danger' : ''}`}
                  style={{ width: `${ratio * 100}%` }}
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
