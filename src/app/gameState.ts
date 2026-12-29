export type CubeSkinId =
  | 'coral'
  | 'sky'
  | 'grape'
  | 'mint'
  | 'gold'
  | 'sakura'
  | 'midnight'
  | 'galaxy';
export type HeadphoneColorId = 'mint' | 'amber' | 'sakura' | 'cyber' | 'crimson' | 'ocean';
export type AccessoryId =
  | 'none'
  | 'sprout'
  | 'cat-ears'
  | 'bunny-ears'
  | 'beret'
  | 'wizard-hat'
  | 'grad-cap'
  | 'halo'
  | 'crown';
export type FaceGearId =
  | 'none'
  | 'blush-stars'
  | 'round-glasses'
  | 'shades'
  | 'star-glasses'
  | 'monocle';
export type NeckGearId =
  | 'none'
  | 'bowtie'
  | 'scarf'
  | 'flower-pin'
  | 'star-badge'
  | 'medal'
  | 'cape'
  | 'star-wings';

export type SnackGearId =
  | 'none'
  | 'boba'
  | 'donut'
  | 'croissant'
  | 'matcha'
  | 'cake'
  | 'icecream';

export const WORDS_PER_STAR = 25;

export interface CubeLoadout {
  skin: CubeSkinId;
  headphone: HeadphoneColorId;
  accessory: AccessoryId;
  face?: FaceGearId;
  neck?: NeckGearId;
  snack?: SnackGearId;
}

export interface ShopItem {
  id: string;
  slot: 'skin' | 'headphone' | 'accessory' | 'face' | 'neck' | 'snack';
  value: CubeSkinId | HeadphoneColorId | AccessoryId | FaceGearId | NeckGearId | SnackGearId;
  name: string;
  price: number;
  swatch: string;
  starMilestone?: number;
}

export interface StarRankInfo {
  level: number;
  title: string;
  badge: string;
  minStars: number;
  rewardSummary: string;
  rewardItemId?: string;
}

export interface RootChapter {
  id: string;
  title: string;
  subtitle: string;
  minStars: number;
  startIdx: number; // inclusive 0-based
  endIdx: number; // inclusive 0-based
}

export const ROOT_CHAPTERS: RootChapter[] = [
  {
    id: 'ch1',
    title: '第 1 區 · 新手啟程谷',
    subtitle: '位移、方向與基礎前綴（第 1–8 關）',
    minStars: 0,
    startIdx: 0,
    endIdx: 7,
  },
  {
    id: 'ch2',
    title: '第 2 區 · 構造與力量工坊',
    subtitle: '擠壓、建造、視覺與語音（第 9–16 關）',
    minStars: 8,
    startIdx: 8,
    endIdx: 15,
  },
  {
    id: 'ch3',
    title: '第 3 區 · 思維與傳遞迷宮',
    subtitle: '書寫、承載、移動與變化（第 17–24 關）',
    minStars: 22,
    startIdx: 16,
    endIdx: 23,
  },
  {
    id: 'ch4',
    title: '第 4 區 · 大師科學與學術殿堂',
    subtitle: '生命、天文、光影邏輯與多益雅思核心（第 25–46 關）',
    minStars: 45,
    startIdx: 24,
    endIdx: 45,
  },
];

export const STAR_RANKS: StarRankInfo[] = [
  {
    level: 1,
    title: '萌芽小方塊',
    badge: '🌱',
    minStars: 0,
    rewardSummary: '開啟「第 1 區 · 新手啟程谷」（第 1–8 關）',
  },
  {
    level: 2,
    title: '詞根探索者',
    badge: '🧭',
    minStars: 8,
    rewardSummary: '解鎖「第 2 區 · 構造與力量工坊」（第 9–16 關）',
  },
  {
    level: 3,
    title: '語意學士',
    badge: '🎓',
    minStars: 22,
    rewardSummary: '解鎖第 3 區 ＋ 免費領取「學士榮譽方帽 🎓」',
    rewardItemId: 'acc:grad-cap',
  },
  {
    level: 4,
    title: '銀河造字師',
    badge: '🌌',
    minStars: 45,
    rewardSummary: '解鎖第 4 區 ＋ 免費領取「星耀銀河皮膚 🌌」',
    rewardItemId: 'skin:galaxy',
  },
  {
    level: 5,
    title: '詞根大宗師',
    badge: '👑',
    minStars: 80,
    rewardSummary: '傳說階級 ＋ 免費領取「極光星耀羽翼 ✨」',
    rewardItemId: 'neck:star-wings',
  },
];

