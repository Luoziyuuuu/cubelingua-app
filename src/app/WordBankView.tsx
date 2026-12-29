import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  PlusCircle,
  Search,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_META,
  DifficultyLevel,
  EXAM_TRACK_META,
  VOCAB_PACKS,
  VocabCategoryId,
  VocabEntry,
  VocabExamTrack,
  loadAllVocabPacks,
  loadVocabPack,
} from '../data/vocabBank';
import { getRootWordAudioUrl } from '../data/audioManifest';
import { VocabVectorBadge, preloadEmojiSprites } from '../components/VocabVectorBadge';
import { RootMotionGraphic } from '../components/RootMotionGraphic';
import { CubeLoadout, WORDS_PER_STAR } from './gameState';
import { CustomWordItem, customWordsToVocabEntries } from './customWords';
import { speakEnglish } from './speech';
import { Grade, Rating, StoredReviewState, formatDueDelta } from './fsrsHelper';
import { playCorrectDing, playLevelWinFanfare, playWrongBuzz } from './gameSfx';

interface WordBankViewProps {
  initialCategory?: VocabCategoryId | 'all';
  initialExam?: VocabExamTrack | 'all';
  initialDifficulty?: DifficultyLevel | 'all';
  autoStartQuizNonce?: number;
  reviewMap: Record<string, StoredReviewState>;
  customWords: CustomWordItem[];
  onOpenCustomImport: () => void;
  onRate: (id: string, rating: Grade) => void;
  onEarnCoins?: (coins: number, isNewWord?: boolean) => void;
  loadout?: CubeLoadout;
}

interface ThemeQuizQuestion {
  target: VocabEntry;
  options: VocabEntry[];
}

