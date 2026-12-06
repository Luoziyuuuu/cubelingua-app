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
    countHint: 279,
  },
  {
    id: 'daily',
    title: '日常生活英語',
    subtitle: '居家、飲食、情緒、動作與日常溝通高頻字',
    badgeColor: '#fbbf24',
    countHint: 488,
  },
  {
    id: 'business',
    title: '商務職場多益',
    subtitle: 'TOEIC 會議簡報、合約財務、物流與職場實戰',
    badgeColor: '#38bdf8',
    countHint: 592,
  },
  {
    id: 'travel',
    title: '旅遊交通實戰',
    subtitle: '機場飯店、點餐問路、觀光與緊急求助',
    badgeColor: '#fb7185',
    countHint: 326,
  },
  {
    id: 'tech',
    title: '科技數位趨勢',
    subtitle: '軟體網路、AI 數據、影音創作與永續議題',
    badgeColor: '#a78bfa',
    countHint: 296,
  },
  {
    id: 'ielts',
    title: '雅思學術高頻',
    subtitle: 'IELTS 環境永續、醫療政策、邏輯推演與學術寫作',
    badgeColor: '#34d399',
    countHint: 497,
  },
];

const IELTS_WORDS = new Set([
  // Advanced roots & academic tech/research terms
  'secede', 'concede', 'submerge', 'perspective', 'spectator', 'deduct', 'abstract', 'suppress',
  'infrastructure', 'emit', 'omit', 'evidence', 'revise', 'supervise', 'audible', 'incredible',
  'credential', 'corrupt', 'contradict', 'verdict', 'suspend', 'advocate', 'provoke', 'revoke',
  'autobiography', 'telegraph', 'microscope', 'telescope', 'biology', 'psychology', 'chronological',
  'synchronize', 'sympathy', 'empathy', 'antipathy', 'antibiotic', 'antivirus', 'multilingual',
  'monologue', 'dialogue', 'apology', 'preface', 'postscript', 'underestimate', 'coexist',
  'mislead', 'irregular', 'illegal', 'clarify', 'optimize', 'algorithm', 'artificial intelligence',
  'authenticate', 'automate', 'bandwidth', 'binary', 'chatbot', 'climate', 'compile', 'compress',
  'cybersecurity', 'dynamic', 'ecosystem', 'embed', 'encrypt', 'environment', 'firewall',
  'framework', 'generate', 'latency', 'logic', 'metadata', 'open-source', 'parameter', 'privacy',
  'protocol', 'query', 'queue', 'renewable', 'repository', 'sustainability', 'sync', 'syntax',
  'virtual', 'fluent', 'fluctuate', 'influence', 'affluent', 'superfluous', 'influx', 'eloquent',
  'analogous', 'equivalent', 'equity', 'disparity', 'credible', 'fidelity', 'anachronism',
  'chronicle', 'chronicler', 'geothermal', 'hydroelectric', 'solstice', 'translucent', 'lucid',
  'illuminate', 'metamorphosis', 'amorphous', 'apathy', 'philanthropy', 'philosophy', 'omniscient',
  'omnipresent', 'polyglot', 'macroeconomic', 'microcosm', 'equilibrium', 'cognition',
  'diagnose', 'consent', 'consensus', 'resolute', 'concur', 'elucidate', 'immutable',
  'access token', 'accessibility tree', 'biometrics', 'cache busting', 'callstack',
  'compression', 'data privacy', 'debounce', 'deployment', 'edge cache', 'endpoint',
  'inline svg', 'keyframe', 'machine learning', 'noise cancellation', 'prefetch',
  'progressive web app', 'tree shaking', 'web audio',
]);

