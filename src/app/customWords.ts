import { DifficultyLevel, VocabEntry, VocabExamTrack } from '../data/vocabBank';

const CUSTOM_WORDS_KEY = 'cubelingua_custom_words_v1';

export interface CustomWordItem {
  id: string;
  word: string;
  partOfSpeech: string;
  meaningZh: string;
  exampleEn: string;
  exampleZh: string;
  exams: VocabExamTrack;
  difficulty: DifficultyLevel;
  addedAt: string;
}

export function loadCustomWords(): CustomWordItem[] {
  try {
    const raw = localStorage.getItem(CUSTOM_WORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomWords(items: CustomWordItem[]): void {
  try {
    localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export interface ParsedLinePreview {
  raw: string;
  valid: boolean;
  word: string;
  meaningZh: string;
  reason?: string;
}

export function parseBulkWordLines(text: string): ParsedLinePreview[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((raw) => {
    // Match `word - meaning`, `word: meaning`, `word, meaning`, `word<tab>meaning`, or `word meaningZh`
    const sepMatch = raw.match(/^([A-Za-z][A-Za-z\s'-]{0,40}?)\s*(?:[-\t,:：|]+|\s{2,})\s*(.+)$/);
    let word = '';
    let meaningZh = '';

    if (sepMatch) {
      word = sepMatch[1].trim();
      meaningZh = sepMatch[2].trim();
    } else {
      const asciiPrefix = raw.match(/^([A-Za-z][A-Za-z\s'-]{0,36}?)\s+([^\x00-\x7F].+)$/);
      if (asciiPrefix) {
        word = asciiPrefix[1].trim();
        meaningZh = asciiPrefix[2].trim();
      } else if (/^[A-Za-z][A-Za-z\s'-]{1,36}$/.test(raw)) {
        word = raw.trim();
        meaningZh = '自訂學習單字';
      }
    }

    if (!word || !/^[A-Za-z]/.test(word)) {
      return {
        raw,
        valid: false,
        word: '',
        meaningZh: '',
        reason: '找不到開頭英文單字（建議格式：resilient - 有韌性的）',
      };
    }

    return {
      raw,
      valid: true,
      word,
      meaningZh: meaningZh || '自訂學習單字',
    };
  });
}

export function customWordsToVocabEntries(items: CustomWordItem[]): VocabEntry[] {
  return items.map((item) => ({
    id: item.id,
    category: 'daily',
    exams: item.exams,
    difficulty: item.difficulty,
    word: item.word,
    partOfSpeech: item.partOfSpeech,
    meaningZh: item.meaningZh,
    exampleEn: item.exampleEn,
    exampleZh: item.exampleZh,
    isCustom: true,
  }));
}
