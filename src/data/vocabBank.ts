import { RootAnimationKind, WordMorphemePart } from './types';

export type VocabCategoryId = 'roots' | 'daily' | 'business' | 'travel' | 'tech' | 'ielts';
export type VocabExamTrack = 'shared' | 'toeic' | 'ielts';
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  {
    code: string;
    label: string;
    cefr: string;
    freqBand: string;
    color: string;
    bg: string;
    border: string;
  }
> = {
  1: {
    code: 'L1',
    label: 'L1 入門',
    cefr: 'A2',
    freqBand: '前 2,000',
    color: '#4ade80',
    bg: 'rgba(74, 222, 128, 0.14)',
    border: 'rgba(74, 222, 128, 0.38)',
  },
  2: {
    code: 'L2',
    label: 'L2 基礎',
    cefr: 'B1',
    freqBand: '2,001–4,000',
    color: '#2dd4bf',
    bg: 'rgba(45, 212, 191, 0.14)',
    border: 'rgba(45, 212, 191, 0.38)',
  },
  3: {
    code: 'L3',
    label: 'L3 進階',
    cefr: 'B2',
    freqBand: '4,001–6,000',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.38)',
  },
  4: {
    code: 'L4',
    label: 'L4 高階',
    cefr: 'B2–C1',
    freqBand: '6,001–8,500',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.16)',
    border: 'rgba(192, 132, 252, 0.42)',
  },
  5: {
    code: 'L5',
    label: 'L5 挑戰',
    cefr: 'C1',
    freqBand: '8,501+',
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.16)',
    border: 'rgba(251, 191, 36, 0.42)',
  },
};

export const EXAM_TRACK_META: Record<
  VocabExamTrack,
  { label: string; emoji: string; color: string; bg: string; border: string }
> = {
  shared: {
    label: '雙考共用',
    emoji: '🌱',
    color: '#4ade80',
    bg: 'rgba(74, 222, 128, 0.14)',
    border: 'rgba(74, 222, 128, 0.35)',
  },
  toeic: {
    label: 'TOEIC 多益',
    emoji: '💼',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.38)',
  },
  ielts: {
    label: 'IELTS 雅思',
    emoji: '🎓',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.16)',
    border: 'rgba(192, 132, 252, 0.4)',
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
  exams: VocabExamTrack;
  difficulty: DifficultyLevel;
  word: string;
  partOfSpeech: string;
  meaningZh: string;
  exampleEn: string;
  exampleZh: string;
  rootTag?: string;
  parts?: WordMorphemePart[];
  animation?: RootAnimationKind;
  isCustom?: boolean;
}

/** Compact tuple stored in src/data/packs/*.json */
export type RawVocabTuple = [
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
    title: '詞根語源庫',
    subtitle: '詞根家族拆解與方塊幾何動畫字庫',
    badgeColor: '#2dd4bf',
    countHint: 343,
  },
  {
    id: 'daily',
    title: '生活醫藥飲食',
    subtitle: '居家、餐飲、診療與日常高頻溝通核心',
    badgeColor: '#fbbf24',
    countHint: 622,
  },
  {
    id: 'business',
    title: '商務金融職場',
    subtitle: '會議合約、銀行財報、人資物流與不動產',
    badgeColor: '#38bdf8',
    countHint: 680,
  },
  {
    id: 'travel',
    title: '旅遊交通出差',
    subtitle: '機場海關、飯店訂房、鐵路航海與觀光導覽',
    badgeColor: '#fb7185',
    countHint: 329,
  },
  {
    id: 'tech',
    title: '科技數位會議',
    subtitle: '軟體開發、AI 雲端、簡報設備與資安趨勢',
    badgeColor: '#a78bfa',
    countHint: 275,
  },
  {
    id: 'ielts',
    title: '學術環境社會',
    subtitle: 'AWL 學術詞彙、生態政策、教育健康與圖表分析',
    badgeColor: '#34d399',
    countHint: 537,
  },
];

