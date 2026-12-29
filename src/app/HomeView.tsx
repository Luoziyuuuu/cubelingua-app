import React from 'react';
import {
  BookOpen,
  Calendar,
  Compass,
  Gift,
  HelpCircle,
  MapPin,
  Share2,
  Shirt,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { HeadphoneCube } from '../components/HeadphoneCube';
import { DIFFICULTY_META, DifficultyLevel, VocabExamTrack } from '../data/vocabBank';
import { GameProgressState, getCubeRank, getTodayKey } from './gameState';
import { StudyCalendarState, getCurrentWeekStrip } from './studyCalendar';
import { playUnlockSparkle } from './gameSfx';

interface HomeViewProps {
  gameProgress: GameProgressState;
  calendar: StudyCalendarState;
  examPath: VocabExamTrack | 'all';
  onChangeExamPath: (next: VocabExamTrack | 'all') => void;
  dueCount: number;
  streakDays: number;
  totalStars: number;
  onStartTodayMission: () => void;
  onGoRoots: () => void;
  onGoScenes: () => void;
  onGoWordBank: () => void;
  onOpenShop: () => void;
  onOpenCalendar: () => void;
  onOpenDiagnostic: () => void;
  onOpenGuide: () => void;
  onShare: () => void;
  shareFeedback: string | null;
  onClaimDailyBonus: () => void;
}

const DAILY_GOAL = 10;

export const HomeView: React.FC<HomeViewProps> = ({
  gameProgress,
  calendar,
  examPath,
  onChangeExamPath,
  dueCount,
  streakDays,
  totalStars,
  onStartTodayMission,
  onGoRoots,
  onGoScenes,
  onGoWordBank,
  onOpenShop,
  onOpenCalendar,
  onOpenDiagnostic,
  onOpenGuide,
  onShare,
  shareFeedback,
  onClaimDailyBonus,
}) => {
  const clampedToday = Math.min(DAILY_GOAL, gameProgress.todayAnswered);
  const goalPct = Math.round((clampedToday / DAILY_GOAL) * 100);
  const goalDone = gameProgress.todayAnswered >= DAILY_GOAL;
  const bonusClaimedToday = gameProgress.dailyBonusClaimedDate === getTodayKey();
  const { current: cubeRank } = getCubeRank(totalStars);
  const weekStrip = getCurrentWeekStrip(calendar);
  const cappedDue = Math.min(30, dueCount);

  return (
    <div className="home-wrap">
      {/* 1. Streamlined Top Hero: Exam Path Toggle + Today One-Click Mission */}
      <section className="panel home-hero">
        <div className="home-hero-left">
          <button
            type="button"
            className="hero-mascot-btn"
            onClick={onOpenShop}
            title="前往方塊造型屋"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
          >
            <svg width={104} height={96} viewBox="-100 -115 200 205">
              <HeadphoneCube
                cx={0}
                cy={10}
                size={104}
                happy
                loadout={gameProgress.loadout}
                idleAnimate
              />
            </svg>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: '0.76rem',
                fontWeight: 800,
                padding: '3px 9px',
                borderRadius: 999,
                background: 'rgba(251, 191, 36, 0.18)',
                color: 'var(--text-gold)',
                border: '1px solid rgba(251, 191, 36, 0.45)',
              }}
            >
              <Shirt size={12} /> 換造型
            </span>
          </button>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="quiz-type-tag">
                {cubeRank.badge} Lv.{cubeRank.level} {cubeRank.title}
              </span>
              {gameProgress.diagnosticLevel && (
                <span className="quiz-type-tag" style={{ borderColor: DIFFICULTY_META[gameProgress.diagnosticLevel as DifficultyLevel].border, color: DIFFICULTY_META[gameProgress.diagnosticLevel as DifficultyLevel].color }}>
                  定級：{DIFFICULTY_META[gameProgress.diagnosticLevel as DifficultyLevel].label}
                </span>
              )}
            </div>

            <h2 style={{ margin: '0 0 10px', fontSize: '1.42rem' }}>選擇學習路徑</h2>

            {/* Pillar 1: Exam Track Switcher */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { id: 'all' as const, label: '✨ 雙考全收錄' },
                { id: 'toeic' as const, label: '💼 TOEIC 多益' },
                { id: 'ielts' as const, label: '🎓 IELTS 雅思' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`icon-btn ${examPath === opt.id ? 'btn-teal-active' : ''}`}
                  style={{ fontSize: '0.82rem', padding: '6px 11px' }}
                  onClick={() => onChangeExamPath(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pillar 2: One-Click Today Mission Card */}
        <div className="daily-goal-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, gap: 8 }}>
            <span>
              <Zap size={14} color="#fbbf24" style={{ verticalAlign: '-2px' }} /> 今日複習 {cappedDue} 字・目標 {DAILY_GOAL} 題
            </span>
            <span style={{ color: 'var(--text-teal)' }}>
              {goalDone ? '已完成 ✓' : `${clampedToday} / ${DAILY_GOAL}`}
            </span>
          </div>

          <div className="round-progress-track" style={{ margin: '10px 0' }}>
            <div className="round-progress-fill" style={{ width: `${goalPct}%` }} />
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 12 }}>
            {goalDone
              ? bonusClaimedToday
                ? `今日已達成並領取寶箱（累計作答 ${gameProgress.todayAnswered} 題）`
                : '今日任務完成！可領取 +10 🪙 寶箱 🎁'
              : `再答 ${DAILY_GOAL - gameProgress.todayAnswered} 題即可解鎖今日寶箱`}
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
              onClick={onStartTodayMission}
            >
              <Sparkles size={16} /> {dueCount > 0 ? `立即複習到期單字 (${cappedDue})` : '一鍵開始今日任務 →'}
            </button>
          )}
        </div>
      </section>

      {/* Pillar 3: Weekly Learning Calendar Strip + Streak + Quick Tools */}
      <section className="panel" style={{ marginTop: 14, padding: '14px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <button
            type="button"
            onClick={onOpenCalendar}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: 'transparent',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              padding: 0,
              flexWrap: 'wrap',
            }}
            title="點擊查看學習月曆熱力圖"
          >
            <span className="stat-badge streak">🔥 連續 {streakDays} 天</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {weekStrip.map((day) => (
                <div key={day.dateKey} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{day.label}</span>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      background: day.frozen
                        ? 'rgba(56, 189, 248, 0.25)'
                        : day.studied
                        ? '#14b8a6'
                        : 'var(--bg-inset)',
                      color: day.studied ? '#0f172a' : 'var(--text-muted)',
                      border: day.isToday
                        ? '2px solid #fbbf24'
                        : '1px solid var(--border-subtle)',
                    }}
                  >
                    {day.frozen ? '❄️' : day.studied ? '✓' : ''}
                  </span>
                </div>
              ))}
            </div>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-teal)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={14} /> 月曆
            </span>
          </button>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="icon-btn" onClick={onOpenDiagnostic}>
              <Compass size={14} color="#38bdf8" /> 程度定級
            </button>
            <button type="button" className="icon-btn" onClick={onOpenGuide}>
              <HelpCircle size={14} color="#2dd4bf" /> 說明書
            </button>
            <button type="button" className="icon-btn" onClick={onShare}>
              <Share2 size={14} color="#fbbf24" /> {shareFeedback ?? '分享'}
            </button>
          </div>
        </div>
      </section>

      {/* Pillar 4: 3 Core Learning Methods (Clean 1-line title + 1-line subtitle) */}
      <section className="home-modes-grid" style={{ marginTop: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
        <button type="button" className="home-mode-card" onClick={onGoRoots}>
          <div className="mode-icon teal">
            <Trophy size={24} />
          </div>
          <h3>詞根幾何闖關</h3>
          <p>用方塊拆解字首字根，一串記住整個單字家族</p>
          <span className="mode-cta">進入詞根地圖 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={onGoScenes}>
          <div className="mode-icon blue">
            <MapPin size={24} />
          </div>
          <h3>實景生活探索</h3>
          <p>14 大生活與職場實境，點到哪裡唸到哪裡</p>
          <span className="mode-cta">開始情境互動 →</span>
        </button>

        <button type="button" className="home-mode-card" onClick={onGoWordBank}>
          <div className="mode-icon purple">
            <BookOpen size={24} />
          </div>
          <h3>分級單字圖鑑</h3>
          <p>多益 × 雅思 L1–L5 分級與自訂單字快測</p>
          <span className="mode-cta">瀏覽全部字庫 →</span>
        </button>
      </section>
    </div>
  );
};
