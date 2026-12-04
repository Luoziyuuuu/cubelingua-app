import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Eye,
  EyeOff,
  Flame,
  HelpCircle,
  Home,
  MapPin,
  Menu,
  Moon,
  Music,
  ShieldCheck,
  Shirt,
  Star,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { sceneLessons } from '../data/sceneLessons';
import { VocabCategoryId } from '../data/vocabBank';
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
} from './gameState';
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

type TabMode = 'home' | 'root-quiz' | 'scene-app' | 'word-bank';

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabMode>('home');
  const [railExpanded, setRailExpanded] = useState(false);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);
  const [wordBankCat, setWordBankCat] = useState<VocabCategoryId | 'all'>('daily');
  const [wordBankQuizNonce, setWordBankQuizNonce] = useState<number>(0);
  const [quizLaunchReq, setQuizLaunchReq] = useState<{
    targetId: string;
    nonce: number;
  } | null>(null);

  const [gameProgress, setGameProgress] = useState<GameProgressState>(() =>
    loadGameProgress()
  );
  const [shopOpen, setShopOpen] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [starModalOpen, setStarModalOpen] = useState(false);
  const [fsrsModalOpen, setFsrsModalOpen] = useState(false);
  const [unlockModal, setUnlockModal] = useState<UnlockCelebrationPayload | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cubelingua_bgm') !== 'off';
    } catch {
      return true;
    }
  });
  const [privacyOpen, setPrivacyOpen] = useState(false);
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
      localStorage.setItem('cubelingua_bgm', bgmEnabled ? 'on' : 'off');
    } catch {
      // ignore
    }
    if (!bgmEnabled) {
      stopBgm();
      return;
    }
    startBgm();
    // Browsers require a user gesture before AudioContext can run; resume on first tap/key if needed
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

  const totalStars = useMemo(() => getTotalStars(gameProgress), [gameProgress]);
  const maxStars = rootAffixLessons.length * 3;
  const { current: cubeRank } = useMemo(() => getCubeRank(totalStars), [totalStars]);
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

  const launchQuizTarget = (targetId?: VocabCategoryId | 'due-review') => {
    if (!targetId || targetId === 'due-review') {
      setTab('root-quiz');
      if (targetId === 'due-review') {
        setQuizLaunchReq({ targetId: 'due-review', nonce: Date.now() });
      }
      return;
    }
    // Theme pack quizzes run inside WordBankView so Root Quest stays 100% pure Roots
    setWordBankCat(targetId);
    setWordBankQuizNonce(Date.now());
    setTab('word-bank');
  };

  const pickRandomQuiz = (scene = activeScene) => {
    const idx = Math.floor(Math.random() * scene.hotspots.length);
    const next = scene.hotspots[idx];
    setQuizTargetId(next.id);
    setQuizFeedback(null);
    speakEnglish(next.word, getSceneWordAudioUrl(next.id));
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
        setQuizFeedback(
          earnedStarNow
            ? `答對了！就是 ${item.word}（${item.meaningZh}） +1 🪙 · 🎉 集滿 ${WORDS_PER_STAR} 字 +1 ⭐`
            : `答對了！就是 ${item.word}（${item.meaningZh}） +1 🪙 · 集字 ${nextCarry}/${WORDS_PER_STAR}`
        );
        speakEnglish(item.word, getSceneWordAudioUrl(item.id));
      } else {
        setQuizFeedback(
          `你點到的是 ${item.word}（${item.meaningZh}），再找找看 ${quizTarget.word}！`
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
      ? `實景互動 · ${activeScene.title}`
      : '主題單字圖鑑';

  return (
    <div className={`game-layout ${railExpanded ? 'rail-expanded' : ''}`}>
      {/* Game-style Vertical Icon Rail (Desktop) & Bottom Bar (Mobile) */}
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
          className={`rail-nav-btn ${dueCount > 0 ? 'fsrs-due' : ''}`}
          style={{ marginTop: 'auto' }}
          onClick={() => setMenuDrawerOpen(true)}
          title="打開功能目錄（FSRS複習、造型屋、星等養成、日夜模式）"
        >
          <Menu size={22} />
          <span>目錄</span>
          {dueCount > 0 && <span className="rail-badge-dot">{dueCount}</span>}
        </button>
      </aside>

      <div className="app-shell">
        <header className="topbar">
          <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="avatar-btn"
              style={{ padding: 4 }}
              onClick={() => setShopOpen(true)}
              title="點擊幫耳機小方塊試穿＆換造型"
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
            <span className="stat-badge streak" title="連續打卡天數">
              <Flame size={14} /> {gameProgress.dailyStreak} 天
            </span>
            <button
              type="button"
              className="stat-badge"
              style={{ cursor: 'pointer' }}
              onClick={() => setStarModalOpen(true)}
              title="點擊查看 ⭐ 星等養成進度與區域解鎖"
            >
              {cubeRank.badge} Lv.{cubeRank.level} · ⭐ {totalStars}
            </button>
            <button
              type="button"
              className="stat-badge coin-btn"
              onClick={() => setShopOpen(true)}
              title="打開方塊造型屋"
            >
              🪙 {gameProgress.coins}
            </button>
            <button
              type="button"
              className="icon-btn"
              style={
                bgmEnabled
                  ? {
                      borderColor: 'rgba(45, 212, 191, 0.5)',
                      color: 'var(--text-teal)',
                      background: 'rgba(45, 212, 191, 0.12)',
                    }
                  : undefined
              }
              onClick={() => setBgmEnabled((v) => !v)}
              title={bgmEnabled ? '關閉輕音樂 BGM' : '開啟輕音樂 BGM'}
              aria-label="開啟或關閉背景音樂"
            >
              <Music size={14} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              title={theme === 'dark' ? '切換日間模式' : '切換夜間模式'}
              aria-label="切換日間或夜間模式"
            >
              {theme === 'dark' ? (
                <Sun size={14} color="#fbbf24" />
              ) : (
                <Moon size={14} color="#4f46e5" />
              )}
            </button>
          </div>
        </header>

      {tab === 'home' && (
        <HomeView
          gameProgress={gameProgress}
          dueCount={dueCount}
          totalStars={totalStars}
          maxStars={maxStars}
          onGoQuiz={launchQuizTarget}
          onGoScenes={(idx = 0) => {
            switchScene(idx);
            setTab('scene-app');
          }}
          onGoWordBank={(cat = 'roots') => {
            setWordBankCat(cat);
            setTab('word-bank');
          }}
          onOpenShop={() => setShopOpen(true)}
          onOpenStarProgress={() => setStarModalOpen(true)}
          onOpenFsrs={handleOpenFsrsRadar}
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
        />
      )}

      {tab === 'word-bank' && (
        <Suspense
          fallback={
            <div className="panel" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
              載入主題單字圖鑑中...
            </div>
          }
        >
          <WordBankView
            initialCategory={wordBankCat}
            autoStartQuizNonce={wordBankQuizNonce}
            reviewMap={reviewMap}
            onRate={handleRate}
            loadout={gameProgress.loadout}
            onEarnCoins={(coins) =>
              setGameProgress((prev) => recordAnsweredQuestion(prev, coins, 1))
            }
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
                const isCorrect =
                  quizMode && quizFeedback?.startsWith('答對了') && spot.id === quizTargetId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-label={spot.word}
                    className={`hotspot-box ${isActive ? 'active' : ''} ${
                      isCorrect ? 'correct' : ''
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
              點選單字詳情 + ts-fsrs 間隔重複記憶排程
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
                記憶熟悉度評分（FSRS 排程）
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {currentReview
                  ? `下次複習：${formatDueDelta(currentReview.card.due)}（已複習 ${currentReview.card.reps} 次）`
                  : '尚未評分，請選擇你對這個單字的熟悉程度：'}
              </div>
              <div className="fsrs-row">
                <button
                  className="fsrs-btn again"
                  onClick={() => handleRate(activeHotspot.id, Rating.Again)}
                >
                  忘記
                </button>
                <button
                  className="fsrs-btn hard"
                  onClick={() => handleRate(activeHotspot.id, Rating.Hard)}
                >
                  困難
                </button>
                <button
                  className="fsrs-btn good"
                  onClick={() => handleRate(activeHotspot.id, Rating.Good)}
                >
                  記得
                </button>
                <button
                  className="fsrs-btn easy"
                  onClick={() => handleRate(activeHotspot.id, Rating.Easy)}
                >
                  簡單
                </button>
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

      {/* Footer with Privacy & About modal */}
      <footer className="app-footer">
        <span>© {new Date().getFullYear()} CubeLingua 方塊英語研究所</span>
        <button
          type="button"
          className="footer-link-btn"
          onClick={() => setPrivacyOpen(true)}
        >
          <ShieldCheck size={14} /> 關於與隱私權說明
        </button>
      </footer>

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

      {menuDrawerOpen && (
        <div className="drawer-backdrop" onClick={() => setMenuDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>功能目錄</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMenuDrawerOpen(false)}
                aria-label="關閉目錄"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <div>{cubeRank.badge} 目前階級：<strong>Lv.{cubeRank.level} {cubeRank.title}</strong></div>
              <div style={{ marginTop: 4 }}>📝 今日進度：<strong>{gameProgress.todayAnswered} 題</strong> · ⭐ <strong>{totalStars} 顆星</strong> · 🪙 <strong>{gameProgress.coins}</strong></div>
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
                <Zap size={18} color="#fbbf24" /> FSRS 記憶複習雷達
              </span>
              <span style={{ fontSize: '0.8rem', color: dueCount > 0 ? '#fbbf24' : 'var(--text-teal)' }}>
                {dueCount > 0 ? `${dueCount} 待複習` : '安全期'}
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
                <Shirt size={18} color="#f472b6" /> 方塊造型屋（試穿）
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-gold)' }}>🪙 {gameProgress.coins}</span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => {
                setMenuDrawerOpen(false);
                setStarModalOpen(true);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Star size={18} color="#fbbf24" fill="#fbbf24" /> 星等養成＆區域解鎖
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-teal)' }}>Lv.{cubeRank.level}</span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => setBgmEnabled((v) => !v)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Music size={18} color={bgmEnabled ? '#2dd4bf' : '#64748b'} /> 輕柔背景音樂 BGM
              </span>
              <span style={{ fontSize: '0.8rem', color: bgmEnabled ? 'var(--text-teal)' : 'var(--text-muted)' }}>
                {bgmEnabled ? '播放中' : '已關閉'}
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => setSfxEnabled((v) => !v)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {sfxEnabled ? <Volume2 size={18} color="#38bdf8" /> : <VolumeX size={18} />} 遊戲音效
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {sfxEnabled ? '已開啟' : '已靜音'}
              </span>
            </button>

            <button
              type="button"
              className="drawer-item-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {theme === 'dark' ? <Sun size={18} color="#fbbf24" /> : <Moon size={18} color="#4f46e5" />} 顯示外觀模式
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
                <ShieldCheck size={18} color="#94a3b8" /> 關於與隱私權說明
              </span>
            </button>
          </div>
        </div>
      )}

      {fsrsModalOpen && (
        <div className="modal-backdrop" onClick={() => setFsrsModalOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Zap size={20} color="#fbbf24" />
                <h2 style={{ margin: 0, fontSize: '1.18rem' }}>FSRS 記憶複習雷達</h2>
              </div>
              <button className="icon-btn" onClick={() => setFsrsModalOpen(false)} aria-label="關閉">
                <X size={16} />
              </button>
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, marginTop: 12 }}>
              <p style={{ marginTop: 0 }}>
                <strong>FSRS 是什麼？</strong> 它是科學化的「自由間隔重複演算法」。當你在詞根闖關、情境或圖鑑按下 <strong>「忘記 / 困難 / 記得 / 簡單」</strong>，雷達就會幫每個單字計算下一次快忘記的時間。
              </p>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <div>目前已追蹤記憶單字：<strong>{Object.keys(reviewMap).length} 個</strong></div>
                <div style={{ color: 'var(--text-teal)', fontWeight: 700, marginTop: 4 }}>
                  ✅ 目前所有單字都還在記憶安全期內，暫時沒有到期單字！
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button
                type="button"
                className="tab-btn active"
                onClick={() => {
                  setFsrsModalOpen(false);
                  setTab('root-quiz');
                }}
              >
                前往詞根闖關累積單字 →
              </button>
            </div>
          </div>
        </div>
      )}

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
                <strong>CubeLingua 方塊英語研究所</strong> 透過詞根幾何動畫測驗、{sceneLessons.length} 大生活情境互動點讀與 1,200+ 主題單字圖鑑，協助學習者輕鬆累積實用英語。
              </p>
              <p>
                <strong>資料儲存說明：</strong>您在本網站的闖關星等、方塊金幣、造型解鎖紀錄與 FSRS 複習進度，皆僅儲存於您個人瀏覽器的本機儲存空間（<code>localStorage</code>），不會上傳至第三方伺服器。
              </p>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
