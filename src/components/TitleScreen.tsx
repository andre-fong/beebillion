import React from 'react';
import { APP_CONFIG } from '../data/config';
import { ANSWER_TIERS } from '../data/tiers';
import { MenuIcon, SpeakerIcon } from './Icons';

interface TitleScreenProps {
  hasSavedProgress: boolean;
  savedDepth: number;
  savedGiftsCount: number;
  muted: boolean;
  onBeginDescent: () => void;
  onResumeDive: () => void;
  onToggleMute: () => void;
  showHowToPlay: boolean;
  onOpenHowToPlay: () => void;
  onCloseHowToPlay: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSavedProgress,
  savedDepth,
  savedGiftsCount,
  muted,
  onBeginDescent,
  onResumeDive,
  onToggleMute,
  showHowToPlay,
  onOpenHowToPlay,
  onCloseHowToPlay,
}) => {
  return (
    <>
      <div className="title-top-left">
        <button
          type="button"
          className="krillion-icon-btn"
          onClick={onOpenHowToPlay}
          aria-label="Open guide"
          title="How to Play"
        >
          <MenuIcon />
        </button>
      </div>

      <div className="title-top-right">
        <button
          type="button"
          className="krillion-icon-btn"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          title={muted ? 'Unmute audio' : 'Mute audio'}
        >
          <SpeakerIcon muted={muted} />
        </button>
      </div>

      {/* Bare typography floating directly in pale Krillion sky */}
      <div className="title-sky-overlay">
        <h1 className="title-heading title-chromatic">{APP_CONFIG.title}</h1>
        <div className="title-subtitle">{APP_CONFIG.subtitle}</div>
        <p className="title-tagline">{APP_CONFIG.tagline}</p>
      </div>

      {/* Dark ocean below waterline holds muted link + wide glowing CTA */}
      <div className="title-sea-overlay">
        <div className="title-sea-inner">
          <button
            type="button"
            className="title-howto-link"
            onClick={onOpenHowToPlay}
          >
            ▸ HOW TO PLAY
          </button>

          {hasSavedProgress ? (
            <>
              <button
                type="button"
                className="krillion-cta title-cta"
                onClick={onResumeDive}
              >
                ▼ RESUME DIVE ({savedDepth.toLocaleString()}m) ▼
              </button>
              <div className="title-resume-row">
                <span className="title-meta-note">
                  PRESENTS UNLOCKED · {savedGiftsCount} / 4
                </span>
                <button
                  type="button"
                  className="krillion-ghost-btn title-secondary-btn"
                  onClick={onBeginDescent}
                >
                  NEW DIVE (0m)
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              className="krillion-cta title-cta"
              onClick={onBeginDescent}
            >
              ▼ BEGIN DESCENT ▼
            </button>
          )}
        </div>
      </div>

      {showHowToPlay && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="How to Play Beebillion"
          onClick={onCloseHowToPlay}
        >
          <div className="modal-card krillion-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">HOW TO PLAY</h2>
            <div className="modal-body">
              <p style={{ marginTop: 0 }}>
                Type one answer to each relationship prompt before the <strong>60-second</strong>{' '}
                timer runs out. Common picks float near the surface, while rarer picks sink deeper
                into the ocean (<strong>10m per point</strong>).
              </p>

              <div className="modal-tier-grid">
                {ANSWER_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="modal-tier-item"
                    style={{ borderLeft: `3px solid ${tier.color}` }}
                  >
                    <span>{tier.shortLabel}</span>
                    <span style={{ color: tier.color }}>
                      {tier.points} pts · {tier.depthMeters}m
                    </span>
                  </div>
                ))}
              </div>

              <p>
                <strong>4 Underwater Presents:</strong> Treasure chests sit along the trench walls at{' '}
                <strong>2,000m</strong>, <strong>4,000m</strong>, <strong>6,000m</strong>, and{' '}
                <strong>8,000m</strong>. Passing a chest unlocks an <strong>untimed</strong> gift
                prompt! Hints unlock after 3 wrong tries if needed.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button
                type="button"
                className="krillion-cta"
                style={{ padding: '10px 22px', fontSize: '13px' }}
                onClick={onCloseHowToPlay}
              >
                GOT IT
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
