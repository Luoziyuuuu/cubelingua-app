import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Flame, RotateCcw, Sparkles, Volume2, XCircle } from 'lucide-react';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { RootAffixCard } from '../data/types';
import { RootMotionGraphic } from '../components/RootMotionGraphic';
import { speakEnglish } from './speech';
import { Grade, Rating, StoredReviewState, formatDueDelta } from './fsrsHelper';

type QuizQuestionType = 'meaning' | 'fill-blank' | 'listening';

interface QuizItem {
  card: RootAffixCard;
  lessonId: string;
  lessonTitle: string;
}

interface QuizQuestion {
  target: QuizItem;
  type: QuizQuestionType;
  options: QuizItem[];
}

interface RootQuizProps {
  reviewMap: Record<string, StoredReviewState>;
  onRate: (id: string, rating: Grade) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function maskWordInSentence(sentence: string, token?: string, word?: string): string {
  const target = token || word;
  if (!target) return sentence;
  const regex = new RegExp(`\\b${target}\\w*\\b`, 'gi');
  return sentence.replace(regex, '______');
}

export const RootQuiz: React.FC<RootQuizProps> = ({ reviewMap, onRate }) => {
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('all');
  const [quizTypeFilter, setQuizTypeFilter] = useState<'mixed' | QuizQuestionType>('mixed');
  const [showRootHint, setShowRootHint] = useState<boolean>(true);

  const allItems = useMemo<QuizItem[]>(
    () =>
      rootAffixLessons.flatMap((lesson) =>
        lesson.cards.map((card) => ({
          card,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
        }))
      ),
    []
  );

  const pool = useMemo<QuizItem[]>(
    () =>
      selectedFamilyId === 'all'
        ? allItems
        : allItems.filter((item) => item.lessonId === selectedFamilyId),
    [allItems, selectedFamilyId]
  );

  const buildQuestion = (
    currentPool: QuizItem[],
    typeMode: 'mixed' | QuizQuestionType,
    excludeId?: string
  ): QuizQuestion => {
    const candidates =
      currentPool.length > 1 && excludeId
        ? currentPool.filter((i) => i.card.id !== excludeId)
        : currentPool;
    const target = candidates[Math.floor(Math.random() * candidates.length)];

    // Prefer distractors from the whole bank so we always have 4 unique options
    const distractors = shuffle(
      allItems.filter((item) => item.card.id !== target.card.id)
    ).slice(0, 3);
    const options = shuffle([target, ...distractors]);

    const types: QuizQuestionType[] = ['meaning', 'fill-blank', 'listening'];
    const type =
      typeMode === 'mixed' ? types[Math.floor(Math.random() * types.length)] : typeMode;

    return { target, type, options };
  };

  const [question, setQuestion] = useState<QuizQuestion>(() =>
    buildQuestion(pool, quizTypeFilter)
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0, streak: 0 });
  const [animFrame, setAnimFrame] = useState(0);

  // Live 30fps loop for the HeadphoneCube geometric stage
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const totalFrames = 150;

    const tick = (now: number) => {
      if (now - lastTime >= 33) {
        lastTime = now;
        setAnimFrame((prev) => (prev + 1) % totalFrames);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [question.target.card.id]);

  // Reset question when filters change
  const handleFamilyChange = (familyId: string) => {
    setSelectedFamilyId(familyId);
    const nextPool =
      familyId === 'all'
        ? allItems
        : allItems.filter((item) => item.lessonId === familyId);
    setSelectedOptionId(null);
    setQuestion(buildQuestion(nextPool, quizTypeFilter));
  };

  const handleTypeChange = (mode: 'mixed' | QuizQuestionType) => {
    setQuizTypeFilter(mode);
    setSelectedOptionId(null);
    setQuestion(buildQuestion(pool, mode));
  };

  const nextQuestion = () => {
    setSelectedOptionId(null);
    const nextQ = buildQuestion(pool, quizTypeFilter, question.target.card.id);
    setQuestion(nextQ);
    if (nextQ.type === 'listening') {
      speakEnglish(
        nextQ.target.card.word,
        `/audio/root-${nextQ.target.card.id}-word.mp3`
      );
    }
  };

  const handleAnswer = (optionId: string) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optionId);
    const isRight = optionId === question.target.card.id;

    setScore((prev) => ({
      correct: prev.correct + (isRight ? 1 : 0),
      total: prev.total + 1,
      streak: isRight ? prev.streak + 1 : 0,
    }));

