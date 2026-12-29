import React, { useEffect, useState } from 'react';
import { CheckCircle2, Compass, Sparkles, X, XCircle } from 'lucide-react';
import {
  DIFFICULTY_META,
  DifficultyLevel,
  VocabEntry,
  loadAllVocabPacks,
} from '../data/vocabBank';
import { playCorrectDing, playLevelWinFanfare, playWrongBuzz } from './gameSfx';

interface DiagnosticQuizModalProps {
  onApplyResult: (level: DifficultyLevel, estVocab: number) => void;
  onClose: () => void;
}

const TOTAL_DIAGNOSTIC_Q = 20;

const EST_VOCAB_BY_LEVEL: Record<DifficultyLevel, number> = {
  1: 1500,
  2: 3000,
  3: 5000,
  4: 7500,
  5: 9500,
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const DiagnosticQuizModal: React.FC<DiagnosticQuizModalProps> = ({
  onApplyResult,
  onClose,
}) => {
  const [poolByLevel, setPoolByLevel] = useState<Record<DifficultyLevel, VocabEntry[]> | null>(null);
  const [qIndex, setQIndex] = useState<number>(0);
  const [currentLevel, setCurrentLevel] = useState<DifficultyLevel>(2);
  const [usedIds, setUsedIds] = useState<Set<string>>(() => new Set());
  const [target, setTarget] = useState<VocabEntry | null>(null);
  const [options, setOptions] = useState<VocabEntry[]>([]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [historyLevels, setHistoryLevels] = useState<number[]>([]);
  const [finished, setFinished] = useState<boolean>(false);

  const pickQuestionAtLevel = (
    pools: Record<DifficultyLevel, VocabEntry[]>,
    lvl: DifficultyLevel,
    seen: Set<string>
  ) => {
    const bucket = pools[lvl].length >= 4 ? pools[lvl] : Object.values(pools).flat();
    const unused = bucket.filter((e) => !seen.has(e.id));
    const chosenPool = unused.length > 0 ? unused : bucket;
    const picked = chosenPool[Math.floor(Math.random() * chosenPool.length)];
    const allFlat = Object.values(pools).flat();
    const distractors = shuffle(allFlat.filter((e) => e.id !== picked.id)).slice(0, 3);
    setTarget(picked);
    setOptions(shuffle([picked, ...distractors]));
    setPickedId(null);
    setUsedIds(new Set([...seen, picked.id]));
  };

  useEffect(() => {
    loadAllVocabPacks().then((all) => {
      const grouped: Record<DifficultyLevel, VocabEntry[]> = { 1: [], 2: [], 3: [], 4: [], 5: [] };
      for (const e of all) {
        grouped[e.difficulty].push(e);
      }
      setPoolByLevel(grouped);
      pickQuestionAtLevel(grouped, 2, new Set());
    });
  }, []);

  const handleSelect = (optId: string) => {
    if (!target || pickedId !== null || !poolByLevel) return;
    setPickedId(optId);
    const isRight = optId === target.id;
    if (isRight) playCorrectDing(1);
    else playWrongBuzz();

    const earnedScoreForThisQ = isRight ? currentLevel : Math.max(1, currentLevel - 1);
    const nextHistory = [...historyLevels, earnedScoreForThisQ];
    setHistoryLevels(nextHistory);

    const nextLvl = (
      isRight ? Math.min(5, currentLevel + 1) : Math.max(1, currentLevel - 1)
    ) as DifficultyLevel;
    setCurrentLevel(nextLvl);

    window.setTimeout(() => {
      if (qIndex + 1 >= TOTAL_DIAGNOSTIC_Q) {
        const avg = nextHistory.reduce((s, n) => s + n, 0) / nextHistory.length;
        const recommended = Math.min(5, Math.max(1, Math.round(avg))) as DifficultyLevel;
        playLevelWinFanfare();
        setCurrentLevel(recommended);
        setFinished(true);
      } else {
        setQIndex((i) => i + 1);
        pickQuestionAtLevel(poolByLevel, nextLvl, usedIds);
      }
    }, 520);
  };

  const finalMeta = DIFFICULTY_META[currentLevel];
  const estVocab = EST_VOCAB_BY_LEVEL[currentLevel];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Compass size={20} color="#38bdf8" />
            <h2 style={{ margin: 0, fontSize: '1.16rem' }}>20 題程度診斷定級</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="跳過診斷">
            <X size={16} />
          </button>
        </div>

        {finished ? (
          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <span className="quiz-type-tag" style={{ color: finalMeta.color, borderColor: finalMeta.border }}>
              推薦起點：{finalMeta.label}（{finalMeta.cefr}）
            </span>
            <h3 style={{ margin: '14px 0 6px', fontSize: '1.45rem' }}>
              預估字彙量約 {estVocab.toLocaleString()} 字族
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              圖鑑預設將先帶你從 <strong>{finalMeta.label}</strong> 難度開始（隨時都能自由跳級挑戰其他程度）。
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
              <button
                type="button"
                className="tab-btn active"
                onClick={() => {
                  onApplyResult(currentLevel, estVocab);
                  onClose();
                }}
              >
                <Sparkles size={15} /> 套用建議起點
              </button>
            </div>
          </div>
        ) : !poolByLevel || !target ? (
          <div style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
            準備自適應題目中...
          </div>
        ) : (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}>
              <span>難度適應：{DIFFICULTY_META[target.difficulty].label}</span>
              <span>第 {qIndex + 1} / {TOTAL_DIAGNOSTIC_Q} 題</span>
            </div>
            <div className="round-progress-track" style={{ marginBottom: 16 }}>
              <div
                className="round-progress-fill"
                style={{ width: `${((qIndex + 1) / TOTAL_DIAGNOSTIC_Q) * 100}%` }}
              />
            </div>

            <div style={{ textAlign: 'center', padding: '12px 0 18px' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800 }}>{target.word}</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {target.partOfSpeech}
              </div>
            </div>

            <div className="quiz-options">
              {options.map((opt, idx) => {
                const isSelected = pickedId === opt.id;
                const isTarget = opt.id === target.id;
                const cls = pickedId
                  ? isTarget
                    ? 'correct'
                    : isSelected
                    ? 'wrong'
                    : ''
                  : '';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={pickedId !== null}
                    className={`quiz-option-btn ${cls}`}
                    onClick={() => handleSelect(opt.id)}
                  >
                    <span className="option-index">{String.fromCharCode(65 + idx)}</span>
                    <div style={{ textAlign: 'left', fontWeight: 700, flex: 1 }}>
                      {opt.meaningZh}
                    </div>
                    {pickedId && isTarget && <CheckCircle2 size={17} color="#4ade80" />}
                    {pickedId && !isTarget && isSelected && <XCircle size={17} color="#f87171" />}
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="icon-btn" onClick={onClose}>
                先跳過，之後再測
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
