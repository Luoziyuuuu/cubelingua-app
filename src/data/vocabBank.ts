import { RootAnimationKind, WordMorphemePart } from './types';

export type VocabCategoryId = 'roots' | 'daily' | 'business' | 'travel' | 'tech' | 'ielts';

export type VocabLevel = 'basic' | 'toeic' | 'ielts';

export const VOCAB_LEVEL_META: Record<
  VocabLevel,
  { label: string; emoji: string; color: string; bg: string; border: string }
> = {
  basic: {
    label: '基礎日常',
    emoji: '🌱',
    color: '#4ade80',
    bg: 'rgba(74, 222, 128, 0.14)',
    border: 'rgba(74, 222, 128, 0.38)',
  },
  toeic: {
    label: '多益職場',
    emoji: '💼',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.38)',
  },
  ielts: {
    label: '雅思高階',
    emoji: '🎓',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.16)',
    border: 'rgba(192, 132, 252, 0.42)',
  },
};

export interface VocabPackMeta {
  id: VocabCategoryId;
  title: string;
  subtitle: string;
  badgeColor: string;
  countHint: number;
}

export interface VocabEntry {
  id: string;
  category: VocabCategoryId;
  level: VocabLevel;
  word: string;
  partOfSpeech: string;
  meaningZh: string;
  exampleEn: string;
  exampleZh: string;
  rootTag?: string;
  parts?: WordMorphemePart[];
  animation?: RootAnimationKind;
}

/** Compact tuple stored in src/data/packs/*.json */
type RawVocabTuple = [
  word: string,
  pos: string,
  zh: string,
  exampleEn: string,
  exampleZh: string,
  rootTag?: string,
  partsStr?: string
];

export const VOCAB_PACKS: VocabPackMeta[] = [
  {
    id: 'roots',
    title: '詞根字首精選',
    subtitle: '高頻詞根家族字，拆解記憶秒懂字義',
    badgeColor: '#2dd4bf',
    countHint: 221,
  },
  {
    id: 'daily',
    title: '日常生活英語',
    subtitle: '居家、飲食、情緒、動作與日常溝通高頻字',
    badgeColor: '#fbbf24',
    countHint: 298,
  },
  {
    id: 'business',
    title: '商務職場多益',
    subtitle: 'TOEIC 會議簡報、合約財務、物流與職場實戰',
    badgeColor: '#38bdf8',
    countHint: 311,
  },
  {
    id: 'travel',
    title: '旅遊交通實戰',
    subtitle: '機場飯店、點餐問路、觀光與緊急求助',
    badgeColor: '#fb7185',
    countHint: 196,
  },
  {
    id: 'tech',
    title: '科技數位趨勢',
    subtitle: '軟體網路、AI 數據、影音創作與永續議題',
    badgeColor: '#a78bfa',
    countHint: 209,
  },
  {
    id: 'ielts',
    title: '雅思學術高頻',
    subtitle: 'IELTS 環境永續、醫療政策、邏輯推演與學術寫作',
    badgeColor: '#34d399',
    countHint: 114,
  },
];

function inferLevel(category: VocabCategoryId, word: string, rootTag?: string): VocabLevel {
  if (category === 'ielts') return 'ielts';
  if (category === 'business') return 'toeic';

  const w = word.toLowerCase();
  const r = (rootTag ?? '').toLowerCase();

  if (
    r.includes('bio') ||
    r.includes('chron') ||
    r.includes('astr') ||
    r.includes('meter') ||
    r.includes('log') ||
    r.includes('loqu') ||
    r.includes('equ') ||
    r.includes('par') ||
    r.includes('flu') ||
    r.includes('cred') ||
    r.includes('fid') ||
    /^(algorithm|authentication|autonomous|biodiversity|carbon|cryptography|ecosystem|emissions|encryption|ethical|infrastructure|latency|quantum|renewable|scalability|semantic|sustainability|telemetry|vulnerability|anomaly|deduce|contradict|hypothesis|synthesis)/.test(
      w
    )
  ) {
    return 'ielts';
  }

  if (
    category === 'tech' ||
    /^(itinerary|reservation|boarding|customs|currency|insurance|accommodation|conference|exhibition|brochure|receipt|exchange|schedule|facility|baggage|transfer|shuttle|commute|voucher)/.test(
      w
    ) ||
    r.includes('contract') ||
    r.includes('sect') ||
    r.includes('struct') ||
    r.includes('trans')
  ) {
    return 'toeic';
  }

  return 'basic';
}