export function getTotalStars(state: GameProgressState): number {
  const legacyStageStars = Object.values(state.stageRecords).reduce(
    (sum, rec) => sum + (rec.stars ?? 0),
    0
  );
  return Math.max(state.cumulativeStars ?? 0, legacyStageStars);
}

export function getCubeRank(totalStars: number): {
  current: StarRankInfo;
  next: StarRankInfo | null;
} {
  let current = STAR_RANKS[0];
  for (const rank of STAR_RANKS) {
    if (totalStars >= rank.minStars) current = rank;
  }
  const idx = STAR_RANKS.indexOf(current);
  return {
    current,
    next: idx + 1 < STAR_RANKS.length ? STAR_RANKS[idx + 1] : null,
  };
}

export interface StageRecord {
  stars: number; // 0..3
  bestAccuracy: number; // 0..100
  clears: number;
}

export interface GameProgressState {
  schemaVersion?: number;
  coins: number;
  cumulativeStars?: number;
  wordStarCarry?: number;
  unlockedIds: string[];
  loadout: CubeLoadout;
  stageRecords: Record<string, StageRecord>;
  dailyStreak: number;
  lastPlayedDate: string | null; // YYYY-MM-DD
  todayAnswered: number;
  dailyBonusClaimedDate?: string | null;
  diagnosticLevel?: 1 | 2 | 3 | 4 | 5;
  diagnosticEstVocab?: number;
}

