import React, { useMemo, useState } from 'react';
import { Calendar, Crown, Lock, MapPin, Snowflake, Sparkles, Star, X } from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import {
  GameProgressState,
  ROOT_CHAPTERS,
  SHOP_ITEMS,
  STAR_RANKS,
  WORDS_PER_STAR,
  getCubeRank,
  getTodayKey,
  getTotalStars,
} from './gameState';
import {
  StudyCalendarState,
  applyStreakFreeze,
  formatDateKey,
  getHeatLevel,
  getMonthKey,
  getRemainingMonthlyFreezes,
} from './studyCalendar';

interface StarProgressModalProps {
  progress: GameProgressState;
  calendar: StudyCalendarState;
  onUpdateCalendar: (next: StudyCalendarState) => void;
  initialView?: 'map' | 'calendar';
  onClose: () => void;
  onGoRoots: () => void;
}

const MAP_NODES = [
  { x: 76, y: 184, color: '#22c55e', shore: '#15803d', shortName: '1. 啟程谷' },
  { x: 186, y: 94, color: '#f59e0b', shore: '#b45309', shortName: '2. 構造工坊' },
  { x: 300, y: 184, color: '#a855f7', shore: '#6b21a8', shortName: '3. 思維迷宮' },
  { x: 414, y: 92, color: '#06b6d4', shore: '#0e7490', shortName: '4. 科學殿堂' },
  { x: 524, y: 162, color: '#eab308', shore: '#a16207', shortName: '5. 宗師雲頂' },
];