function inferAnimation(partsStr?: string, rootTag?: string): RootAnimationKind {
  const key = `${partsStr ?? ''} ${rootTag ?? ''}`.toLowerCase();
  if (key.includes('mit:') || key.includes('mis:') || key.includes('miss') || key.includes('ject')) return 'mit-send';
  if (key.includes('dict') || key.includes('aud') || key.includes('log') || key.includes('loqu')) return 'dict-speak';
  if (key.includes('pend') || key.includes('pens') || key.includes('flu') || key.includes('flux')) return 'pend-hang';
  if (key.includes('spec') || key.includes('vis') || key.includes('vid') || key.includes('cred') || key.includes('fid')) return 'spect-look';
  if (key.includes('tract')) return 'tract-pull';
  if (key.includes('press')) return 'press-squeeze';
  if (key.includes('struct')) return 'struct-stack';
  if (key.includes('rupt')) return 'rupt-break';
  if (key.includes('port')) return 'trans-across';
  if (key.includes('ex:') || key.includes('e:')) return 'ex-out';
  if (key.includes('sub:') || key.includes('sup:') || key.includes('under:')) return 'sub-under';
  if (key.includes('trans:') || key.includes('over:')) return 'trans-across';
  if (key.includes('in:') && key.includes('vert')) return 'invert-flip';
  if (key.includes('re:')) return 'revert-back';
  if (key.includes('di:') || key.includes('dis:') || key.includes('se:')) return 'divert-branch';
  if (key.includes('pre:') || key.includes('pro:') || key.includes('cede')) return 'precede-walk';
  if (key.includes('equ') || key.includes('par')) return 'root-spin';
  return 'root-spin';
}

function parseParts(partsStr?: string): WordMorphemePart[] | undefined {
  if (!partsStr) return undefined;
  return partsStr.split('|').map((chunk, idx) => {
    const [text, meaning] = chunk.split(':');
    return {
      text: text ?? chunk,
      meaning: meaning ?? '',
      highlight: idx === 0,
    };
  });
}

function hydratePack(category: VocabCategoryId, rows: RawVocabTuple[]): VocabEntry[] {
  return rows.map((row, idx) => {
    const [word, pos, zh, exampleEn, exampleZh, rootTag, partsStr] = row;
    const slug = word.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return {
      id: `${category}-${slug}-${idx}`,
      category,
      level: inferLevel(category, word, rootTag),
      word,
      partOfSpeech: pos,
      meaningZh: zh,
      exampleEn,
      exampleZh,
      rootTag,
      parts: parseParts(partsStr),
      animation: partsStr ? inferAnimation(partsStr, rootTag) : undefined,
    };
  });
}

const cache: Partial<Record<VocabCategoryId, VocabEntry[]>> = {};

export async function loadVocabPack(category: VocabCategoryId): Promise<VocabEntry[]> {
  if (cache[category]) return cache[category]!;

  let rows: RawVocabTuple[] = [];
  if (category === 'roots') {
    rows = (await import('./packs/pack-roots.json')).default as RawVocabTuple[];
  } else if (category === 'daily') {
    rows = (await import('./packs/pack-daily.json')).default as RawVocabTuple[];
  } else if (category === 'business') {
    rows = (await import('./packs/pack-business.json')).default as RawVocabTuple[];
  } else if (category === 'travel') {
    rows = (await import('./packs/pack-travel.json')).default as RawVocabTuple[];
  } else if (category === 'ielts') {
    rows = (await import('./packs/pack-ielts.json')).default as RawVocabTuple[];
  } else {
    rows = (await import('./packs/pack-tech.json')).default as RawVocabTuple[];
  }

  const hydrated = hydratePack(category, rows);
  cache[category] = hydrated;
  return hydrated;
}

export async function loadAllVocabPacks(): Promise<VocabEntry[]> {
  const results = await Promise.all(VOCAB_PACKS.map((p) => loadVocabPack(p.id)));
  return results.flat();
}
