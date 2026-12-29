import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Heart,
  Lock,
  Map,
  Puzzle,
  RotateCcw,
  Sparkles,
  Star,
  Timer,
  Volume2,
  XCircle,
} from 'lucide-react';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { RootAffixCard } from '../data/types';
import { VOCAB_PACKS, VocabCategoryId, loadVocabPack } from '../data/vocabBank';
import { getRootExampleAudioUrl, getRootWordAudioUrl } from '../data/audioManifest';
import { RootMotionGraphic } from '../components/RootMotionGraphic';
import { HeadphoneCube } from '../components/HeadphoneCube';
import { VocabVectorBadge } from '../components/VocabVectorBadge';
import { speakEnglish } from './speech';
import {
  Grade,
  Rating,
  StoredReviewState,
  formatDueDelta,
  getDueCardIds,
} from './fsrsHelper';
import {
  GameProgressState,
  ROOT_CHAPTERS,
  WORDS_PER_STAR,
  getTotalStars,
  recordAnsweredQuestion,
  recordStageClear,
} from './gameState';
import {
  playClickTick,
  playCorrectDing,
  playLevelWinFanfare,
  playWrongBuzz,
} from './gameSfx';

type QuizQuestionType = 'meaning' | 'fill-blank' | 'listening' | 'assemble';
type PlayMode = 'stage-map' | 'stage-prep' | 'playing' | 'stage-result';

const QUIZ_MODE_CARDS: {
  id: 'mixed' | QuizQuestionType;
  badge: string;
  title: string;
  desc: string;
}[] = [
  { id: 'mixed', badge: '🎲 推薦', title: '全部混合（含拼圖）', desc: '看動畫＋拼詞根＋聽力＋填空全方位記憶' },
  { id: 'meaning', badge: '🎬 圖像', title: '看動畫選字義', desc: '透過方塊幾何動畫秒懂詞根核心含義' },
  { id: 'assemble', badge: '🧩 動手', title: '詞根拼圖組字', desc: '點擊前綴與詞根積木拼出完整單字' },
  { id: 'listening', badge: '🎧 聽力', title: '聽音辨字挑戰', desc: '直接聽發音選單字，練就直覺聽力反射' },
  { id: 'fill-blank', badge: '✍️ 語境', title: '情境例句填空', desc: '放進完整英文句子裡掌握實際用法' },
];

interface QuizItem {
  card: RootAffixCard;
  lessonId: string;
  lessonTitle: string;
}

interface QuizQuestion {
  target: QuizItem;
  type: QuizQuestionType;
  options: QuizItem[];
  assembleTiles: string[];
}

interface RootQuizProps {
  reviewMap: Record<string, StoredReviewState>;
  onRate: (id: string, rating: Grade) => void;
  gameProgress: GameProgressState;
  onUpdateGameProgress: (next: GameProgressState) => void;
  onOpenShop: () => void;
  launchRequest?: { targetId: string; nonce: number } | null;
  sfxEnabled?: boolean;
  listeningEnabled?: boolean;
  onRecordCalendar?: (isReview: boolean) => void;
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

const STAGE_SIZE = 5;
const MAX_HEARTS = 3;

export const RootQuiz: React.FC<RootQuizProps> = ({
  reviewMap,
  onRate,
  gameProgress,
  onUpdateGameProgress,
  onOpenShop,
  launchRequest,
  sfxEnabled = true,
  listeningEnabled = true,
  onRecordCalendar,
}) => {
  const [playMode, setPlayMode] = useState<PlayMode>('stage-map');
  const [activeStageId, setActiveStageId] = useState<string>('all');
  const [prepStageId, setPrepStageId] = useState<string>('all');
  const [isPreviewRound, setIsPreviewRound] = useState<boolean>(false);
  const [postAnswerTab, setPostAnswerTab] = useState<'example' | 'roots' | 'fsrs'>('example');
  const [ratedThisQuestion, setRatedThisQuestion] = useState<boolean>(false);
  const [earnedWordStarLastQ, setEarnedWordStarLastQ] = useState<boolean>(false);
  const [stageSearch, setStageSearch] = useState<string>('');
  const [activePoolOverride, setActivePoolOverride] = useState<QuizItem[] | null>(null);
  const [quizTypeFilter, setQuizTypeFilter] = useState<'mixed' | QuizQuestionType>('mixed');
  const [showRootHint, setShowRootHint] = useState<boolean>(false);
  const [freeBrowseChapters, setFreeBrowseChapters] = useState<boolean>(false);
  const [rushMode, setRushMode] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(60);

  // Round session state
  const [roundTotal, setRoundTotal] = useState<number>(STAGE_SIZE);
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const [hearts, setHearts] = useState<number>(MAX_HEARTS);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [roundCorrect, setRoundCorrect] = useState<number>(0);
  const [roundCoins, setRoundCoins] = useState<number>(0);
  const [earnedStars, setEarnedStars] = useState<number>(0);

  // Puzzle assembly state
  const [pickedTiles, setPickedTiles] = useState<number[]>([]);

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

  const allMorphemeTexts = useMemo<string[]>(() => {
    const set = new Set<string>();
    allItems.forEach((item) => item.card.parts.forEach((p) => set.add(p.text)));
    return Array.from(set);
  }, [allItems]);

  const dueIds = useMemo(
    () =>
      getDueCardIds(
        reviewMap,
        allItems.map((i) => `root-${i.card.id}`)
      ),
    [reviewMap, allItems]
  );

  const getPoolForStage = (stageId: string): QuizItem[] => {
    if (activePoolOverride && activeStageId === stageId) {
      return activePoolOverride;
    }
    if (stageId === 'due-review') {
      const dueSet = new Set(dueIds);
      const dueItems = allItems.filter((i) => dueSet.has(`root-${i.card.id}`));
      return dueItems.length > 0 ? dueItems : allItems;
    }
    if (stageId === 'all' || stageId === 'rush-60s') return allItems;
    return allItems.filter((item) => item.lessonId === stageId);
  };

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

    const distractorSource = currentPool.length >= 6 ? currentPool : allItems;
    const distractors = shuffle(
      distractorSource.filter((item) => item.card.id !== target.card.id)
    ).slice(0, 3);
    const options = shuffle([target, ...distractors]);

    const canAssemble = target.card.parts.length >= 2;
    const rawTypes: QuizQuestionType[] = canAssemble
      ? ['meaning', 'fill-blank', 'listening', 'assemble']
      : ['meaning', 'fill-blank', 'listening'];
    const availableTypes = listeningEnabled
      ? rawTypes
      : rawTypes.filter((t) => t !== 'listening');

    let type: QuizQuestionType =
      typeMode === 'mixed'
        ? availableTypes[Math.floor(Math.random() * availableTypes.length)]
        : typeMode;
    if (!listeningEnabled && type === 'listening') {
      type = 'meaning';
    }
    if (type === 'assemble' && !canAssemble) {
      type = 'meaning';
    }

    const targetParts = target.card.parts.map((p) => p.text);
    const extraTiles = shuffle(
      allMorphemeTexts.filter((t) => !targetParts.includes(t))
    ).slice(0, Math.max(3, 6 - targetParts.length));
    const assembleTiles = shuffle([...targetParts, ...extraTiles]);

    return { target, type, options, assembleTiles };
  };