export const SHOP_ITEMS: ShopItem[] = [
  // Skins
  { id: 'skin:coral', slot: 'skin', value: 'coral', name: '經典珊瑚橘', price: 0, swatch: '#ff6b4a' },
  { id: 'skin:sky', slot: 'skin', value: 'sky', name: '晴空藍方塊', price: 30, swatch: '#38bdf8' },
  { id: 'skin:mint', slot: 'skin', value: 'mint', name: '蘇打薄荷方塊', price: 45, swatch: '#34d399' },
  { id: 'skin:sakura', slot: 'skin', value: 'sakura', name: '櫻花草莓牛奶', price: 50, swatch: '#f472b6' },
  { id: 'skin:grape', slot: 'skin', value: 'grape', name: '電音葡萄紫', price: 60, swatch: '#a78bfa' },
  { id: 'skin:midnight', slot: 'skin', value: 'midnight', name: '極夜星空藍', price: 80, swatch: '#312e81' },
  { id: 'skin:gold', slot: 'skin', value: 'gold', name: '傳說黃金方塊', price: 100, swatch: '#fbbf24' },
  { id: 'skin:galaxy', slot: 'skin', value: 'galaxy', name: '星耀銀河限定', price: 0, swatch: '#6366f1', starMilestone: 45 },

  // Headphones
  { id: 'hp:mint', slot: 'headphone', value: 'mint', name: '薄荷綠耳罩', price: 0, swatch: '#2dd4bf' },
  { id: 'hp:sakura', slot: 'headphone', value: 'sakura', name: '櫻花粉耳罩', price: 35, swatch: '#fb7185' },
  { id: 'hp:ocean', slot: 'headphone', value: 'ocean', name: '深海寶藍耳罩', price: 45, swatch: '#3b82f6' },
  { id: 'hp:amber', slot: 'headphone', value: 'amber', name: '琥珀金耳罩', price: 50, swatch: '#fbbf24' },
  { id: 'hp:crimson', slot: 'headphone', value: 'crimson', name: '烈焰電競紅', price: 65, swatch: '#ef4444' },
  { id: 'hp:cyber', slot: 'headphone', value: 'cyber', name: '賽博霓虹紫', price: 70, swatch: '#c084fc' },

  // Headwear Accessories
  { id: 'acc:none', slot: 'accessory', value: 'none', name: '無頭飾', price: 0, swatch: '#475569' },
  { id: 'acc:sprout', slot: 'accessory', value: 'sprout', name: '頭頂小嫩芽', price: 25, swatch: '#4ade80' },
  { id: 'acc:cat-ears', slot: 'accessory', value: 'cat-ears', name: '萌萌貓耳朵', price: 40, swatch: '#f472b6' },
  { id: 'acc:bunny-ears', slot: 'accessory', value: 'bunny-ears', name: '甜心長兔耳', price: 45, swatch: '#fda4af' },
  { id: 'acc:beret', slot: 'accessory', value: 'beret', name: '法式文青貝雷帽', price: 55, swatch: '#be123c' },
  { id: 'acc:wizard-hat', slot: 'accessory', value: 'wizard-hat', name: '魔法師星尖帽', price: 70, swatch: '#6366f1' },
  { id: 'acc:halo', slot: 'accessory', value: 'halo', name: '靈感小光環', price: 75, swatch: '#fde047' },
  { id: 'acc:crown', slot: 'accessory', value: 'crown', name: '學霸小皇冠', price: 90, swatch: '#facc15' },
  { id: 'acc:grad-cap', slot: 'accessory', value: 'grad-cap', name: '學士榮譽方帽', price: 0, swatch: '#1e293b', starMilestone: 22 },

  // Face & Glasses Gear
  { id: 'face:none', slot: 'face', value: 'none', name: '無眼鏡/臉飾', price: 0, swatch: '#475569' },
  { id: 'face:blush-stars', slot: 'face', value: 'blush-stars', name: '元氣星星貼紙', price: 30, swatch: '#fde047' },
  { id: 'face:round-glasses', slot: 'face', value: 'round-glasses', name: '學院圓眼鏡', price: 45, swatch: '#cbd5e1' },
  { id: 'face:shades', slot: 'face', value: 'shades', name: '酷炫黑墨鏡', price: 55, swatch: '#0f172a' },
  { id: 'face:star-glasses', slot: 'face', value: 'star-glasses', name: '派對星星鏡', price: 70, swatch: '#ec4899' },
  { id: 'face:monocle', slot: 'face', value: 'monocle', name: '紳士金單片鏡', price: 80, swatch: '#eab308' },

  // Neck & Chest Gear
  { id: 'neck:none', slot: 'neck', value: 'none', name: '無頸胸配件', price: 0, swatch: '#475569' },
  { id: 'neck:bowtie', slot: 'neck', value: 'bowtie', name: '紳士紅領結', price: 35, swatch: '#ef4444' },
  { id: 'neck:scarf', slot: 'neck', value: 'scarf', name: '暖暖學院圍巾', price: 50, swatch: '#f97316' },
  { id: 'neck:flower-pin', slot: 'neck', value: 'flower-pin', name: '向日葵胸針', price: 55, swatch: '#facc15' },
  { id: 'neck:star-badge', slot: 'neck', value: 'star-badge', name: '閃耀榮譽星章', price: 65, swatch: '#38bdf8' },
  { id: 'neck:medal', slot: 'neck', value: 'medal', name: '詞根大師金牌', price: 85, swatch: '#fbbf24' },
  { id: 'neck:cape', slot: 'neck', value: 'cape', name: '小小英雄披風', price: 95, swatch: '#dc2626' },
  { id: 'neck:star-wings', slot: 'neck', value: 'star-wings', name: '極光星耀羽翼', price: 0, swatch: '#38bdf8', starMilestone: 80 },

  // Study Snacks (Sidekick treats!)
  { id: 'snack:none', slot: 'snack', value: 'none', name: '無點心', price: 0, swatch: '#475569' },
  { id: 'snack:boba', slot: 'snack', value: 'boba', name: '黑糖珍珠奶茶', price: 25, swatch: '#d97706' },
  { id: 'snack:donut', slot: 'snack', value: 'donut', name: '草莓糖霜甜甜圈', price: 30, swatch: '#f472b6' },
  { id: 'snack:croissant', slot: 'snack', value: 'croissant', name: '金黃香烤可頌', price: 35, swatch: '#f59e0b' },
  { id: 'snack:matcha', slot: 'snack', value: 'matcha', name: '日式抹茶拿鐵', price: 40, swatch: '#22c55e' },
  { id: 'snack:cake', slot: 'snack', value: 'cake', name: '鮮奶油草莓蛋糕', price: 50, swatch: '#fb7185' },
  { id: 'snack:icecream', slot: 'snack', value: 'icecream', name: '晴空雙球冰淇淋', price: 60, swatch: '#38bdf8' },
];

