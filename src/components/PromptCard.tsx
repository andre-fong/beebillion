import React from 'react';
import { APP_CONFIG } from '../data/config';
import { GiftItem } from '../data/gifts';

interface PromptCardProps {
  mode: 'round' | 'gift';
  promptNumber: number;
  promptText: string;
  isPreview?: boolean;
  previewSecondsLeft?: number;
  gift?: GiftItem;
  giftWrongAttempts?: number;
  giftHintsShown?: number;
  onShowNextHint?: () => void;
}

export const PromptCard: React.FC<PromptCardProps> = ({
  mode,
  promptNumber,
  promptText,
  isPreview = false,
  previewSecondsLeft = 3,
  gift,
  giftWrongAttempts = 0,
  giftHintsShown = 0,
  onShowNextHint,
}) => {
  const isGift = mode === 'gift' && gift;
  const canShowHintButton =
    isGift &&
    giftWrongAttempts >= APP_CONFIG.hintUnlockMisses &&
    giftHintsShown < gift.hints.length;

  return (
    <>
      <div
        className={`prompt-card krillion-notch${isGift ? ' gift' : ''}`}
        style={
          isGift
            ? ({ '--gift-glow-color': gift.glowColor } as React.CSSProperties)
            : undefined
        }
      >
        <div className="prompt-eyebrow">
          {isGift ? (
            <>
              <span style={{ color: gift.glowColor }}>
                UNDERWATER PRESENT · {gift.order} OF 4
              </span>
              <span
                className="prompt-badge"
                style={{ background: gift.glowColor }}
              >
                {gift.rarityLabel}
              </span>
            </>
          ) : (
            <span>PROMPT {promptNumber}</span>
          )}
        </div>

        <h2 className="prompt-text">{promptText}</h2>

        <div className="prompt-sub">
          {isGift
            ? '✦ untimed · guess your hidden present ✦'
            : '▼ rarer answers sink deeper ▼'}
        </div>

        {isGift && (canShowHintButton || giftHintsShown > 0) && (
          <div className="gift-hint-section">
            {giftHintsShown > 0 && (
              <div className="gift-hint-list">
                {gift.hints.slice(0, giftHintsShown).map((hint, idx) => (
                  <div key={idx} className="gift-hint-item">
                    {hint}
                  </div>
                ))}
              </div>
            )}

            {canShowHintButton && (
              <button
                type="button"
                className="krillion-ghost-btn gift-hint-btn"
                onClick={onShowNextHint}
              >
                {giftHintsShown === 0
                  ? 'Need a hint?'
                  : `Show hint ${giftHintsShown + 1} / ${gift.hints.length}`}
              </button>
            )}
          </div>
        )}
      </div>

      {isPreview && (
        <div className="preview-countdown-text">
          descending · the clock starts in{' '}
          <strong style={{ color: 'var(--ink-primary)' }}>{previewSecondsLeft}</strong>
        </div>
      )}
    </>
  );
};
