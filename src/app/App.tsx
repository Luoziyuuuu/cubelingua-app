import React, { useMemo, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  BookOpen,
  Check,
  Copy,
  Eye,
  EyeOff,
  Film,
  HelpCircle,
  MapPin,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { sceneLessons } from '../data/sceneLessons';
import { RootAffixVideo } from '../remotion/RootAffixVideo';
import { SceneTourVideo } from '../remotion/SceneTourVideo';
import { SceneArtwork } from '../components/SceneArtwork';
import { HeadphoneCube } from '../components/HeadphoneCube';
import { RootQuiz } from './RootQuiz';
import { speakEnglish } from './speech';
import {
  Grade,
  Rating,
  StoredReviewState,
  formatDueDelta,
  loadReviewMap,
  rateVocabularyItem,
} from './fsrsHelper';

type TabMode = 'root-quiz' | 'root-video' | 'scene-app' | 'scene-video';

const FPS = 30;

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabMode>('root-quiz');
  const [selectedLessonIdx, setSelectedLessonIdx] = useState(0);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const rootPlayerRef = useRef<PlayerRef>(null);

  const activeRootLesson = rootAffixLessons[selectedLessonIdx];
  const rootTotalFrames = useMemo(
    () =>
      activeRootLesson.cards.reduce(
        (acc, c) => acc + Math.round(c.durationSec * FPS),
        0
      ),
    [activeRootLesson]
  );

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

  const copyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1800);
  };

  const pickRandomQuiz = (scene = activeScene) => {
    const idx = Math.floor(Math.random() * scene.hotspots.length);
    const next = scene.hotspots[idx];
    setQuizTargetId(next.id);
    setQuizFeedback(null);
    speakEnglish(next.word, `/audio/scene-${next.id}-word.mp3`);
  };

  const handleHotspotClick = (id: string) => {
    const item = activeScene.hotspots.find((h) => h.id === id);
    if (!item) return;
    setSelectedHotspotId(id);

    if (quizMode) {
      if (id === quizTargetId) {
        setQuizFeedback(`答對了！就是 ${item.word}（${item.meaningZh}）`);
        speakEnglish(item.word, `/audio/scene-${item.id}-word.mp3`);
      } else {
        setQuizFeedback(
          `你點到的是 ${item.word}（${item.meaningZh}），再找找看 ${quizTarget.word}！`
        );
      }
      return;
    }

    speakEnglish(item.word, `/audio/scene-${item.id}-word.mp3`);
  };

  const handleRate = (rating: Grade) => {
    const { nextMap } = rateVocabularyItem(reviewMap, activeHotspot.id, rating);
    setReviewMap(nextMap);
  };

  const jumpToCard = (cardIndex: number) => {
    let startFrame = 0;
    for (let i = 0; i < cardIndex; i++) {
      startFrame += Math.round(activeRootLesson.cards[i].durationSec * FPS);
    }
    const targetCard = activeRootLesson.cards[cardIndex];
    rootPlayerRef.current?.seekTo(startFrame);
    rootPlayerRef.current?.play();
    speakEnglish(targetCard.word, `/audio/root-${targetCard.id}-word.mp3`);
  };

  const currentReview = reviewMap[activeHotspot.id];
  const rootRenderCmd = `npx remotion render src/remotion/index.ts RootAffix-${activeRootLesson.id} out/${activeRootLesson.id}.mp4`;
  const sceneRenderCmd = `npx remotion render src/remotion/index.ts SceneTour-${activeScene.id} out/scene-${activeScene.id}.mp4`;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <svg width={48} height={48} viewBox="-80 -80 160 160">
            <HeadphoneCube cx={0} cy={6} size={96} happy />
          </svg>
          <div>
            <h1>CubeLingua · 方塊英語研究所</h1>
            <p>同一份 JSON 資料源同時驅動 Remotion 短影片與互動式點讀 App</p>
          </div>
        </div>

        <nav className="tabs">
          <button
            className={`tab-btn ${tab === 'root-quiz' ? 'active' : ''}`}
            onClick={() => setTab('root-quiz')}
          >
            <Trophy size={16} /> 詞根考題測驗
          </button>
          <button
            className={`tab-btn ${tab === 'root-video' ? 'active' : ''}`}
            onClick={() => setTab('root-video')}
          >
            <Film size={16} /> 詞根動畫影片
          </button>
          <button
            className={`tab-btn ${tab === 'scene-app' ? 'active' : ''}`}
            onClick={() => setTab('scene-app')}
          >
            <MapPin size={16} /> 情境互動點讀
          </button>
          <button
            className={`tab-btn ${tab === 'scene-video' ? 'active' : ''}`}
            onClick={() => setTab('scene-video')}
          >
            <Sparkles size={16} /> 場景運鏡影片
          </button>
        </nav>
      </header>

      {tab === 'root-quiz' && (
        <RootQuiz
          reviewMap={reviewMap}
          onRate={(id, rating) => {
            const { nextMap } = rateVocabularyItem(reviewMap, id, rating);
            setReviewMap(nextMap);
          }}
        />
      )}

      {tab === 'root-video' && (
        <div className="grid-2">
          <div className="panel">
            <div className="pill-row">
              {rootAffixLessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  className={`pill-btn ${selectedLessonIdx === idx ? 'active' : ''}`}
                  onClick={() => setSelectedLessonIdx(idx)}
                >
                  {lesson.title}
                </button>
              ))}
            </div>

            <p style={{ color: '#94a3b8', marginTop: 0, marginBottom: 16 }}>
              {activeRootLesson.subtitle}（點下方卡片可跳轉影格並聆聽發音）
            </p>

            <div className="word-list">
              {activeRootLesson.cards.map((card, idx) => (
                <div
                  key={card.id}
                  className="word-card"
                  onClick={() => jumpToCard(idx)}
                >
                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      {card.word}{' '}
                      <span style={{ color: '#93c5fd', fontSize: '0.9rem', fontWeight: 500 }}>
                        {card.ipa}
                      </span>
                    </div>
                    <div style={{ color: '#cbd5e1', fontSize: '0.92rem', marginTop: 4 }}>
                      {card.meaningZh} —{' '}
                      {card.parts.map((p) => `${p.text}(${p.meaning})`).join(' + ')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="icon-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(card.word, `/audio/root-${card.id}-word.mp3`);
                      }}
                    >
                      <Volume2 size={15} /> 單字
                    </button>
                    <button
                      className="icon-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(card.exampleEn, `/audio/root-${card.id}-example.mp3`);
                      }}
                    >
                      <BookOpen size={15} /> 例句
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #1e293b' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#e2e8f0' }}>
                  哪裡輸出這支 MP4 影片？
                </span>
                <button
                  className="icon-btn"
                  onClick={() => copyCommand(rootRenderCmd)}
                >
                  {copiedCmd === rootRenderCmd ? <Check size={14} /> : <Copy size={14} />}
                  {copiedCmd === rootRenderCmd ? '已複製' : '複製輸出指令'}
                </button>
              </div>
              <div className="code-box">{rootRenderCmd}</div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 8, lineHeight: 1.5 }}>
                • 在終端機執行上方指令後，成品會存在 <code>out/{activeRootLesson.id}.mp4</code><br />
                • 一次輸出全部課程與情境影片：<code>npm run render:all</code><br />
                • 圖形介面直接點按鈕輸出：執行 <code>npm run studio</code> → 左欄選 <code>RootAffix-{activeRootLesson.id}</code> → 右上角點 <strong>Render</strong>
              </div>
            </div>
          </div>

          <div className="phone-frame">
            <Player
              ref={rootPlayerRef}
              key={activeRootLesson.id}
              component={RootAffixVideo}
              inputProps={{ lesson: activeRootLesson }}
              durationInFrames={rootTotalFrames}
              compositionWidth={1080}
              compositionHeight={1920}
              fps={FPS}
              controls
              loop
              style={{ width: '100%', aspectRatio: '9 / 16' }}
            />
          </div>
        </div>
      )}

      {tab === 'scene-app' && (
        <div className="grid-2">
          <div className="panel">
            <div className="pill-row">
              {sceneLessons.map((scene, idx) => (
                <button
                  key={scene.id}
                  className={`pill-btn ${selectedSceneIdx === idx ? 'active' : ''}`}
                  onClick={() => switchScene(idx)}
                >
                  {scene.titleZh}（{scene.title}）
                </button>
              ))}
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
                      speakEnglish(quizTarget.word, `/audio/scene-${quizTarget.id}-word.mp3`)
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
                      <span
                        className={`hotspot-tag ${spot.labelSide === 'bottom' ? 'bottom' : 'top'}`}
                      >
                        {spot.word} · {spot.meaningZh}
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
                  speakEnglish(activeHotspot.word, `/audio/scene-${activeHotspot.id}-word.mp3`)
                }
              >
                <Volume2 size={15} /> 唸單字
              </button>
              <button
                className="icon-btn"
                onClick={() =>
                  speakEnglish(
                    activeHotspot.exampleEn,
                    `/audio/scene-${activeHotspot.id}-example.mp3`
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
                  onClick={() => handleRate(Rating.Again)}
                >
                  忘記
                </button>
                <button
                  className="fsrs-btn hard"
                  onClick={() => handleRate(Rating.Hard)}
                >
                  困難
                </button>
                <button
                  className="fsrs-btn good"
                  onClick={() => handleRate(Rating.Good)}
                >
                  記得
                </button>
                <button
                  className="fsrs-btn easy"
                  onClick={() => handleRate(Rating.Easy)}
                >
                  簡單
                </button>
              </div>
            </div>

            <div style={{ marginTop: 22 }}>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: 8 }}>
                場景單字總覽（點擊切換）：
              </div>
              <div className="pill-row">
                {activeScene.hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    className={`pill-btn ${spot.id === activeHotspot.id ? 'active' : ''}`}
                    onClick={() => handleHotspotClick(spot.id)}
                  >
                    {spot.word}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {tab === 'scene-video' && (
        <div className="grid-2">
          <div className="panel">
            <div className="pill-row">
              {sceneLessons.map((scene, idx) => (
                <button
                  key={scene.id}
                  className={`pill-btn ${selectedSceneIdx === idx ? 'active' : ''}`}
                  onClick={() => switchScene(idx)}
                >
                  {scene.titleZh}（{scene.title}）
                </button>
              ))}
            </div>

            <h2 style={{ marginTop: 0 }}>
              {activeScene.title} · {activeScene.titleZh}
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
              這個畫面與「情境互動點讀 App」共用同一份{' '}
              <code>sceneLessons.json</code> 資料與場景圖。Remotion 會根據每個物件座標自動運鏡放大，並加上配音、轉場音效與背景輕音樂。
            </p>

            <div style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                  輸出這支場景 MP4 影片指令：
                </span>
                <button
                  className="icon-btn"
                  onClick={() => copyCommand(sceneRenderCmd)}
                >
                  {copiedCmd === sceneRenderCmd ? <Check size={14} /> : <Copy size={14} />}
                  {copiedCmd === sceneRenderCmd ? '已複製' : '複製指令'}
                </button>
              </div>
              <div className="code-box">{sceneRenderCmd}</div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: 6 }}>
                或用視覺化介面直接按「Render」按鈕輸出：
              </div>
              <div className="code-box">npm run studio</div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: 8 }}>
                打開後在左側選 <code>SceneTour-{activeScene.id}</code>，按右上角藍色 <strong>Render</strong> 按鈕即可匯出成 MP4。
              </div>
            </div>
          </div>

          <div className="phone-frame">
            <Player
              key={activeScene.id}
              component={SceneTourVideo}
              inputProps={{ lesson: activeScene }}
              durationInFrames={activeScene.hotspots.length * Math.round(4.5 * FPS)}
              compositionWidth={1080}
              compositionHeight={1920}
              fps={FPS}
              controls
              loop
              style={{ width: '100%', aspectRatio: '9 / 16' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
