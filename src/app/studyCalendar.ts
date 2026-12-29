import { getTodayKey } from './gameState';

export type StudyMethodKey = 'root' | 'scene' | 'wordbank' | 'custom';

export interface DailyStudyLog {
  date: string; // YYYY-MM-DD
  answered: number;
  newWords: number;
  reviews: number;
  goalMet: boolean;
  frozen?: boolean;
  methods: Partial<Record<StudyMethodKey, number>>;
}

export interface StudyCalendarState {
  days: Record<string, DailyStudyLog>;
  freezesUsedByMonth: Record<string, number>; // e.g. '2026-12': 1 (max 2/month)
}

const CALENDAR_STORAGE_KEY = 'cubelingua_study_calendar_v1';
export const MAX_MONTHLY_FREEZES = 2;

export function loadStudyCalendar(): StudyCalendarState {
  try {
    const raw = localStorage.getItem(CALENDAR_STORAGE_KEY);
    if (!raw) return { days: {}, freezesUsedByMonth: {} };
    const parsed = JSON.parse(raw) as Partial<StudyCalendarState>;
    return {
      days: parsed.days ?? {},
      freezesUsedByMonth: parsed.freezesUsedByMonth ?? {},
    };
  } catch {
    return { days: {}, freezesUsedByMonth: {} };
  }
}

export function saveStudyCalendar(state: StudyCalendarState): void {
  try {
    localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordStudyCalendarActivity(
  state: StudyCalendarState,
  method: StudyMethodKey,
  isReview = false,
  dailyGoal = 10
): StudyCalendarState {
  const today = getTodayKey();
  const prev = state.days[today] ?? {
    date: today,
    answered: 0,
    newWords: 0,
    reviews: 0,
    goalMet: false,
    methods: {},
  };

  const nextAnswered = prev.answered + 1;
  const nextLog: DailyStudyLog = {
    ...prev,
    answered: nextAnswered,
    newWords: prev.newWords + (isReview ? 0 : 1),
    reviews: prev.reviews + (isReview ? 1 : 0),
    goalMet: prev.goalMet || nextAnswered >= dailyGoal,
    methods: {
      ...prev.methods,
      [method]: (prev.methods[method] ?? 0) + 1,
    },
  };

  const nextState: StudyCalendarState = {
    ...state,
    days: {
      ...state.days,
      [today]: nextLog,
    },
  };
  saveStudyCalendar(nextState);
  return nextState;
}

export function getMonthKey(dateKey: string): string {
  return dateKey.slice(0, 7);
}

export function getRemainingMonthlyFreezes(state: StudyCalendarState, monthKey = getMonthKey(getTodayKey())): number {
  const used = state.freezesUsedByMonth[monthKey] ?? 0;
  return Math.max(0, MAX_MONTHLY_FREEZES - used);
}

export function applyStreakFreeze(state: StudyCalendarState, dateKey: string): { nextState: StudyCalendarState; ok: boolean } {
  const monthKey = getMonthKey(dateKey);
  if (getRemainingMonthlyFreezes(state, monthKey) <= 0) {
    return { nextState: state, ok: false };
  }
  const existing = state.days[dateKey];
  if (existing && (existing.answered > 0 || existing.frozen)) {
    return { nextState: state, ok: false };
  }

  const nextState: StudyCalendarState = {
    days: {
      ...state.days,
      [dateKey]: {
        date: dateKey,
        answered: 0,
        newWords: 0,
        reviews: 0,
        goalMet: false,
        frozen: true,
        methods: {},
      },
    },
    freezesUsedByMonth: {
      ...state.freezesUsedByMonth,
      [monthKey]: (state.freezesUsedByMonth[monthKey] ?? 0) + 1,
    },
  };
  saveStudyCalendar(nextState);
  return { nextState, ok: true };
}

export function computeProtectedStreak(state: StudyCalendarState): number {
  const today = new Date();
  const todayKey = formatDateKey(today);
  let streak = 0;

  // Walk backwards starting today (or yesterday if nothing logged today yet)
  const startOffset =
    state.days[todayKey]?.answered > 0 || state.days[todayKey]?.frozen ? 0 : 1;

  for (let i = startOffset; i < 365; i++) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    const key = formatDateKey(dt);
    const log = state.days[key];
    if (log && (log.answered > 0 || log.frozen)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

const WEEK_LABELS = ['一', '二', '三', '四', '五', '六', '日'];

export function getCurrentWeekStrip(state: StudyCalendarState): Array<{
  dateKey: string;
  label: string;
  isToday: boolean;
  studied: boolean;
  frozen: boolean;
  answered: number;
}> {
  const now = new Date();
  const todayKey = formatDateKey(now);
  // Convert JS getDay (0=Sun..6=Sat) -> Mon=0..Sun=6
  const dayFromMon = (now.getDay() + 6) % 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayFromMon);

  return WEEK_LABELS.map((label, idx) => {
    const dt = new Date(monday);
    dt.setDate(monday.getDate() + idx);
    const key = formatDateKey(dt);
    const log = state.days[key];
    return {
      dateKey: key,
      label,
      isToday: key === todayKey,
      studied: Boolean(log && log.answered > 0),
      frozen: Boolean(log?.frozen),
      answered: log?.answered ?? 0,
    };
  });
}

export function getHeatLevel(log?: DailyStudyLog): 0 | 1 | 2 | 3 {
  if (!log || log.answered <= 0) return 0;
  if (log.answered >= 30) return 3;
  if (log.answered >= 10) return 2;
  return 1;
}
