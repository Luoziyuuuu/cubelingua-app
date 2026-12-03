import React, { useState } from 'react';
import {
  BookOpen,
  Gift,
  HelpCircle,
  MapPin,
  Shirt,
  Sparkles,
  Star,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import { VOCAB_PACKS, VocabCategoryId } from '../data/vocabBank';
import { sceneLessons } from '../data/sceneLessons';
import { rootAffixLessons } from '../data/rootAffixLessons';
import {
  GameProgressState,
  getCubeRank,
  getTodayKey,
} from './gameState';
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
  onOpenStarProgress: () => void;
  onOpenFsrs: () => void;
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
  onOpenStarProgress,
  onOpenFsrs,
  onClaimDailyBonus,
}) => {
  const [guideOpen, setGuideOpen] = useState(false);

  const totalWords = VOCAB_PACKS.reduce((acc, p) => acc + p.countHint, 0);
  const goalPct = Math.min(100, Math.round((gameProgress.todayAnswered / DAILY_GOAL) * 100));
  const goalDone = gameProgress.todayAnswered >= DAILY_GOAL;
  const bonusClaimedToday = gameProgress.dailyBonusClaimedDate === getTodayKey();
  const { current: cubeRank, next: nextRank } = getCubeRank(totalStars);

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
              <HeadphoneCube
                cx={0}
                cy={10}
                size={108}
                happy
                loadout={gameProgress.loadout}
                idleAnimate
              />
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
                color: 'var(--text-gold)',
                border: '1px solid rgba(251, 191, 36, 0.5)',
              }}
            >
              <Shirt size={13} /> 造型屋
            </span>
          </button>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="quiz-type-tag">
                {cubeRank.badge} Lv.{cubeRank.level} · {cubeRank.title}
              </span>
              <button
                type="button"
                className="icon-btn"
                style={{ fontSize: '0.78rem', padding: '4px 10px' }}
                onClick={onOpenStarProgress}
              >
                <Star size={13} fill="#fbbf24" color="#fbbf24" />{' '}
                {nextRank
                  ? `再 ${nextRank.minStars - totalStars} ⭐ 進化`
                  : '已滿級'}
              </button>
            </div>

            <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>
              今天想怎麼玩英文？
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button
                type="button"
                className="icon-btn btn-teal-active"
                style={{ fontSize: '0.88rem', padding: '8px 14px' }}
                onClick={() => setGuideOpen(true)}
              >
                <HelpCircle size={16} /> App 使用說明書（怎麼玩？）
              </button>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {rootAffixLessons.length} 關詞根 · {sceneLessons.length} 實景 · {totalWords}+ 單字
              </span>
            </div>
          </div>
        </div>

        {/* Daily Goal Card */}
        <div className="daily-goal-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700 }}>
            <span>今日學習目標</span>
            <span style={{ color: 'var(--text-teal)' }}>
              {gameProgress.todayAnswered} / {DAILY_GOAL} 題
            </span>
          </div>
          <div className="round-progress-track" style={{ margin: '10px 0' }}>
            <div className="round-progress-fill" style={{ width: `${goalPct}%` }} />
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 12 }}>
            {goalDone
              ? bonusClaimedToday
                ? '今日目標與 +10 🪙 寶箱已完成 🎉'
                : '目標達成！領取今日 +10 金幣寶箱 🎁'
              : `再答 ${DAILY_GOAL - gameProgress.todayAnswered} 題即可領寶箱！`}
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
              <Gift size={16} /> 領取今日寶箱 (+10 🪙)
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

      {/* 4 Core Modes Grid (Concise & Game-like) */}
      <section className="home-modes-grid">
        <button type="button" className="home-mode-card" onClick={() => onGoQuiz()}>
          <div className="mode-icon teal">
            <Trophy size={24} />
          </div>
          <h3>詞根闖關（{rootAffixLessons.length} 關）</h3>
          <p>看動畫拆字根，過關集 ⭐ 進化並解鎖新區域！</p>
          <span className="mode-cta">進入關卡地圖 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={() => onGoScenes(0)}>
          <div className="mode-icon blue">
            <MapPin size={24} />
          </div>
          <h3>生活情境點讀（{sceneLessons.length} 場景）</h3>
          <p>生活實景互動點哪裡唸哪裡＋即時看圖小測驗。</p>
          <span className="mode-cta">探索生活場景 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={() => onGoWordBank('business')}>
          <div className="mode-icon purple">
            <BookOpen size={24} />
          </div>
          <h3>主題圖鑑＆快測（{totalWords} 字）</h3>
          <p>5 大主題配插畫與例句，隨時搜尋與測驗。</p>
          <span className="mode-cta">打開單字圖鑑 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={onOpenFsrs}>
          <div className="mode-icon amber">
            <Zap size={24} />
          </div>
          <h3>FSRS 記憶複習雷達</h3>
          <p>
            {dueCount > 0
              ? `目前有 ${dueCount} 個單字到期該複習囉！`
              : '依遺忘曲線自動排程，時間到提醒你複習。'}
          </p>
          <span className="mode-cta">
            {dueCount > 0 ? `立刻複習 (${dueCount}) →` : '查看排程狀態 →'}
          </span>
        </button>
      </section>

      {/* 5 Themed Packs Quick Launch */}
      <section className="panel" style={{ marginTop: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: '1.08rem' }}>五大主題單字包（共 {totalWords} 字）</h3>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            點卡片看圖鑑或啟動該主題快測
          </span>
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
              <p style={{ margin: '0 0 12px', color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.4 }}>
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

      {/* ==================== APP USER GUIDE MODAL ==================== */}
      {guideOpen && (
        <div className="modal-backdrop" onClick={() => setGuideOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <HelpCircle size={20} color="#2dd4bf" />
                <h2 style={{ margin: 0, fontSize: '1.22rem' }}>CubeLingua 使用說明書</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setGuideOpen(false)} aria-label="關閉說明書">
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14, fontSize: '0.9rem', lineHeight: 1.55 }}>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>1. 🏆 詞根闖關（{rootAffixLessons.length} 關 · 動畫＋集 ⭐ 解鎖地圖）</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  看小方塊演出字首與詞根動作，答對每題賺 <strong>+2～3 🪙</strong>，通關拿 <strong>1～3 ⭐</strong>，集滿星等就能自動解鎖新冒險區域與限定外觀，並讓方塊升級（Lv.1～Lv.5）！
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>2. 📍 情境點讀（{sceneLessons.length} 大生活實景）</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  收錄超商、藥局、機場、咖啡廳、辦公室、餐廳、飯店、捷運站、超市、健身房。點擊圖片物品馬上唸英文，還可切換「點圖找字」挑戰。
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>3. 📖 單字圖鑑 ＆ 主題快測（{totalWords} 字配圖）</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  每個單字都配有彩色語意插畫與例句；按「測驗此主題」可做 8 題快測（每題 +1 🪙），有詞根的單字還可直接重播小方塊動畫！
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>4. ⚡ FSRS 記憶複習雷達是什麼？</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  源自「自由間隔重複演算法（FSRS）」。作答或瀏覽時只要點「忘記 / 困難 / 記得 / 簡單」，系統就會計算你快忘記的時間點，時間一到自動透過左側「<strong>⚡ 複習</strong>」捷徑提醒你回來複習！
                </div>
              </div>

              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)' }}>
                <strong>5. 👕 造型屋 ＆ ⌨️ 電腦快捷鍵</strong>
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  造型屋支援 <strong>頭飾 × 眼鏡 × 頸胸</strong> 三部位混搭免費試穿，按確認購買才會扣金幣。詞根作答支援鍵盤 <code>1~4</code> 選答案、<code>Enter</code> 下一題、<code>R</code> 重聽發音。
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="tab-btn active" onClick={() => setGuideOpen(false)}>
                我懂了，開始探險！
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
