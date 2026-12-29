import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Eye,
  EyeOff,
  Flame,
  HardDrive,
  Headphones,
  HelpCircle,
  Home,
  Info,
  MapPin,
  Menu,
  Moon,
  Music,
  PlusCircle,
  Share2,
  ShieldCheck,
  Shirt,
  Star,
  Sun,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { sceneLessons } from '../data/sceneLessons';
import {
  DifficultyLevel,
  VOCAB_PACKS,
  VocabCategoryId,
  VocabExamTrack,
} from '../data/vocabBank';
import { getSceneExampleAudioUrl, getSceneWordAudioUrl } from '../data/audioManifest';
import { SceneArtwork } from '../components/SceneArtwork';
import { HeadphoneCube } from '../components/HeadphoneCube';
import { HomeView } from './HomeView';
import { RootQuiz } from './RootQuiz';
import { speakEnglish } from './speech';
import {
  Grade,
  Rating,
  StoredReviewState,
  formatDueDelta,
  getDueCardIds,
  loadReviewMap,
  rateVocabularyItem,
} from './fsrsHelper';
import {
  GameProgressState,
  ROOT_CHAPTERS,
  STAR_RANKS,
  WORDS_PER_STAR,
  claimDailyBonus,
  getCubeRank,
  getTotalStars,
  loadGameProgress,
  recordAnsweredQuestion,
  saveGameProgress,
} from './gameState';
import {
  StudyCalendarState,
  computeProtectedStreak,
  loadStudyCalendar,
  recordStudyCalendarActivity,
} from './studyCalendar';
import {
  CustomWordItem,
  loadCustomWords,
  saveCustomWords,
} from './customWords';
import { playCorrectDing, playLevelWinFanfare } from './gameSfx';
import { isBgmRunning, startBgm, stopBgm } from './gameBgm';
import { UnlockCelebrationPayload } from './UnlockCelebrationModal';

const CubeShopModal = lazy(() =>
  import('./CubeShopModal').then((m) => ({ default: m.CubeShopModal }))
);
const StarProgressModal = lazy(() =>
  import('./StarProgressModal').then((m) => ({ default: m.StarProgressModal }))
);
const UnlockCelebrationModal = lazy(() =>
  import('./UnlockCelebrationModal').then((m) => ({ default: m.UnlockCelebrationModal }))
);
const WordBankView = lazy(() =>
  import('./WordBankView').then((m) => ({ default: m.WordBankView }))
);
const DiagnosticQuizModal = lazy(() =>
  import('./DiagnosticQuizModal').then((m) => ({ default: m.DiagnosticQuizModal }))
);
const CustomWordsModal = lazy(() =>
  import('./CustomWordsModal').then((m) => ({ default: m.CustomWordsModal }))
);
const BackupModal = lazy(() =>
  import('./BackupModal').then((m) => ({ default: m.BackupModal }))
);

