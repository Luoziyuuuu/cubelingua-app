import React, { useMemo, useState } from 'react';
import { Check, Lock, RotateCcw, Shirt, ShoppingBag, Sparkles, X } from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import {
  AccessoryId,
  CubeLoadout,
  CubeSkinId,
  FaceGearId,
  GameProgressState,
  HeadphoneColorId,
  NeckGearId,
  SHOP_ITEMS,
  ShopItem,
  SnackGearId,
  getTotalStars,
} from './gameState';
import { playClickTick, playUnlockSparkle } from './gameSfx';

interface CubeShopModalProps {
  progress: GameProgressState;
  onUpdateProgress: (next: GameProgressState) => void;
  onClose: () => void;
}

const SLOTS: ShopItem['slot'][] = ['skin', 'headphone', 'accessory', 'face', 'neck', 'snack'];

function getSlotValue(loadout: CubeLoadout, slot: ShopItem['slot']): string {
  if (slot === 'skin') return loadout.skin;
  if (slot === 'headphone') return loadout.headphone;
  if (slot === 'face') return loadout.face ?? 'none';
  if (slot === 'neck') return loadout.neck ?? 'none';
  if (slot === 'snack') return loadout.snack ?? 'none';
  return loadout.accessory;
}

function setSlotValue(loadout: CubeLoadout, slot: ShopItem['slot'], value: ShopItem['value']): CubeLoadout {
  const next = { ...loadout };
  if (slot === 'skin') next.skin = value as CubeSkinId;
  else if (slot === 'headphone') next.headphone = value as HeadphoneColorId;
  else if (slot === 'face') next.face = value as FaceGearId;
  else if (slot === 'neck') next.neck = value as NeckGearId;
  else if (slot === 'snack') next.snack = value as SnackGearId;
  else next.accessory = value as AccessoryId;
  return next;
}

