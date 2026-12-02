import { Card, Grade, Rating, createEmptyCard, fsrs, generatorParameters } from 'ts-fsrs';

const STORAGE_KEY = 'ems_fsrs_cards_v1';
const f = fsrs(generatorParameters({ enable_fuzz: false }));

export interface StoredReviewState {
  card: Card;
  lastRatedAt?: string;
}

export function loadReviewMap(): Record<string, StoredReviewState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, StoredReviewState>;
    // Rehydrate Date fields required by ts-fsrs
    const hydrated: Record<string, StoredReviewState> = {};
    for (const [id, entry] of Object.entries(parsed)) {
      hydrated[id] = {
        ...entry,
        card: {
          ...entry.card,
          due: new Date(entry.card.due),
          last_review: entry.card.last_review ? new Date(entry.card.last_review) : undefined,
        },
      };
    }
    return hydrated;
  } catch {
    return {};
  }
}

export function saveReviewMap(map: Record<string, StoredReviewState>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function rateVocabularyItem(
  currentMap: Record<string, StoredReviewState>,
  id: string,
  rating: Grade
): { nextMap: Record<string, StoredReviewState>; nextDue: Date } {
  const now = new Date();
  const existing = currentMap[id]?.card ?? createEmptyCard(now);
  const result = f.next(existing, now, rating);
  const nextMap: Record<string, StoredReviewState> = {
    ...currentMap,
    [id]: {
      card: result.card,
      lastRatedAt: now.toISOString(),
    },
  };
  saveReviewMap(nextMap);
  return { nextMap, nextDue: result.card.due };
}

export function formatDueDelta(due: Date): string {
  const diffMs = due.getTime() - Date.now();
  if (diffMs <= 60_000) return '1 分鐘內複習';
  const diffMins = Math.round(diffMs / 60_000);
  if (diffMins < 60) return `${diffMins} 分鐘後複習`;
  const diffHours = Math.round(diffMins / 60);
  if (diffHours < 24) return `${diffHours} 小時後複習`;
  const diffDays = Math.round(diffHours / 24);
  return `${diffDays} 天後複習`;
}

export function getDueCardIds(
  reviewMap: Record<string, StoredReviewState>,
  candidateKeys: string[]
): string[] {
  const now = Date.now();
  return candidateKeys.filter((key) => {
    const entry = reviewMap[key];
    return entry && entry.card.due.getTime() <= now;
  });
}

export { Rating };
export type { Grade };