// Core L1-L2 everyday & common TOEIC/IELTS words
const L1_WORDS = new Set([
  'airport', 'apple', 'area', 'arm', 'arrive', 'art', 'ask', 'baby', 'back', 'bag',
  'bakery', 'ball', 'banana', 'bank', 'bathroom', 'beach', 'bed', 'bedroom', 'bee',
  'bell', 'belt', 'bench', 'bicycle', 'bill', 'bird', 'birthday', 'board', 'boat',
  'book', 'booking', 'bottle', 'bowl', 'box', 'boy', 'bread', 'break', 'breakfast',
  'bridge', 'bright', 'bring', 'brother', 'brown', 'brush', 'bus', 'butter', 'button',
  'buy', 'cafe', 'cake', 'calendar', 'call', 'camera', 'camp', 'candle', 'candy',
  'cap', 'car', 'card', 'carrot', 'cash', 'cat', 'catch', 'chair', 'chance', 'change',
  'cheap', 'check', 'cheese', 'chicken', 'child', 'choice', 'choose', 'circle', 'city',
  'class', 'clean', 'clear', 'clock', 'close', 'cloth', 'cloud', 'club', 'coat',
  'coffee', 'coin', 'cold', 'color', 'comb', 'come', 'company', 'computer', 'cook',
  'cookie', 'cool', 'copy', 'corn', 'corner', 'cost', 'count', 'country', 'cousin',
  'cover', 'cow', 'cream', 'cry', 'cup', 'customer', 'cut', 'dance', 'dark', 'date',
  'daughter', 'day', 'dear', 'desk', 'dessert', 'dictionary', 'different', 'difficult',
  'dinner', 'dirty', 'dish', 'doctor', 'dog', 'doll', 'door', 'double', 'draw', 'dream',
  'dress', 'drink', 'drive', 'drop', 'drum', 'dry', 'duck', 'early', 'earn', 'earth',
  'east', 'easy', 'eat', 'egg', 'email', 'empty', 'end', 'enjoy', 'enter', 'equal',
  'evening', 'event', 'example', 'exit', 'expensive', 'explain', 'eye', 'face', 'fact',
  'fall', 'family', 'fan', 'far', 'farm', 'fast', 'father', 'favorite', 'feel', 'file',
  'fill', 'film', 'find', 'finish', 'fire', 'fish', 'fix', 'flight', 'floor', 'flower',
  'fly', 'focus', 'fold', 'follow', 'food', 'foot', 'forest', 'forget', 'fork', 'free',
  'fresh', 'friend', 'fruit', 'full', 'fun', 'future', 'game', 'garden', 'gate', 'gift',
  'girl', 'glass', 'glasses', 'glove', 'goal', 'gold', 'good', 'grade', 'green', 'group',
  'grow', 'guess', 'guest', 'guide', 'guitar', 'habit', 'hair', 'half', 'hall', 'hand',
  'hang', 'happen', 'happy', 'hard', 'hat', 'head', 'health', 'healthy', 'hear', 'heart',
  'heat', 'heavy', 'help', 'helpful', 'high', 'hill', 'history', 'hobby', 'hold', 'holiday',
  'home', 'honest', 'hope', 'hospital', 'hot', 'hotel', 'hour', 'house', 'hungry', 'hurry',
  'hurt', 'ice', 'idea', 'important', 'improve', 'inside', 'interest', 'internet', 'invite',
  'island', 'item', 'jacket', 'job', 'join', 'journey', 'juice', 'jump', 'keep', 'key',
  'keyboard', 'kick', 'kid', 'kind', 'kitchen', 'knife', 'knock', 'know', 'lake', 'lamp',
  'land', 'language', 'large', 'last', 'late', 'laugh', 'learn', 'leave', 'left', 'leg',
  'lend', 'lesson', 'letter', 'library', 'life', 'light', 'like', 'line', 'link', 'lion',
  'list', 'listen', 'live', 'local', 'lock', 'long', 'look', 'lose', 'love', 'low',
  'luck', 'luggage', 'lunch', 'machine', 'magazine', 'mail', 'main', 'make', 'man', 'manager',
  'map', 'market', 'mask', 'meal', 'mean', 'meat', 'medicine', 'meet', 'meeting', 'member',
  'memory', 'menu', 'message', 'middle', 'milk', 'mind', 'minute', 'mirror', 'miss', 'mistake',
  'mix', 'mobile', 'modern', 'moment', 'money', 'month', 'moon', 'morning', 'mother', 'mountain',
  'mouse', 'mouth', 'move', 'movie', 'music', 'name', 'nature', 'near', 'neck', 'need',
  'neighbor', 'new', 'news', 'newspaper', 'next', 'nice', 'night', 'noise', 'noon', 'north',
  'nose', 'note', 'notebook', 'novel', 'number', 'nurse', 'ocean', 'office', 'oil', 'old',
  'open', 'order', 'outdoor', 'outside', 'oven', 'pack', 'package', 'page', 'pain', 'paint',
  'pair', 'paper', 'parent', 'park', 'part', 'party', 'pass', 'passport', 'past', 'pay',
  'pen', 'pencil', 'people', 'pepper', 'perfect', 'person', 'phone', 'photo', 'piano', 'pick',
  'picnic', 'picture', 'pie', 'pig', 'pillow', 'pink', 'place', 'plan', 'plane', 'plant',
  'plate', 'play', 'please', 'pocket', 'point', 'police', 'polite', 'pond', 'pool', 'poor',
  'popular', 'port', 'post', 'postcard', 'potato', 'pour', 'practice', 'prepare', 'present',
  'price', 'print', 'printer', 'problem', 'promise', 'protect', 'proud', 'pull', 'puppy',
  'push', 'put', 'quarter', 'question', 'quick', 'quiet', 'race', 'radio', 'rain', 'rainbow',
  'rainy', 'raise', 'read', 'ready', 'real', 'reason', 'receipt', 'receive', 'red', 'remember',
  'rent', 'repair', 'repeat', 'report', 'rest', 'restaurant', 'return', 'rice', 'rich', 'ride',
  'right', 'ring', 'river', 'road', 'rock', 'room', 'rope', 'round', 'rule', 'run',
  'sad', 'safe', 'salad', 'sale', 'salt', 'same', 'sand', 'sandwich', 'save', 'say',
  'school', 'science', 'screen', 'sea', 'search', 'season', 'seat', 'second', 'secret', 'see',
  'sell', 'send', 'sentence', 'service', 'set', 'share', 'shirt', 'shoe', 'shop', 'short',
  'shoulder', 'shout', 'show', 'shower', 'sick', 'side', 'sign', 'silence', 'silver', 'simple',
  'sing', 'sister', 'sit', 'size', 'skate', 'skill', 'skin', 'sky', 'sleep', 'sleepy',
  'slice', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'snack', 'snow', 'soap',
  'sock', 'sofa', 'soft', 'song', 'soon', 'sorry', 'sound', 'soup', 'sour', 'south',
  'space', 'speak', 'special', 'speed', 'spend', 'spoon', 'sport', 'spring', 'square', 'stairs',
  'stamp', 'stand', 'star', 'start', 'station', 'stay', 'steak', 'step', 'stick', 'stone',
  'stop', 'store', 'storm', 'story', 'straight', 'strange', 'straw', 'street', 'strong',
  'student', 'study', 'sugar', 'suit', 'summer', 'sun', 'sunny', 'supermarket', 'support',
  'sure', 'surprise', 'sweet', 'swim', 'table', 'tablet', 'tail', 'take', 'talk', 'tall',
  'taste', 'taxi', 'tea', 'teach', 'teacher', 'team', 'teen', 'telephone', 'tell', 'temple',
  'tennis', 'tent', 'test', 'text', 'thank', 'theater', 'thick', 'thin', 'thing', 'think',
  'thirsty', 'throat', 'throw', 'ticket', 'tidy', 'tie', 'tiger', 'time', 'tired', 'toast',
  'today', 'toe', 'tomato', 'tomorrow', 'tongue', 'tooth', 'top', 'touch', 'tour', 'towel',
  'tower', 'town', 'toy', 'traffic', 'train', 'travel', 'tree', 'trip', 'truck', 'true',
  'try', 'turn', 'umbrella', 'uncle', 'understand', 'unit', 'use', 'useful', 'user', 'usually',
  'vacation', 'vegetable', 'video', 'view', 'village', 'visit', 'visitor', 'voice', 'wait',
  'waiter', 'wake', 'walk', 'wall', 'wallet', 'want', 'warm', 'wash', 'watch', 'water',
  'wave', 'way', 'weak', 'wear', 'weather', 'week', 'weekend', 'welcome', 'west', 'wet',
  'wheel', 'white', 'wide', 'wife', 'win', 'wind', 'window', 'windy', 'wine', 'winter',
  'wish', 'woman', 'wood', 'word', 'work', 'worker', 'world', 'worry', 'write', 'wrong',
  'yard', 'year', 'yellow', 'yesterday', 'young', 'zoo',
]);