const GAME_STORAGE_KEY = 'cubelingua_game_progress_v1';

const DEFAULT_STATE: GameProgressState = {
  coins: 30, // starter coins so players can try the shop early!
  cumulativeStars: 0,
  wordStarCarry: 0,
  unlockedIds: ['skin:coral', 'hp:mint', 'acc:none', 'face:none', 'neck:none', 'snack:none'],
  loadout: {
    skin: 'coral',
    headphone: 'mint',
    accessory: 'none',
    face: 'none',
    neck: 'none',
    snack: 'none',
  },
  stageRecords: {},
  dailyStreak: 0,
  lastPlayedDate: null,
  todayAnswered: 0,
  dailyBonusClaimedDate: null,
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

function syncStarUnlocks(state: GameProgressState): GameProgressState {
  const totalStars = getTotalStars(state);
  const earnedIds = STAR_RANKS.filter(
    (r) => r.rewardItemId && totalStars >= r.minStars
  ).map((r) => r.rewardItemId!);
  if (earnedIds.length === 0) return state;
  return {
    ...state,
    unlockedIds: Array.from(new Set([...state.unlockedIds, ...earnedIds])),
  };
}

export function loadGameProgress(): GameProgressState {
  try {
    const raw = localStorage.getItem(GAME_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    const today = getTodayKey();
    const sameDay = parsed.lastPlayedDate === today;
    const migratedUnlocked = [...DEFAULT_STATE.unlockedIds, ...(parsed.unlockedIds ?? [])].map(
      (id) => (id === 'acc:shades' ? 'face:shades' : id)
    );
    const mergedLoadout = {
      ...DEFAULT_STATE.loadout,
      ...(parsed.loadout ?? {}),
    } as CubeLoadout;
    if ((mergedLoadout.accessory as string) === 'shades') {
      mergedLoadout.accessory = 'none';
      mergedLoadout.face = 'shades';
    }
    return syncStarUnlocks({
      ...DEFAULT_STATE,
      ...parsed,
      schemaVersion: 2,
      loadout: mergedLoadout,
      unlockedIds: Array.from(new Set(migratedUnlocked)),
      todayAnswered: sameDay ? parsed.todayAnswered ?? 0 : 0,
    });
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
  coinsEarned: number,
  correctWordsEarned = 0
): GameProgressState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  let nextStreak = state.dailyStreak;
  if (state.lastPlayedDate !== today) {
    nextStreak = state.lastPlayedDate === yesterday ? state.dailyStreak + 1 : 1;
  }

  const prevCarry = state.wordStarCarry ?? 0;
  const totalCarry = prevCarry + correctWordsEarned;
  const bonusStars = Math.floor(totalCarry / WORDS_PER_STAR);
  const nextCarry = totalCarry % WORDS_PER_STAR;

  const next = syncStarUnlocks({
    ...state,
    coins: state.coins + coinsEarned,
    cumulativeStars: getTotalStars(state) + bonusStars,
    wordStarCarry: nextCarry,
    dailyStreak: Math.max(1, nextStreak),
    lastPlayedDate: today,
    todayAnswered: (state.lastPlayedDate === today ? state.todayAnswered : 0) + 1,
  });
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

  const nextState = syncStarUnlocks({
    ...state,
    coins: state.coins + bonusCoins,
    cumulativeStars: getTotalStars(state) + stars,
    stageRecords: {
      ...state.stageRecords,
      [stageId]: nextRecord,
    },
  });
  saveGameProgress(nextState);
  return { nextState, stars };
}

export function claimDailyBonus(
  state: GameProgressState,
  bonusCoins = 10
): GameProgressState {
  const today = getTodayKey();
  if (state.dailyBonusClaimedDate === today) return state;
  const next: GameProgressState = {
    ...state,
    coins: state.coins + bonusCoins,
    dailyBonusClaimedDate: today,
  };
  saveGameProgress(next);
  return next;
}
