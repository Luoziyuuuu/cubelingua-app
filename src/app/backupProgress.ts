const BACKUP_VERSION = 1;

const KEYS_TO_BACKUP = [
  'cubelingua_game_progress_v1',
  'ems_fsrs_cards_v1',
  'cubelingua_study_calendar_v1',
  'cubelingua_custom_words_v1',
  'cubelingua_theme',
  'cubelingua_bgm',
  'cubelingua_listening',
  'cubelingua_exam_path',
  'cubelingua_guide_seen',
];

export interface CubeBackupPayload {
  app: 'CubeLingua';
  version: number;
  exportedAt: string;
  data: Record<string, string>;
}

export function createProgressBackupJson(): string {
  const data: Record<string, string> = {};
  for (const key of KEYS_TO_BACKUP) {
    try {
      const val = localStorage.getItem(key);
      if (val !== null) data[key] = val;
    } catch {
      // ignore
    }
  }
  const payload: CubeBackupPayload = {
    app: 'CubeLingua',
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
  return JSON.stringify(payload, null, 2);
}

export function restoreProgressBackupJson(rawText: string): { ok: boolean; keysRestored: number; error?: string } {
  try {
    const parsed = JSON.parse(rawText) as Partial<CubeBackupPayload>;
    if (parsed.app !== 'CubeLingua' || !parsed.data || typeof parsed.data !== 'object') {
      return { ok: false, keysRestored: 0, error: '檔案格式不是有效的 CubeLingua 備份檔。' };
    }
    let count = 0;
    for (const key of KEYS_TO_BACKUP) {
      const val = parsed.data[key];
      if (typeof val === 'string') {
        localStorage.setItem(key, val);
        count++;
      }
    }
    return { ok: true, keysRestored: count };
  } catch {
    return { ok: false, keysRestored: 0, error: '無法解析 JSON 檔案，請確認是否選錯檔案。' };
  }
}