export const CubeShopModal: React.FC<CubeShopModalProps> = ({
  progress,
  onUpdateProgress,
  onClose,
}) => {
  const [draft, setDraft] = useState<CubeLoadout>(() => ({
    skin: progress.loadout.skin,
    headphone: progress.loadout.headphone,
    accessory: progress.loadout.accessory,
    face: progress.loadout.face ?? 'none',
    neck: progress.loadout.neck ?? 'none',
    snack: progress.loadout.snack ?? 'none',
  }));

  const totalStars = getTotalStars(progress);

  const isUnlocked = (item: ShopItem) =>
    item.starMilestone
      ? totalStars >= item.starMilestone || progress.unlockedIds.includes(item.id)
      : item.price === 0 || progress.unlockedIds.includes(item.id);

  // Any locked items currently worn in the try-on preview
  const pendingItems = useMemo(() => {
    const items: ShopItem[] = [];
    for (const slot of SLOTS) {
      const val = getSlotValue(draft, slot);
      const found = SHOP_ITEMS.find((i) => i.slot === slot && i.value === val);
      if (found && !isUnlocked(found)) {
        items.push(found);
      }
    }
    return items;
  }, [draft, progress.unlockedIds, totalStars]);

  const coinPendingItems = pendingItems.filter((i) => !i.starMilestone);
  const starPendingItems = pendingItems.filter((i) => Boolean(i.starMilestone));
  const pendingTotalCost = coinPendingItems.reduce((sum, i) => sum + i.price, 0);
  const canAffordAll = progress.coins >= pendingTotalCost;

  const handleSelectItem = (item: ShopItem) => {
    playClickTick();
    const unlocked = isUnlocked(item);
    const currentPreviewVal = getSlotValue(draft, item.slot);

    // If tapping a locked item that's already being previewed, revert that slot to equipped item
    if (!unlocked && currentPreviewVal === item.value) {
      const equippedVal = getSlotValue(progress.loadout, item.slot) as ShopItem['value'];
      setDraft((prev) => setSlotValue(prev, item.slot, equippedVal));
      return;
    }

    // Update live try-on preview immediately (NEVER deducts coins here)
    setDraft((prev) => setSlotValue(prev, item.slot, item.value));

    // If this item is already owned, also equip it on that slot right away
    if (unlocked) {
      onUpdateProgress({
        ...progress,
        loadout: setSlotValue(progress.loadout, item.slot, item.value),
      });
    }
  };

  const handleConfirmPurchase = () => {
    if (coinPendingItems.length === 0 || !canAffordAll) return;
    playUnlockSparkle();

    const newUnlocked = Array.from(
      new Set([...progress.unlockedIds, ...coinPendingItems.map((i) => i.id)])
    );

    const nextLoadout = { ...draft };
    // Keep equipped value for any star-locked item that can't be bought with coins
    for (const st of starPendingItems) {
      const equippedVal = getSlotValue(progress.loadout, st.slot) as ShopItem['value'];
      Object.assign(nextLoadout, setSlotValue(nextLoadout, st.slot, equippedVal));
    }

    onUpdateProgress({
      ...progress,
      coins: progress.coins - pendingTotalCost,
      unlockedIds: newUnlocked,
      loadout: nextLoadout,
    });
    setDraft(nextLoadout);
  };

  const handleResetTryOn = () => {
    playClickTick();
    setDraft({
      skin: progress.loadout.skin,
      headphone: progress.loadout.headphone,
      accessory: progress.loadout.accessory,
      face: progress.loadout.face ?? 'none',
      neck: progress.loadout.neck ?? 'none',
      snack: progress.loadout.snack ?? 'none',
    });
  };

  const sections: { title: string; slot: ShopItem['slot'] }[] = [
    { title: '🍰 方塊零食區（陪讀點心 · 可與全套造型疊搭）', slot: 'snack' },
    { title: '方塊外觀顏色', slot: 'skin' },
    { title: '耳罩款式配色', slot: 'headphone' },
    { title: '頭頂配件（可與眼鏡、頸飾疊穿）', slot: 'accessory' },
    { title: '眼鏡與臉部飾品（可與頭飾、頸飾疊穿）', slot: 'face' },
    { title: '頸部／胸前配件（可與頭飾、眼鏡疊穿）', slot: 'neck' },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card shop-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Pinned Top Stage: Title + Live Cube Preview + Try-On Checkout stays fixed while scrolling below */}
        <div className="shop-sticky-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <Shirt size={20} color="#fbbf24" />
              <h2 style={{ margin: 0, fontSize: '1.14rem' }}>方塊造型屋 · 自由試穿</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <span className="stat-badge streak">🪙 {progress.coins}</span>
              <button className="icon-btn" onClick={onClose} aria-label="關閉造型屋">
                <X size={16} />
              </button>
            </div>
          </div>

          <div
            className="shop-preview-box"
            style={{
              marginTop: 10,
              padding: '8px 14px',
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 14,
              flexWrap: 'wrap',
              textAlign: 'left',
            }}
          >
            <svg width={138} height={116} viewBox="-115 -118 245 205" style={{ flexShrink: 0 }}>
              <HeadphoneCube cx={-4} cy={12} size={94} happy loadout={draft} idleAnimate />
            </svg>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: 280, lineHeight: 1.5 }}>
              <div style={{ fontWeight: 800, color: 'var(--text-primary)', marginBottom: 2 }}>
                即時試穿預覽（已固定於頂部）
              </div>
              往下滑動可自由試穿任何造型與零食，確認滿意再一次結帳！
            </div>
          </div>

          {pendingItems.length > 0 && (
            <div className="shop-tryon-bar" style={{ marginTop: 10, padding: '10px 12px' }}>
              {coinPendingItems.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-gold)' }}>
                    ✨ 試穿中：{coinPendingItems.map((i) => `${i.name} (${i.price}🪙)`).join(' ＋ ')}
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    合計：{pendingTotalCost} 🪙
                  </div>
                </div>
              )}

              {starPendingItems.length > 0 && (
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#38bdf8' }}>
                  ⭐ 養成限定試穿：{starPendingItems.map((i) => `${i.name}（需集滿 ${i.starMilestone} ⭐，目前 ${totalStars} ⭐）`).join('、')}
                </div>
              )}

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {coinPendingItems.length > 0 && (
                  <button
                    type="button"
                    className="tab-btn active"
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      padding: '8px 12px',
                      background: canAffordAll ? '#eab308' : '#334155',
                      borderColor: canAffordAll ? '#facc15' : '#475569',
                      color: canAffordAll ? '#0f172a' : '#94a3b8',
                      fontWeight: 800,
                    }}
                    disabled={!canAffordAll}
                    onClick={handleConfirmPurchase}
                  >
                    <ShoppingBag size={15} />{' '}
                    {canAffordAll
                      ? `確認購買並穿戴（-${pendingTotalCost} 🪙）`
                      : `金幣不足（還差 ${pendingTotalCost - progress.coins} 🪙）`}
                  </button>
                )}
                <button
                  type="button"
                  className="icon-btn"
                  onClick={handleResetTryOn}
                >
                  <RotateCcw size={14} /> 取消試穿
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Shop Shelves */}
        <div className="shop-scroll-body">
          {sections.map((sec) => (
          <div key={sec.slot} style={{ marginTop: 18 }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
              {sec.title}
            </div>
            <div className="shop-grid">
              {SHOP_ITEMS.filter((i) => i.slot === sec.slot).map((item) => {
                const unlocked = isUnlocked(item);
                const equipped = getSlotValue(progress.loadout, item.slot) === item.value;
                const previewing =
                  !unlocked && getSlotValue(draft, item.slot) === item.value;
                const canAfford = progress.coins >= item.price;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`shop-item-btn ${previewing ? 'previewing' : equipped ? 'equipped' : ''}`}
                    onClick={() => handleSelectItem(item)}
                  >
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: item.swatch }}
                    />
                    <div style={{ textAlign: 'left', flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.name}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {previewing ? (
                          <span style={{ color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
                            <Sparkles size={12} /> {item.starMilestone ? `試穿中（需 ${item.starMilestone} ⭐）` : `試穿中（未買 · ${item.price} 🪙）`}
                          </span>
                        ) : equipped ? (
                          <span style={{ color: 'var(--text-teal)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Check size={12} /> 穿戴中
                          </span>
                        ) : unlocked ? (
                          '已擁有（點擊穿戴）'
                        ) : item.starMilestone ? (
                          <span style={{ color: '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Lock size={11} /> 需 {item.starMilestone} ⭐ 解鎖 · 點擊試穿
                          </span>
                        ) : (
                          <span style={{ color: canAfford ? '#fde047' : '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Lock size={11} /> {item.price} 金幣 · 點擊試穿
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
    </div>
  );
};
