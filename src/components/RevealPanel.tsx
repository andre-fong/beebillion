import React from 'react';
import { getGiftById } from '../data/gifts';
import { TIERS } from '../data/tiers';
import { RevealPayload } from '../engine/gameReducer';
import { TierCreatureIcon } from './Icons';

interface RevealPanelProps {
  mode: 'round' | 'gift';
  payload: RevealPayload;
  ctaLabel: string;
  isChestCta?: boolean;
  onCtaClick: () => void;
}

export const RevealPanel: React.FC<RevealPanelProps> = ({
  mode,
  payload,
  ctaLabel,
  isChestCta = false,
  onCtaClick,
}) => {
  const tierMeta = TIERS[payload.tier];
  const unlockedGift = getGiftById(payload.triggeredGiftId);

  return (
    <>
      {/* Open-water reveal — zero opaque card box matching 10.53.09 & 10.54.11 PM */}
      <div className="reveal-open">
        <div className="reveal-creature">
          <TierCreatureIcon tier={payload.tier} width={140} height={104} scale={4.2} />
        </div>

        <h2
          className="reveal-tier"
          style={{
            color: tierMeta.color,
            textShadow: `0 0 26px ${tierMeta.color}88, 0 0 8px ${tierMeta.color}55`,
          }}
        >
          {tierMeta.label}
        </h2>

        <p className="reveal-answer">
          {payload.canonicalAnswer === '–'
            ? '–'
            : `\u201C${payload.canonicalAnswer}\u201D`}
        </p>

        <div className="reveal-points">
          {mode === 'gift' ? (
            <span style={{ color: tierMeta.color }}>
              PRESENT UNLOCKED · +0m
            </span>
          ) : payload.points > 0 ? (
            <>
              <span style={{ color: tierMeta.color }}>+{payload.points} PTS</span>
              <span className="reveal-points-sink">
                {' '}· sink {payload.depthGain.toLocaleString()}m
              </span>
            </>
          ) : (
            <span style={{ color: tierMeta.color }}>+0 PTS</span>
          )}
        </div>

        <p className="reveal-note">{payload.note}</p>

        {mode === 'round' && unlockedGift && (
          <div className="reveal-chest-callout">
            ✦ You crossed the {unlockedGift.depthMeters.toLocaleString()}m chest! ✦
          </div>
        )}
      </div>

      <div className="reveal-cta-dock">
        <button
          type="button"
          className={`krillion-cta reveal-cta-btn ${
            isChestCta ? 'krillion-cta-chest' : ''
          }`}
          onClick={onCtaClick}
        >
          {ctaLabel}
        </button>
      </div>
    </>
  );
};