    speakEnglish(
      question.target.card.word,
      `/audio/root-${question.target.card.id}-word.mp3`
    );
  };

  const { target, type, options } = question;
  const answered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === target.card.id;
  const fsrsKey = `root-${target.card.id}`;
  const currentReview = reviewMap[fsrsKey];

  return (
    <div className="quiz-layout">
      {/* Top Filter & Score Bar */}
      <div className="panel" style={{ marginBottom: 18 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={18} color="#2dd4bf" />
            <strong style={{ fontSize: '1.05rem' }}>詞根互動考題挑戰</strong>
            <span style={{ color: '#94a3b8', fontSize: '0.86rem' }}>
              （題庫共 {allItems.length} 題，新增 JSON 單字會自動加入考題）
            </span>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="stat-badge">
              答對率：{score.total === 0 ? '0%' : `${Math.round((score.correct / score.total) * 100)}%`}（{score.correct}/{score.total}）
            </span>
            <span className="stat-badge streak">
              <Flame size={14} /> 連對 {score.streak}
            </span>
            <button
              className="icon-btn"
              onClick={() => setScore({ correct: 0, total: 0, streak: 0 })}
              title="歸零重算"
            >
              <RotateCcw size={14} /> 重置成績
            </button>
          </div>
        </div>

        {/* Family Filter */}
        <div className="pill-row" style={{ marginBottom: 10 }}>
          <button
            className={`pill-btn ${selectedFamilyId === 'all' ? 'active' : ''}`}
            onClick={() => handleFamilyChange('all')}
          >
            全部詞根混合（{allItems.length}）
          </button>
          {rootAffixLessons.map((lesson) => (
            <button
              key={lesson.id}
              className={`pill-btn ${selectedFamilyId === lesson.id ? 'active' : ''}`}
              onClick={() => handleFamilyChange(lesson.id)}
            >
              {lesson.title}
            </button>
          ))}
        </div>

        {/* Question Type Filter + Hint Toggle */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              { id: 'mixed', label: '混合題型' },
              { id: 'meaning', label: '看詞選義' },
              { id: 'fill-blank', label: '例句填空' },
              { id: 'listening', label: '聽音辨字' },
            ].map((item) => (
              <button
                key={item.id}
                className={`icon-btn ${quizTypeFilter === item.id ? 'btn-teal-active' : ''}`}
                onClick={() => handleTypeChange(item.id as 'mixed' | QuizQuestionType)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: '#cbd5e1', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={showRootHint}
              onChange={(e) => setShowRootHint(e.target.checked)}
            />
            作答前顯示詞根拆解提示
          </label>
        </div>
      </div>

      {/* Main Quiz Stage + Options */}
      <div className="grid-2">
        {/* Left / Main Question Card */}
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="quiz-type-tag">
              {type === 'meaning' && '題型 1｜看幾何動畫與字根選中文'}
              {type === 'fill-blank' && '題型 2｜情境例句挖空選詞'}
              {type === 'listening' && '題型 3｜聽發音辨識單字'}
            </span>
            <span style={{ fontSize: '0.84rem', color: '#94a3b8' }}>
              {target.lessonTitle}
            </span>
          </div>

          {/* Animated BeatCube Stage */}
          <div className="quiz-stage">
            <RootMotionGraphic
              animation={target.card.animation}
              frame={animFrame}
              fps={30}
              durationInFrames={150}
            />
          </div>

          {/* Question Prompt */}
          <div style={{ textAlign: 'center', margin: '18px 0' }}>
            {type === 'meaning' && (
              <>
                <div style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: -0.5 }}>
                  {target.card.parts.map((p, idx) => (
                    <span
                      key={idx}
                      style={{ color: p.highlight ? '#2dd4bf' : '#f8fafc' }}
                    >
                      {p.text}
                    </span>
                  ))}
                </div>
                <div style={{ color: '#94a3b8', marginTop: 4 }}>
                  {target.card.partOfSpeech} · {target.card.ipa}
                </div>
                <div style={{ marginTop: 10 }}>
                  <button
                    className="icon-btn"
                    onClick={() =>
                      speakEnglish(target.card.word, `/audio/root-${target.card.id}-word.mp3`)
                    }
                  >
                    <Volume2 size={15} /> 聽發音
                  </button>
                </div>
              </>
            )}

            {type === 'fill-blank' && (
              <>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fde047', marginBottom: 10 }}>
                  中文提示：{target.card.meaningZh}
                </div>
                <div
                  style={{
                    fontSize: '1.15rem',
                    lineHeight: 1.55,
                    background: '#0f172a',
                    padding: '14px 18px',
                    borderRadius: 12,
                    border: '1px solid #1e293b',
                  }}
                >
                  {maskWordInSentence(
                    target.card.exampleEn,
                    target.card.highlightToken,
                    target.card.word
                  )}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: 8 }}>
                  {target.card.exampleZh}
                </div>
              </>
            )}

            {type === 'listening' && (
              <>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12 }}>
                  點擊下方按鈕聽英文發音，選出正確單字：
                </div>
                <button
                  className="tab-btn active"
                  style={{ margin: '0 auto' }}
                  onClick={() =>
                    speakEnglish(target.card.word, `/audio/root-${target.card.id}-word.mp3`)
                  }
                >
                  <Volume2 size={18} /> 播放題目發音
                </button>
              </>
            )}

            {/* Optional Morpheme Hint before answering */}
            {(showRootHint || answered) && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginTop: 14,
                }}
              >
                {target.card.parts.map((p, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span style={{ color: '#64748b', alignSelf: 'center' }}>+</span>}
                    <span className={`morpheme-pill ${p.highlight ? 'highlight' : ''}`}>
                      <strong>{p.text}</strong> {p.meaning}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* 4 Options */}
          <div className="quiz-options">
            {options.map((opt, idx) => {
              const isThisSelected = selectedOptionId === opt.card.id;
              const isThisTarget = opt.card.id === target.card.id;
              let stateClass = '';
              if (answered) {
                if (isThisTarget) stateClass = 'correct';
                else if (isThisSelected) stateClass = 'wrong';
              }

              return (
                <button
                  key={opt.card.id}
                  type="button"
                  disabled={answered}
                  className={`quiz-option-btn ${stateClass}`}
                  onClick={() => handleAnswer(opt.card.id)}
                >
                  <span className="option-index">{String.fromCharCode(65 + idx)}</span>
                  <div style={{ textAlign: 'left' }}>
                    {type === 'meaning' ? (
                      <>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                          {opt.card.meaningZh}
                        </div>
                        {opt.card.otherMeanings && (
                          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                            {opt.card.otherMeanings.join(' · ')}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                          {opt.card.word}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                          {opt.card.ipa}
                        </div>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Explanation + FSRS Memory Scheduling */}
        <aside className="panel">
          <h3 style={{ marginTop: 0, marginBottom: 10 }}>
            {answered ? (
              isCorrect ? (
                <span style={{ color: '#4ade80', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={20} /> 答對了！
                </span>
              ) : (
                <span style={{ color: '#f87171', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <XCircle size={20} /> 再記一次就熟了！
                </span>
              )
            ) : (
              '作答後這裡會顯示完整解析'
            )}
          </h3>

          {answered ? (
            <>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2dd4bf' }}>
                {target.card.word}
              </div>
              <div style={{ color: '#94a3b8', marginTop: 4 }}>
                {target.card.partOfSpeech} · {target.card.ipa}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fde047', marginTop: 8 }}>
                {target.card.meaningZh}
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button
                  className="icon-btn"
                  onClick={() =>
                    speakEnglish(target.card.word, `/audio/root-${target.card.id}-word.mp3`)
                  }
                >
                  <Volume2 size={15} /> 唸單字
                </button>
                <button
                  className="icon-btn"
                  onClick={() =>
                    speakEnglish(target.card.exampleEn, `/audio/root-${target.card.id}-example.mp3`)
                  }
                >
                  <Volume2 size={15} /> 唸例句
                </button>
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: 14,
                  borderRadius: 12,
                  background: '#0f172a',
                  border: '1px solid #1e293b',
                  borderLeft: '4px solid #2dd4bf',
                }}
              >
                <div style={{ fontSize: '0.96rem', lineHeight: 1.5 }}>
                  {target.card.exampleEn}
                </div>
                <div style={{ fontSize: '0.86rem', color: '#94a3b8', marginTop: 6 }}>
                  {target.card.exampleZh}
                </div>
              </div>

              {/* FSRS Memory Rating */}
              <div style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                  記錄這個單字的記憶排程（FSRS）
                </div>
                <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 4 }}>
                  {currentReview
                    ? `已排程：${formatDueDelta(currentReview.card.due)}（已複習 ${currentReview.card.reps} 次）`
                    : '選一個熟悉度，幫你安排下次複習時間：'}
                </div>
                <div className="fsrs-row">
                  <button className="fsrs-btn again" onClick={() => onRate(fsrsKey, Rating.Again)}>
                    忘記
                  </button>
                  <button className="fsrs-btn hard" onClick={() => onRate(fsrsKey, Rating.Hard)}>
                    困難
                  </button>
                  <button className="fsrs-btn good" onClick={() => onRate(fsrsKey, Rating.Good)}>
                    記得
                  </button>
                  <button className="fsrs-btn easy" onClick={() => onRate(fsrsKey, Rating.Easy)}>
                    簡單
                  </button>
                </div>
              </div>

              <button
                className="tab-btn active"
                style={{ width: '100%', justifyContent: 'center', marginTop: 20 }}
                onClick={nextQuestion}
              >
                下一題 →
              </button>
            </>
          ) : (
            <div style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: '0.92rem' }}>
              <p style={{ marginTop: 0 }}>
                先觀察左邊的 **耳機小方塊動畫** 和詞根方向，再從 4 個選項中挑出正確答案。
              </p>
              <p>
                作答後會立即顯示：
              </p>
              <ul style={{ paddingLeft: 18, margin: 0 }}>
                <li>完整字根字首拆解</li>
                <li>真人感英文單字＋例句語音</li>
                <li>FSRS 科學記憶曲線排程按鈕</li>
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
