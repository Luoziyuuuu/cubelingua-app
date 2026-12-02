import React from 'react';
import { Check, Lock, Sparkles, X } from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import {
  AccessoryId,
  CubeSkinId,
  GameProgressState,
  HeadphoneColorId,
  NeckGearId,
  SHOP_ITEMS,
  ShopItem,
} from './gameState';
import { playClickTick, playUnlockSparkle } from './gameSfx';

interface CubeShopModalProps {
  progress: GameProgressState;
  onUpdateProgress: (next: GameProgressState) => void;
  onClose: () => void;
}

export const CubeShopModal: React.FC<CubeShopModalProps> = ({
  progress,
  onUpdateProgress,
  onClose,
}) => {
  const isEquipped = (item: ShopItem) => {
    if (item.slot === 'skin') return progress.loadout.skin === item.value;
    if (item.slot === 'headphone') return progress.loadout.headphone === item.value;
    if (item.slot === 'neck') return (progress.loadout.neck ?? 'none') === item.value;
    return progress.loadout.accessory === item.value;
  };

  const applySlotValue = (item: ShopItem) => {
    const nextLoadout = { ...progress.loadout };
    if (item.slot === 'skin') nextLoadout.skin = item.value as CubeSkinId;
    if (item.slot === 'headphone') nextLoadout.headphone = item.value as HeadphoneColorId;
    if (item.slot === 'accessory') nextLoadout.accessory = item.value as AccessoryId;
    if (item.slot === 'neck') nextLoadout.neck = item.value as NeckGearId;
    return nextLoadout;
  };

  const handleSelectItem = (item: ShopItem) => {
    const unlocked = item.price === 0 || progress.unlockedIds.includes(item.id);
    if (!unlocked) {
      if (progress.coins < item.price) return;
      playUnlockSparkle();
      onUpdateProgress({
        ...progress,
        coins: progress.coins - item.price,
        unlockedIds: [...progress.unlockedIds, item.id],
        loadout: applySlotValue(item),
      });
      return;
    }

    playClickTick();
    onUpdateProgress({
      ...progress,
      loadout: applySlotValue(item),
    });
  };

  const sections: { title: string; slot: ShopItem['slot'] }[] = [
    { title: '方塊外觀顏色', slot: 'skin' },
    { title: '耳罩款式配色', slot: 'headphone' },
    { title: '頭頂／臉部配件（可與頸胸配件疊穿）', slot: 'accessory' },
    { title: '頸部／胸前配件（可與頭臉配件疊穿）', slot: 'neck' },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color="#fbbf24" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>方塊造型屋</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="stat-badge streak">🪙 {progress.coins} 金幣</span>
            <button className="icon-btn" onClick={onClose} aria-label="關閉造型屋">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Live Avatar Preview */}
        <div className="shop-preview-box">
          <svg width={150} height={150} viewBox="-110 -120 220 220">
            <HeadphoneCube cx={0} cy={10} size={118} happy loadout={progress.loadout} />
          </svg>
          <div style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
            答題累積方塊金幣，解鎖你專屬的耳機小方塊！
          </div>
        </div>

        {/* Shop Categories */}
        {sections.map((sec) => (
          <div key={sec.slot} style={{ marginTop: 16 }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#cbd5e1', marginBottom: 8 }}>
              {sec.title}
            </div>
            <div className="shop-grid">
              {SHOP_ITEMS.filter((i) => i.slot === sec.slot).map((item) => {
                const unlocked = item.price === 0 || progress.unlockedIds.includes(item.id);
                const equipped = isEquipped(item);
                const canAfford = progress.coins >= item.price;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`shop-item-btn ${equipped ? 'equipped' : ''}`}
                    disabled={!unlocked && !canAfford}
                    onClick={() => handleSelectItem(item)}
                  >
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: item.swatch }}
                    />
                    <div style={{ textAlign: 'left', flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                        {equipped ? (
                          <span style={{ color: '#2dd4bf', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Check size={12} /> 穿戴中
                          </span>
                        ) : unlocked ? (
                          '已解鎖（點擊穿戴）'
                        ) : (
                          <span style={{ color: canAfford ? '#fbbf24' : '#64748b', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Lock size={11} /> {item.price} 金幣
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
