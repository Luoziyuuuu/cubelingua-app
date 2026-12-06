import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  Search,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  VOCAB_LEVEL_META,
  VOCAB_PACKS,
  VocabCategoryId,
  VocabEntry,
  VocabLevel,
  loadAllVocabPacks,
  loadVocabPack,
} from '../data/vocabBank';
import { getRootWordAudioUrl } from '../data/audioManifest';
import { VocabVectorBadge, preloadEmojiSprites } from '../components/VocabVectorBadge';
import { RootMotionGraphic } from '../components/RootMotionGraphic';
import { CubeLoadout, WORDS_PER_STAR } from './gameState';
import { speakEnglish } from './speech';
import { Grade, Rating, StoredReviewState, formatDueDelta } from './fsrsHelper';
import { playCorrectDing, playLevelWinFanfare, playWrongBuzz } from './gameSfx';

interface WordBankViewProps {
  initialCategory?: VocabCategoryId | 'all';
  autoStartQuizNonce?: number;
  reviewMap: Record<string, StoredReviewState>;
  onRate: (id: string, rating: Grade) => void;
  onEarnCoins?: (coins: number) => void;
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
  autoStartQuizNonce,
  reviewMap,
  onRate,
  onEarnCoins,
  loadout,
}) => {
  const [category, setCategory] = useState<VocabCategoryId | 'all'>(initialCategory);
  const [levelFilter, setLevelFilter] = useState<VocabLevel | 'all'>('all');
  const [entries, setEntries] = useState<VocabEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [animPreviewEntry, setAnimPreviewEntry] = useState<VocabEntry | null>(null);
  const [animFrame, setAnimFrame] = useState<number>(0);

  useEffect(() => {
    if (!animPreviewEntry) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsedSec = (now - start) / 1000;
      setAnimFrame((elapsedSec * 30) % 150);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [animPreviewEntry]);

  // Standalone Theme Quick Quiz state (completely separate from Root Quest)
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [quizQueue, setQuizQueue] = useState<ThemeQuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  useEffect(() => {
    preloadEmojiSprites();
  }, []);

  useEffect(() => {
    setCategory(initialCategory);
    setPage(1);
  }, [initialCategory]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const promise =
      category === 'all' ? loadAllVocabPacks() : loadVocabPack(category);
    promise.then((list) => {
      if (!cancelled) {
        setEntries(list);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [category]);

  const levelCounts = useMemo(() => {
    const counts: Record<VocabLevel, number> = { basic: 0, toeic: 0, ielts: 0 };
    for (const item of entries) {
      counts[item.level] += 1;
    }
    return counts;
  }, [entries]);

  const startThemeQuiz = (sourceList: VocabEntry[], overrideLevel?: VocabLevel | 'all') => {
    const pool =
      overrideLevel && overrideLevel !== 'all'
        ? sourceList.filter((item) => item.level === overrideLevel)
        : sourceList;
    if (pool.length < 4) return;
    if (overrideLevel !== undefined) setLevelFilter(overrideLevel);
    const targets = shuffle(pool).slice(0, Math.min(THEME_QUIZ_LEN, pool.length));
    const questions: ThemeQuizQuestion[] = targets.map((target) => {
      const distractors = shuffle(pool.filter((w) => w.id !== target.id)).slice(0, 3);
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
    startThemeQuiz(entries);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartQuizNonce, loading, category]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaningZh.toLowerCase().includes(q) ||
        (item.rootTag?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [entries, levelFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const playWord = (item: VocabEntry) => {
    const slug = item.word.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    speakEnglish(item.word, getRootWordAudioUrl(slug));
  };

  const currentPackMeta = VOCAB_PACKS.find((p) => p.id === category);

  // ==================== INLINE THEME QUICK QUIZ VIEW ====================
  if (quizActive && quizQueue.length > 0) {
    const currentQ = quizQueue[quizIndex];
    const answered = pickedId !== null;
    const isRight = pickedId === currentQ.target.id;

    return (
      <div className="panel" style={{ maxWidth: 680, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setQuizActive(false)}
          >
            <ArrowLeft size={15} /> 回圖鑑
          </button>
          <span className="quiz-type-tag">
            {currentPackMeta?.title ?? '全部主題'} ·{' '}
            {levelFilter === 'all'
              ? '全部難度'
              : `${VOCAB_LEVEL_META[levelFilter].emoji} ${VOCAB_LEVEL_META[levelFilter].label}`}
          </span>
          {!quizFinished && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 700 }}>
              {quizIndex + 1} / {quizQueue.length}
            </span>
          )}
        </div>

        {/* Inline Difficulty Switcher inside Theme Quiz */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 14, justifyContent: 'center' }}>
          <button
            type="button"
            className={`icon-btn ${levelFilter === 'all' ? 'btn-teal-active' : ''}`}
            style={{ fontSize: '0.74rem', padding: '4px 9px' }}
            onClick={() => startThemeQuiz(entries, 'all')}
          >
            全部難度
          </button>
          {(['basic', 'toeic', 'ielts'] as VocabLevel[]).map((lvl) => {
            const meta = VOCAB_LEVEL_META[lvl];
            const active = levelFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                className="icon-btn"
                disabled={levelCounts[lvl] < 4}
                style={{
                  fontSize: '0.74rem',
                  padding: '4px 9px',
                  color: active ? meta.color : 'var(--text-secondary)',
                  background: active ? meta.bg : undefined,
                  borderColor: active ? meta.border : undefined,
                  fontWeight: active ? 800 : 600,
                }}
                onClick={() => startThemeQuiz(entries, lvl)}
              >
                {meta.emoji} {meta.label}
              </button>
            );
          })}
        </div>

        {quizFinished ? (
          <div style={{ textAlign: 'center', padding: '20px 10px' }}>
            <h2 style={{ margin: '0 0 8px' }}>主題快測完成！</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                答對 <strong style={{ color: 'var(--text-teal)' }}>{quizScore} / {quizQueue.length}</strong> 題
                （獲得 <strong style={{ color: '#fbbf24' }}>+{quizScore} 🪙 · 單字集星能量 +{quizScore}</strong>）
              </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
              <button
                type="button"
                className="tab-btn active"
                onClick={() => startThemeQuiz(filtered.length >= 4 ? filtered : entries)}
              >
                再測一組新題目
              </button>
              <button
                type="button"
                className="tab-btn"
                onClick={() => setQuizActive(false)}
              >
                返回瀏覽圖鑑
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Clean centered word illustration stage for Theme Quick Quiz */}
            <div
              className="quiz-stage"
              style={{
                minHeight: 128,
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <VocabVectorBadge entry={currentQ.target} size={108} />
            </div>

            <div style={{ textAlign: 'center', padding: '4px 0 18px' }}>
              <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {currentQ.target.word}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                <span>{currentQ.target.partOfSpeech}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    color: VOCAB_LEVEL_META[currentQ.target.level].color,
                    background: VOCAB_LEVEL_META[currentQ.target.level].bg,
                    border: `1px solid ${VOCAB_LEVEL_META[currentQ.target.level].border}`,
                  }}
                >
                  {VOCAB_LEVEL_META[currentQ.target.level].emoji} {VOCAB_LEVEL_META[currentQ.target.level].label}
                </span>
              </div>
              <button
                type="button"
                className="icon-btn"
                style={{ marginTop: 10 }}
                onClick={() => playWord(currentQ.target)}
              >
                <Volume2 size={15} /> 聽發音
              </button>
            </div>

            <div className="quiz-options">
              {currentQ.options.map((opt, idx) => {
                let stateClass = '';
                if (answered) {
                  if (opt.id === currentQ.target.id) stateClass = 'correct';
                  else if (opt.id === pickedId) stateClass = 'wrong';
                }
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
                        onEarnCoins?.(1);
                      } else {
                        playWrongBuzz();
                      }
                      playWord(currentQ.target);
                    }}
                  >
                    <span className="option-index">{String.fromCharCode(65 + idx)}</span>
                    <div style={{ textAlign: 'left', fontWeight: 700, fontSize: '1.02rem' }}>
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
                          <CheckCircle2 size={18} /> 答對了！+1 金幣 · 集字 +1/{WORDS_PER_STAR} ⭐
                        </span>
                      ) : (
                      <span style={{ color: '#f87171', display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                        <XCircle size={18} /> 正確意思：{currentQ.target.meaningZh}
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
                  <div>{currentQ.target.exampleEn}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.86rem', marginTop: 4 }}>
                    {currentQ.target.exampleZh}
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
            <label htmlFor="wb-pack-select" className="control-label">
              主題分類
            </label>
            <select
              id="wb-pack-select"
              className="quiz-select"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as VocabCategoryId | 'all');
                setLevelFilter('all');
                setPage(1);
              }}
            >
              <option value="all">全部主題合輯（{VOCAB_PACKS.reduce((s, p) => s + p.countHint, 0)} 字）</option>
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
              placeholder="搜尋英文單字、中文意思或詞根..."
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
            onClick={() => startThemeQuiz(filtered)}
          >
            <Sparkles size={16} /> 立即測驗
          </button>
        </div>

        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>難度：</span>
          <button
            type="button"
            className={`icon-btn ${levelFilter === 'all' ? 'btn-teal-active' : ''}`}
            style={{ fontSize: '0.78rem', padding: '5px 10px' }}
            onClick={() => {
              setLevelFilter('all');
              setPage(1);
            }}
          >
            全部 ({entries.length})
          </button>
          {(['basic', 'toeic', 'ielts'] as VocabLevel[]).map((lvl) => {
            const meta = VOCAB_LEVEL_META[lvl];
            const active = levelFilter === lvl;
            const countInCat = levelCounts[lvl];
            return (
              <button
                key={lvl}
                type="button"
                className="icon-btn"
                style={{
                  fontSize: '0.78rem',
                  padding: '5px 10px',
                  color: active ? meta.color : 'var(--text-secondary)',
                  background: active ? meta.bg : undefined,
                  borderColor: active ? meta.border : undefined,
                  fontWeight: active ? 800 : 600,
                }}
                onClick={() => {
                  if (countInCat === 0 && category !== 'all') {
                    setCategory('all');
                  }
                  setLevelFilter(lvl);
                  setPage(1);
                }}
              >
                {meta.emoji} {meta.label} {countInCat > 0 ? `(${countInCat})` : '· 切換全部'}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span>
            {filtered.length} 個單字 · 第 {safePage} / {totalPages} 頁
          </span>
        </div>
      </div>

      {loading ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          載入單字圖鑑中...
        </div>
      ) : visible.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          找不到符合「{searchQuery}」的單字，試試其他關鍵字或切換「全部主題合輯」。
        </div>
      ) : (
        <>
          <div className="wb-grid">
            {visible.map((item) => {
              const fsrsKey = `wb-${item.word.toLowerCase()}`;
              const review = reviewMap[fsrsKey];
              return (
                <div key={item.id} className="wb-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <VocabVectorBadge entry={item} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '1.16rem', fontWeight: 800, color: 'var(--text-primary)', wordBreak: 'break-word' }}>
                          {item.word}{' '}
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                            {item.partOfSpeech}
                          </span>
                        </div>
                        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-gold)', marginTop: 2 }}>
                          {item.meaningZh}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => playWord(item)}
                      title="唸出單字"
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>

                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 999,
                        color: VOCAB_LEVEL_META[item.level].color,
                        background: VOCAB_LEVEL_META[item.level].bg,
                        border: `1px solid ${VOCAB_LEVEL_META[item.level].border}`,
                      }}
                    >
                      {VOCAB_LEVEL_META[item.level].emoji} {VOCAB_LEVEL_META[item.level].label}
                    </span>
                    {item.rootTag && (
                      <span className="morpheme-pill highlight" style={{ fontSize: '0.78rem' }}>
                        {item.rootTag}
                      </span>
                    )}
                    {item.animation && (
                      <button
                        type="button"
                        className="icon-btn btn-teal-active"
                        style={{ fontSize: '0.74rem', padding: '4px 9px' }}
                        onClick={() => {
                          setAnimPreviewEntry(item);
                          playWord(item);
                        }}
                      >
                        <Play size={12} /> 看方塊動畫
                      </button>
                    )}
                  </div>

                  <div style={{ marginTop: 10, padding: '8px 10px', borderRadius: 10, background: 'var(--bg-inset)', fontSize: '0.86rem', lineHeight: 1.45 }}>
                    <div style={{ color: 'var(--text-primary)' }}>{item.exampleEn}</div>
                    <div style={{ color: 'var(--text-muted)', marginTop: 4, fontSize: '0.8rem' }}>
                      {item.exampleZh}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10, gap: 6 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ fontSize: '0.78rem', padding: '5px 9px' }}
                      onClick={() => speakEnglish(item.exampleEn)}
                    >
                      <BookOpen size={13} /> 唸例句
                    </button>

                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      {review && (
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-teal)' }}>
                          {formatDueDelta(review.card.due)}
                        </span>
                      )}
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ fontSize: '0.78rem', padding: '5px 9px' }}
                        onClick={() => onRate(fsrsKey, Rating.Again)}
                      >
                        {review ? '標記不熟' : '+ 加入複習'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="pagination-bar">
              <button
                type="button"
                className="icon-btn"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <ChevronLeft size={16} /> 上一頁
              </button>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 700 }}>
                第 {safePage} / {totalPages} 頁
              </span>
              <button
                type="button"
                className="icon-btn"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                下一頁 <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}

      {animPreviewEntry && animPreviewEntry.animation && (
        <div className="modal-backdrop" onClick={() => setAnimPreviewEntry(null)}>
          <div className="modal-card" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.3rem', color: 'var(--text-teal)' }}>
                  {animPreviewEntry.word}{' '}
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-gold)' }}>{animPreviewEntry.meaningZh}</span>
                </h3>
                {animPreviewEntry.rootTag && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    詞根拆解：{animPreviewEntry.rootTag}
                  </div>
                )}
              </div>
              <button type="button" className="icon-btn" onClick={() => setAnimPreviewEntry(null)} aria-label="關閉動畫">
                <X size={16} />
              </button>
            </div>

            <div className="quiz-stage" style={{ minHeight: 220 }}>
              <RootMotionGraphic
                animation={animPreviewEntry.animation}
                frame={animFrame}
                fps={30}
                durationInFrames={150}
                loadout={loadout}
              />
            </div>

            {animPreviewEntry.parts && animPreviewEntry.parts.length > 0 && (
              <div className="morpheme-row" style={{ marginTop: 12, justifyContent: 'center' }}>
                {animPreviewEntry.parts.map((part, idx) => (
                  <span key={idx} className={`morpheme-pill ${part.highlight ? 'highlight' : ''}`}>
                    {part.text}
                    {part.meaning ? `（${part.meaning}）` : ''}
                  </span>
                ))}
              </div>
            )}

            <div style={{ marginTop: 12, padding: 12, borderRadius: 12, background: 'var(--bg-inset)', fontSize: '0.9rem' }}>
              <div>{animPreviewEntry.exampleEn}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 4 }}>{animPreviewEntry.exampleZh}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