// High-tier C1 / AWL 8-10 academic & advanced exam vocabulary -> L5
const L5_WORDS = new Set([
  'abdicate', 'aberration', 'abhor', 'abstain', 'acquiesce', 'acrimonious', 'adamant',
  'admonish', 'adulation', 'adversarial', 'affidavit', 'agglomeration', 'agnostic', 'agrarian',
  'alienation', 'allay', 'allude', 'altruistic', 'amalgamate', 'ameliorate', 'amelioration',
  'amnesia', 'anachronism', 'anachronism', 'animosity', 'annihilate', 'antecedent',
  'anthropogenic', 'antithesis', 'apathy', 'appalling', 'arbitrary', 'archaic', 'arduous',
  'aristocracy', 'ascribe', 'assiduous', 'assuage', 'astute', 'asymmetry', 'atrophy',
  'attenuate', 'attrition', 'auspicious', 'austerity', 'authoritarian', 'avant-garde',
  'avarice', 'baleful', 'banal', 'barometric', 'bastion', 'bedlam', 'belabor', 'belie',
  'bellicose', 'benevolent', 'bequeath', 'bifurcate', 'blatant', 'bleak', 'blight',
  'boisterous', 'bombastic', 'boon', 'bountiful', 'brandish', 'brittle', 'bucolic',
  'buttress', 'cacophony', 'callous', 'candor', 'capitulate', 'clandestine', 'cognizant',
  'collude', 'commensurate', 'comptroller', 'conjecture', 'consortium', 'contiguous',
  'contingent', 'corroborate', 'culminate', 'culprit', 'dearth', 'debilitating', 'decry',
  'deferential', 'delineate', 'deplore', 'deride', 'despondent', 'detrimental', 'dichotomy',
  'digress', 'disband', 'disillusioned', 'disparate', 'dissent', 'dissuade', 'draconian',
  'eclectic', 'egregious', 'elicit', 'elucidate', 'elusive', 'emblematic', 'empirical',
  'emulate', 'endemic', 'engender', 'entrench', 'ephemeral', 'equitable', 'eradicate',
  'erratic', 'erroneous', 'escrow', 'espouse', 'evade', 'exacerbate', 'exhaustive',
  'exorbitant', 'extol', 'extraneous', 'extrapolate', 'fallacy', 'falter', 'fathom',
  'fickle', 'fiduciary', 'flawed', 'foment', 'foreclosure', 'forerunner', 'formidable',
  'fortify', 'garnish', 'homogeneous', 'immutable', 'impasse', 'implication', 'indemnify',
  'indemnity', 'inextricable', 'insolvency', 'insolvent', 'intricate', 'intrinsic',
  'invaluable', 'irreversible', 'jeopardize', 'jurisdiction', 'longevity', 'macroeconomic',
  'metamorphosis', 'microcosm', 'mitigate', 'monopoly', 'omnipresent', 'omniscient',
  'outstrip', 'paradigm', 'paradox', 'pedagogy', 'perpetuate', 'pervasive', 'philanthropy',
  'plausible', 'polarize', 'pragmatic', 'precipitate', 'prevalent', 'proliferate',
  'prudence', 'prudent', 'reconcile', 'repercussion', 'replicate', 'scrutinize',
  'sedentary', 'solstice', 'solvency', 'stagnant', 'stagnation', 'stringent', 'subsequent',
  'superfluous', 'surpass', 'susceptible', 'synthesis', 'tangible', 'transparent',
  'ubiquitous', 'unanimous', 'unprecedented', 'volatile',
]);

