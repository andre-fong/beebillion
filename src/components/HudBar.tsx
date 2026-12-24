import React, { useState } from 'react';
import { APP_CONFIG } from '../data/config';
import { GIFTS } from '../data/gifts';
import { MenuIcon, SpeakerIcon } from './Icons';

interface HudBarProps {
  displayDepth: number;
  score: number;
  roundNumber: number;
  isContinuePlaying: boolean;
  openedGiftIds: string[];
  muted: boolean;
  onToggleMute: () => void;
  onOpenHowToPlay: () => void;
  onSurfaceNow: () => void;
  onRestartDive: () => void;
}

export const HudBar: React.FC<HudBarProps> = ({
  displayDepth,
  score,
  roundNumber,
  isContinuePlaying,
  openedGiftIds,
  muted,
  onToggleMute,
  onOpenHowToPlay,
  onSurfaceNow,
  onRestartDive,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);

  const progressPct = Math.max(
    0,
    Math.min(100, (displayDepth / APP_CONFIG.maxGiftDepth) * 100)
  );

  return (
    <>
      <header className="hud-bar">
        <div className="hud-slot-left">
          <div className="hud-pill depth-pill krillion-notch-pill">
            <span className="hud-pill-label">DEPTH</span>
            <span className="hud-pill-value depth">{displayDepth.toLocaleString()}m</span>
          </div>
        </div>

        <div className="hud-center">
          <div
            className="hud-depth-track"
            aria-label={`Progress ${Math.round(progressPct)}% toward 8,000m, ${openedGiftIds.length} of 4 chests unlocked`}
          >
            <div className="hud-depth-fill" style={{ width: `${progressPct}%` }} />
            {GIFTS.map((gift) => {
              const pct = (gift.depthMeters / APP_CONFIG.maxGiftDepth) * 100;
              const unlocked = openedGiftIds.includes(gift.id);
              return (
                <div
                  key={gift.id}
                  className={`hud-chest-node${unlocked ? ' unlocked' : ''}`}
                  style={{
                    left: `${pct}%`,
                    background: unlocked ? gift.glowColor : undefined,
                    boxShadow: unlocked ? `0 0 10px ${gift.glowColor}` : undefined,
                  }}
                  title={`${gift.depthMeters.toLocaleString()}m — ${
                    unlocked ? gift.name : `${gift.rarityLabel} Gift Chest`
                  }`}
                >
                  {unlocked ? '✦' : ''}
                </div>
              );
            })}
          </div>

          <div className={`hud-round-label${displayDepth < 140 ? ' shallow' : ''}`}>
            {isContinuePlaying ? `BONUS · R${roundNumber}` : `ROUND ${roundNumber}`}
          </div>
        </div>

        <div className="hud-slot-right">
          <div className="hud-pill score-pill krillion-notch-pill">
            <span className="hud-pill-label">SCORE</span>
            <span className="hud-pill-value score">{score.toLocaleString()}</span>
          </div>
        </div>
      </header>

      {/* Corner-pinned square icon buttons matching Screenshot 10.50.07 PM */}
      <div className="hud-menu-pin">
        <div className="menu-wrap">
          <button
            type="button"
            className="krillion-icon-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((o) => !o);
              setConfirmRestart(false);
            }}
          >
            <MenuIcon />
          </button>

          {menuOpen && (
            <div className="menu-dropdown krillion-modal">
              <button
                type="button"
                className="krillion-ghost-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenHowToPlay();
                }}
              >
                ? How to Play
              </button>

              {isContinuePlaying && (
                <button
                  type="button"
                  className="krillion-ghost-btn"
                  style={{ borderColor: 'var(--cyan)', color: 'var(--cyan)' }}
                  onClick={() => {
                    setMenuOpen(false);
                    onSurfaceNow();
                  }}
                >
                  ▲ Surface to Summary
                </button>
              )}

              {!confirmRestart ? (
                <button
                  type="button"
                  className="krillion-ghost-btn"
                  onClick={() => setConfirmRestart(true)}
                >
                  ↺ Restart Dive
                </button>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div className="menu-confirm-text">
                    Reset depth, score, and opened chests back to 0m?
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="krillion-cta krillion-cta-solid-pink"
                      style={{ flex: 1, padding: '7px 10px', fontSize: '12px' }}
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmRestart(false);
                        onRestartDive();
                      }}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      className="krillion-ghost-btn"
                      style={{ flex: 1, padding: '7px 10px' }}
                      onClick={() => setConfirmRestart(false)}
                    >
                      No
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="hud-audio-pin">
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
    </>
  );
};
