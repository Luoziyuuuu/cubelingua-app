export type CubeSkinId = 'coral' | 'sky' | 'grape' | 'mint' | 'gold';
export type HeadphoneColorId = 'mint' | 'amber' | 'sakura' | 'cyber';
export type AccessoryId = 'none' | 'shades' | 'crown' | 'sprout' | 'cat-ears' | 'halo';
export type NeckGearId = 'none' | 'bowtie' | 'scarf' | 'star-badge';

export interface CubeLoadout {
  skin: CubeSkinId;
  headphone: HeadphoneColorId;
  accessory: AccessoryId;
  neck?: NeckGearId;
}

export interface ShopItem {
  id: string;
  slot: 'skin' | 'headphone' | 'accessory' | 'neck';
  value: CubeSkinId | HeadphoneColorId | AccessoryId | NeckGearId;
  name: string;
  price: number;
  swatch: string;
}

export interface StageRecord {
  stars: number; // 0..3
  bestAccuracy: number; // 0..100
  clears: number;
}

export interface GameProgressState {
  coins: number;
  unlockedIds: string[];
  loadout: CubeLoadout;
  stageRecords: Record<string, StageRecord>;
  dailyStreak: number;
  lastPlayedDate: string | null; // YYYY-MM-DD
  todayAnswered: number;
}

export const SHOP_ITEMS: ShopItem[] = [
  // Skins
  { id: 'skin:coral', slot: 'skin', value: 'coral', name: '經典珊瑚橘', price: 0, swatch: '#ff6b4a' },
  { id: 'skin:sky', slot: 'skin', value: 'sky', name: '晴空藍方塊', price: 30, swatch: '#38bdf8' },
  { id: 'skin:mint', slot: 'skin', value: 'mint', name: '蘇打薄荷方塊', price: 45, swatch: '#34d399' },
  { id: 'skin:grape', slot: 'skin', value: 'grape', name: '電音葡萄紫', price: 60, swatch: '#a78bfa' },
  { id: 'skin:gold', slot: 'skin', value: 'gold', name: '傳說黃金方塊', price: 100, swatch: '#fbbf24' },

  // Headphones
  { id: 'hp:mint', slot: 'headphone', value: 'mint', name: '薄荷綠耳罩', price: 0, swatch: '#2dd4bf' },
  { id: 'hp:sakura', slot: 'headphone', value: 'sakura', name: '櫻花粉耳罩', price: 35, swatch: '#fb7185' },
  { id: 'hp:amber', slot: 'headphone', value: 'amber', name: '琥珀金耳罩', price: 50, swatch: '#fbbf24' },
  { id: 'hp:cyber', slot: 'headphone', value: 'cyber', name: '賽博霓虹紫', price: 70, swatch: '#c084fc' },

  // Head & Face Accessories
  { id: 'acc:none', slot: 'accessory', value: 'none', name: '無頭臉配件', price: 0, swatch: '#475569' },
  { id: 'acc:sprout', slot: 'accessory', value: 'sprout', name: '頭頂小嫩芽', price: 25, swatch: '#4ade80' },
  { id: 'acc:cat-ears', slot: 'accessory', value: 'cat-ears', name: '萌萌貓耳朵', price: 40, swatch: '#f472b6' },
  { id: 'acc:shades', slot: 'accessory', value: 'shades', name: '酷炫墨鏡', price: 55, swatch: '#0f172a' },
  { id: 'acc:halo', slot: 'accessory', value: 'halo', name: '靈感小光環', price: 75, swatch: '#fde047' },
  { id: 'acc:crown', slot: 'accessory', value: 'crown', name: '學霸小皇冠', price: 90, swatch: '#facc15' },

  // Neck & Chest Gear (can stack with head/face accessory!)
  { id: 'neck:none', slot: 'neck', value: 'none', name: '無頸胸配件', price: 0, swatch: '#475569' },
  { id: 'neck:bowtie', slot: 'neck', value: 'bowtie', name: '紳士紅領結', price: 35, swatch: '#ef4444' },
  { id: 'neck:scarf', slot: 'neck', value: 'scarf', name: '暖暖學院圍巾', price: 50, swatch: '#f97316' },
  { id: 'neck:star-badge', slot: 'neck', value: 'star-badge', name: '閃耀榮譽星章', price: 65, swatch: '#38bdf8' },
];

const GAME_STORAGE_KEY = 'cubelingua_game_progress_v1';

const DEFAULT_STATE: GameProgressState = {
  coins: 30, // starter coins so players can try the shop early!
  unlockedIds: ['skin:coral', 'hp:mint', 'acc:none', 'neck:none'],
  loadout: {
    skin: 'coral',
    headphone: 'mint',
    accessory: 'none',
    neck: 'none',
  },
  stageRecords: {},
  dailyStreak: 0,
  lastPlayedDate: null,
  todayAnswered: 0,
};

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadGameProgress(): GameProgressState {
  try {
    const raw = localStorage.getItem(GAME_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    const today = getTodayKey();
    const sameDay = parsed.lastPlayedDate === today;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      loadout: { ...DEFAULT_STATE.loadout, ...(parsed.loadout ?? {}) },
      unlockedIds: Array.from(
        new Set([...DEFAULT_STATE.unlockedIds, ...(parsed.unlockedIds ?? [])])
      ),
      todayAnswered: sameDay ? parsed.todayAnswered ?? 0 : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveGameProgress(state: GameProgressState): void {
  try {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function recordAnsweredQuestion(
  state: GameProgressState,
  coinsEarned: number
): GameProgressState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  let nextStreak = state.dailyStreak;
  if (state.lastPlayedDate !== today) {
    nextStreak = state.lastPlayedDate === yesterday ? state.dailyStreak + 1 : 1;
  }

  const next: GameProgressState = {
    ...state,
    coins: state.coins + coinsEarned,
    dailyStreak: Math.max(1, nextStreak),
    lastPlayedDate: today,
    todayAnswered: (state.lastPlayedDate === today ? state.todayAnswered : 0) + 1,
  };
  saveGameProgress(next);
  return next;
}

export function recordStageClear(
  state: GameProgressState,
  stageId: string,
  accuracy: number,
  bonusCoins: number
): { nextState: GameProgressState; stars: number } {
  const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : accuracy >= 50 ? 1 : 0;
  const prev = state.stageRecords[stageId];
  const nextRecord: StageRecord = {
    stars: Math.max(prev?.stars ?? 0, stars),
    bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, accuracy),
    clears: (prev?.clears ?? 0) + (stars > 0 ? 1 : 0),
  };

  const nextState: GameProgressState = {
    ...state,
    coins: state.coins + bonusCoins,
    stageRecords: {
      ...state.stageRecords,
      [stageId]: nextRecord,
    },
  };
  saveGameProgress(nextState);
  return { nextState, stars };
}