  const [question, setQuestion] = useState<QuizQuestion>(() =>
    buildQuestion(allItems, 'mixed')
  );
  const [selectedOutcome, setSelectedOutcome] = useState<'correct' | 'wrong' | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [animFrame, setAnimFrame] = useState(0);

  // Live 30fps loop for HeadphoneCube stage
  useEffect(() => {
    if (playMode !== 'playing') return;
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
  }, [playMode, question.target.card.id]);

  // 60-second Rush Timer
  useEffect(() => {
    if (playMode !== 'playing' || !rushMode) return;
    if (timeLeft <= 0) {
      finishStage(roundCorrect, roundIndex || 1, roundCoins);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  });

  const isStageUnlockedByStars = (stageId: string): boolean => {
    if (
      stageId === 'all' ||
      stageId === 'rush-60s' ||
      stageId === 'due-review' ||
      stageId.startsWith('pack:')
    ) {
      return true;
    }
    const idx = rootAffixLessons.findIndex((l) => l.id === stageId);
    if (idx < 0) return true;
    const totalStars = getTotalStars(gameProgress);
    const ch = ROOT_CHAPTERS.find((c) => idx >= c.startIdx && idx <= c.endIdx);
    return ch ? totalStars >= ch.minStars : true;
  };

  const startStage = async (stageId: string, isRush = false, previewOnly = false) => {
    if (sfxEnabled) playClickTick();
    const actuallyPreview = previewOnly || !isStageUnlockedByStars(stageId);

    let pool: QuizItem[];
    if (stageId.startsWith('pack:')) {
      const cat = stageId.replace('pack:', '') as VocabCategoryId;
      const packMeta = VOCAB_PACKS.find((p) => p.id === cat);
      const entries = await loadVocabPack(cat);
      pool = entries.map((e) => ({
        lessonId: stageId,
        lessonTitle: packMeta?.title ?? cat,
        card: {
          id: e.id,
          word: e.word,
          partOfSpeech: e.partOfSpeech,
          ipa: e.rootTag ? e.rootTag : packMeta?.title ?? '',
          meaningZh: e.meaningZh,
          parts:
            e.parts && e.parts.length > 0
              ? e.parts
              : [{ text: e.word, meaning: e.meaningZh, highlight: true }],
          exampleEn: e.exampleEn,
          exampleZh: e.exampleZh,
          highlightToken: e.word,
          animation: e.animation ?? 'root-spin',
          durationSec: 5,
        },
      }));
      setActivePoolOverride(pool);
    } else {
      setActivePoolOverride(null);
      pool = getPoolForStage(stageId);
    }

    const total = isRush ? 99 : Math.min(8, Math.max(STAGE_SIZE, pool.length));
    const firstQ = buildQuestion(pool, quizTypeFilter);

    setActiveStageId(stageId);
    setIsPreviewRound(actuallyPreview);
    setRushMode(isRush);
    setTimeLeft(60);
    setRoundTotal(total);
    setRoundIndex(0);
    setHearts(MAX_HEARTS);
    setCombo(0);
    setMaxCombo(0);
    setRoundCorrect(0);
    setRoundCoins(0);
    setEarnedStars(0);
    setSelectedOptionId(null);
    setSelectedOutcome(null);
    setPickedTiles([]);
    setPostAnswerTab('example');
    setRatedThisQuestion(false);
    setQuestion(firstQ);
    setPlayMode('playing');

    if (firstQ.type === 'listening' && listeningEnabled) {
      speakEnglish(firstQ.target.card.word, getRootWordAudioUrl(firstQ.target.card.id));
    }
  };

  useEffect(() => {
    if (!launchRequest) return;
    startStage(launchRequest.targetId, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [launchRequest?.nonce]);

  const finishStage = (finalCorrect: number, totalAnswered: number, coinsSoFar: number) => {
    if (isPreviewRound) {
      setEarnedStars(0);
      setPlayMode('stage-result');
      return;
    }
    const accuracy = totalAnswered > 0 ? Math.round((finalCorrect / totalAnswered) * 100) : 0;
    const bonus = accuracy >= 80 ? 6 : accuracy >= 50 ? 3 : 1;
    const { nextState, stars } = recordStageClear(
      gameProgress,
      activeStageId,
      accuracy,
      bonus
    );
    onUpdateGameProgress(nextState);
    setRoundCoins(coinsSoFar + bonus);
    setEarnedStars(stars);
    setPlayMode('stage-result');
    if (sfxEnabled && stars > 0) playLevelWinFanfare();
  };

  const submitResult = (isRight: boolean, chosenId: string) => {
    if (selectedOutcome !== null) return;
    setSelectedOptionId(chosenId);
    setSelectedOutcome(isRight ? 'correct' : 'wrong');
    setPostAnswerTab('example');
    setRatedThisQuestion(false);

    const nextCombo = isRight ? combo + 1 : 0;
    const coinReward = isPreviewRound ? 0 : isRight ? (nextCombo >= 3 ? 3 : 2) : 0;
    const wordUnits = isPreviewRound ? 0 : isRight ? 1 : 0;
    const prevCarry = gameProgress.wordStarCarry ?? 0;
    const gainedStarNow = !isPreviewRound && isRight && prevCarry + wordUnits >= WORDS_PER_STAR;
    const nextCoinsTotal = roundCoins + coinReward;
    const nextCorrectTotal = roundCorrect + (isRight ? 1 : 0);

    setCombo(nextCombo);
    setMaxCombo((prev) => Math.max(prev, nextCombo));
    setRoundCorrect(nextCorrectTotal);
    setRoundCoins(nextCoinsTotal);
    setEarnedWordStarLastQ(gainedStarNow);

    if (!isPreviewRound) {
      const updatedProgress = recordAnsweredQuestion(gameProgress, coinReward, wordUnits);
      onUpdateGameProgress(updatedProgress);
      const fsrsKeyForLog = `root-${question.target.card.id}`;
      onRecordCalendar?.(Boolean(reviewMap[fsrsKeyForLog]));
    }

    if (sfxEnabled) {
      if (isRight) playCorrectDing(nextCombo);
      else playWrongBuzz();
    }

    if (!isRight && !rushMode) {
      setHearts((prev) => Math.max(0, prev - 1));
    }

    if (listeningEnabled) {
      speakEnglish(
        question.target.card.word,
        getRootWordAudioUrl(question.target.card.id)
      );
    }
  };

  const handleChoiceAnswer = (optionId: string) => {
    submitResult(optionId === question.target.card.id, optionId);
  };

  const handleTilePick = (tileIdx: number) => {
    if (selectedOutcome !== null || pickedTiles.includes(tileIdx)) return;
    if (sfxEnabled) playClickTick();

    const nextPicked = [...pickedTiles, tileIdx];
    setPickedTiles(nextPicked);

    const requiredCount = question.target.card.parts.length;
    if (nextPicked.length === requiredCount) {
      const assembled = nextPicked.map((i) => question.assembleTiles[i]).join('');
      const expected = question.target.card.parts.map((p) => p.text).join('');
      submitResult(assembled === expected, question.target.card.id);
    }
  };

  const handleNextStep = () => {
    // Ensure FSRS never drops an answered word completely unscheduled
    if (answered && !ratedThisQuestion && !isPreviewRound) {
      onRate(fsrsKey, isCorrect ? Rating.Good : Rating.Hard);
    }

    const answeredCount = roundIndex + 1;
    if (!rushMode && (hearts <= 0 || answeredCount >= roundTotal)) {
      finishStage(roundCorrect, answeredCount, roundCoins);
      return;
    }

    const pool = getPoolForStage(activeStageId);
    const nextQ = buildQuestion(pool, quizTypeFilter, question.target.card.id);
    setRoundIndex(answeredCount);
    setSelectedOutcome(null);
    setSelectedOptionId(null);
    setPickedTiles([]);
    setPostAnswerTab('example');
    setRatedThisQuestion(false);
    setQuestion(nextQ);

    if (nextQ.type === 'listening' && listeningEnabled) {
      speakEnglish(nextQ.target.card.word, getRootWordAudioUrl(nextQ.target.card.id));
    }
  };

  const { target, type, options, assembleTiles } = question;
  const answered = selectedOutcome !== null;
  const isCorrect = selectedOutcome === 'correct';
  const hasRootAnimation = !activeStageId.startsWith('pack:') || activeStageId === 'pack:roots';
  const fsrsKey = `root-${target.card.id}`;
  const currentReview = reviewMap[fsrsKey];

  // Keyboard shortcuts during active quiz (1-4 select option, Enter next question, R replay audio)
  useEffect(() => {
    if (playMode !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        speakEnglish(target.card.word, getRootWordAudioUrl(target.card.id));
        return;
      }

      if (answered && e.key === 'Enter') {
        e.preventDefault();
        handleNextStep();
        return;
      }

      if (!answered && type !== 'assemble') {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx >= 0 && options[idx]) {
          e.preventDefault();
          handleChoiceAnswer(options[idx].card.id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playMode, answered, type, options, target.card.id, hearts, roundIndex, rushMode]);

  return (
    <div className="quiz-layout">
      {playMode !== 'stage-map' && (
        <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 12 }}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setPlayMode('stage-map')}
          >
            <Map size={15} /> 回關卡地圖
          </button>
        </div>
      )}

      {/* ==================== STAGE MAP VIEW ==================== */}
      {playMode === 'stage-map' && (
        <div className="stage-map-wrap">
          <div className="panel" style={{ marginBottom: 16 }}>
            {(() => {
              const earnedTotal = rootAffixLessons.reduce(
                (acc, l) => acc + (gameProgress.stageRecords[l.id]?.stars ?? 0),
                0
              );
              const maxPossible = rootAffixLessons.length * 3;
              const masteryPct = Math.round((earnedTotal / maxPossible) * 100);
              return (
                <div style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, fontSize: '0.86rem', flexWrap: 'wrap', gap: 8 }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
                      🗺️ 冒險地圖征服度（{rootAffixLessons.length} 關 · {allItems.length} 字 · {masteryPct}%）
                    </span>
                    <button
                      type="button"
                      className={`icon-btn ${freeBrowseChapters ? 'btn-teal-active' : ''}`}
                      style={{ fontSize: '0.78rem', padding: '4px 10px' }}
                      onClick={() => setFreeBrowseChapters((v) => !v)}
                    >
                      {freeBrowseChapters ? '🔓 已開放全區預覽' : '🔒 依星等解鎖'}
                    </button>
                  </div>
                  <div className="round-progress-track">
                    <div className="round-progress-fill" style={{ width: `${masteryPct}%`, background: 'linear-gradient(90deg, #fbbf24, var(--text-teal))' }} />
                  </div>
                </div>
              );
            })()}
            <div className="quiz-controls-bar">
              <div className="control-group">
                <label htmlFor="map-stage-select" className="control-label">
                  快速跳關
                </label>
                <select
                  id="map-stage-select"
                  className="quiz-select"
                  value={activeStageId}
                  onChange={(e) => setActiveStageId(e.target.value)}
                >
                  <option value="all">全部 {rootAffixLessons.length} 個詞根混合試煉（{allItems.length} 字）</option>
                  {rootAffixLessons.map((lesson, idx) => (
                    <option key={lesson.id} value={lesson.id}>
                      第 {idx + 1} 關：{lesson.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="control-group">
                <label htmlFor="stage-filter-input" className="control-label">
                  搜尋詞根
                </label>
                <input
                  id="stage-filter-input"
                  type="search"
                  className="quiz-select"
                  placeholder="搜詞根或意思（如 vert、送、看）..."
                  value={stageSearch}
                  onChange={(e) => setStageSearch(e.target.value)}
                />
              </div>

              <div className="control-group">
                <label htmlFor="type-select" className="control-label">
                  題型
                </label>
                <select
                  id="type-select"
                  className="quiz-select"
                  value={quizTypeFilter}
                  onChange={(e) =>
                    setQuizTypeFilter(e.target.value as 'mixed' | QuizQuestionType)
                  }
                >
                  <option value="mixed">全部混合（含詞根拼圖）</option>
                  <option value="assemble">詞根拼圖組字</option>
                  <option value="meaning">看動畫選字義</option>
                  <option value="fill-blank">情境例句填空</option>
                  <option value="listening">聽音辨字</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="tab-btn active"
                  onClick={() => {
                    if (sfxEnabled) playClickTick();
                    setPrepStageId(activeStageId);
                    setPlayMode('stage-prep');
                  }}
                >
                  <Sparkles size={16} /> 開始闖關
                </button>
                <button
                  type="button"
                  className="icon-btn btn-amber-glow"
                  onClick={() => startStage('rush-60s', true)}
                >
                  <Timer size={16} /> 60秒限時衝刺
                </button>
              </div>
            </div>
          </div>

          {ROOT_CHAPTERS.map((chapter) => {
            const totalStars = getTotalStars(gameProgress);
            const chapterUnlocked = freeBrowseChapters || totalStars >= chapter.minStars;
            const q = stageSearch.trim().toLowerCase();
            const chapterStages = rootAffixLessons
              .map((lesson, idx) => ({ lesson, idx }))
              .filter(({ lesson, idx }) => {
                if (idx < chapter.startIdx || idx > chapter.endIdx) return false;
                if (!q) return true;
                return (
                  lesson.title.toLowerCase().includes(q) ||
                  lesson.rootLabel.toLowerCase().includes(q) ||
                  lesson.cards.some(
                    (c) =>
                      c.word.toLowerCase().includes(q) ||
                      c.meaningZh.toLowerCase().includes(q)
                  )
                );
              });

            if (chapterStages.length === 0) return null;

            return (
              <section key={chapter.id} style={{ marginTop: 18 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 10,
                    padding: '8px 12px',
                    borderRadius: 12,
                    background: 'var(--bg-inset)',
                    border: `1px solid ${chapterUnlocked ? 'var(--border-strong)' : 'var(--border-subtle)'}`,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem' }}>
                      {chapterUnlocked ? '🗺️' : '🔒'} {chapter.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {chapter.subtitle}
                    </div>
                  </div>
                  <span
                    className="quiz-type-tag"
                    style={
                      chapterUnlocked
                        ? undefined
                        : {
                            background: 'rgba(148, 163, 184, 0.14)',
                            borderColor: 'rgba(148, 163, 184, 0.4)',
                            color: 'var(--text-muted)',
                          }
                    }
                  >
                    {chapterUnlocked
                      ? '✅ 已開放探索'
                      : `需累積 ${chapter.minStars} ⭐ 解鎖（差 ${chapter.minStars - totalStars} ⭐）`}
                  </span>
                </div>

                <div className="stage-grid">
                  {chapterStages.map(({ lesson, idx }) => {
                    const record = gameProgress.stageRecords[lesson.id];
                    const stars = record?.stars ?? 0;
                    return (
                      <div
                        key={lesson.id}
                        className="stage-card"
                        style={{ opacity: chapterUnlocked ? 1 : 0.62 }}
                      >
                        <div className="stage-card-top">
                          <span className="quiz-type-tag">STAGE {idx + 1}</span>
                          <div className="stars-row" aria-label={`${stars} 顆星`}>
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                size={18}
                                fill={s <= stars ? '#fbbf24' : 'transparent'}
                                color={s <= stars ? '#fbbf24' : '#475569'}
                              />
                            ))}
                          </div>
                        </div>
                        <h3 style={{ margin: '10px 0 4px', fontSize: '1.12rem' }}>{lesson.title}</h3>
                        <div style={{ color: 'var(--text-teal)', fontSize: '0.86rem', fontWeight: 700 }}>
                          {lesson.rootLabel} · {lesson.cards.length} 個核心字
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.45, margin: '8px 0 14px' }}>
                          {lesson.subtitle}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {record ? `最高正確率 ${record.bestAccuracy}%` : '尚未通關'}
                          </span>
                          <button
                            type="button"
                            className={`tab-btn ${chapterUnlocked ? 'active' : ''}`}
                            disabled={!chapterUnlocked}
                            style={{ padding: '8px 14px', fontSize: '0.86rem' }}
                            onClick={() => {
                              if (sfxEnabled) playClickTick();
                              setPrepStageId(lesson.id);
                              setPlayMode('stage-prep');
                            }}
                          >
                            {totalStars >= chapter.minStars ? (
                              '挑戰此關 →'
                            ) : freeBrowseChapters ? (
                              '👀 預覽字卡'
                            ) : (
                              <>
                                <Lock size={13} /> 需 {chapter.minStars} ⭐
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ==================== STAGE PREP (MODE PICKER) VIEW ==================== */}
      {playMode === 'stage-prep' && (() => {
        const prepLessonIdx = rootAffixLessons.findIndex((l) => l.id === prepStageId);
        const prepLesson = prepLessonIdx >= 0 ? rootAffixLessons[prepLessonIdx] : null;
        const prepItems = getPoolForStage(prepStageId);
        const questionCount = Math.min(8, Math.max(STAGE_SIZE, prepItems.length));
        const unlocked = isStageUnlockedByStars(prepStageId);

        return (
          <div className="panel" style={{ maxWidth: 760, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span className="quiz-type-tag">
                {prepLesson ? `STAGE ${prepLessonIdx + 1} · ${unlocked ? '準備出擊' : '預覽字卡（不計星幣）'}` : '綜合詞根試煉'}
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {unlocked ? `共 ${questionCount} 題 · 通關贈 1～3 ⭐` : '🔒 尚未解鎖本區，僅開放預覽'}
              </span>
            </div>

            <h2 style={{ margin: '10px 0 4px', fontSize: '1.35rem' }}>
              {prepLesson ? prepLesson.title : `全部 ${rootAffixLessons.length} 個詞根混合試煉`}
            </h2>
            <div style={{ color: 'var(--text-teal)', fontSize: '0.9rem', fontWeight: 700 }}>
              {prepLesson ? `${prepLesson.rootLabel} · ${prepLesson.cards.length} 個核心單字` : `從 ${allItems.length} 個核心詞根字隨機出題`}
            </div>
            {prepLesson && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                {prepLesson.cards.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="morpheme-pill"
                    style={{ fontSize: '0.78rem', padding: '4px 10px', cursor: 'pointer' }}
                    onClick={() => speakEnglish(c.word, getRootWordAudioUrl(c.id))}
                    title="點擊聽發音"
                  >
                    <strong>{c.word}</strong> {c.meaningZh} <Volume2 size={11} style={{ verticalAlign: '-1px' }} />
                  </button>
                ))}
              </div>
            )}

            <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.94rem', fontWeight: 800, marginBottom: 10, color: 'var(--text-primary)' }}>
                選擇題型：
              </div>
              <div className="prep-mode-grid">
                {QUIZ_MODE_CARDS.filter((m) => listeningEnabled || m.id !== 'listening').map((mode) => {
                  const selected = quizTypeFilter === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      className={`prep-mode-card ${selected ? 'active' : ''}`}
                      onClick={() => {
                        if (sfxEnabled) playClickTick();
                        setQuizTypeFilter(mode.id);
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <span style={{ fontSize: '0.76rem', fontWeight: 800, color: selected ? '#2dd4bf' : 'var(--text-gold)' }}>
                          {mode.badge}
                        </span>
                        {selected && (
                          <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#2dd4bf' }}>✓</span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.96rem', fontWeight: 800 }}>{mode.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.35 }}>
                        {mode.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="tab-btn"
                onClick={() => setPlayMode('stage-map')}
              >
                ← 換其他關卡
              </button>
              <button
                type="button"
                className="tab-btn active"
                style={{ padding: '11px 22px', fontSize: '0.98rem', fontWeight: 800 }}
                onClick={() => startStage(prepStageId, false, !unlocked)}
              >
                <Sparkles size={17} /> {unlocked ? `立即開始挑戰（${questionCount} 題）→` : '👀 預覽練習（不計星幣）'}
              </button>
            </div>
          </div>
        );
      })()}

      {/* ==================== PLAYING VIEW ==================== */}
      {playMode === 'playing' && (
        <div className="grid-2">
          <div className="panel">
            {/* Round Header: Progress, Hearts / Timer, Combo */}
            <div className="round-topbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {rushMode ? (
                  <span className={`stat-badge ${timeLeft <= 10 ? 'danger' : 'streak'}`}>
                    <Timer size={15} /> {timeLeft}s
                  </span>
                ) : (
                  <div className="hearts-row" aria-label={`剩餘 ${hearts} 顆愛心`}>
                    {Array.from({ length: MAX_HEARTS }).map((_, i) => (
                      <Heart
                        key={i}
                        size={18}
                        fill={i < hearts ? '#ef4444' : 'transparent'}
                        color={i < hearts ? '#ef4444' : '#475569'}
                      />
                    ))}
                  </div>
                )}

                {combo >= 2 && (
                  <span className="combo-pill">
                    🔥 {combo} 連擊！
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '0.85rem', color: '#fbbf24', fontWeight: 700 }}>
                  本局 +{roundCoins} 🪙
                </span>
                {!rushMode && (
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                    {roundIndex + 1} / {roundTotal}
                  </span>
                )}
              </div>
            </div>

            {!rushMode && (
              <div className="round-progress-track">
                <div
                  className="round-progress-fill"
                  style={{ width: `${((roundIndex + (answered ? 1 : 0)) / roundTotal) * 100}%` }}
                />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px 0' }}>
              <span className="quiz-type-tag">
                {type === 'assemble' && '拼圖題｜點擊積木拼出單字'}
                {type === 'meaning' && '題型｜看動畫與字根選中文'}
                {type === 'fill-blank' && '題型｜情境例句挖空選詞'}
                {type === 'listening' && '題型｜聽發音辨識單字'}
              </span>

              {hasRootAnimation && (
                <label className="hint-toggle" style={{ fontSize: '0.82rem' }}>
                  <input
                    type="checkbox"
                    checked={showRootHint}
                    onChange={(e) => setShowRootHint(e.target.checked)}
                  />
                  提示詞根
                </label>
              )}
            </div>

            {/* Animated BeatCube Stage wearing user's equipped gear! */}
            <div className="quiz-stage">
              {hasRootAnimation ? (
                <RootMotionGraphic
                  animation={target.card.animation}
                  frame={animFrame}
                  fps={30}
                  durationInFrames={150}
                  loadout={gameProgress.loadout}
                />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <svg width={130} height={130} viewBox="-90 -100 180 180">
                    <HeadphoneCube
                      cx={0}
                      cy={10 + Math.sin((animFrame / 30) * Math.PI * 2) * 6}
                      size={104}
                      happy={!answered || isCorrect}
                      surprised={answered && !isCorrect}
                      loadout={gameProgress.loadout}
                    />
                  </svg>
                  <span className="quiz-type-tag">主題挑戰 · {target.lessonTitle}</span>
                </div>
              )}
            </div>

            {/* Prompt Area */}
            <div style={{ textAlign: 'center', margin: '16px 0' }}>
              {type === 'meaning' && (
                <>
                  <div style={{ fontSize: '2.3rem', fontWeight: 800 }}>
                    {target.card.parts.map((p, idx) => (
                      <span key={idx} style={{ color: p.highlight ? '#2dd4bf' : '#f8fafc' }}>
                        {p.text}
                      </span>
                    ))}
                  </div>
                  <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                    {target.card.partOfSpeech} · {target.card.ipa}
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ marginTop: 10 }}
                    onClick={() =>
                      speakEnglish(target.card.word, getRootWordAudioUrl(target.card.id))
                    }
                  >
                    <Volume2 size={15} /> 聽發音
                  </button>
                </>
              )}

              {type === 'fill-blank' && (
                <>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-gold)', marginBottom: 10 }}>
                    中文提示：{target.card.meaningZh}
                  </div>
                  <div className="sentence-prompt-box">
                    {maskWordInSentence(
                      target.card.exampleEn,
                      target.card.highlightToken,
                      target.card.word
                    )}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 8 }}>
                    {target.card.exampleZh}
                  </div>
                </>
              )}

              {type === 'listening' && (
                <>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 12 }}>
                    聽英文發音，選出正確單字：
                  </div>
                  <button
                    type="button"
                    className="tab-btn active"
                    style={{ margin: '0 auto' }}
                    onClick={() =>
                      speakEnglish(target.card.word, getRootWordAudioUrl(target.card.id))
                    }
                  >
                    <Volume2 size={18} /> 播放題目發音
                  </button>
                </>
              )}

              {type === 'assemble' && (
                <>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-gold)' }}>
                    請拼出：「{target.card.meaningZh}」
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 4 }}>
                    提示：{target.card.parts.map((p) => p.meaning).join(' + ')}
                  </div>
                  {/* Assembly Slots */}
                  <div className="assemble-slots">
                    {target.card.parts.map((part, idx) => {
                      const pickedIdx = pickedTiles[idx];
                      const text = pickedIdx !== undefined ? assembleTiles[pickedIdx] : '?';
                      return (
                        <React.Fragment key={idx}>
                          {idx > 0 && <span style={{ color: '#64748b', fontWeight: 800 }}>+</span>}
                          <button
                            type="button"
                            className={`assemble-slot ${pickedIdx !== undefined ? 'filled' : ''} ${
                              answered ? (isCorrect ? 'correct' : 'wrong') : ''
                            }`}
                            onClick={() => {
                              if (!answered && pickedIdx !== undefined) {
                                setPickedTiles((prev) => prev.filter((_, pIdx) => pIdx !== idx));
                              }
                            }}
                          >
                            {text}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </>
              )}

              {hasRootAnimation && (showRootHint || answered) && type !== 'assemble' && (
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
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

            {/* Answer Controls: Puzzle Tiles OR 4 Multiple-Choice Options */}
            {type === 'assemble' ? (
              <div className="puzzle-bank">
                {assembleTiles.map((tileText, idx) => {
                  const used = pickedTiles.includes(idx);
                  return (
                    <button
                      key={`${tileText}-${idx}`}
                      type="button"
                      disabled={used || answered}
                      className={`puzzle-tile-btn ${used ? 'used' : ''}`}
                      onClick={() => handleTilePick(idx)}
                    >
                      <Puzzle size={14} /> {tileText}
                    </button>
                  );
                })}
              </div>
            ) : (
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
                      onClick={() => handleChoiceAnswer(opt.card.id)}
                    >
                      <span className="option-index">{String.fromCharCode(65 + idx)}</span>
                      <div style={{ textAlign: 'left' }}>
                        {type === 'meaning' ? (
                          <>
                            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                              {opt.card.meaningZh}
                            </div>
                            {opt.card.otherMeanings && (
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                {opt.card.otherMeanings.join(' · ')}
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                              {opt.card.word}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                              {opt.card.ipa}
                            </div>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {answered && (
              <div className="next-q-inline-bar">
                <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                  {isCorrect ? (
                    <span style={{ color: '#4ade80' }}>
                      ✅ 答對了！{target.card.word}（{target.card.meaningZh}）
                    </span>
                  ) : (
                    <span style={{ color: '#f87171' }}>
                      ❌ 正解：{target.card.word}（{target.card.meaningZh}）
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="tab-btn active"
                  onClick={handleNextStep}
                >
                  {!rushMode && (hearts <= 0 || roundIndex + 1 >= roundTotal)
                    ? '查看結算 🏆'
                    : '下一題 →'}
                </button>
              </div>
            )}
          </div>

          {/* Right Explanation + FSRS Panel */}
          <aside className="panel">
            <h3 style={{ marginTop: 0, marginBottom: 10 }}>
              {answered ? (
                isCorrect ? (
                  <span style={{ color: '#4ade80', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <CheckCircle2 size={20} /> 答對了！+{combo >= 3 ? 3 : 2} 金幣{' '}
                    {earnedWordStarLastQ
                      ? `· 🎉 集滿 ${WORDS_PER_STAR} 字 +1 ⭐`
                      : `· 集字 ${gameProgress.wordStarCarry ?? 0}/${WORDS_PER_STAR}`}
                  </span>
                ) : (
                  <span style={{ color: '#f87171', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <XCircle size={20} /> 差一點！已記下這個詞根
                  </span>
                )
              ) : (
                '作答後立即解鎖解析與金幣'
              )}
            </h3>

            {answered ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <VocabVectorBadge
                    entry={{ word: target.card.word, category: 'roots' }}
                    size={54}
                  />
                  <div>
                    <div style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-teal)' }}>
                      {target.card.word}
                    </div>
                    <div style={{ color: 'var(--text-muted)', marginTop: 2, fontSize: '0.86rem' }}>
                      {target.card.partOfSpeech} · {target.card.ipa}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-gold)', marginTop: 8 }}>
                  {target.card.meaningZh}
                </div>

                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() =>
                      speakEnglish(target.card.word, getRootWordAudioUrl(target.card.id))
                    }
                  >
                    <Volume2 size={15} /> 唸單字
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() =>
                      speakEnglish(target.card.exampleEn, getRootExampleAudioUrl(target.card.id))
                    }
                  >
                    <Volume2 size={15} /> 唸例句
                  </button>
                </div>

                {/* Section 6: Clean Tabbed Detail (Example | Roots | FSRS) */}
                <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`icon-btn ${postAnswerTab === 'example' ? 'btn-teal-active' : ''}`}
                    style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                    onClick={() => setPostAnswerTab('example')}
                  >
                    例句
                  </button>
                  {target.card.parts.length > 0 && (
                    <button
                      type="button"
                      className={`icon-btn ${postAnswerTab === 'roots' ? 'btn-teal-active' : ''}`}
                      style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                      onClick={() => setPostAnswerTab('roots')}
                    >
                      詞根拆解
                    </button>
                  )}
                  <button
                    type="button"
                    className={`icon-btn ${postAnswerTab === 'fsrs' ? 'btn-teal-active' : ''}`}
                    style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                    onClick={() => setPostAnswerTab('fsrs')}
                  >
                    記憶評分
                  </button>
                </div>

                {postAnswerTab === 'example' && (
                  <div
                    style={{
                      marginTop: 10,
                      padding: 12,
                      borderRadius: 12,
                      background: 'var(--bg-inset)',
                      border: '1px solid var(--border-subtle)',
                      borderLeft: '4px solid #2dd4bf',
                    }}
                  >
                    <div style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{target.card.exampleEn}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 6 }}>{target.card.exampleZh}</div>
                  </div>
                )}

                {postAnswerTab === 'roots' && (
                  <div style={{ marginTop: 10, padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {target.card.parts.map((p, idx) => (
                      <span key={idx} className={`morpheme-pill ${p.highlight ? 'highlight' : ''}`}>
                        <strong>{p.text}</strong> {p.meaning}
                      </span>
                    ))}
                  </div>
                )}

                {postAnswerTab === 'fsrs' && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {currentReview
                        ? `下次複習：${formatDueDelta(currentReview.card.due)}（已複習 ${currentReview.card.reps} 次）`
                        : '選一項記憶程度（未點也會自動排入間隔複習）：'}
                    </div>
                    <div className="fsrs-row">
                      <button type="button" className="fsrs-btn again" onClick={() => { setRatedThisQuestion(true); onRate(fsrsKey, Rating.Again); }}>忘記</button>
                      <button type="button" className="fsrs-btn hard" onClick={() => { setRatedThisQuestion(true); onRate(fsrsKey, Rating.Hard); }}>困難</button>
                      <button type="button" className="fsrs-btn good" onClick={() => { setRatedThisQuestion(true); onRate(fsrsKey, Rating.Good); }}>記得</button>
                      <button type="button" className="fsrs-btn easy" onClick={() => { setRatedThisQuestion(true); onRate(fsrsKey, Rating.Easy); }}>簡單</button>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="tab-btn active"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}
                  onClick={handleNextStep}
                >
                  {!rushMode && (hearts <= 0 || roundIndex + 1 >= roundTotal)
                    ? '查看本關結算 🏆'
                    : '下一題 →'}
                </button>
              </>
            ) : (
              <div style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.92rem' }}>
                <p style={{ marginTop: 0 }}>
                  觀察左方的 <strong>耳機小方塊動畫</strong>，答對可累積 Combo 連擊與金幣！
                </p>
                <p style={{ marginBottom: 0 }}>
                  獲得的金幣可隨時到「<strong>方塊造型屋</strong>」替角色換上配件與零食。
                </p>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ==================== STAGE RESULT SUMMARY ==================== */}
      {playMode === 'stage-result' && (
        <div className="panel result-card">
          <Award size={44} color="#fbbf24" />
          <h2 style={{ margin: '10px 0 6px' }}>
            {isPreviewRound
              ? '預覽體驗結束'
              : earnedStars > 0
              ? '關卡挑戰完成！'
              : '差一點點，再試一次！'}
          </h2>

          <div className="stars-row" style={{ justifyContent: 'center', margin: '12px 0' }}>
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                size={36}
                fill={s <= earnedStars ? '#fbbf24' : 'transparent'}
                color={s <= earnedStars ? '#fbbf24' : '#475569'}
              />
            ))}
          </div>

          <div className="result-stats">
            <div className="result-stat-box">
              <div className="result-num">{roundCorrect} 題</div>
              <div className="result-label">本局答對</div>
            </div>
            <div className="result-stat-box">
              <div className="result-num">🔥 {maxCombo}</div>
              <div className="result-label">最高連擊</div>
            </div>
            <div className="result-stat-box">
              <div className="result-num" style={{ color: '#fbbf24' }}>+{roundCoins} 🪙</div>
              <div className="result-label">獲得方塊金幣</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 22 }}>
            <button
              type="button"
              className="tab-btn active"
              onClick={() => startStage(activeStageId, rushMode, isPreviewRound)}
            >
              <RotateCcw size={16} /> 再挑戰一次
            </button>
            <button
              type="button"
              className="tab-btn"
              onClick={onOpenShop}
            >
              🪙 去方塊造型屋
            </button>
            <button
              type="button"
              className="tab-btn"
              onClick={() => setPlayMode('stage-map')}
            >
              <Map size={16} /> 回關卡地圖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
