import React, { useMemo, useState } from 'react';
import { APP_CONFIG, READING_BRACKETS } from '../data/config';
import { GIFTS } from '../data/gifts';
import { getQuestionById } from '../data/questions';
import { ANSWER_TIER_ORDER, AnswerTierId, TIERS } from '../data/tiers';
import { RoundRecord } from '../engine/gameReducer';
import { GiftIcon, LockIcon, TierCreatureIcon } from './Icons';

interface EndSummaryProps {
  score: number;
  depthMeters: number;
  history: RoundRecord[];
  openedGiftIds: string[];
  remainingUniquePrompts: number;
  onContinuePlaying: () => void;
  onPlayAgain: () => void;
}

function bellPdf(x: number): number {
  return Math.exp(-0.5 * x * x);
}

export const EndSummary: React.FC<EndSummaryProps> = ({
  score,
  depthMeters,
  history,
  openedGiftIds,
  remainingUniquePrompts,
  onContinuePlaying,
  onPlayAgain,
}) => {
  const [copied, setCopied] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [tierFilter, setTierFilter] = useState<'all' | AnswerTierId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const standardRounds = useMemo(
    () => history.filter((h) => h.kind === 'round'),
    [history]
  );

  const activeBracket = useMemo(
    () =>
      READING_BRACKETS.find((b) => score >= b.minScore && score <= b.maxScore) ??
      READING_BRACKETS[READING_BRACKETS.length - 1],
    [score]
  );

  const bellW = 580;
  const bellH = 148;
  const padX = 24;
  const baseY = 122;
  const peakH = 94;

  const { curvePath, fillPath, markerX, markerY } = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const z = -3.2 + (i / steps) * 6.4;
      const sx = padX + (i / steps) * (bellW - padX * 2);
      const sy = baseY - bellPdf(z) * peakH;
      pts.push({ x: sx, y: sy });
    }
    const line = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L${(bellW - padX).toFixed(1)},${baseY} L${padX},${baseY} Z`;
    // Rigged far right (beating 100% of all players)
    const mz = 3.05;
    const mx = padX + ((mz + 3.2) / 6.4) * (bellW - padX * 2);
    const my = baseY - bellPdf(mz) * peakH;
    return { curvePath: line, fillPath: area, markerX: mx, markerY: my };
  }, []);

  const handleCopyResult = async () => {
    const emojiLine = standardRounds.map((r) => TIERS[r.tier].emoji).join('');
    const giftLines = GIFTS.filter((g) => openedGiftIds.includes(g.id))
      .map((g) => `• ${g.name} (${g.rarityLabel})`)
      .join('\n');

    const text = [
      `BEEBILLION — ${APP_CONFIG.endSubtitle}`,
      `Score: ${score.toLocaleString()} pts · Depth: -${depthMeters.toLocaleString()}m`,
      `Better than 100% of all players!`,
      emojiLine,
      '',
      `Gifts Unlocked (${openedGiftIds.length}/4):`,
      giftLines,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="summary-layer">
      <div className="summary-column">
        {/* Header matching Screenshot 10.55.50 PM */}
        <div className="summary-header">
          <div className="brand-chromatic-sm">{APP_CONFIG.title}</div>
          <div className="summary-sub">
            {remainingUniquePrompts === 0
              ? APP_CONFIG.allDoneSubtitle
              : APP_CONFIG.endSubtitle}
          </div>
        </div>

        <div className="summary-score-row">
          <div className="summary-score-big">{score.toLocaleString()}</div>
          <div className="summary-depth-inline">-{depthMeters.toLocaleString()}m</div>
        </div>

        <div className="summary-dedication">{APP_CONFIG.dedication}</div>

        {/* Rigged Bell Curve directly over dark translucent ocean scrim */}
        <section className="summary-section" style={{ marginTop: '12px' }}>
          <svg
            viewBox={`0 0 ${bellW} ${bellH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Bell curve showing player in the 100th percentile"
          >
            <defs>
              <linearGradient id="bellFillDark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5AD4E6" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#5AD4E6" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <line
              x1={padX}
              y1={baseY}
              x2={bellW - padX}
              y2={baseY}
              stroke="rgba(148,163,184,0.38)"
              strokeWidth="1"
            />
            <path d={fillPath} fill="url(#bellFillDark)" />
            <path d={curvePath} fill="none" stroke="#5AD4E6" strokeWidth="2" />

            <line
              x1={markerX}
              y1={20}
              x2={markerX}
              y2={baseY}
              stroke="#F04E6E"
              strokeWidth="2"
            />
            <circle cx={markerX} cy={markerY} r="5" fill="#F04E6E" />
            <text
              x={markerX - 18}
              y={baseY + 18}
              textAnchor="end"
              fill="#F04E6E"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              YOU
            </text>

            <text x={padX} y={baseY + 18} fontSize="9" fill="#6b8299" fontFamily="JetBrains Mono, monospace">
              0%
            </text>
            <text
              x={bellW / 2}
              y={baseY + 18}
              textAnchor="middle"
              fontSize="9"
              fill="#6b8299"
              fontFamily="JetBrains Mono, monospace"
            >
              AVERAGE
            </text>
            <text
              x={bellW - padX}
              y={baseY + 18}
              textAnchor="end"
              fontSize="9"
              fill="#9ab0c7"
              fontFamily="JetBrains Mono, monospace"
            >
              100%
            </text>
          </svg>
          <div className="bell-callout">
            BETTER THAN 100% OF ALL PLAYERS
          </div>
        </section>

        {/* Gifts Unlocked Showcase Strip */}
        <section className="summary-section">
          <h3 className="summary-divider-title">
            <strong>GIFTS UNLOCKED</strong>
            <span>{openedGiftIds.length} / 4</span>
          </h3>
          <div className="gifts-strip">
            {GIFTS.map((gift) => {
              const unlocked = openedGiftIds.includes(gift.id);
              return (
                <div
                  key={gift.id}
                  className="gift-tile"
                  style={{
                    borderColor: unlocked ? `${gift.glowColor}88` : undefined,
                    boxShadow: unlocked ? `0 0 14px ${gift.glowColor}22` : 'none',
                  }}
                >
                  <div style={{ flexShrink: 0, display: 'flex' }}>
                    {unlocked ? (
                      <GiftIcon size={22} color={gift.glowColor} />
                    ) : (
                      <LockIcon size={18} />
                    )}
                  </div>
                  <div className="gift-tile-info">
                    <div className="gift-tile-name">
                      {unlocked ? gift.name : 'Locked Present'}
                    </div>
                    <div className="gift-tile-meta">
                      <span>-{gift.depthMeters.toLocaleString()}m</span>
                      <span
                        className="gift-rarity-tag"
                        style={{ background: gift.glowColor }}
                      >
                        {gift.rarityLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Inverted Dive Log matching Screenshot 10.55.50 PM (0m top -> -100 bottom) */}
        {standardRounds.length > 0 && (
          <section className="summary-section">
            <h3 className="summary-divider-title">
              <strong>DIVE LOG</strong>
              <span>DEEPER = RARER</span>
            </h3>
            <svg
              viewBox="0 0 580 185"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Inverted dive log chart showing deeper rarer answers hanging lower"
            >
              {[
                { pts: 0, label: '0m' },
                { pts: 25, label: '-25' },
                { pts: 50, label: '-50' },
                { pts: 75, label: '-75' },
                { pts: 100, label: '-100' },
              ].map((row) => {
                const y = 16 + (row.pts / 100) * 140;
                return (
                  <g key={row.pts}>
                    <line
                      x1="40"
                      y1={y}
                      x2="564"
                      y2={y}
                      stroke="rgba(148,163,184,0.14)"
                      strokeWidth="1"
                    />
                    <text
                      x="32"
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9"
                      fill="#6b8299"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {row.label}
                    </text>
                  </g>
                );
              })}

              {standardRounds.map((rec, i) => {
                const count = Math.max(1, standardRounds.length);
                const step = count === 1 ? 0 : (552 - 58) / (count - 1);
                const x = count === 1 ? 305 : 58 + i * step;
                const yEnd = 16 + (rec.points / 100) * 140;
                const color = TIERS[rec.tier].color;
                return (
                  <g key={rec.id}>
                    {rec.points > 0 ? (
                      <>
                        <line
                          x1={x}
                          y1={16}
                          x2={x}
                          y2={yEnd}
                          stroke={color}
                          strokeOpacity="0.65"
                          strokeWidth="1.4"
                        />
                        <circle
                          cx={x}
                          cy={yEnd}
                          r="4.5"
                          fill={color}
                          stroke="rgba(5,10,20,0.85)"
                          strokeWidth="1.2"
                        />
                      </>
                    ) : (
                      <circle
                        cx={x}
                        cy={16}
                        r="4"
                        fill="none"
                        stroke="#7b92aa"
                        strokeDasharray="2 2"
                        strokeWidth="1.2"
                      />
                    )}
                    <text
                      x={x}
                      y="176"
                      textAnchor="middle"
                      fontSize="9"
                      fill="#6b8299"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {i + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </section>
        )}

        {/* The Bearing (Krillion's tier bracket table) */}
        <section className="summary-section">
          <h3 className="summary-divider-title">
            <strong>THE BEARING</strong>
          </h3>
          <div className="reading-list">
            {READING_BRACKETS.map((b) => {
              const isActive = b.title === activeBracket.title;
              return (
                <div key={b.title} className={`reading-row${isActive ? ' active' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10.5px',
                        minWidth: '64px',
                        color: isActive ? 'var(--cyan)' : 'var(--ink-muted)',
                      }}
                    >
                      {b.maxScore === Infinity ? `${b.minScore}+` : `${b.minScore}–${b.maxScore}`}
                    </span>
                    <div>
                      <span style={{ fontWeight: isActive ? 600 : 400 }}>{b.title}</span>
                      <span style={{ color: 'var(--ink-muted)', marginLeft: '8px', fontSize: '11px' }}>
                        {b.blurb}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="summary-actions">
          <button
            type="button"
            className="krillion-cta krillion-cta-solid-pink summary-action-btn"
            onClick={() => void handleCopyResult()}
          >
            {copied ? 'COPIED ✓' : 'COPY RESULT'}
          </button>

          {remainingUniquePrompts > 0 ? (
            <button
              type="button"
              className="krillion-cta summary-action-btn"
              onClick={onContinuePlaying}
            >
              CONTINUE PLAYING → ({remainingUniquePrompts} LEFT)
            </button>
          ) : (
            <button
              type="button"
              className="krillion-cta summary-action-btn"
              onClick={onPlayAgain}
            >
              ALL PROMPTS COMPLETE · PLAY AGAIN
            </button>
          )}

          {remainingUniquePrompts > 0 && (
            <button
              type="button"
              className="krillion-ghost-btn"
              style={{ width: '100%', padding: '10px 14px' }}
              onClick={onPlayAgain}
            >
              RESTART FROM 0m
            </button>
          )}
        </div>

        {/* Borderless hairline THE CATCH Accordion matching 10.56.01 & 10.56.10 PM */}
        <section className="summary-section">
          <h3 className="summary-divider-title">
            <strong>THE CATCH</strong>
            <span>TAP A ROUND FOR EVERY ANSWER</span>
          </h3>

          {standardRounds.map((rec, idx) => {
            const isOpen = expandedId === rec.id;
            const q = getQuestionById(rec.questionId ?? null);
            const tierMeta = TIERS[rec.tier];

            const tierCounts = q
              ? ANSWER_TIER_ORDER.reduce((acc, tid) => {
                  acc[tid] = q.answers[tid].length;
                  return acc;
                }, {} as Record<AnswerTierId, number>)
              : ({} as Record<AnswerTierId, number>);

            const allEntries = q
              ? ANSWER_TIER_ORDER.slice()
                  .reverse()
                  .flatMap((tid) =>
                    q.answers[tid].map((a) => ({ tier: tid, label: a.label }))
                  )
              : [];

            const filtered = allEntries.filter((item) => {
              if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
              if (
                searchQuery.trim() &&
                !item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
              ) {
                return false;
              }
              return true;
            });

            return (
              <div key={rec.id} className="catch-item">
                <button
                  type="button"
                  className="catch-header"
                  onClick={() => {
                    setExpandedId(isOpen ? null : rec.id);
                    setTierFilter('all');
                    setSearchQuery('');
                  }}
                >
                  <span className="catch-index">{idx + 1}</span>
                  <div className="catch-icon-wrap">
                    <TierCreatureIcon
                      tier={rec.tier}
                      width={28}
                      height={24}
                      scale={1.55}
                      animate={false}
                    />
                  </div>
                  <div className="catch-main">
                    <div className="catch-prompt-eyebrow">{rec.promptText}</div>
                    <div className="catch-answer-line">
                      {rec.tier === 'miss' && rec.canonicalAnswer !== '–'
                        ? `“${rec.canonicalAnswer}”`
                        : rec.canonicalAnswer}
                    </div>
                    {rec.note && rec.tier !== 'miss' && (
                      <div className="catch-note-sub">{rec.note}</div>
                    )}
                  </div>
                  <div className="catch-right">
                    <span style={{ color: tierMeta.color }}>{rec.points}</span>
                    <span className="catch-toggle-sign">{isOpen ? '−' : '+'}</span>
                  </div>
                </button>

                {isOpen && q && (
                  <div className="catch-body">
                    <div className="catch-filters">
                      <button
                        type="button"
                        className={`catch-filter-btn${tierFilter === 'all' ? ' active' : ''}`}
                        onClick={() => setTierFilter('all')}
                      >
                        All {allEntries.length}
                      </button>
                      {[...ANSWER_TIER_ORDER].reverse().map((tid) => (
                        <button
                          key={tid}
                          type="button"
                          className={`catch-filter-btn${tierFilter === tid ? ' active' : ''}`}
                          style={{ color: tierFilter === tid ? '#f0f4fa' : TIERS[tid].color }}
                          onClick={() => setTierFilter(tid)}
                        >
                          {TIERS[tid].shortLabel} {tierCounts[tid] ?? 0}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      className="catch-search"
                      placeholder="Search all answers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    <div className="catch-list">
                      {filtered.map((item) => {
                        const isPicked =
                          item.label.toLowerCase() === rec.canonicalAnswer.toLowerCase();
                        return (
                          <div
                            key={`${item.tier}-${item.label}`}
                            className={`catch-answer-row${isPicked ? ' picked' : ''}`}
                          >
                            <div className="catch-answer-row-left">
                              <TierCreatureIcon
                                tier={item.tier}
                                width={22}
                                height={18}
                                scale={1.15}
                                animate={false}
                              />
                              <span
                                style={{
                                  fontFamily: 'var(--font-pixel)',
                                  color: isPicked ? '#ffffff' : 'var(--ink-primary)',
                                }}
                              >
                                {item.label}
                              </span>
                            </div>
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '10.5px',
                                color: TIERS[item.tier].color,
                              }}
                            >
                              +{TIERS[item.tier].points}
                            </span>
                          </div>
                        );
                      })}
                      {filtered.length === 0 && (
                        <span style={{ fontSize: '11px', color: 'var(--ink-muted)', padding: '6px 0' }}>
                          No answers match that filter.
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
};
