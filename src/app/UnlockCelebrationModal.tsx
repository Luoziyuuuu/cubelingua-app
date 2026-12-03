import React from 'react';
import { Sparkles, Star, X } from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import {
  CubeLoadout,
  RootChapter,
  SHOP_ITEMS,
  StarRankInfo,
} from './gameState';

export interface UnlockCelebrationPayload {
  newTotalStars: number;
  unlockedRank?: StarRankInfo;
  unlockedChapter?: RootChapter;
  loadout: CubeLoadout;
}

interface UnlockCelebrationModalProps {
  payload: UnlockCelebrationPayload;
  onClose: () => void;
  onOpenShop: () => void;
}

export const UnlockCelebrationModal: React.FC<UnlockCelebrationModalProps> = ({
  payload,
  onClose,
  onOpenShop,
}) => {
  const { newTotalStars, unlockedRank, unlockedChapter, loadout } = payload;
  const rewardItem = unlockedRank?.rewardItemId
    ? SHOP_ITEMS.find((i) => i.id === unlockedRank.rewardItemId)
    : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card unlock-celebration-card"
        style={{ maxWidth: 460, textAlign: 'center', position: 'relative', overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="icon-btn"
          style={{ position: 'absolute', top: 14, right: 14 }}
          onClick={onClose}
          aria-label="關閉"
        >
          <X size={16} />
        </button>

        {/* Animated Confetti Sparkles */}
        <div className="confetti-burst" aria-hidden="true">
          {['#fbbf24', '#2dd4bf', '#38bdf8', '#f472b6', '#a78bfa', '#4ade80'].map(
            (color, idx) => (
              <span
                key={idx}
                className="confetti-dot"
                style={{
                  backgroundColor: color,
                  left: `${12 + idx * 15}%`,
                  animationDelay: `${idx * 0.12}s`,
                }}
              />
            )
          )}
        </div>

        <div className="quiz-type-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={14} /> 累積滿 {newTotalStars} ⭐ 突破解鎖！
        </div>

        <div style={{ margin: '10px 0' }}>
          <svg width={150} height={140} viewBox="-100 -115 200 205">
            <HeadphoneCube
              cx={0}
              cy={12}
              size={108}
              happy
              loadout={loadout}
              idleAnimate
            />
          </svg>
        </div>

        {unlockedRank && (
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-teal)', fontWeight: 800 }}>
              方塊成功進化！
            </div>
            <h2 style={{ margin: '4px 0', fontSize: '1.45rem' }}>
              {unlockedRank.badge} Lv.{unlockedRank.level} {unlockedRank.title}
            </h2>
          </div>
        )}

        {unlockedChapter && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 12,
              background: 'var(--bg-inset)',
              border: '1.5px solid #2dd4bf',
              marginBottom: 10,
              fontSize: '0.9rem',
              fontWeight: 700,
            }}
          >
            🗺️ 已開放新區域：{unlockedChapter.title}
          </div>
        )}

        {rewardItem && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 12,
              background: 'rgba(251, 191, 36, 0.14)',
              border: '1.5px solid rgba(251, 191, 36, 0.6)',
              marginBottom: 12,
              fontSize: '0.9rem',
              fontWeight: 800,
              color: 'var(--text-gold)',
            }}
          >
            🎁 獲得限定非賣品外觀：{rewardItem.name}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 14 }}>
          {rewardItem && (
            <button
              type="button"
              className="icon-btn btn-amber-glow"
              onClick={() => {
                onClose();
                onOpenShop();
              }}
            >
              馬上去造型屋試穿
            </button>
          )}
          <button type="button" className="tab-btn active" onClick={onClose}>
            <Star size={15} fill="#ffffff" /> 太棒了，繼續！
          </button>
        </div>
      </div>
    </div>
  );
};
