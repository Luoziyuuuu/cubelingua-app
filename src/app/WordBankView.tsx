import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Search, Sparkles, Volume2 } from 'lucide-react';
import {
  VOCAB_PACKS,
  VocabCategoryId,
  VocabEntry,
  loadAllVocabPacks,
  loadVocabPack,
} from '../data/vocabBank';
import { getRootWordAudioUrl } from '../data/audioManifest';
import { speakEnglish } from './speech';
import { Grade, Rating, StoredReviewState, formatDueDelta } from './fsrsHelper';

interface WordBankViewProps {
  initialCategory?: VocabCategoryId | 'all';
  reviewMap: Record<string, StoredReviewState>;
  onRate: (id: string, rating: Grade) => void;
  onStartPackQuiz: (packId: VocabCategoryId) => void;
}

const PAGE_SIZE = 24;

export const WordBankView: React.FC<WordBankViewProps> = ({
  initialCategory = 'roots',
  reviewMap,
  onRate,
  onStartPackQuiz,
}) => {
  const [category, setCategory] = useState<VocabCategoryId | 'all'>(initialCategory);
  const [entries, setEntries] = useState<VocabEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);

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

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.word.toLowerCase().includes(q) ||
        item.meaningZh.toLowerCase().includes(q) ||
        (item.rootTag?.toLowerCase().includes(q) ?? false)
    );
  }, [entries, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const playWord = (item: VocabEntry) => {
    const slug = item.word.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    speakEnglish(item.word, getRootWordAudioUrl(slug));
  };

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
                setPage(1);
              }}
            >
              {VOCAB_PACKS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}（{p.countHint} 字）
                </option>
              ))}
              <option value="all">全部主題合輯（{VOCAB_PACKS.reduce((s, p) => s + p.countHint, 0)} 字）</option>
            </select>
          </div>

          <div className="control-group">
            <Search size={16} color="#94a3b8" />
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

          {category !== 'all' && (
            <button
              type="button"
              className="tab-btn active"
              onClick={() => onStartPackQuiz(category)}
            >
              <Sparkles size={16} /> 測驗此主題
            </button>
          )}
        </div>

        <div style={{ marginTop: 10, fontSize: '0.84rem', color: '#94a3b8', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span>
            目前顯示：{filtered.length} 個單字（第 {safePage} / {totalPages} 頁）
          </span>
          <span>支援點擊發音與一鍵加入 FSRS 複習排程</span>
        </div>
      </div>

      {loading ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>
          載入單字圖鑑中...
        </div>
      ) : visible.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div>
                      <div style={{ fontSize: '1.22rem', fontWeight: 800, color: '#f8fafc' }}>
                        {item.word}{' '}
                        <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 500 }}>
                          {item.partOfSpeech}
                        </span>
                      </div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fde047', marginTop: 2 }}>
                        {item.meaningZh}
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

                  {item.rootTag && (
                    <div style={{ marginTop: 8 }}>
                      <span className="morpheme-pill highlight" style={{ fontSize: '0.78rem' }}>
                        {item.rootTag}
                      </span>
                    </div>
                  )}

                  <div style={{ marginTop: 10, padding: '8px 10px', borderRadius: 10, background: '#0f172a', fontSize: '0.86rem', lineHeight: 1.45 }}>
                    <div style={{ color: '#e2e8f0' }}>{item.exampleEn}</div>
                    <div style={{ color: '#94a3b8', marginTop: 4, fontSize: '0.8rem' }}>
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
                        <span style={{ fontSize: '0.74rem', color: '#2dd4bf' }}>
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
              <span style={{ color: '#cbd5e1', fontSize: '0.9rem', fontWeight: 700 }}>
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
    </div>
  );
};
