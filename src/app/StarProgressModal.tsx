import React, { useState } from 'react';
import { Lock, MapPin, Sparkles, Star, X } from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import {
  GameProgressState,
  ROOT_CHAPTERS,
  SHOP_ITEMS,
  STAR_RANKS,
  WORDS_PER_STAR,
  getCubeRank,
  getTotalStars,
} from './gameState';

interface StarProgressModalProps {
  progress: GameProgressState;
  onClose: () => void;
  onGoRoots: () => void;
}

const ISLAND_COORDS = [
  { x: 96, y: 184, color: '#22c55e', shore: '#15803d', shortName: '1. 啟程谷', badge: '🌱' },
  { x: 236, y: 92, color: '#f59e0b', shore: '#b45309', shortName: '2. 構造工坊', badge: '⚙️' },
  { x: 386, y: 184, color: '#a855f7', shore: '#6b21a8', shortName: '3. 思維迷宮', badge: '🔮' },
  { x: 512, y: 84, color: '#06b6d4', shore: '#0e7490', shortName: '4. 科學殿堂', badge: '🚀' },
];

export const StarProgressModal: React.FC<StarProgressModalProps> = ({
  progress,
  onClose,
  onGoRoots,
}) => {
  const totalStars = getTotalStars(progress);
  const wordCarry = progress.wordStarCarry ?? 0;
  const wordPct = Math.min(100, Math.round((wordCarry / WORDS_PER_STAR) * 100));
  const { current, next } = getCubeRank(totalStars);
  const nextPct = next
    ? Math.min(
        100,
        Math.round(((totalStars - current.minStars) / (next.minStars - current.minStars)) * 100)
      )
    : 100;

  let highestUnlockedIdx = 0;
  ROOT_CHAPTERS.forEach((ch, idx) => {
    if (totalStars >= ch.minStars) highestUnlockedIdx = idx;
  });
  const [selectedIslandIdx, setSelectedIslandIdx] = useState<number>(highestUnlockedIdx);
  const selectedChapter = ROOT_CHAPTERS[selectedIslandIdx] ?? ROOT_CHAPTERS[0];
  const selectedUnlocked = totalStars >= selectedChapter.minStars;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 660 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Star size={20} fill="#fbbf24" color="#fbbf24" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>方塊星等養成 × 冒險地圖解鎖</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="關閉">
            <X size={16} />
          </button>
        </div>

        {/* Current Evolution + Word Accumulation Banner */}
        <div className="shop-preview-box" style={{ alignItems: 'stretch', textAlign: 'left', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '2rem' }}>{current.badge}</span>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-teal)', fontWeight: 800 }}>
                  目前養成階段 · Lv.{current.level}
                </div>
                <div style={{ fontSize: '1.16rem', fontWeight: 800 }}>{current.title}</div>
              </div>
            </div>
            <span className="stat-badge streak">⭐ 累積 {totalStars} 顆星</span>
          </div>

          <div className="round-progress-track" style={{ margin: '12px 0 6px' }}>
            <div
              className="round-progress-fill"
              style={{ width: `${nextPct}%`, background: 'linear-gradient(90deg, #fbbf24, #2dd4bf)' }}
            />
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {next
              ? `再累積 ${next.minStars - totalStars} ⭐ 即可進化成「Lv.${next.level} ${next.title} ${next.badge}」！`
              : '已達最高宗師階級！'}
          </div>

          {/* Word-to-Star Energy Meter */}
          <div
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 12,
              background: 'rgba(15, 23, 42, 0.55)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', marginBottom: 6 }}>
              <span style={{ fontWeight: 700, color: '#7dd3fc' }}>
                📚 單字能量（每 {WORDS_PER_STAR} 字 +1 ⭐）
              </span>
              <span style={{ fontWeight: 800, color: '#fbbf24' }}>
                {wordCarry} / {WORDS_PER_STAR} 字
              </span>
            </div>
            <div className="round-progress-track" style={{ height: 7 }}>
              <div
                className="round-progress-fill"
                style={{ width: `${wordPct}%`, background: 'linear-gradient(90deg, #38bdf8, #818cf8)' }}
              />
            </div>
          </div>
        </div>

        {/* Illustrated Interactive Adventure World Map */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={15} color="#2dd4bf" /> 4 大冒險島嶼航線
            </span>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              目前抵達：{ISLAND_COORDS[highestUnlockedIdx]?.shortName}
            </span>
          </div>

          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: '1.5px solid var(--border-strong)',
              background: 'linear-gradient(180deg, #0b192f 0%, #0f2942 55%, #0a1628 100%)',
            }}
          >
            <svg viewBox="0 0 600 255" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0b192f" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width="600" height="255" fill="url(#mapGlow)" />

              {/* Twinkling Stars & Ocean Ripples */}
              <circle cx="52" cy="40" r="2.2" fill="#fde047" className="map-star-twinkle" />
              <circle cx="155" cy="34" r="1.8" fill="#93c5fd" className="map-star-twinkle" style={{ animationDelay: '0.6s' }} />
              <circle cx="330" cy="42" r="2.2" fill="#fde047" className="map-star-twinkle" style={{ animationDelay: '1.2s' }} />
              <circle cx="445" cy="30" r="2" fill="#5eead4" className="map-star-twinkle" style={{ animationDelay: '1.8s' }} />
              <circle cx="565" cy="185" r="2.2" fill="#93c5fd" className="map-star-twinkle" style={{ animationDelay: '2.1s' }} />
              <path d="M 35 225 Q 70 218 105 225" stroke="#1e4976" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 275 232 Q 320 224 365 232" stroke="#1e4976" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 465 215 Q 505 208 545 215" stroke="#1e4976" strokeWidth="2" fill="none" strokeLinecap="round" />

              {/* Animated Sea Routes between Islands */}
              {ISLAND_COORDS.slice(0, -1).map((from, idx) => {
                const to = ISLAND_COORDS[idx + 1];
                const routeUnlocked = totalStars >= ROOT_CHAPTERS[idx + 1].minStars;
                const midX = (from.x + to.x) / 2;
                const d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
                return (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    className={routeUnlocked ? 'island-route-active' : undefined}
                    stroke={routeUnlocked ? '#2dd4bf' : '#475569'}
                    strokeWidth={routeUnlocked ? 4 : 3}
                    strokeDasharray={routeUnlocked ? '8 5' : '6 6'}
                    opacity={routeUnlocked ? 0.92 : 0.45}
                  />
                );
              })}

              {/* 4 Animated Illustrated Islands */}
              {ROOT_CHAPTERS.map((ch, idx) => {
                const pos = ISLAND_COORDS[idx];
                const unlocked = totalStars >= ch.minStars;
                const selected = selectedIslandIdx === idx;
                const isHeroHere = highestUnlockedIdx === idx;

                return (
                  <g
                    key={ch.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedIslandIdx(idx)}
                  >
                    <g className={`island-bob-${idx}`}>
                      {/* Active Island Sonar Beacon Pulse */}
                      {isHeroHere && (
                        <ellipse
                          cx={0}
                          cy={6}
                          rx={58}
                          ry={31}
                          fill="none"
                          stroke="#2dd4bf"
                          strokeWidth={2}
                          className="island-beacon"
                        />
                      )}

                      {/* Selection Highlight Ring */}
                      {selected && (
                        <ellipse
                          cx={0}
                          cy={6}
                          rx={54}
                          ry={29}
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth={2.5}
                          strokeDasharray="6 4"
                        />
                      )}

                    {/* Island Base & Landmass */}
                    <ellipse
                      cx={0}
                      cy={10}
                      rx={48}
                      ry={22}
                      fill={unlocked ? pos.shore : '#1e293b'}
                      opacity={unlocked ? 0.95 : 0.7}
                    />
                    <ellipse
                      cx={0}
                      cy={4}
                      rx={44}
                      ry={18}
                      fill={unlocked ? pos.color : '#334155'}
                      stroke={unlocked ? '#f8fafc' : '#475569'}
                      strokeWidth={1.6}
                    />

                    {/* Custom Scenic Landmark per Island */}
                    {idx === 0 && (
                      <g opacity={unlocked ? 1 : 0.45}>
                        <polygon points="-20,2 -12,-16 -4,2" fill="#166534" />
                        <polygon points="10,4 19,-18 28,4" fill="#14532d" />
                      </g>
                    )}
                    {idx === 1 && (
                      <g opacity={unlocked ? 1 : 0.45}>
                        <rect x="-14" y="-16" width="28" height="18" rx="3" fill="#78350f" stroke="#fde68a" strokeWidth="1.2" />
                        <polygon points="-18,-16 0,-28 18,-16" fill="#d97706" />
                      </g>
                    )}
                    {idx === 2 && (
                      <g opacity={unlocked ? 1 : 0.45}>
                        <polygon points="-14,2 0,-26 14,2" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="1.3" />
                        <circle cx="0" cy="-10" r="5" fill="#fde047" />
                      </g>
                    )}
                    {idx === 3 && (
                      <g opacity={unlocked ? 1 : 0.45}>
                        <rect x="-15" y="-12" width="30" height="14" rx="4" fill="#1e293b" stroke="#67e8f9" strokeWidth="1.2" />
                        <path d="M -12 -12 A 12 12 0 0 1 12 -12 Z" fill="#0891b2" stroke="#a5f3fc" strokeWidth="1.2" />
                        <line x1="6" y1="-18" x2="18" y2="-28" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
                      </g>
                    )}

                    {/* Hero Cube Mascot standing on current highest unlocked island */}
                    {isHeroHere && (
                      <g transform="translate(0, -28)">
                        <HeadphoneCube cx={0} cy={0} size={34} happy loadout={progress.loadout} idleAnimate />
                      </g>
                    )}

                    {/* Lock badge if locked */}
                    {!unlocked && (
                      <g transform="translate(0, -14)">
                        <circle cx={0} cy={0} r={12} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.6} />
                        <rect x={-5} y={-2} width={10} height={8} rx={2} fill="#fbbf24" />
                        <path d="M -3 -2 L -3 -5 A 3 3 0 0 1 3 -5 L 3 -2" fill="none" stroke="#fbbf24" strokeWidth={1.8} />
                      </g>
                    )}

                    {/* Island Label Pill */}
                    <g transform="translate(0, 35)">
                      <rect
                        x={-48}
                        y={-11}
                        width={96}
                        height={21}
                        rx={10.5}
                        fill={unlocked ? 'rgba(15, 23, 42, 0.92)' : 'rgba(15, 23, 42, 0.78)'}
                        stroke={selected ? '#fbbf24' : unlocked ? pos.color : '#475569'}
                        strokeWidth={1.4}
                      />
                      <text
                        x={0}
                        y={3}
                        textAnchor="middle"
                        fill={unlocked ? '#f8fafc' : '#94a3b8'}
                        fontSize={10.5}
                        fontWeight={800}
                      >
                        {unlocked ? pos.shortName : `${pos.shortName} · ${ch.minStars}⭐`}
                      </text>
                    </g>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Island Detail Strip */}
          <div
            style={{
              marginTop: 10,
              padding: '10px 14px',
              borderRadius: 12,
              background: 'var(--bg-inset)',
              border: `1.5px solid ${selectedUnlocked ? '#2dd4bf' : 'var(--border-subtle)'}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>
                {selectedUnlocked ? '✅' : '🔒'} {selectedChapter.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {selectedUnlocked
                  ? selectedChapter.subtitle
                  : `集滿 ${selectedChapter.minStars} ⭐ 解鎖此島嶼（還差 ${selectedChapter.minStars - totalStars} ⭐）`}
              </div>
            </div>
            {!selectedUnlocked && (
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Lock size={13} /> 尚差 {selectedChapter.minStars - totalStars} ⭐
              </span>
            )}
          </div>
        </div>

        {/* Evolution Milestones */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
            養成進化階梯與限定獎勵
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {STAR_RANKS.map((rank) => {
              const reached = totalStars >= rank.minStars;
              const rewardItem = rank.rewardItemId
                ? SHOP_ITEMS.find((i) => i.id === rank.rewardItemId)
                : null;
              return (
                <div
                  key={rank.level}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--bg-inset)',
                    border: `1.5px solid ${reached ? '#2dd4bf' : 'var(--border-subtle)'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.35rem' }}>{rank.badge}</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                        Lv.{rank.level} {rank.title}{' '}
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-gold)' }}>
                          ({rank.minStars} ⭐)
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {rank.rewardSummary}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: reached ? 'var(--text-teal)' : 'var(--text-muted)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {reached ? (rewardItem ? '✅ 已解鎖裝備' : '✅ 已達成') : `🔒 差 ${rank.minStars - totalStars} ⭐`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="tab-btn active"
            onClick={() => {
              onClose();
              onGoRoots();
            }}
          >
            <Sparkles size={15} /> 前往詞根地圖集星
          </button>
        </div>
      </div>
    </div>
  );
};
