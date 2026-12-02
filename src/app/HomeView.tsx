import React from 'react';
import {
  BookOpen,
  Flame,
  Gift,
  MapPin,
  Shirt,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import { VOCAB_PACKS, VocabCategoryId } from '../data/vocabBank';
import { sceneLessons } from '../data/sceneLessons';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { GameProgressState, getTodayKey } from './gameState';
import { playUnlockSparkle } from './gameSfx';

interface HomeViewProps {
  gameProgress: GameProgressState;
  dueCount: number;
  totalStars: number;
  maxStars: number;
  onGoQuiz: (packId?: VocabCategoryId | 'due-review') => void;
  onGoScenes: (sceneIdx?: number) => void;
  onGoWordBank: (packId?: VocabCategoryId) => void;
  onOpenShop: () => void;
  onClaimDailyBonus: () => void;
}

const DAILY_GOAL = 10;

export const HomeView: React.FC<HomeViewProps> = ({
  gameProgress,
  dueCount,
  totalStars,
  maxStars,
  onGoQuiz,
  onGoScenes,
  onGoWordBank,
  onOpenShop,
  onClaimDailyBonus,
}) => {
  const totalWords = VOCAB_PACKS.reduce((acc, p) => acc + p.countHint, 0);
  const goalPct = Math.min(100, Math.round((gameProgress.todayAnswered / DAILY_GOAL) * 100));
  const goalDone = gameProgress.todayAnswered >= DAILY_GOAL;
  const bonusClaimedToday = gameProgress.dailyBonusClaimedDate === getTodayKey();

  return (
    <div className="home-wrap">
      {/* Hero Greeting Card */}
      <section className="panel home-hero">
        <div className="home-hero-left">
          <button
            type="button"
            className="hero-mascot-btn"
            onClick={onOpenShop}
            title="點擊進入造型屋試穿配件"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
          >
            <svg width={108} height={100} viewBox="-100 -115 200 205">
              <HeadphoneCube cx={0} cy={10} size={108} happy loadout={gameProgress.loadout} />
            </svg>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: '0.78rem',
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(251, 191, 36, 0.2)',
                color: '#fde68a',
                border: '1px solid rgba(251, 191, 36, 0.5)',
              }}
            >
              <Shirt size={13} /> 試穿＆換造型
            </span>
          </button>

          <div>
            <div className="quiz-type-tag" style={{ marginBottom: 8, display: 'inline-block' }}>
              CubeLingua · 方塊英語研究所
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: '1.55rem' }}>
              今天想怎麼玩英文？
            </h2>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.6 }}>
              <strong style={{ color: '#2dd4bf' }}>{rootAffixLessons.length} 關純詞根動畫闖關</strong> ×{' '}
              <strong style={{ color: '#38bdf8' }}>{sceneLessons.length} 大實景互動點讀</strong> ×{' '}
              <strong style={{ color: '#f8fafc' }}>{totalWords}+ 主題單字圖鑑</strong>
              <br />
              不用死背，用幾何拆字與情境聲音記進腦海！
            </p>

            <div className="hud-stats" style={{ marginTop: 14 }}>
              <span className="stat-badge streak">
                <Flame size={15} /> 打卡 {gameProgress.dailyStreak} 天
              </span>
              <span className="stat-badge">
                ⭐ {totalStars} / {maxStars} 顆星
              </span>
              <button
                type="button"
                className="stat-badge"
                style={{
                  cursor: 'pointer',
                  background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(244, 114, 182, 0.2))',
                  borderColor: 'rgba(251, 191, 36, 0.6)',
                  color: '#fde68a',
                }}
                onClick={onOpenShop}
              >
                <Shirt size={14} /> 方塊造型屋（🪙 {gameProgress.coins}）
              </button>
            </div>
          </div>
        </div>

        {/* Daily Goal Card */}
        <div className="daily-goal-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700 }}>
            <span>今日學習目標</span>
            <span style={{ color: '#2dd4bf' }}>
              {gameProgress.todayAnswered} / {DAILY_GOAL} 題
            </span>
          </div>
          <div className="round-progress-track" style={{ margin: '10px 0' }}>
            <div className="round-progress-fill" style={{ width: `${goalPct}%` }} />
          </div>
          <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 12 }}>
            {goalDone
              ? bonusClaimedToday
                ? '太棒了！今日目標與 +20 金幣寶箱已完成 🎉'
                : '目標達成！快領取今日 +20 金幣獎勵寶箱 🎁'
              : `再答 ${DAILY_GOAL - gameProgress.todayAnswered} 題就能領今日寶箱！`}
          </div>
          {goalDone && !bonusClaimedToday ? (
            <button
              type="button"
              className="tab-btn active"
              style={{
                width: '100%',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #eab308, #f97316)',
                borderColor: '#facc15',
                color: '#0f172a',
                fontWeight: 800,
              }}
              onClick={() => {
                playUnlockSparkle();
                onClaimDailyBonus();
              }}
            >
              <Gift size={16} /> 領取今日目標寶箱 (+20 🪙)
            </button>
          ) : (
            <button
              type="button"
              className="tab-btn active"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => onGoQuiz()}
            >
              <Sparkles size={16} /> 立刻開始闖關
            </button>
          )}
        </div>
      </section>

      {/* 4 Core Modes Grid */}
      <section className="home-modes-grid">
        <button type="button" className="home-mode-card" onClick={() => onGoQuiz()}>
          <div className="mode-icon teal">
            <Trophy size={24} />
          </div>
          <h3>詞根闖關冒險</h3>
          <p>動畫拆解詞根、拼圖組字、60 秒衝刺與星等收集，邊玩邊記住單字邏輯。</p>
          <span className="mode-cta">進入關卡地圖 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={() => onGoScenes(0)}>
          <div className="mode-icon blue">
            <MapPin size={24} />
          </div>
          <h3>生活情境點讀（{sceneLessons.length} 場景）</h3>
          <p>超商、藥店、機場、咖啡廳、辦公室、餐廳實景，點哪裡唸哪裡＋點圖測驗。</p>
          <span className="mode-cta">探索生活場景 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={() => onGoWordBank('business')}>
          <div className="mode-icon purple">
            <BookOpen size={24} />
          </div>
          <h3>主題單字圖鑑（{totalWords} 字）</h3>
          <p>收錄生活、商務多益、旅遊、科技、詞根 5 大主題，支援關鍵字搜尋與發音。</p>
          <span className="mode-cta">打開單字圖鑑 →</span>
        </button>

        <button
          type="button"
          className="home-mode-card"
          onClick={() => onGoQuiz(dueCount > 0 ? 'due-review' : 'roots')}
        >
          <div className="mode-icon amber">
            <Zap size={24} />
          </div>
          <h3>FSRS 記憶複習雷達</h3>
          <p>
            {dueCount > 0
              ? `你有 ${dueCount} 個單字快到遺忘曲線臨界點了，花一分鐘快速複習！`
              : '目前沒有急著複習的單字，去多挑戰幾題累積記憶排程吧！'}
          </p>
          <span className="mode-cta">
            {dueCount > 0 ? `複習到期單字 (${dueCount}) →` : '前往詞根挑戰 →'}
          </span>
        </button>
      </section>

      {/* 5 Themed Packs Quick Launch */}
      <section className="panel" style={{ marginTop: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>精選五大主題單字包（共 {totalWords} 字）</h3>
            <p style={{ margin: '2px 0 0', color: '#94a3b8', fontSize: '0.84rem' }}>
              點擊任一主題直接瀏覽單字圖鑑或啟動該主題測驗
            </p>
          </div>
        </div>

        <div className="pack-grid">
          {VOCAB_PACKS.map((pack) => (
            <div key={pack.id} className="pack-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  className="pack-badge"
                  style={{
                    color: pack.badgeColor,
                    borderColor: `${pack.badgeColor}55`,
                    background: `${pack.badgeColor}18`,
                  }}
                >
                  {pack.countHint} 字
                </span>
              </div>
              <h4 style={{ margin: '10px 0 4px', fontSize: '1.02rem' }}>{pack.title}</h4>
              <p style={{ margin: '0 0 12px', color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.45 }}>
                {pack.subtitle}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => onGoWordBank(pack.id)}
                >
                  看圖鑑
                </button>
                <button
                  type="button"
                  className="icon-btn btn-teal-active"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => onGoQuiz(pack.id)}
                >
                  測驗此主題
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