export const StarProgressModal: React.FC<StarProgressModalProps> = ({
  progress,
  calendar,
  onUpdateCalendar,
  initialView = 'map',
  onClose,
  onGoRoots,
}) => {
  const [subTab, setSubTab] = useState<'map' | 'calendar'>(initialView);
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
  STAR_RANKS.forEach((rank, idx) => {
    if (totalStars >= rank.minStars) highestUnlockedIdx = idx;
  });

  const [selectedIdx, setSelectedIdx] = useState<number>(highestUnlockedIdx);
  const selectedRank = STAR_RANKS[selectedIdx] ?? STAR_RANKS[0];
  const selectedChapter = ROOT_CHAPTERS[selectedIdx] ?? null;
  const selectedUnlocked = totalStars >= selectedRank.minStars;
  const selectedRewardItem = selectedRank.rewardItemId
    ? SHOP_ITEMS.find((i) => i.id === selectedRank.rewardItemId)
    : null;

  // Calendar Heatmap State
  const todayKey = getTodayKey();
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const monthKey = getMonthKey(todayKey);
  const remainingFreezes = getRemainingMonthlyFreezes(calendar, monthKey);
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);

  const monthCells = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const startPad = (firstDay.getDay() + 6) % 7; // Mon=0..Sun=6
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const cells: Array<{ dayNum: number; dateKey: string } | null> = [];
    for (let i = 0; i < startPad; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        dayNum: d,
        dateKey: formatDateKey(new Date(currentYear, currentMonth, d)),
      });
    }
    return cells;
  }, [currentYear, currentMonth]);

  const selectedLog = calendar.days[selectedDateKey];
  const canFreezeSelected =
    selectedDateKey < todayKey &&
    selectedDateKey.startsWith(monthKey) &&
    remainingFreezes > 0 &&
    (!selectedLog || (selectedLog.answered === 0 && !selectedLog.frozen));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 660 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Star size={20} fill="#fbbf24" color="#fbbf24" />
            <h2 style={{ margin: 0, fontSize: '1.18rem' }}>養成進化與學習日曆</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="關閉">
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button
            type="button"
            className={`icon-btn ${subTab === 'map' ? 'btn-teal-active' : ''}`}
            onClick={() => setSubTab('map')}
          >
            <MapPin size={14} /> 冒險地圖與稱號
          </button>
          <button
            type="button"
            className={`icon-btn ${subTab === 'calendar' ? 'btn-teal-active' : ''}`}
            onClick={() => setSubTab('calendar')}
          >
            <Calendar size={14} /> 本月學習熱力圖
          </button>
        </div>

        {subTab === 'map' ? (
          <>
            <div className="shop-preview-box" style={{ alignItems: 'stretch', textAlign: 'left', padding: 14, marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: '1.9rem' }}>{current.badge}</span>
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-teal)', fontWeight: 800 }}>
                      目前稱號 · Lv.{current.level}
                    </div>
                    <div style={{ fontSize: '1.14rem', fontWeight: 800 }}>{current.title}</div>
                  </div>
                </div>
                <span className="stat-badge streak">⭐ 累積 {totalStars} · 🪙 {progress.coins}</span>
              </div>

              <div className="round-progress-track" style={{ margin: '10px 0 6px' }}>
                <div
                  className="round-progress-fill"
                  style={{ width: `${nextPct}%`, background: 'linear-gradient(90deg, #fbbf24, #2dd4bf)' }}
                />
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {next
                  ? `再累積 ${next.minStars - totalStars} ⭐ 晉升「Lv.${next.level} ${next.title} ${next.badge}」`
                  : '已登頂最高宗師稱號！'}
              </div>

              <div
                style={{
                  marginTop: 10,
                  padding: '8px 12px',
                  borderRadius: 10,
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', marginBottom: 5 }}>
                  <span style={{ fontWeight: 700, color: '#7dd3fc' }}>
                    📚 單字能量（每 {WORDS_PER_STAR} 字 +1 ⭐）
                  </span>
                  <span style={{ fontWeight: 800, color: '#fbbf24' }}>
                    {wordCarry} / {WORDS_PER_STAR} 字
                  </span>
                </div>
                <div className="round-progress-track" style={{ height: 6 }}>
                  <div
                    className="round-progress-fill"
                    style={{ width: `${wordPct}%`, background: 'linear-gradient(90deg, #38bdf8, #818cf8)' }}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1.5px solid var(--border-strong)',
                  background: 'linear-gradient(180deg, #0b192f 0%, #0f2942 55%, #0a1628 100%)',
                }}
              >
                <svg viewBox="0 0 600 250" style={{ width: '100%', height: 'auto', display: 'block' }}>
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#0b192f" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect x="0" y="0" width="600" height="250" fill="url(#mapGlow)" />

                  <circle cx="48" cy="36" r="2.2" fill="#fde047" className="map-star-twinkle" />
                  <circle cx="145" cy="30" r="1.8" fill="#93c5fd" className="map-star-twinkle" style={{ animationDelay: '0.6s' }} />
                  <circle cx="300" cy="36" r="2.2" fill="#fde047" className="map-star-twinkle" style={{ animationDelay: '1.2s' }} />
                  <circle cx="465" cy="28" r="2" fill="#5eead4" className="map-star-twinkle" style={{ animationDelay: '1.8s' }} />
                  <circle cx="565" cy="60" r="2.2" fill="#fde047" className="map-star-twinkle" style={{ animationDelay: '2.1s' }} />

                  {MAP_NODES.slice(0, -1).map((from, idx) => {
                    const to = MAP_NODES[idx + 1];
                    const routeUnlocked = totalStars >= STAR_RANKS[idx + 1].minStars;
                    const midX = (from.x + to.x) / 2;
                    const d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
                    return (
                      <path
                        key={idx}
                        d={d}
                        fill="none"
                        className={routeUnlocked ? 'island-route-active' : undefined}
                        stroke={routeUnlocked ? '#2dd4bf' : '#475569'}
                        strokeWidth={routeUnlocked ? 3.8 : 2.8}
                        strokeDasharray={routeUnlocked ? '8 5' : '6 6'}
                        opacity={routeUnlocked ? 0.92 : 0.45}
                      />
                    );
                  })}

                  {STAR_RANKS.map((rank, idx) => {
                    const pos = MAP_NODES[idx];
                    const unlocked = totalStars >= rank.minStars;
                    const selected = selectedIdx === idx;
                    const isHeroHere = highestUnlockedIdx === idx;

                    return (
                      <g
                        key={rank.level}
                        transform={`translate(${pos.x}, ${pos.y})`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedIdx(idx)}
                      >
                        <g className={`island-bob-${idx % 4}`}>
                          {isHeroHere && (
                            <ellipse cx={0} cy={6} rx={50} ry={27} fill="none" stroke="#2dd4bf" strokeWidth={2} className="island-beacon" />
                          )}
                          {selected && (
                            <ellipse cx={0} cy={6} rx={47} ry={25} fill="none" stroke="#fbbf24" strokeWidth={2.5} strokeDasharray="6 4" />
                          )}
                          <ellipse cx={0} cy={9} rx={40} ry={19} fill={unlocked ? pos.shore : '#1e293b'} opacity={unlocked ? 0.95 : 0.7} />
                          <ellipse cx={0} cy={4} rx={37} ry={15} fill={unlocked ? pos.color : '#334155'} stroke={unlocked ? '#f8fafc' : '#475569'} strokeWidth={1.5} />

                          {idx === 0 && (
                            <g opacity={unlocked ? 1 : 0.45}>
                              <polygon points="-16,2 -9,-14 -2,2" fill="#166534" />
                              <polygon points="8,3 15,-16 22,3" fill="#14532d" />
                            </g>
                          )}
                          {idx === 1 && (
                            <g opacity={unlocked ? 1 : 0.45}>
                              <rect x="-12" y="-14" width="24" height="15" rx="3" fill="#78350f" stroke="#fde68a" strokeWidth="1.2" />
                              <polygon points="-15,-14 0,-25 15,-14" fill="#d97706" />
                            </g>
                          )}
                          {idx === 2 && (
                            <g opacity={unlocked ? 1 : 0.45}>
                              <polygon points="-12,2 0,-23 12,2" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="1.2" />
                              <circle cx="0" cy="-9" r="4.5" fill="#fde047" />
                            </g>
                          )}
                          {idx === 3 && (
                            <g opacity={unlocked ? 1 : 0.45}>
                              <rect x="-13" y="-11" width="26" height="12" rx="3" fill="#1e293b" stroke="#67e8f9" strokeWidth="1.1" />
                              <path d="M -10 -11 A 10 10 0 0 1 10 -11 Z" fill="#0891b2" stroke="#a5f3fc" strokeWidth="1.1" />
                            </g>
                          )}
                          {idx === 4 && (
                            <g opacity={unlocked ? 1 : 0.55}>
                              <polygon points="-14,2 -16,-16 -6,-6 0,-22 6,-6 16,-16 14,2" fill="#facc15" stroke="#92400e" strokeWidth="1.2" strokeLinejoin="round" />
                            </g>
                          )}

                          {isHeroHere && (
                            <g transform="translate(0, -25)">
                              <HeadphoneCube cx={0} cy={0} size={30} happy loadout={progress.loadout} idleAnimate />
                            </g>
                          )}

                          {!unlocked && (
                            <g transform="translate(0, -13)">
                              <circle cx={0} cy={0} r={10.5} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.5} />
                              <rect x={-4.5} y={-2} width={9} height={7} rx={1.8} fill="#fbbf24" />
                              <path d="M -2.5 -2 L -2.5 -4.5 A 2.5 2.5 0 0 1 2.5 -4.5 L 2.5 -2" fill="none" stroke="#fbbf24" strokeWidth={1.6} />
                            </g>
                          )}

                          <g transform="translate(0, 31)">
                            <rect
                              x={-44}
                              y={-10}
                              width={88}
                              height={20}
                              rx={10}
                              fill={unlocked ? 'rgba(15, 23, 42, 0.92)' : 'rgba(15, 23, 42, 0.78)'}
                              stroke={selected ? '#fbbf24' : unlocked ? pos.color : '#475569'}
                              strokeWidth={1.4}
                            />
                            <text x={0} y={3.2} textAnchor="middle" fill={unlocked ? '#f8fafc' : '#94a3b8'} fontSize={9.6} fontWeight={800}>
                              {unlocked ? `Lv.${rank.level} ${pos.shortName.slice(3)}` : `Lv.${rank.level} · ${rank.minStars}⭐`}
                            </text>
                          </g>
                        </g>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div
                style={{
                  marginTop: 12,
                  padding: '12px 14px',
                  borderRadius: 14,
                  background: 'var(--bg-inset)',
                  border: `1.5px solid ${selectedUnlocked ? '#2dd4bf' : 'var(--border-subtle)'}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: '1.6rem' }}>{selectedRank.badge}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                      Lv.{selectedRank.level} {selectedRank.title}
                      {selectedChapter ? ` · ${selectedChapter.title}` : ''}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {selectedRank.rewardSummary}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {selectedRewardItem && (
                    <span className="quiz-type-tag" style={{ fontSize: '0.74rem' }}>
                      <Crown size={12} /> {selectedRewardItem.name}
                    </span>
                  )}
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      color: selectedUnlocked ? 'var(--text-teal)' : '#fbbf24',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    {selectedUnlocked ? '✅ 已解鎖' : <><Lock size={13} /> 需 {selectedRank.minStars} ⭐</>}
                  </span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>
                {currentYear} 年 {currentMonth + 1} 月學習紀錄
              </span>
              <span className="quiz-type-tag" style={{ fontSize: '0.76rem' }}>
                <Snowflake size={13} /> 本月剩餘護盾：{remainingFreezes} / 2 次
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, textAlign: 'center', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              {['一', '二', '三', '四', '五', '六', '日'].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
              {monthCells.map((cell, idx) => {
                if (!cell) return <div key={`empty-${idx}`} />;
                const log = calendar.days[cell.dateKey];
                const heat = getHeatLevel(log);
                const isToday = cell.dateKey === todayKey;
                const isSelected = cell.dateKey === selectedDateKey;
                const bg = log?.frozen
                  ? 'rgba(56, 189, 248, 0.25)'
                  : heat === 3
                  ? '#14b8a6'
                  : heat === 2
                  ? 'rgba(45, 212, 191, 0.52)'
                  : heat === 1
                  ? 'rgba(45, 212, 191, 0.24)'
                  : 'var(--bg-inset)';

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onClick={() => setSelectedDateKey(cell.dateKey)}
                    style={{
                      padding: '8px 4px',
                      borderRadius: 10,
                      border: isSelected
                        ? '2px solid #fbbf24'
                        : isToday
                        ? '1.5px solid #2dd4bf'
                        : '1px solid var(--border-subtle)',
                      background: bg,
                      color: heat >= 2 ? '#0f172a' : 'var(--text-primary)',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    {log?.frozen ? '❄️' : cell.dayNum}
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 12, padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ fontSize: '0.84rem' }}>
                <div style={{ fontWeight: 800 }}>{selectedDateKey}</div>
                {selectedLog?.frozen ? (
                  <div style={{ color: '#38bdf8', marginTop: 3 }}>❄️ 已使用連續護盾保護此日不斷簽</div>
                ) : selectedLog && selectedLog.answered > 0 ? (
                  <div style={{ color: 'var(--text-muted)', marginTop: 3 }}>
                    作答 {selectedLog.answered} 題（新字 {selectedLog.newWords} · 複習 {selectedLog.reviews}）
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-muted)', marginTop: 3 }}>這天還沒有練習紀錄</div>
                )}
              </div>

              {canFreezeSelected && (
                <button
                  type="button"
                  className="icon-btn btn-teal-active"
                  onClick={() => {
                    const { nextState, ok } = applyStreakFreeze(calendar, selectedDateKey);
                    if (ok) onUpdateCalendar(nextState);
                  }}
                >
                  <Snowflake size={14} /> 使用護盾補簽
                </button>
              )}
            </div>
          </div>
        )}

        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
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
