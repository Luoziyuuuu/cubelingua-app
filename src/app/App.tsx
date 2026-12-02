import React, { Suspense, lazy, useMemo, useState } from 'react';
import {
  BookOpen,
  Eye,
  EyeOff,
  HelpCircle,
  Home,
  MapPin,
  ShieldCheck,
  Shirt,
  Trophy,
  Volume2,
  X,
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
import { GameProgressState, loadGameProgress, recordAnsweredQuestion } from './gameState';

const CubeShopModal = lazy(() =>
  import('./CubeShopModal').then((m) => ({ default: m.CubeShopModal }))
);
const WordBankView = lazy(() =>
  import('./WordBankView').then((m) => ({ default: m.WordBankView }))
);

type TabMode = 'home' | 'root-quiz' | 'scene-app' | 'word-bank';

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabMode>('home');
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
  const [privacyOpen, setPrivacyOpen] = useState(false);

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

  const totalStars = useMemo(
    () =>
      Object.values(gameProgress.stageRecords).reduce(
        (sum, rec) => sum + (rec.stars ?? 0),
        0
      ),
    [gameProgress.stageRecords]
  );
  const maxStars = rootAffixLessons.length * 3;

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
        setQuizFeedback(`答對了！就是 ${item.word}（${item.meaningZh}）`);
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

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button
            type="button"
            className="avatar-btn"
            onClick={() => setShopOpen(true)}
            title="點擊幫耳機小方塊試穿＆換造型"
          >
            <svg width={50} height={46} viewBox="-90 -95 180 180">
              <HeadphoneCube cx={0} cy={8} size={96} happy loadout={gameProgress.loadout} />
            </svg>
            <span className="avatar-badge">換裝</span>
          </button>
          <div>
            <h1 style={{ cursor: 'pointer' }} onClick={() => setTab('home')}>
              CubeLingua · 方塊英語研究所
            </h1>
            <p>24 關純詞根動畫闖關 × 6 大實景互動點讀 × 1,200+ 主題單字圖鑑</p>
          </div>
        </div>

        <nav className="tabs">
          <button
            className={`tab-btn ${tab === 'home' ? 'active' : ''}`}
            onClick={() => setTab('home')}
          >
            <Home size={16} /> 主畫面
          </button>
          <button
            className={`tab-btn ${tab === 'root-quiz' ? 'active' : ''}`}
            onClick={() => setTab('root-quiz')}
          >
            <Trophy size={16} /> 詞根闖關
          </button>
          <button
            className={`tab-btn ${tab === 'scene-app' ? 'active' : ''}`}
            onClick={() => setTab('scene-app')}
          >
            <MapPin size={16} /> 情境點讀
          </button>
          <button
            className={`tab-btn ${tab === 'word-bank' ? 'active' : ''}`}
            onClick={() => setTab('word-bank')}
          >
            <BookOpen size={16} /> 單字圖鑑
          </button>
          <button
            type="button"
            className="tab-btn tab-btn-shop"
            onClick={() => setShopOpen(true)}
          >
            <Shirt size={16} /> 造型屋 · 🪙 {gameProgress.coins}
          </button>
        </nav>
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
        />
      )}

      {tab === 'word-bank' && (
        <Suspense
          fallback={
            <div className="panel" style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>
              載入主題單字圖鑑中...
            </div>
          }
        >
          <WordBankView
            initialCategory={wordBankCat}
            autoStartQuizNonce={wordBankQuizNonce}
            reviewMap={reviewMap}
            onRate={handleRate}
            onEarnCoins={(coins) =>
              setGameProgress((prev) => recordAnsweredQuestion(prev, coins))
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
                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '0.88rem' }}>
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
                    <div style={{ color: '#fde047', fontSize: '0.88rem', marginTop: 4 }}>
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
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: 6 }}>
              點選單字詳情 + ts-fsrs 間隔重複記憶排程
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: '1.7rem' }}>
              {activeHotspot.word}
            </h2>
            <div style={{ color: '#93c5fd', fontSize: '1rem', marginBottom: 8 }}>
              {activeHotspot.ipa}
            </div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fde047' }}>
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
                background: '#0f172a',
                border: '1px solid #1e293b',
              }}
            >
              <div style={{ fontSize: '0.96rem', lineHeight: 1.5 }}>
                {activeHotspot.exampleEn}
              </div>
              <div style={{ fontSize: '0.88rem', color: '#94a3b8', marginTop: 6 }}>
                {activeHotspot.exampleZh}
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                記憶熟悉度評分（FSRS 排程）
              </div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 4 }}>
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
                style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: 8 }}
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

      {privacyOpen && (
        <div className="modal-backdrop" onClick={() => setPrivacyOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>關於 CubeLingua 與隱私權說明</h2>
              <button className="icon-btn" onClick={() => setPrivacyOpen(false)} aria-label="關閉">
                <X size={16} />
              </button>
            </div>
            <div style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.7, marginTop: 14 }}>
              <p>
                <strong>CubeLingua 方塊英語研究所</strong> 透過詞根幾何動畫測驗、6 大生活情境互動點讀與 1,000+ 主題單字圖鑑，協助學習者輕鬆累積實用英語。
              </p>
              <p>
                <strong>資料儲存說明：</strong>您在本網站的闖關星等、方塊金幣、造型解鎖紀錄與 FSRS 複習進度，皆僅儲存於您個人瀏覽器的本機儲存空間（<code>localStorage</code>），不會上傳至第三方伺服器。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