// B2-C1 Upper-Intermediate / AWL Sublists 4-7 & Specialized TOEIC/IELTS -> L4
const L4_WORDS = new Set([
  'accelerate', 'accountability', 'accountable', 'accreditation', 'accrue', 'acquisition',
  'acute', 'adjacent', 'adjourn', 'adjournment', 'adverse', 'advocate', 'aesthetic',
  'affluence', 'affluent', 'aggravate', 'aggregate', 'alleviate', 'alleviation',
  'alternative', 'ambient', 'ambiguous', 'ambivalent', 'amend', 'amendment', 'amortization',
  'amortize', 'amorphous', 'amplify', 'analogous', 'analogy', 'annotate', 'annuity',
  'anomaly', 'anonymous', 'anthropology', 'anticipate', 'antipathy', 'antiquity',
  'apparatus', 'appease', 'appraisal', 'appraise', 'apprehensive', 'arbitrate',
  'arbitration', 'archaeology', 'arrears', 'articulate', 'ascertain', 'aspiration',
  'assert', 'assimilate', 'attainment', 'attest', 'attestation', 'attribute', 'audible',
  'audit', 'augment', 'austere', 'authenticate', 'authenticity', 'autonomous', 'autonomy',
  'averse', 'avert', 'bailout', 'bankruptcy', 'benchmark', 'beneficiary', 'biodegradable',
  'biodiversity', 'biometrics', 'bolster', 'bottleneck', 'breakthrough', 'burgeon',
  'calibrate', 'cancellation', 'capacity', 'catalyst', 'chronicle', 'chronological',
  'chronic', 'civic', 'cognition', 'cognitive', 'coherent', 'cohesion', 'coincide',
  'collaborate', 'collateral', 'commence', 'compelling', 'compensate', 'compensation',
  'competitiveness', 'complement', 'complexity', 'compliance', 'comply', 'comprehend',
  'comprehensive', 'compromise', 'compulsory', 'concede', 'conceive', 'concession',
  'concise', 'concur', 'concurrence', 'condense', 'conducive', 'confidentiality',
  'consolidate', 'conspicuous', 'constitute', 'constrain', 'consultant', 'contemporary',
  'contend', 'contention', 'contingency', 'contradict', 'controversial', 'convene',
  'converge', 'converse', 'conviction', 'cooperate', 'correlate', 'counteract',
  'counterbalance', 'counterfeit', 'counteroffer', 'counterpart', 'credential',
  'credibility', 'credible', 'criteria', 'curriculum', 'cybersecurity', 'decentralize',
  'decisive', 'deduce', 'deduct', 'deductible', 'deficit', 'deforestation', 'degrade',
  'delegate', 'deliberate', 'deliberation', 'demographic', 'demolish', 'demonstrate',
  'denote', 'deplete', 'depreciate', 'depreciation', 'deprive', 'deregulation', 'derive',
  'desertification', 'designate', 'deter', 'deteriorate', 'determine', 'devise',
  'diagnose', 'dialogue', 'diffusion', 'dilemma', 'diminish', 'disburse', 'disbursement',
  'discern', 'disclose', 'discourse', 'discrepancy', 'discrete', 'disparity', 'disperse',
  'displace', 'disproportionate', 'dispute', 'disruptive', 'disseminate', 'dissolve',
  'distort', 'diversification', 'diversify', 'divert', 'dividend', 'domestic', 'dominant',
  'dormant', 'downsize', 'drastic', 'due diligence', 'duration', 'dynamic', 'ecological',
  'ecosystem', 'efficacy', 'elaborate', 'elevate', 'eligible', 'embargo', 'embark',
  'emerge', 'emission', 'empathy', 'empower', 'encompass', 'endow', 'endorse',
  'enforce', 'enlighten', 'entail', 'entrepreneur', 'equilibrium', 'erode', 'escalate',
  'escalation', 'establish', 'ethical', 'evaluate', 'evidence', 'evident', 'evoke',
  'evolve', 'exceed', 'exemption', 'expenditure', 'expedite', 'explicit', 'exploit',
  'exponential', 'export', 'extensive', 'extract', 'facet', 'facilitate', 'factoring',
  'feasibility', 'feasible', 'fertile', 'finite', 'fiscal', 'flourish', 'fluctuate',
  'fluctuation', 'formulate', 'foster', 'fracture', 'fragile', 'framework', 'franchise',
  'fraudulent', 'frugal', 'fundamental', 'globalization', 'grant', 'harness', 'hedge',
  'hierarchy', 'holistic', 'hypothesis', 'illuminate', 'illustrate', 'imminent',
  'implement', 'implicit', 'impose', 'impulse', 'incentive', 'incentivize', 'incidence',
  'incorporate', 'incredible', 'incur', 'indicate', 'indispensable', 'induce',
  'inevitable', 'infer', 'inflation', 'inflationary', 'influx', 'infrastructure',
  'inherent', 'inhibit', 'initiative', 'innovate', 'innumerable', 'insight', 'institute',
  'integral', 'integrate', 'intellect', 'intense', 'interim', 'intervene', 'inventory',
  'invert', 'isolate', 'itinerary', 'justify', 'latency', 'legislation', 'legitimate',
  'liability', 'liquidation', 'logistics', 'lucid', 'lucrative', 'luminous', 'magnitude',
  'mandatory', 'manifest', 'manipulate', 'marginalized', 'mechanism', 'mediate',
  'merger', 'methodology', 'migrate', 'minimize', 'modified', 'modify', 'monologue',
  'monotonous', 'mortgage', 'municipal', 'mutate', 'mutual', 'neglect', 'negotiate',
  'notable', 'nuance', 'objective', 'obligation', 'obsolete', 'obstacle', 'occupancy',
  'offset', 'omit', 'optimal', 'optimize', 'outsourcing', 'overhead', 'oversee',
  'parameter', 'patent', 'perceive', 'persistent', 'perspective', 'phenomenon', 'plateau',
  'plummet', 'portfolio', 'precede', 'precedent', 'preliminary', 'premises',
  'prerequisite', 'prescribe', 'prevail', 'primary', 'prioritize', 'procurement',
  'profitability', 'profound', 'prohibit', 'prominent', 'proportion', 'prospect',
  'prospective', 'provoke', 'provision', 'radical', 'rational', 'recede', 'recession',
  'reconcile', 'redundancy', 'redundant', 'refund', 'reimburse', 'reinforce', 'reluctant',
  'remedy', 'remuneration', 'resilient', 'resolute', 'resolve', 'restrain', 'retainer',
  'retention', 'revenue', 'reverse', 'revise', 'revoke', 'rigorous', 'scarce',
  'secede', 'sector', 'selective', 'severance', 'simulate', 'simultaneous', 'skeptical',
  'solely', 'sophisticated', 'spectator', 'spur', 'stability', 'stakeholder', 'stipulate',
  'streamline', 'structure', 'subcontractor', 'submerge', 'subsidiary', 'subsidy',
  'substitute', 'sufficient', 'supervise', 'supplement', 'suppress', 'surge', 'suspend',
  'sustain', 'sustainability', 'sympathy', 'synchronize', 'tariff', 'telegraph', 'temperate',
  'terminate', 'thermostat', 'threshold', 'thrive', 'trait', 'transaction', 'transition',
  'translucent', 'transmit', 'trigger', 'turnover', 'underestimate', 'underwrite',
  'urbanization', 'utilize', 'validate', 'variable', 'verdict', 'versatile', 'viable',
  'vital', 'vulnerable', 'warranty', 'wholesale', 'widespread',
]);

