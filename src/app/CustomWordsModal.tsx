import React, { useMemo, useState } from 'react';
import { Check, PlusCircle, Trash2, X } from 'lucide-react';
import { DIFFICULTY_META, DifficultyLevel, VocabExamTrack } from '../data/vocabBank';
import { CustomWordItem, parseBulkWordLines } from './customWords';

interface CustomWordsModalProps {
  customWords: CustomWordItem[];
  onAddWords: (newItems: CustomWordItem[]) => void;
  onRemoveWord: (id: string) => void;
  onClose: () => void;
}

export const CustomWordsModal: React.FC<CustomWordsModalProps> = ({
  customWords,
  onAddWords,
  onRemoveWord,
  onClose,
}) => {
  const [rawText, setRawText] = useState('');
  const [exam, setExam] = useState<VocabExamTrack>('shared');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(3);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const parsed = useMemo(() => parseBulkWordLines(rawText), [rawText]);
  const validLines = parsed.filter((p) => p.valid);
  const invalidLines = parsed.filter((p) => !p.valid);

  const handleImport = () => {
    if (validLines.length === 0) return;
    const now = new Date().toISOString();
    const existingSet = new Set(customWords.map((c) => c.word.toLowerCase()));
    const toAdd: CustomWordItem[] = [];
    for (const line of validLines) {
      if (existingSet.has(line.word.toLowerCase())) continue;
      existingSet.add(line.word.toLowerCase());
      toAdd.push({
        id: `custom-${line.word.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}-${toAdd.length}`,
        word: line.word,
        partOfSpeech: 'n./v.',
        meaningZh: line.meaningZh,
        exampleEn: `Practice using "${line.word}" in context today.`,
        exampleZh: `今日情境複習：${line.word}（${line.meaningZh}）`,
        exams: exam,
        difficulty,
        addedAt: now,
      });
    }
    onAddWords(toAdd);
    setRawText('');
    setSavedNotice(`✅ 已加入 ${toAdd.length} 個自訂單字到圖鑑與複習池！`);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 620 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PlusCircle size={20} color="#2dd4bf" />
            <h2 style={{ margin: 0, fontSize: '1.16rem' }}>匯入自訂單字（免費開放）</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="關閉">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>
          每行貼上一個單字（格式如 <code>resilient - 有韌性的</code> 或只貼英文單字），確認預覽後即可加入圖鑑與 FSRS 複習。
        </p>

        <textarea
          rows={5}
          className="quiz-select"
          style={{ width: '100%', padding: 12, fontFamily: 'inherit', resize: 'vertical' }}
          placeholder={'resilient - 有韌性的\nfluctuate - 上下波動\nprocurement - 企業採購'}
          value={rawText}
          onChange={(e) => {
            setRawText(e.target.value);
            setSavedNotice(null);
          }}
        />

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          <select
            className="quiz-select"
            value={exam}
            onChange={(e) => setExam(e.target.value as VocabExamTrack)}
          >
            <option value="shared">雙考共用</option>
            <option value="toeic">TOEIC 多益</option>
            <option value="ielts">IELTS 雅思</option>
          </select>

          <select
            className="quiz-select"
            value={difficulty}
            onChange={(e) => setDifficulty(Number(e.target.value) as DifficultyLevel)}
          >
            {([1, 2, 3, 4, 5] as DifficultyLevel[]).map((lvl) => (
              <option key={lvl} value={lvl}>
                {DIFFICULTY_META[lvl].label} ({DIFFICULTY_META[lvl].cefr})
              </option>
            ))}
          </select>
        </div>

        {parsed.length > 0 && (
          <div style={{ marginTop: 12, padding: 10, borderRadius: 12, background: 'var(--bg-inset)', fontSize: '0.82rem' }}>
            <div style={{ fontWeight: 700, color: 'var(--text-teal)' }}>
              預覽結果：可匯入 {validLines.length} 筆
              {invalidLines.length > 0 ? ` · 無法辨識 ${invalidLines.length} 筆` : ''}
            </div>
            {invalidLines.length > 0 && (
              <div style={{ color: '#f87171', marginTop: 6 }}>
                無法辨識（將略過）：
                {invalidLines.map((inv, idx) => (
                  <div key={idx}>• {inv.raw}（{inv.reason}）</div>
                ))}
              </div>
            )}
          </div>
        )}

        {savedNotice && (
          <div style={{ marginTop: 10, fontSize: '0.86rem', color: '#4ade80', fontWeight: 700 }}>
            {savedNotice}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
          <button
            type="button"
            className="tab-btn active"
            disabled={validLines.length === 0}
            onClick={handleImport}
          >
            <Check size={15} /> 確認匯入 ({validLines.length})
          </button>
        </div>

        {customWords.length > 0 && (
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 8 }}>
              目前已匯入自訂單字（{customWords.length} 個）
            </div>
            <div style={{ maxHeight: 160, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {customWords.map((cw) => (
                <div
                  key={cw.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '6px 10px',
                    borderRadius: 10,
                    background: 'var(--bg-inset)',
                    fontSize: '0.84rem',
                  }}
                >
                  <span>
                    <strong>{cw.word}</strong> — {cw.meaningZh}
                  </span>
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ padding: '4px 8px' }}
                    onClick={() => onRemoveWord(cw.id)}
                    aria-label={`刪除 ${cw.word}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