type TabMode = 'home' | 'root-quiz' | 'scene-app' | 'word-bank';

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabMode>('home');
  const [railExpanded, setRailExpanded] = useState(false);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);
  const [wordBankCat, setWordBankCat] = useState<VocabCategoryId | 'all'>('all');
  const [wordBankQuizNonce, setWordBankQuizNonce] = useState<number>(0);
  const [quizLaunchReq, setQuizLaunchReq] = useState<{
    targetId: string;
    nonce: number;
  } | null>(null);

  const [gameProgress, setGameProgress] = useState<GameProgressState>(() =>
    loadGameProgress()
  );
  const [studyCalendar, setStudyCalendar] = useState<StudyCalendarState>(() =>
    loadStudyCalendar()
  );
  const [customWords, setCustomWords] = useState<CustomWordItem[]>(() =>
    loadCustomWords()
  );

  const [examPath, setExamPath] = useState<VocabExamTrack | 'all'>(() => {
    try {
      const saved = localStorage.getItem('cubelingua_exam_path');
      if (saved === 'toeic' || saved === 'ielts' || saved === 'all') return saved;
      return 'all';
    } catch {
      return 'all';
    }
  });

  const [shopOpen, setShopOpen] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [menuBadgeSeen, setMenuBadgeSeen] = useState(false);
  const [starModalOpen, setStarModalOpen] = useState(false);
  const [starModalView, setStarModalView] = useState<'map' | 'calendar'>('map');
  const [fsrsModalOpen, setFsrsModalOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [customImportOpen, setCustomImportOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cubelingua_guide_seen') !== 'yes';
    } catch {
      return false;
    }
  });
  const [unlockModal, setUnlockModal] = useState<UnlockCelebrationPayload | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [listeningEnabled, setListeningEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cubelingua_listening') !== 'off';
    } catch {
      return true;
    }
  });
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cubelingua_bgm') !== 'off';
    } catch {
      return true;
    }
  });
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('cubelingua_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('cubelingua_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('cubelingua_exam_path', examPath);
    } catch {
      // ignore
    }
  }, [examPath]);

  useEffect(() => {
    try {
      localStorage.setItem('cubelingua_listening', listeningEnabled ? 'on' : 'off');
    } catch {
      // ignore
    }
  }, [listeningEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem('cubelingua_bgm', bgmEnabled ? 'on' : 'off');
    } catch {
      // ignore
    }
    if (!bgmEnabled) {
      stopBgm();
      return;
    }
    startBgm();
    const unlock = () => {
      if (!isBgmRunning()) startBgm();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [bgmEnabled]);

  // Scene App state
  const activeScene = sceneLessons[selectedSceneIdx];
  const [selectedHotspotId, setSelectedHotspotId] = useState(
    sceneLessons[0].hotspots[0].id
  );
  const [showLabels, setShowLabels] = useState(true);
  const [quizMode, setQuizMode] = useState(false);
  const [quizTargetId, setQuizTargetId] = useState<string>(
    sceneLessons[0].hotspots[0].id
  );
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [reviewMap, setReviewMap] = useState<Record<string, StoredReviewState>>(
    () => loadReviewMap()
  );

  const dueCount = useMemo(() => {
    const keys = Object.keys(reviewMap);
    return getDueCardIds(reviewMap, keys).length;
  }, [reviewMap]);

  const cappedDue = Math.min(30, dueCount);
  const totalStars = useMemo(() => getTotalStars(gameProgress), [gameProgress]);
  const totalWords = useMemo(
    () => VOCAB_PACKS.reduce((acc, p) => acc + p.countHint, 0) + customWords.length,
    [customWords.length]
  );
  const { current: cubeRank } = useMemo(() => getCubeRank(totalStars), [totalStars]);
  const protectedStreak = useMemo(() => {
    const calStreak = computeProtectedStreak(studyCalendar);
    return Math.max(calStreak, gameProgress.dailyStreak);
  }, [studyCalendar, gameProgress.dailyStreak]);

  const prevStarsRef = useRef<number>(totalStars);

  useEffect(() => {
    const prev = prevStarsRef.current;
    if (totalStars > prev) {
      const newlyUnlockedRank = [...STAR_RANKS]
        .reverse()
        .find((r) => r.minStars > prev && totalStars >= r.minStars);
      const newlyUnlockedChapter = [...ROOT_CHAPTERS]
        .reverse()
        .find((ch) => ch.minStars > prev && totalStars >= ch.minStars);

      if (newlyUnlockedRank || newlyUnlockedChapter) {
        if (sfxEnabled) playLevelWinFanfare();
        setUnlockModal({
          newTotalStars: totalStars,
          unlockedRank: newlyUnlockedRank,
          unlockedChapter: newlyUnlockedChapter,
          loadout: gameProgress.loadout,
        });
      }
    }
    prevStarsRef.current = totalStars;
  }, [totalStars, sfxEnabled, gameProgress.loadout]);

  const closeGuide = () => {
    setGuideOpen(false);
    try {
      localStorage.setItem('cubelingua_guide_seen', 'yes');
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'CubeLingua 方塊英語',
      text: '用幾何詞根動畫＋生活實景輕鬆記多益＆雅思單字，完全免費玩！',
      url: 'https://cubelingua-app.pages.dev',
    };
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user cancelled or unsupported fallback
      }
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      setShareFeedback('連結已複製 ✓');
      window.setTimeout(() => setShareFeedback(null), 2200);
    } catch {
      setShareFeedback('已複製網址');
      window.setTimeout(() => setShareFeedback(null), 2200);
    }
  };

  const handleOpenFsrsRadar = () => {
    if (dueCount > 0) {
      launchQuizTarget('due-review');
    } else {
      setFsrsModalOpen(true);
    }
  };

  const activeHotspot =
    activeScene.hotspots.find((h) => h.id === selectedHotspotId) ??
    activeScene.hotspots[0];

  const quizTarget =
    activeScene.hotspots.find((h) => h.id === quizTargetId) ??
    activeScene.hotspots[0];

  const switchScene = (idx: number) => {
    const nextScene = sceneLessons[idx];
    setSelectedSceneIdx(idx);
    setSelectedHotspotId(nextScene.hotspots[0].id);
    setQuizTargetId(nextScene.hotspots[0].id);
    setQuizFeedback(null);
  };

  const launchQuizTarget = (targetId?: VocabCategoryId | 'due-review' | 'rush-60s') => {
    if (!targetId || targetId === 'due-review' || targetId === 'rush-60s') {
      setTab('root-quiz');
      if (targetId === 'due-review' || targetId === 'rush-60s') {
        setQuizLaunchReq({ targetId, nonce: Date.now() });
      }
      return;
    }
    setWordBankCat(targetId);
    setWordBankQuizNonce(Date.now());
    setTab('word-bank');
  };

  const handleStartTodayMission = () => {
    if (dueCount > 0) {
      launchQuizTarget('due-review');
    } else if (examPath === 'toeic') {
      launchQuizTarget('business');
    } else if (examPath === 'ielts') {
      launchQuizTarget('ielts');
    } else {
      launchQuizTarget('all' as unknown as VocabCategoryId);
      setWordBankCat('all');
      setWordBankQuizNonce(Date.now());
      setTab('word-bank');
    }
  };

  const pickRandomQuiz = (scene = activeScene) => {
    const idx = Math.floor(Math.random() * scene.hotspots.length);
    const next = scene.hotspots[idx];
    setQuizTargetId(next.id);
    setQuizFeedback(null);
    if (listeningEnabled) {
      speakEnglish(next.word, getSceneWordAudioUrl(next.id));
    }
  };

  const handleHotspotClick = (id: string) => {
    const item = activeScene.hotspots.find((h) => h.id === id);
    if (!item) return;
    setSelectedHotspotId(id);

    if (quizMode) {
      if (id === quizTargetId) {
        if (sfxEnabled) playCorrectDing(1);
        const nextCarry = ((gameProgress.wordStarCarry ?? 0) + 1) % WORDS_PER_STAR;
        const earnedStarNow = (gameProgress.wordStarCarry ?? 0) + 1 >= WORDS_PER_STAR;
        setGameProgress((prev) => recordAnsweredQuestion(prev, 1, 1));
        setStudyCalendar((prev) => recordStudyCalendarActivity(prev, 'scene', Boolean(reviewMap[item.id])));
        setQuizFeedback(
          earnedStarNow
            ? `答對了！${item.word}（${item.meaningZh}） +1 🪙 · 🎉 集滿 ${WORDS_PER_STAR} 字 +1 ⭐`
            : `答對了！${item.word}（${item.meaningZh}） +1 🪙 · 集字 ${nextCarry}/${WORDS_PER_STAR}`
        );
        speakEnglish(item.word, getSceneWordAudioUrl(item.id));
      } else {
        setQuizFeedback(
          `這是 ${item.word}（${item.meaningZh}），再找找看 ${quizTarget.word}！`
        );
      }
      return;
    }

    speakEnglish(item.word, getSceneWordAudioUrl(item.id));
  };

  const handleRate = (id: string, rating: Grade) => {
    const { nextMap } = rateVocabularyItem(reviewMap, id, rating);
    setReviewMap(nextMap);
  };

  const currentReview = reviewMap[activeHotspot.id];

  const pageLabel =
    tab === 'home'
      ? '主畫面大廳'
      : tab === 'root-quiz'
      ? `${rootAffixLessons.length} 關詞根闖關`
      : tab === 'scene-app'
      ? `${activeScene.titleZh}`
      : '分級單字圖鑑';

  return (
    <div className={`game-layout ${railExpanded ? 'rail-expanded' : ''}`}>
      {/* Vertical Icon Rail (Desktop) & Bottom Bar (Mobile) */}
      <aside className={`side-rail ${railExpanded ? 'expanded' : ''}`} aria-label="主導覽列">
        <button
          type="button"
          className="rail-toggle-btn"
          onClick={() => setRailExpanded((v) => !v)}
          title={railExpanded ? '收合側邊欄' : '展開側邊欄'}
          aria-label="切換側邊欄寬度"
        >
          <Menu size={20} />
        </button>

        <button
          type="button"
          className={`rail-nav-btn ${tab === 'home' ? 'active' : ''}`}
          onClick={() => setTab('home')}
        >
          <Home size={22} />
          <span>首頁</span>
        </button>

        <button
          type="button"
          className={`rail-nav-btn ${tab === 'root-quiz' ? 'active' : ''}`}
          onClick={() => setTab('root-quiz')}
        >
          <Trophy size={22} />
          <span>詞根</span>
        </button>

        <button
          type="button"
          className={`rail-nav-btn ${tab === 'scene-app' ? 'active' : ''}`}
          onClick={() => setTab('scene-app')}
        >
          <MapPin size={22} />
          <span>情境</span>
        </button>

        <button
          type="button"
          className={`rail-nav-btn ${tab === 'word-bank' ? 'active' : ''}`}
          onClick={() => setTab('word-bank')}
        >
          <BookOpen size={22} />
          <span>圖鑑</span>
        </button>

        <button
          type="button"
          className={`rail-nav-btn ${dueCount > 0 && !menuBadgeSeen ? 'fsrs-due' : ''}`}
          style={{ marginTop: 'auto' }}
          onClick={() => {
            setMenuBadgeSeen(true);
            setMenuDrawerOpen(true);
          }}
          title="打開功能與設定目錄"
        >
          <Menu size={22} />
          <span>目錄</span>
          {dueCount > 0 && !menuBadgeSeen && <span className="rail-badge-dot">{cappedDue}</span>}
        </button>
      </aside>

      <div className="app-shell">
        {/* Decluttered Section 6 Topbar: Mascot + Brand + Streak + Guide */}
        <header className="topbar">
          <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="avatar-btn"
              style={{ padding: 4 }}
              onClick={() => setShopOpen(true)}
              title="前往方塊造型屋"
            >
              <svg width={44} height={44} viewBox="-90 -95 180 180">
                <HeadphoneCube cx={0} cy={8} size={96} happy loadout={gameProgress.loadout} idleAnimate />
              </svg>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h1 style={{ cursor: 'pointer' }} onClick={() => setTab('home')}>
                CubeLingua
              </h1>
              <span className="quiz-type-tag">{pageLabel}</span>
            </div>
          </div>

          <div className="hud-pill-row">
            <button
              type="button"
              className="stat-badge streak"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setStarModalView('calendar');
                setStarModalOpen(true);
              }}
              title="點擊開啟學習日曆與連續天數"
            >
              <Flame size={14} /> {protectedStreak} 天
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setPrivacyOpen(true)}
              title="關於與版本數據"
              aria-label="關於與說明"
            >
              <Info size={14} />
            </button>
          </div>
        </header>

        {tab === 'home' && (
          <HomeView
            gameProgress={gameProgress}
            calendar={studyCalendar}
            examPath={examPath}
            onChangeExamPath={setExamPath}
            dueCount={dueCount}
            streakDays={protectedStreak}
            totalStars={totalStars}
            onStartTodayMission={handleStartTodayMission}
            onGoRoots={() => setTab('root-quiz')}
            onGoScenes={() => {
              switchScene(0);
              setTab('scene-app');
            }}
            onGoWordBank={() => setTab('word-bank')}
            onOpenShop={() => setShopOpen(true)}
            onOpenCalendar={() => {
              setStarModalView('calendar');
              setStarModalOpen(true);
            }}
            onOpenDiagnostic={() => setDiagnosticOpen(true)}
            onOpenGuide={() => setGuideOpen(true)}
            onShare={handleShare}
            shareFeedback={shareFeedback}
            onClaimDailyBonus={() => setGameProgress((prev) => claimDailyBonus(prev, 10))}
          />
        )}

        {tab === 'root-quiz' && (
          <RootQuiz
            reviewMap={reviewMap}
            onRate={handleRate}
            gameProgress={gameProgress}
            onUpdateGameProgress={setGameProgress}
            onOpenShop={() => setShopOpen(true)}
            launchRequest={quizLaunchReq}
            sfxEnabled={sfxEnabled}
            listeningEnabled={listeningEnabled}
            onRecordCalendar={(isReview) =>
              setStudyCalendar((prev) => recordStudyCalendarActivity(prev, 'root', isReview))
            }
          />
        )}

        {tab === 'word-bank' && (
          <Suspense
            fallback={
              <div className="panel" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                載入分級單字圖鑑中...
              </div>
            }
          >
            <WordBankView
              initialCategory={wordBankCat}
              initialExam={examPath}
              initialDifficulty={(gameProgress.diagnosticLevel as DifficultyLevel | undefined) ?? 'all'}
              autoStartQuizNonce={wordBankQuizNonce}
              reviewMap={reviewMap}
              customWords={customWords}
              onOpenCustomImport={() => setCustomImportOpen(true)}
              onRate={handleRate}
              loadout={gameProgress.loadout}
              onEarnCoins={(coins, isNewWord) => {
                setGameProgress((prev) => recordAnsweredQuestion(prev, coins, 1));
                setStudyCalendar((prev) => recordStudyCalendarActivity(prev, 'wordbank', !isNewWord));
              }}
            />
          </Suspense>
        )}

        {tab === 'scene-app' && (
          <div className="grid-2">
            <div className="panel">
              <div className="quiz-controls-bar" style={{ marginBottom: 14 }}>
                <div className="control-group">
                  <label htmlFor="scene-select" className="control-label">
                    情境場景
                  </label>
                  <select
                    id="scene-select"
                    className="quiz-select"
                    value={selectedSceneIdx}
                    onChange={(e) => switchScene(Number(e.target.value))}
                  >
                    {sceneLessons.map((scene, idx) => (
                      <option key={scene.id} value={idx}>
                        {scene.titleZh}（{scene.title} · {scene.hotspots.length} 字）
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
                    {activeScene.title} · {activeScene.titleZh}
                  </h2>
                  <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    {activeScene.description}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="icon-btn"
                    onClick={() => setShowLabels((v) => !v)}
                  >
                    {showLabels ? <EyeOff size={15} /> : <Eye size={15} />}
                    {showLabels ? '隱藏標籤' : '顯示標籤'}
                  </button>
                  <button
                    className={`icon-btn ${quizMode ? 'active' : ''}`}
                    style={
                      quizMode
                        ? { background: '#2563eb', borderColor: '#3b82f6' }
                        : undefined
                    }
                    onClick={() => {
                      const next = !quizMode;
                      setQuizMode(next);
                      if (next) {
                        setShowLabels(false);
                        pickRandomQuiz(activeScene);
                      } else {
                        setShowLabels(true);
                        setQuizFeedback(null);
                      }
                    }}
                  >
                    <HelpCircle size={15} /> {quizMode ? '結束測驗' : '點圖測驗模式'}
                  </button>
                </div>
              </div>

              {quizMode && (
                <div
                  style={{
                    marginBottom: 14,
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: '#172554',
                    border: '1px solid #3b82f6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                      請在圖中點出：「{quizTarget.word}」
                    </div>
                    {quizFeedback && (
                      <div style={{ color: 'var(--text-gold)', fontSize: '0.88rem', marginTop: 4 }}>
                        {quizFeedback}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="icon-btn"
                      onClick={() =>
                        speakEnglish(quizTarget.word, getSceneWordAudioUrl(quizTarget.id))
                      }
                    >
                      <Volume2 size={15} /> 再聽一次
                    </button>
                    <button className="icon-btn" onClick={() => pickRandomQuiz(activeScene)}>
                      下一題
                    </button>
                  </div>
                </div>
              )}

              <div className="scene-stage">
                <SceneArtwork sceneId={activeScene.id} />
                {activeScene.hotspots.map((spot) => {
                  const isActive = spot.id === activeHotspot.id;
                  const isCorrectSpot =
                    quizMode && quizFeedback?.startsWith('答對了') && spot.id === quizTargetId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      aria-label={spot.word}
                      className={`hotspot-box ${isActive ? 'active' : ''} ${
                        isCorrectSpot ? 'correct' : ''
                      }`}
                      style={{
                        left: `${spot.box.x}%`,
                        top: `${spot.box.y}%`,
                        width: `${spot.box.w}%`,
                        height: `${spot.box.h}%`,
                      }}
                      onClick={() => handleHotspotClick(spot.id)}
                    >
                      {showLabels && (
                        <span className="hotspot-tag">
                          <span className="tag-en">{spot.word}</span>
                          <span className="tag-zh">{spot.meaningZh}</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="panel">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                點擊場景單字聆聽發音與例句
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: '1.7rem' }}>
                {activeHotspot.word}
              </h2>
              <div style={{ color: '#93c5fd', fontSize: '1rem', marginBottom: 8 }}>
                {activeHotspot.ipa}
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-gold)' }}>
                {activeHotspot.meaningZh}
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button
                  className="icon-btn"
                  onClick={() =>
                    speakEnglish(activeHotspot.word, getSceneWordAudioUrl(activeHotspot.id))
                  }
                >
                  <Volume2 size={15} /> 唸單字
                </button>
                <button
                  className="icon-btn"
                  onClick={() =>
                    speakEnglish(
                      activeHotspot.exampleEn,
                      getSceneExampleAudioUrl(activeHotspot.id)
                    )
                  }
                >
                  <BookOpen size={15} /> 唸例句
                </button>
              </div>

              <div
                style={{
                  marginTop: 16,
                  padding: 14,
                  borderRadius: 12,
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ fontSize: '0.96rem', lineHeight: 1.5 }}>
                  {activeHotspot.exampleEn}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  {activeHotspot.exampleZh}
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                  記憶熟悉度（FSRS 排程）
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {currentReview
                    ? `下次複習：${formatDueDelta(currentReview.card.due)}（已複習 ${currentReview.card.reps} 次）`
                    : '標記熟悉程度，系統會自動排入複習清單：'}
                </div>
                <div className="fsrs-row">
                  <button className="fsrs-btn again" onClick={() => handleRate(activeHotspot.id, Rating.Again)}>忘記</button>
                  <button className="fsrs-btn hard" onClick={() => handleRate(activeHotspot.id, Rating.Hard)}>困難</button>
                  <button className="fsrs-btn good" onClick={() => handleRate(activeHotspot.id, Rating.Good)}>記得</button>
                  <button className="fsrs-btn easy" onClick={() => handleRate(activeHotspot.id, Rating.Easy)}>簡單</button>
                </div>
              </div>

              <div style={{ marginTop: 22 }}>
                <label
                  htmlFor="scene-word-select"
                  style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 }}
                >
                  場景單字快速切換（共 {activeScene.hotspots.length} 個）：
                </label>
                <select
                  id="scene-word-select"
                  className="quiz-select"
                  value={activeHotspot.id}
                  onChange={(e) => handleHotspotClick(e.target.value)}
                >
                  {activeScene.hotspots.map((spot, idx) => (
                    <option key={spot.id} value={spot.id}>
                      {idx + 1}. {spot.word} — {spot.meaningZh}
                    </option>
                  ))}
                </select>
              </div>
            </aside>
          </div>
        )}

        <footer className="app-footer">
          <span>© {new Date().getFullYear()} CubeLingua 方塊英語研究所</span>
          <button type="button" className="footer-link-btn" onClick={() => setPrivacyOpen(true)}>
            <ShieldCheck size={14} /> 關於與隱私權說明
          </button>
        </footer>
      </div>

      {/* Modals */}
      {shopOpen && (
        <Suspense fallback={null}>
          <CubeShopModal
            progress={gameProgress}
            onUpdateProgress={setGameProgress}
            onClose={() => setShopOpen(false)}
          />
        </Suspense>
      )}

      {starModalOpen && (
        <Suspense fallback={null}>
          <StarProgressModal
            progress={gameProgress}
            calendar={studyCalendar}
            onUpdateCalendar={setStudyCalendar}
            initialView={starModalView}
            onClose={() => setStarModalOpen(false)}
            onGoRoots={() => setTab('root-quiz')}
          />
        </Suspense>
      )}

      {unlockModal && (
        <Suspense fallback={null}>
          <UnlockCelebrationModal
            payload={unlockModal}
            onClose={() => setUnlockModal(null)}
            onOpenShop={() => setShopOpen(true)}
          />
        </Suspense>
      )}

      {diagnosticOpen && (
        <Suspense fallback={null}>
          <DiagnosticQuizModal
            onApplyResult={(lvl, estVocab) => {
              const next: GameProgressState = {
                ...gameProgress,
                diagnosticLevel: lvl,
                diagnosticEstVocab: estVocab,
              };
              setGameProgress(next);
              saveGameProgress(next);
            }}
            onClose={() => setDiagnosticOpen(false)}
          />
        </Suspense>
      )}

      {customImportOpen && (
        <Suspense fallback={null}>
          <CustomWordsModal
            customWords={customWords}
            onAddWords={(items) => {
              const next = [...items, ...customWords];
              setCustomWords(next);
              saveCustomWords(next);
            }}
            onRemoveWord={(id) => {
              const next = customWords.filter((c) => c.id !== id);
              setCustomWords(next);
              saveCustomWords(next);
            }}
            onClose={() => setCustomImportOpen(false)}
          />
        </Suspense>
      )}

      {backupOpen && (
        <Suspense fallback={null}>
          <BackupModal
            totalStars={totalStars}
            coins={gameProgress.coins}
            trackedWords={Object.keys(reviewMap).length}
            onClose={() => setBackupOpen(false)}
          />
        </Suspense>
      )}

      {/* Streamlined Section 6 Menu Drawer (no redundant Home/Root/Scene shortcuts!) */}
      {menuDrawerOpen && (
        <div className="drawer-backdrop" onClick={() => setMenuDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>機能目錄與設定</h2>
              <button type="button" className="icon-btn" onClick={() => setMenuDrawerOpen(false)} aria-label="關閉目錄">
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <div>{cubeRank.badge} <strong>Lv.{cubeRank.level} {cubeRank.title}</strong></div>
              <div style={{ marginTop: 4 }}>⭐ <strong>{totalStars}</strong> · 🪙 <strong>{gameProgress.coins}</strong> · 🔥 <strong>{protectedStreak} 天</strong></div>
            </div>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                handleOpenFsrsRadar();
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Zap size={18} color="#fbbf24" /> 複習雷達（每日上限 30）
              </span>
              <span style={{ fontSize: '0.8rem', color: dueCount > 0 ? '#fbbf24' : 'var(--text-teal)' }}>
                {dueCount > 0 ? `${cappedDue} 待複習` : '安全期'}
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                launchQuizTarget('rush-60s');
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Timer size={18} color="#f97316" /> 60 秒限時衝刺
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setShopOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Shirt size={18} color="#f472b6" /> 方塊造型屋
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-gold)' }}>🪙 {gameProgress.coins}</span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setStarModalView('map');
                setStarModalOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Star size={18} color="#fbbf24" fill="#fbbf24" /> 養成進度＆學習月曆
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-teal)' }}>Lv.{cubeRank.level}</span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setDiagnosticOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Compass size={18} color="#38bdf8" /> 20 題程度診斷測驗
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setCustomImportOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <PlusCircle size={18} color="#2dd4bf" /> 匯入自訂單字
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{customWords.length} 字</span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setBackupOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <HardDrive size={18} color="#94a3b8" /> 學習進度備份 / 還原
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={handleShare}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Share2 size={18} color="#fbbf24" /> 分享 CubeLingua
              </span>
              {shareFeedback && <span style={{ fontSize: '0.78rem', color: '#4ade80' }}>{shareFeedback}</span>}
            </button>

            {/* Audio / BGM / Listening / Theme Controls inside Settings Drawer */}
            <div style={{ marginTop: 4, paddingTop: 10, borderTop: '1px solid var(--border-subtle)', fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              偏好設定
            </div>

            <button type="button" className="drawer-item-btn" onClick={() => setListeningEnabled((v) => !v)}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Headphones size={18} color={listeningEnabled ? '#2dd4bf' : '#64748b'} /> 測驗聽力題型
              </span>
              <span style={{ fontSize: '0.8rem', color: listeningEnabled ? 'var(--text-teal)' : 'var(--text-muted)' }}>
                {listeningEnabled ? '開啟' : '通勤跳過'}
              </span>
            </button>

            <button type="button" className="drawer-item-btn" onClick={() => setBgmEnabled((v) => !v)}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Music size={18} color={bgmEnabled ? '#2dd4bf' : '#64748b'} /> 輕柔背景音樂 BGM
              </span>
              <span style={{ fontSize: '0.8rem', color: bgmEnabled ? 'var(--text-teal)' : 'var(--text-muted)' }}>
                {bgmEnabled ? '播放中' : '已關閉'}
              </span>
            </button>

            <button type="button" className="drawer-item-btn" onClick={() => setSfxEnabled((v) => !v)}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {sfxEnabled ? <Volume2 size={18} color="#38bdf8" /> : <VolumeX size={18} />} 遊戲音效
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {sfxEnabled ? '已開啟' : '已靜音'}
              </span>
            </button>

            <button type="button" className="drawer-item-btn" onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {theme === 'dark' ? <Sun size={18} color="#fbbf24" /> : <Moon size={18} color="#4f46e5" />} 外觀模式
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {theme === 'dark' ? '夜間模式' : '日間模式'}
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setPrivacyOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <ShieldCheck size={18} color="#94a3b8" /> 關於與版本數據
              </span>
            </button>
          </div>
        </div>
      )}

      {/* First-Visit 3-Step Onboarding Guide */}
      {guideOpen && (
        <div className="modal-backdrop" onClick={closeGuide}>
          <div className="modal-card" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <HelpCircle size={20} color="#2dd4bf" />
                <h2 style={{ margin: 0, fontSize: '1.18rem' }}>3 步認識 CubeLingua</h2>
              </div>
              <button type="button" className="icon-btn" onClick={closeGuide} aria-label="關閉">
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14, fontSize: '0.9rem', lineHeight: 1.55 }}>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>1. 🏆 詞根幾何闖關（{rootAffixLessons.length} 關動畫）</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  看小方塊演出字首與詞根動作，過關拿星星解鎖新島嶼與限定配件！
                </div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>2. 📍 實景探索（{sceneLessons.length} 大生活與職場實境）</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  涵蓋超商、藥局、機場、咖啡廳、辦公室、餐廳、飯店、捷運、超市、健身房、醫院、銀行、大學圖書館與科技會議廳，點哪唸哪。
                </div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>3. 📖 分級圖鑑＆FSRS 複習（{totalWords.toLocaleString()} 字）</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  支援多益 / 雅思路徑、L1–L5 程度篩選與免費匯入自訂單字；系統會按遺忘曲線每日最多提醒 30 個到期單字。
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="icon-btn"
                onClick={() => {
                  closeGuide();
                  setDiagnosticOpen(true);
                }}
              >
                <Compass size={14} color="#38bdf8" /> 測一下起始程度（20 題）
              </button>
              <button type="button" className="tab-btn active" onClick={closeGuide}>
                開始學習！
              </button>
            </div>
          </div>
        </div>
      )}

      {fsrsModalOpen && (
        <div className="modal-backdrop" onClick={() => setFsrsModalOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Zap size={20} color="#fbbf24" />
                <h2 style={{ margin: 0, fontSize: '1.16rem' }}>FSRS 記憶複習雷達</h2>
              </div>
              <button className="icon-btn" onClick={() => setFsrsModalOpen(false)} aria-label="關閉">
                <X size={16} />
              </button>
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, marginTop: 12 }}>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <div>目前已追蹤單字：<strong>{Object.keys(reviewMap).length} 個</strong>（每日複習上限 30 字）</div>
                <div style={{ color: 'var(--text-teal)', fontWeight: 700, marginTop: 4 }}>
                  ✅ 目前所有單字都還在記憶安全期內！
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="tab-btn active"
                onClick={() => {
                  setFsrsModalOpen(false);
                  setTab('root-quiz');
                }}
              >
                前往詞根累積單字 →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live-Computed About & Stats Modal (fixes stale 1200+!) */}
      {privacyOpen && (
        <div className="modal-backdrop" onClick={() => setPrivacyOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>關於 CubeLingua 與隱私權說明</h2>
              <button className="icon-btn" onClick={() => setPrivacyOpen(false)} aria-label="關閉">
                <X size={16} />
              </button>
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginTop: 14 }}>
              <p>
                <strong>CubeLingua 方塊英語研究所</strong> 目前收錄{' '}
                <strong>{totalWords.toLocaleString()} 個精選詞彙</strong>、
                <strong>{rootAffixLessons.length} 關詞根幾何動畫</strong>與{' '}
                <strong>{sceneLessons.length} 大生活與職場互動實景</strong>，並內建科學化 FSRS 間隔重複排程（免費核心功能永遠開放）。
              </p>
              <p>
                <strong>隱私權說明：</strong>您的學習進度、星等、金幣、學習日曆與自訂單字皆儲存於個人瀏覽器本機（<code>localStorage</code>），可隨時使用目錄中的「進度備份」匯出 JSON 檔案帶走。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
