import React, { useState } from 'react';
import {
  BookOpen,
  Eye,
  EyeOff,
  HelpCircle,
  MapPin,
  Trophy,
  Volume2,
} from 'lucide-react';
import { sceneLessons } from '../data/sceneLessons';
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

type TabMode = 'root-quiz' | 'scene-app';

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabMode>('root-quiz');
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);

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

  const currentReview = reviewMap[activeHotspot.id];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <svg width={48} height={48} viewBox="-80 -80 160 160">
            <HeadphoneCube cx={0} cy={6} size={96} happy />
          </svg>
          <div>
            <h1>CubeLingua · 方塊英語研究所</h1>
            <p>詞根動畫考題測驗 × 生活實景互動點讀</p>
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
            className={`tab-btn ${tab === 'scene-app' ? 'active' : ''}`}
            onClick={() => setTab('scene-app')}
          >
            <MapPin size={16} /> 情境互動點讀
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
    </div>
  );
};