const PAGE_SIZE = 24;
const THEME_QUIZ_LEN = 8;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const WordBankView: React.FC<WordBankViewProps> = ({
  initialCategory = 'all',
  initialExam = 'all',
  initialDifficulty = 'all',
  autoStartQuizNonce,
  reviewMap,
  customWords,
  onOpenCustomImport,
  onRate,
  onEarnCoins,
  loadout,
}) => {
  const [category, setCategory] = useState<VocabCategoryId | 'all'>(initialCategory);
  const [examFilter, setExamFilter] = useState<VocabExamTrack | 'all'>(initialExam);
  const [diffFilter, setDiffFilter] = useState<DifficultyLevel | 'all'>(initialDifficulty);
  const [entries, setEntries] = useState<VocabEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [animPreviewEntry, setAnimPreviewEntry] = useState<VocabEntry | null>(null);
  const [animFrame, setAnimFrame] = useState<number>(0);

  useEffect(() => {
    setExamFilter(initialExam);
  }, [initialExam]);

  useEffect(() => {
    setDiffFilter(initialDifficulty);
  }, [initialDifficulty]);

  useEffect(() => {
    if (!animPreviewEntry) return;
    let rafId = 0;
    const start = performance.now();
    const loop = (now: number) => {
      setAnimFrame(Math.floor(((now - start) / 1000) * 30) % 150);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [animPreviewEntry]);

  useEffect(() => {
    preloadEmojiSprites();
  }, []);

  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [quizQueue, setQuizQueue] = useState<ThemeQuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const promise =
      category === 'all' ? loadAllVocabPacks() : loadVocabPack(category);
    promise.then((list) => {
      if (!cancelled) {
        const customEntries =
          category === 'all' || category === 'daily'
            ? customWordsToVocabEntries(customWords)
            : [];
        setEntries([...customEntries, ...list]);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [category, customWords]);

  const matchesFilters = (
    item: VocabEntry,
    examOpt: VocabExamTrack | 'all',
    diffOpt: DifficultyLevel | 'all',
    q: string
  ) => {
    if (examOpt !== 'all') {
      // Exam track includes shared core + exam-specific when browsing an exam path
      if (examOpt === 'toeic' && item.exams === 'ielts') return false;
      if (examOpt === 'ielts' && item.exams === 'toeic') return false;
      if (examOpt === 'shared' && item.exams !== 'shared') return false;
    }
    if (diffOpt !== 'all' && item.difficulty !== diffOpt) return false;
    if (!q) return true;
    return (
      item.word.toLowerCase().includes(q) ||
      item.meaningZh.toLowerCase().includes(q) ||
      (item.rootTag?.toLowerCase().includes(q) ?? false)
    );
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => matchesFilters(item, examFilter, diffFilter, q));
  }, [entries, examFilter, diffFilter, searchQuery]);

  const examCounts = useMemo(() => {
    const counts: Record<VocabExamTrack, number> = { shared: 0, toeic: 0, ielts: 0 };
    for (const item of entries) {
      counts[item.exams] += 1;
    }
    return counts;
  }, [entries]);

  const diffCounts = useMemo(() => {
    const counts: Record<DifficultyLevel, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const item of entries) {
      if (examFilter === 'toeic' && item.exams === 'ielts') continue;
      if (examFilter === 'ielts' && item.exams === 'toeic') continue;
      if (examFilter === 'shared' && item.exams !== 'shared') continue;
      counts[item.difficulty] += 1;
    }
    return counts;
  }, [entries, examFilter]);

  const startThemeQuiz = (
    overrideDiff?: DifficultyLevel | 'all',
    overrideExam?: VocabExamTrack | 'all'
  ) => {
    const nextDiff = overrideDiff !== undefined ? overrideDiff : diffFilter;
    const nextExam = overrideExam !== undefined ? overrideExam : examFilter;
    const pool = entries.filter((item) => matchesFilters(item, nextExam, nextDiff, ''));
    if (pool.length < 4) return;
    if (overrideDiff !== undefined) setDiffFilter(nextDiff);
    if (overrideExam !== undefined) setExamFilter(nextExam);

    const targets = shuffle(pool).slice(0, Math.min(THEME_QUIZ_LEN, pool.length));
    const questions: ThemeQuizQuestion[] = targets.map((target) => {
      const distractors = shuffle(entries.filter((w) => w.id !== target.id)).slice(0, 3);
      return {
        target,
        options: shuffle([target, ...distractors]),
      };
    });
    setQuizQueue(questions);
    setQuizIndex(0);
    setPickedId(null);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizActive(true);
  };

  useEffect(() => {
    if (!autoStartQuizNonce || loading || entries.length < 4) return;
    startThemeQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartQuizNonce, loading, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const playWord = (item: VocabEntry) => {
    const slug = item.word.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    speakEnglish(item.word, getRootWordAudioUrl(slug));
  };

  const currentPackMeta = VOCAB_PACKS.find((p) => p.id === category);

  // ==================== INLINE THEME & DIFFICULTY QUIZ ====================
  if (quizActive && quizQueue.length > 0) {
    const currentQ = quizQueue[quizIndex];
    const answered = pickedId !== null;
    const isRight = pickedId === currentQ.target.id;

    return (
      <div className="panel" style={{ maxWidth: 680, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="icon-btn" onClick={() => setQuizActive(false)}>
            <ArrowLeft size={15} /> 回圖鑑
          </button>
          <span className="quiz-type-tag">
            {currentPackMeta?.title ?? '全部主題'} · {examFilter === 'all' ? '全部路徑' : EXAM_TRACK_META[examFilter].label} ·{' '}
            {diffFilter === 'all' ? 'L1–L5' : DIFFICULTY_META[diffFilter].label}
          </span>
          {!quizFinished && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 700 }}>
              {quizIndex + 1} / {quizQueue.length}
            </span>
          )}
        </div>

        {/* Inline Level Switcher inside Quiz */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center', marginBottom: 14, justifyContent: 'center' }}>
          <button
            type="button"
            className={`icon-btn ${diffFilter === 'all' ? 'btn-teal-active' : ''}`}
            style={{ fontSize: '0.74rem', padding: '4px 8px' }}
            onClick={() => startThemeQuiz('all')}
          >
            全程度
          </button>
          {([1, 2, 3, 4, 5] as DifficultyLevel[]).map((lvl) => {
            const meta = DIFFICULTY_META[lvl];
            const active = diffFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                className="icon-btn"
                disabled={diffCounts[lvl] < 4}
                style={{
                  fontSize: '0.74rem',
                  padding: '4px 8px',
                  color: active ? meta.color : 'var(--text-secondary)',
                  background: active ? meta.bg : undefined,
                  borderColor: active ? meta.border : undefined,
                  fontWeight: active ? 800 : 600,
                }}
                onClick={() => startThemeQuiz(lvl)}
              >
                {meta.label}
              </button>
            );
          })}
        </div>

        {quizFinished ? (
          <div style={{ textAlign: 'center', padding: '20px 10px' }}>
            <h2 style={{ margin: '0 0 8px' }}>難度快測完成！</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              答對 <strong style={{ color: 'var(--text-teal)' }}>{quizScore} / {quizQueue.length}</strong> 題
              （獲得 <strong style={{ color: '#fbbf24' }}>+{quizScore} 🪙 · 集星 +{quizScore}</strong>）
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
              <button type="button" className="tab-btn active" onClick={() => startThemeQuiz()}>
                再測一組新題目
              </button>
              <button type="button" className="tab-btn" onClick={() => setQuizActive(false)}>
                返回圖鑑
              </button>
            </div>
          </div>
        ) : (
          <>
            <div
              className="quiz-stage"
              style={{
                minHeight: 122,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <VocabVectorBadge entry={currentQ.target} size={102} />
            </div>

            <div style={{ textAlign: 'center', padding: '4px 0 16px' }}>
              <div style={{ fontSize: '2.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {currentQ.target.word}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                <span>{currentQ.target.partOfSpeech}</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    color: DIFFICULTY_META[currentQ.target.difficulty].color,
                    background: DIFFICULTY_META[currentQ.target.difficulty].bg,
                    border: `1px solid ${DIFFICULTY_META[currentQ.target.difficulty].border}`,
                  }}
                >
                  {DIFFICULTY_META[currentQ.target.difficulty].label}
                </span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    color: EXAM_TRACK_META[currentQ.target.exams].color,
                    background: EXAM_TRACK_META[currentQ.target.exams].bg,
                    border: `1px solid ${EXAM_TRACK_META[currentQ.target.exams].border}`,
                  }}
                >
                  {EXAM_TRACK_META[currentQ.target.exams].emoji} {EXAM_TRACK_META[currentQ.target.exams].label}
                </span>
              </div>
              <div>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ marginTop: 10 }}
                  onClick={() => playWord(currentQ.target)}
                >
                  <Volume2 size={15} /> 聽發音
                </button>
              </div>
            </div>

            <div className="quiz-options">
              {currentQ.options.map((opt, idx) => {
                const isSelected = pickedId === opt.id;
                const isTarget = opt.id === currentQ.target.id;
                const stateClass = answered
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
                    disabled={answered}
                    className={`quiz-option-btn ${stateClass}`}
                    onClick={() => {
                      setPickedId(opt.id);
                      const ok = opt.id === currentQ.target.id;
                      if (ok) {
                        playCorrectDing(1);
                        setQuizScore((s) => s + 1);
                        const fsrsKey = `wb-${currentQ.target.word.toLowerCase()}`;
                        onEarnCoins?.(1, !reviewMap[fsrsKey]);
                      } else {
                        playWrongBuzz();
                      }
                      playWord(currentQ.target);
                    }}
                  >
                    <span className="option-index">{String.fromCharCode(65 + idx)}</span>
                    <div style={{ textAlign: 'left', fontWeight: 700, fontSize: '1rem' }}>
                      {opt.meaningZh}
                    </div>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div style={{ marginTop: 16 }}>
                <div className="next-q-inline-bar" style={{ marginTop: 0, marginBottom: 12 }}>
                  <div>
                    {isRight ? (
                      <span style={{ color: '#4ade80', display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                        <CheckCircle2 size={18} /> 答對了！+1 🪙 · 集字 +1/{WORDS_PER_STAR} ⭐
                      </span>
                    ) : (
                      <span style={{ color: '#f87171', display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                        <XCircle size={18} /> 正解：{currentQ.target.meaningZh}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="tab-btn active"
                    onClick={() => {
                      if (quizIndex + 1 >= quizQueue.length) {
                        playLevelWinFanfare();
                        setQuizFinished(true);
                      } else {
                        setQuizIndex((i) => i + 1);
                        setPickedId(null);
                      }
                    }}
                  >
                    {quizIndex + 1 >= quizQueue.length ? '查看結果 🎉' : '下一題 →'}
                  </button>
                </div>

                <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)', borderLeft: '4px solid #38bdf8' }}>
                  <div style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>{currentQ.target.exampleEn}</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4 }}>{currentQ.target.exampleZh}</div>
                  <div className="fsrs-row" style={{ marginTop: 10 }}>
                    <button type="button" className="fsrs-btn again" onClick={() => onRate(`wb-${currentQ.target.word.toLowerCase()}`, Rating.Again)}>忘記</button>
                    <button type="button" className="fsrs-btn hard" onClick={() => onRate(`wb-${currentQ.target.word.toLowerCase()}`, Rating.Hard)}>困難</button>
                    <button type="button" className="fsrs-btn good" onClick={() => onRate(`wb-${currentQ.target.word.toLowerCase()}`, Rating.Good)}>記得</button>
                    <button type="button" className="fsrs-btn easy" onClick={() => onRate(`wb-${currentQ.target.word.toLowerCase()}`, Rating.Easy)}>簡單</button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="wordbank-wrap">
      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="quiz-controls-bar">
          <div className="control-group">
            <label htmlFor="wb-pack-select" className="control-label">主題</label>
            <select
              id="wb-pack-select"
              className="quiz-select"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as VocabCategoryId | 'all');
                setDiffFilter('all');
                setPage(1);
              }}
            >
              <option value="all">全部主題合輯（{VOCAB_PACKS.reduce((s, p) => s + p.countHint, 0) + customWords.length} 字）</option>
              {VOCAB_PACKS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}（{p.countHint} 字）
                </option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <Search size={16} color="var(--text-muted)" />
            <input
              type="search"
              className="quiz-select"
              placeholder="搜尋英文、中文或詞根..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <button
            type="button"
            className="tab-btn active"
            disabled={loading || filtered.length < 4}
            onClick={() => startThemeQuiz()}
          >
            <Sparkles size={16} /> 依目前條件測驗
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onOpenCustomImport}
          >
            <PlusCircle size={15} /> 匯入自訂單字
          </button>
        </div>

        {/* Row 1: Exam Track Filter (Shared / TOEIC / IELTS) */}
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>路徑：</span>
          <button
            type="button"
            className={`icon-btn ${examFilter === 'all' ? 'btn-teal-active' : ''}`}
            style={{ fontSize: '0.76rem', padding: '4px 9px' }}
            onClick={() => {
              setExamFilter('all');
              setPage(1);
            }}
          >
            全部 ({entries.length})
          </button>
          {(['shared', 'toeic', 'ielts'] as VocabExamTrack[]).map((ex) => {
            const meta = EXAM_TRACK_META[ex];
            const active = examFilter === ex;
            const count =
              ex === 'shared'
                ? examCounts.shared
                : ex === 'toeic'
                ? examCounts.shared + examCounts.toeic
                : examCounts.shared + examCounts.ielts;
            return (
              <button
                key={ex}
                type="button"
                className="icon-btn"
                style={{
                  fontSize: '0.76rem',
                  padding: '4px 9px',
                  color: active ? meta.color : 'var(--text-secondary)',
                  background: active ? meta.bg : undefined,
                  borderColor: active ? meta.border : undefined,
                  fontWeight: active ? 800 : 600,
                }}
                onClick={() => {
                  if (count === 0 && category !== 'all') setCategory('all');
                  setExamFilter(ex);
                  setPage(1);
                }}
              >
                {meta.emoji} {meta.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Row 2: 5-Level Difficulty Filter (L1..L5) */}
        <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>難度：</span>
          <button
            type="button"
            className={`icon-btn ${diffFilter === 'all' ? 'btn-teal-active' : ''}`}
            style={{ fontSize: '0.76rem', padding: '4px 9px' }}
            onClick={() => {
              setDiffFilter('all');
              setPage(1);
            }}
          >
            L1–L5
          </button>
          {([1, 2, 3, 4, 5] as DifficultyLevel[]).map((lvl) => {
            const meta = DIFFICULTY_META[lvl];
            const active = diffFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                className="icon-btn"
                style={{
                  fontSize: '0.76rem',
                  padding: '4px 9px',
                  color: active ? meta.color : 'var(--text-secondary)',
                  background: active ? meta.bg : undefined,
                  borderColor: active ? meta.border : undefined,
                  fontWeight: active ? 800 : 600,
                }}
                onClick={() => {
                  if (diffCounts[lvl] === 0 && category !== 'all') setCategory('all');
                  setDiffFilter(lvl);
                  setPage(1);
                }}
              >
                {meta.label} ({diffCounts[lvl]})
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 8, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {filtered.length} 個單字 · 第 {safePage} / {totalPages} 頁
        </div>
      </div>

      {loading ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          載入單字圖鑑中...
        </div>
      ) : visible.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          找不到符合條件的單字，試試切換「全部主題合輯」或放寬篩選條件。
        </div>
      ) : (
        <>
          <div className="wb-grid">
            {visible.map((item) => {
              const fsrsKey = `wb-${item.word.toLowerCase()}`;
              const review = reviewMap[fsrsKey];
              const dMeta = DIFFICULTY_META[item.difficulty];
              const eMeta = EXAM_TRACK_META[item.exams];
              return (
                <div key={item.id} className="wb-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <VocabVectorBadge entry={item} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '1.14rem', fontWeight: 800, color: 'var(--text-primary)', wordBreak: 'break-word' }}>
                          {item.word}{' '}
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                            {item.partOfSpeech}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-gold)', marginTop: 2 }}>
                          {item.meaningZh}
                        </div>
                      </div>
                    </div>
                    <button type="button" className="icon-btn" onClick={() => playWord(item)} title="唸出單字">
                      <Volume2 size={15} />
                    </button>
                  </div>

                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                        color: dMeta.color,
                        background: dMeta.bg,
                        border: `1px solid ${dMeta.border}`,
                      }}
                    >
                      {dMeta.label}
                    </span>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                        color: eMeta.color,
                        background: eMeta.bg,
                        border: `1px solid ${eMeta.border}`,
                      }}
                    >
                      {eMeta.emoji} {eMeta.label}
                    </span>
                    {item.rootTag && (
                      <span className="morpheme-pill highlight" style={{ fontSize: '0.74rem' }}>
                        {item.rootTag}
                      </span>
                    )}
                    {item.animation && (
                      <button
                        type="button"
                        className="icon-btn btn-teal-active"
                        style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                        onClick={() => {
                          setAnimPreviewEntry(item);
                          playWord(item);
                        }}
                      >
                        <Play size={11} /> 動畫
                      </button>
                    )}
                  </div>

                  <div style={{ marginTop: 10, padding: '8px 10px', borderRadius: 10, background: 'var(--bg-inset)', fontSize: '0.84rem', lineHeight: 1.45 }}>
                    <div style={{ color: 'var(--text-primary)' }}>{item.exampleEn}</div>
                    <div style={{ color: 'var(--text-muted)', marginTop: 4, fontSize: '0.78rem' }}>{item.exampleZh}</div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10, gap: 6 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ fontSize: '0.76rem', padding: '5px 9px' }}
                      onClick={() => speakEnglish(item.exampleEn)}
                    >
                      <BookOpen size={13} /> 唸例句
                    </button>

                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      {review && (
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-teal)' }}>
                          {formatDueDelta(review.card.due)}
                        </span>
                      )}
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ fontSize: '0.74rem', padding: '4px 8px' }}
                        onClick={() => onRate(fsrsKey, Rating.Good)}
                        title="加入 FSRS 記憶追蹤"
                      >
                        {review ? '已記' : '+ 複習'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 22 }}>
              <button
                type="button"
                className="icon-btn"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={16} /> 上一頁
              </button>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                className="icon-btn"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                下一頁 <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}

      {animPreviewEntry && (
        <div className="modal-backdrop" onClick={() => setAnimPreviewEntry(null)}>
          <div className="modal-card" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: '1.18rem' }}>
                {animPreviewEntry.word} — {animPreviewEntry.meaningZh}
              </h3>
              <button className="icon-btn" onClick={() => setAnimPreviewEntry(null)} aria-label="關閉">
                <X size={16} />
              </button>
            </div>

            <div className="quiz-stage" style={{ minHeight: 190 }}>
              <RootMotionGraphic
                animation={animPreviewEntry.animation ?? 'root-spin'}
                frame={animFrame}
                fps={30}
                durationInFrames={150}
                loadout={loadout}
              />
            </div>

            {animPreviewEntry.parts && (
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                {animPreviewEntry.parts.map((p, idx) => (
                  <span key={idx} className={`morpheme-pill ${p.highlight ? 'highlight' : ''}`}>
                    <strong>{p.text}</strong> {p.meaning}
                  </span>
                ))}
              </div>
            )}

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
              <button type="button" className="tab-btn active" onClick={() => playWord(animPreviewEntry)}>
                <Volume2 size={16} /> 再唸一次
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
