import React from 'react';
import { Lock, Sparkles, Star, X } from 'lucide-react';
import {
  GameProgressState,
  ROOT_CHAPTERS,
  SHOP_ITEMS,
  STAR_RANKS,
  getCubeRank,
  getTotalStars,
} from './gameState';

interface StarProgressModalProps {
  progress: GameProgressState;
  maxStars: number;
  onClose: () => void;
  onGoRoots: () => void;
}

export const StarProgressModal: React.FC<StarProgressModalProps> = ({
  progress,
  maxStars,
  onClose,
  onGoRoots,
}) => {
  const totalStars = getTotalStars(progress);
  const { current, next } = getCubeRank(totalStars);
  const nextPct = next
    ? Math.min(
        100,
        Math.round(((totalStars - current.minStars) / (next.minStars - current.minStars)) * 100)
      )
    : 100;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Star size={20} fill="#fbbf24" color="#fbbf24" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>方塊星等養成 × 地圖解鎖</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="關閉">
            <X size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55, marginTop: 10 }}>
          ⭐ 星等代表你在「<strong>詞根闖關</strong>」累積的精通度：每關依答對率獲得 <strong>1～3 顆星</strong>（50%→1⭐、70%→2⭐、90%+→3⭐，目前共 {maxStars} 顆）。累積星等能讓方塊進化、開啟後續新區地圖並獲得限定非賣品造型！
        </p>

        {/* Current Evolution Banner */}
        <div className="shop-preview-box" style={{ alignItems: 'stretch', textAlign: 'left', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '2rem' }}>{current.badge}</span>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-teal)', fontWeight: 800 }}>
                  目前養成階段 · Lv.{current.level}
                </div>
                <div style={{ fontSize: '1.18rem', fontWeight: 800 }}>{current.title}</div>
              </div>
            </div>
            <span className="stat-badge streak">
              ⭐ {totalStars} / {maxStars}
            </span>
          </div>

          <div className="round-progress-track" style={{ margin: '12px 0 8px' }}>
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
        </div>

        {/* Evolution Milestones */}
        <div style={{ marginTop: 16 }}>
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

        {/* Map Chapters */}
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
            4 大冒險區域地圖解鎖狀態
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {ROOT_CHAPTERS.map((ch) => {
              const unlocked = totalStars >= ch.minStars;
              return (
                <div
                  key={ch.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--bg-inset)',
                    border: `1px solid ${unlocked ? 'var(--border-strong)' : 'var(--border-subtle)'}`,
                    opacity: unlocked ? 1 : 0.72,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                    <span>{ch.title}</span>
                    {!unlocked && <Lock size={14} color="var(--text-muted)" />}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 3 }}>
                    {unlocked ? ch.subtitle : `集滿 ${ch.minStars} ⭐ 解鎖`}
                  </div>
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