const TOEIC_WORDS = new Set([
  // Workplace roots, business travel logistics, & enterprise IT operations
  'precede', 'recede', 'proceed', 'exceed', 'access', 'export', 'import', 'propose', 'deposit',
  'postpone', 'submit', 'subscribe', 'transfer', 'translate', 'transmit', 'transform', 'transparent',
  'inspect', 'respect', 'expect', 'prospect', 'conduct', 'reduce', 'extract', 'distract',
  'contract', 'compress', 'impress', 'depress', 'prescribe', 'manuscript', 'construct', 'instruct',
  'structure', 'admit', 'permit', 'mission', 'dismiss', 'uniform', 'depend', 'independent',
  'concept', 'factory', 'manufacture', 'benefit', 'efficient', 'prefer', 'refer', 'conference',
  'project', 'reject', 'promote', 'compel', 'propel', 'maintain', 'obtain', 'retain', 'sustain',
  'convention', 'forecast', 'overcome', 'overflow', 'interact', 'international', 'cooperate',
  'reunion', 'flexible', 'reliable', 'simplify', 'memorize', 'leadership', 'adequate', 'confidential',
  // Travel TOEIC overlap
  'accommodation', 'baggage claim', 'boarding pass', 'car rental', 'commute', 'concierge',
  'connecting flight', 'currency exchange', 'customs', 'customs declaration', 'departure',
  'direct flight', "driver's license", 'duty-free allowance', 'embassy', 'exchange rate',
  'immigration', 'insurance claim', 'itinerary', 'jet lag', 'layover', 'lost and found',
  'luggage storage', 'power outlet', 'prescription', 'reservation', 'room service', 'shuttle',
  'tax refund', 'terminal', 'timetable', 'transfer station', 'turbulence', 'wake-up call',
  // Enterprise IT & Dev workplace
  'archive', 'backup', 'buffer', 'bug', 'cache', 'chart', 'cluster', 'code', 'command',
  'component', 'compute', 'config', 'connect', 'console', 'content', 'cookie', 'creator',
  'credentials', 'dashboard', 'database', 'debug', 'default', 'deploy', 'directory', 'display',
  'domain', 'engine', 'feature', 'filter', 'format', 'frontend', 'function', 'gradient',
  'graphic', 'hardware', 'hashtag', 'header', 'highlight', 'hosting', 'index', 'install',
  'interface', 'keyword', 'launch', 'layout', 'library', 'local', 'markdown', 'metric',
  'modal', 'model', 'module', 'monitor', 'navigate', 'notification', 'package', 'pattern',
  'platform', 'plugin', 'portal', 'process', 'profile', 'program', 'progress', 'prompt',
  'publish', 'random', 'react', 'realtime', 'release', 'render', 'responsive', 'script',
  'security', 'server', 'session', 'signal', 'software', 'source', 'split', 'static',
  'storage', 'stream', 'style', 'summary', 'system', 'tag', 'template', 'test', 'theme',
  'thumbnail', 'timeline', 'timer', 'toggle', 'tool', 'traffic', 'tutorial', 'update',
  'variable', 'vector', 'version', 'widget', 'workflow', 'workspace',
  'thermostat', 'polygonal', 'magnify', 'magnitude', 'minimize', 'multitude', 'recognize',
  'sensitive', 'sensible', 'resolve', 'dissolve', 'currency', 'incur', 'accurate',
  'commute', 'mutual', 'rebooking', 'refundable', 'charter flight', 'connector train',
  'continental breakfast', 'currency converter', 'delayed baggage', 'gate change',
  'in-flight meal', 'lost luggage', 'multi-day pass', 'overbooked', 'rail pass',
  'red-eye flight', 'analytics', 'audio codec', 'audit log', 'auto-save', 'backend',
  'bitrate', 'breakpoint', 'cloud sync', 'codebase', 'gateway', 'localstorage',
  'pagination', 'render', 'responsive grid', 'split screen',
]);

function inferLevel(category: VocabCategoryId, word: string): VocabLevel {
  if (category === 'ielts') return 'ielts';
  if (category === 'business') return 'toeic';
  if (category === 'daily') return 'basic';

  const w = word.toLowerCase();
  if (IELTS_WORDS.has(w)) return 'ielts';
  if (TOEIC_WORDS.has(w)) return 'toeic';
  return 'basic';
}

function inferAnimation(partsStr?: string, rootTag?: string): RootAnimationKind {
  const key = `${partsStr ?? ''} ${rootTag ?? ''}`.toLowerCase();
  if (key.includes('mit:') || key.includes('mis:') || key.includes('miss') || key.includes('ject')) return 'mit-send';
  if (key.includes('dict') || key.includes('aud') || key.includes('log') || key.includes('loqu') || key.includes('sens') || key.includes('sent')) return 'dict-speak';
  if (key.includes('pend') || key.includes('pens') || key.includes('flu') || key.includes('flux')) return 'pend-hang';
  if (key.includes('spec') || key.includes('vis') || key.includes('vid') || key.includes('cred') || key.includes('fid') || key.includes('cogn') || key.includes('gnos') || key.includes('lustr')) return 'spect-look';
  if (key.includes('tract')) return 'tract-pull';
  if (key.includes('press')) return 'press-squeeze';
  if (key.includes('struct') || key.includes('stitut') || key.includes('sta:')) return 'struct-stack';
  if (key.includes('rupt')) return 'rupt-break';
  if (key.includes('port')) return 'trans-across';
  if (key.includes('ex:') || key.includes('e:') || key.includes('solv') || key.includes('solut') || key.includes('lumin') || key.includes('luc')) return 'ex-out';
  if (key.includes('sub:') || key.includes('sup:') || key.includes('under:')) return 'sub-under';
  if (key.includes('trans:') || key.includes('over:')) return 'trans-across';
  if ((key.includes('in:') && key.includes('vert')) || key.includes('morph') || key.includes('mut')) return 'invert-flip';
  if (key.includes('re:')) return 'revert-back';
  if (key.includes('di:') || key.includes('dis:') || key.includes('se:')) return 'divert-branch';
  if (key.includes('pre:') || key.includes('pro:') || key.includes('cede') || key.includes('cur')) return 'precede-walk';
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
      level: inferLevel(category, word),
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