function inferDifficultyAndExams(
  category: VocabCategoryId,
  word: string,
  rootTag?: string
): { exams: VocabExamTrack; difficulty: DifficultyLevel } {
  const w = word.toLowerCase().trim();
  const baseWord = w.split(/\s+/)[0];

  // 1. Determine Exam Track (TOEIC vs IELTS vs Shared)
  let exams: VocabExamTrack = 'shared';
  if (category === 'business') {
    exams = 'toeic';
  } else if (category === 'ielts') {
    exams = 'ielts';
  } else if (category === 'travel') {
    const isBusinessTravel =
      /(itinerary|customs|currency|embassy|rebooking|refundable|overbooked|conveyor|declaration|immigration|insurance|invoice|voucher|concierge|layover|turbulence|terminal|transfer|duty-free|charter)/.test(
        w
      );
    exams = isBusinessTravel ? 'toeic' : 'shared';
  } else if (category === 'tech') {
    const isIeltsTech =
      /(algorithm|artificial intelligence|biometrics|climate|cybersecurity|ecosystem|encrypt|environment|firewall|latency|machine learning|renewable|sustainability|virtual|privacy|ethics)/.test(
        w
      );
    const isToeicTech =
      /(analytics|audit|archive|backup|bandwidth|codebase|dashboard|database|deploy|deployment|endpoint|export|gateway|hosting|interface|metric|protocol|server|workflow|workspace)/.test(
        w
      );
    exams = isIeltsTech ? 'ielts' : isToeicTech ? 'toeic' : 'shared';
  } else if (category === 'roots') {
    const r = (rootTag ?? '').toLowerCase();
    if (
      r.includes('bio') || r.includes('chron') || r.includes('therm') || r.includes('hydr') ||
      r.includes('geo') || r.includes('lumin') || r.includes('luc') || r.includes('morph') ||
      r.includes('path') || r.includes('phil') || r.includes('soph') || r.includes('omni') ||
      r.includes('poly') || r.includes('cogn') || r.includes('gnos') || r.includes('log') ||
      L5_WORDS.has(w)
    ) {
      exams = 'ielts';
    } else if (
      r.includes('fer') || r.includes('port') || r.includes('pend') || r.includes('tract') ||
      r.includes('struct') || r.includes('val') || r.includes('stitut') || r.includes('leg') ||
      r.includes('plet') || r.includes('cur') || r.includes('solv') || L4_WORDS.has(w)
    ) {
      exams = 'toeic';
    } else {
      exams = 'shared';
    }
  } else {
    // daily
    exams = 'shared';
  }

  // 2. Determine 5-Level Difficulty (1-5: L1..L5) independently of exam track!
  let difficulty: DifficultyLevel = 2;
  if (L1_WORDS.has(w) || L1_WORDS.has(baseWord)) {
    difficulty = 1;
  } else if (L5_WORDS.has(w) || L5_WORDS.has(baseWord)) {
    difficulty = 5;
  } else if (L4_WORDS.has(w) || L4_WORDS.has(baseWord)) {
    difficulty = 4;
  } else if (category === 'daily') {
    difficulty = w.length > 9 || w.includes(' ') ? 2 : 1;
  } else if (category === 'travel') {
    difficulty = w.includes(' ') || w.length > 9 ? 3 : 2;
  } else if (category === 'business' || category === 'tech') {
    difficulty = w.includes(' ') || w.length >= 10 ? 3 : 2;
  } else if (category === 'ielts') {
    // Keep L2-L3 foundation words inside IELTS track too so learners progress L1->L5!
    difficulty = w.length >= 10 ? 4 : 3;
  } else {
    difficulty = rootTag ? 3 : 2;
  }

  return { exams, difficulty };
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
    const { exams, difficulty } = inferDifficultyAndExams(category, word, rootTag);
    return {
      id: `${category}-${slug}-${idx}`,
      category,
      exams,
      difficulty,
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
