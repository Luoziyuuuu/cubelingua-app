import React from 'react';

/**
 * Clean 1000x1100 vector illustration of a convenience store divided into 3 clear tiers
 * matching the hotspot coordinates in `sceneLessons.ts`.
 */
export const ConvenienceStoreArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background walls & floors */}
      <rect x={0} y={0} width={1000} height={385} fill="#f8fafc" />
      <rect x={0} y={385} width={1000} height={330} fill="#fef9c3" />
      <rect x={0} y={715} width={1000} height={385} fill="#fef2f2" />

      {/* Tier dividers */}
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* ==================== TIER 1: ENTRANCE & BEVERAGE COOLER ==================== */}
      {/* Store stripe banner */}
      <rect x={0} y={0} width={1000} height={36} fill="#0284c7" />
      <rect x={0} y={36} width={1000} height={14} fill="#f97316" />
      <rect x={0} y={50} width={1000} height={10} fill="#16a34a" />

      {/* Entrance Sliding Glass Doors (x: 50-330, y: 88-385) */}
      <rect x={55} y={85} width={275} height={300} rx={8} fill="#bae6fd" stroke="#475569" strokeWidth={6} />
      <line x1={192} y1={85} x2={192} y2={385} stroke="#475569" strokeWidth={6} />
      <rect x={55} y={220} width={275} height={16} fill="#16a34a" opacity={0.85} />
      <rect x={55} y={240} width={275} height={8} fill="#f97316" opacity={0.85} />
      {/* Door sensor */}
      <rect x={152} y={70} width={80} height={16} rx={4} fill="#334155" />
      {/* Welcome mat */}
      <polygon points="85,385 300,385 320,365 65,365" fill="#94a3b8" />

      {/* Beverage Cooler (x: 410-950, y: 78-385) */}
      <rect x={410} y={75} width={540} height={310} rx={12} fill="#e2e8f0" stroke="#334155" strokeWidth={6} />
      {/* Left fridge glass door */}
      <rect x={428} y={95} width={245} height={270} rx={6} fill="#e0f2fe" stroke="#64748b" strokeWidth={4} />
      {/* Right fridge glass door */}
      <rect x={687} y={95} width={245} height={270} rx={6} fill="#e0f2fe" stroke="#64748b" strokeWidth={4} />
      {/* Fridge shelves & colorful drinks */}
      {[155, 225, 295].map((shelfY, rowIdx) => (
        <g key={shelfY}>
          <rect x={432} y={shelfY} width={237} height={7} fill="#475569" />
          <rect x={691} y={shelfY} width={237} height={7} fill="#475569" />
          {[0, 1, 2, 3, 4].map((col) => {
            const colors = ['#ef4444', '#22c55e', '#f59e0b', '#3b82f6', '#a855f7'];
            const fill1 = colors[(col + rowIdx) % colors.length];
            const fill2 = colors[(col + rowIdx + 2) % colors.length];
            return (
              <g key={col}>
                <rect x={448 + col * 43} y={shelfY - 46} width={26} height={46} rx={6} fill={fill1} stroke="#1e293b" strokeWidth={2} />
                <rect x={454 + col * 43} y={shelfY - 53} width={14} height={8} rx={2} fill="#ffffff" />
                <rect x={706 + col * 43} y={shelfY - 42} width={28} height={42} rx={5} fill={fill2} stroke="#1e293b" strokeWidth={2} />
              </g>
            );
          })}
        </g>
      ))}
      {/* Door handles */}
      <rect x={656} y={190} width={8} height={70} rx={4} fill="#334155" />
      <rect x={696} y={190} width={8} height={70} rx={4} fill="#334155" />

      {/* ==================== TIER 2: ODEN, BOXED MEAL, MICROWAVE ==================== */}
      {/* Countertop */}
      <rect x={0} y={625} width={1000} height={90} fill="#e2e8f0" stroke="#64748b" strokeWidth={4} />

      {/* Oden pot station (x: 80-330, y: 440-690) */}
      <rect x={85} y={475} width={240} height={155} rx={10} fill="#d97706" stroke="#78350f" strokeWidth={5} />
      <rect x={102} y={492} width={206} height={110} rx={6} fill="#fef3c7" stroke="#92400e" strokeWidth={3} />
      {/* Grid dividers */}
      <line x1={170} y1={492} x2={170} y2={602} stroke="#92400e" strokeWidth={3} />
      <line x1={240} y1={492} x2={240} y2={602} stroke="#92400e" strokeWidth={3} />
      <line x1={102} y1={547} x2={308} y2={547} stroke="#92400e" strokeWidth={3} />
      {/* Oden items (radish, egg, skewer, fishcake) */}
      <circle cx={136} cy={520} r={17} fill="#fde68a" stroke="#92400e" strokeWidth={2} />
      <ellipse cx={205} cy={520} rx={15} ry={19} fill="#fef08a" stroke="#92400e" strokeWidth={2} />
      <polygon points="256,534 275,502 294,534" fill="#d6d3d1" stroke="#57534e" strokeWidth={2} />
      <rect x={115} y={562} width={40} height={24} rx={8} fill="#fb923c" stroke="#9a3412" strokeWidth={2} />
      <circle cx={205} cy={574} r={16} fill="#fca5a5" stroke="#991b1b" strokeWidth={2} />
      <rect x={252} y={563} width={44} height={20} rx={6} fill="#fcd34d" stroke="#92400e" strokeWidth={2} />
      {/* Steam waves */}
      <path d="M 140 460 Q 130 440 145 422" fill="none" stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
      <path d="M 205 456 Q 218 436 202 418" fill="none" stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
      <path d="M 268 460 Q 258 440 272 422" fill="none" stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />

      {/* Boxed meal / Bento display shelf (x: 400-640, y: 440-690) */}
      <rect x={400} y={445} width={240} height={200} rx={12} fill="#f1f5f9" stroke="#475569" strokeWidth={5} />
      <rect x={415} y={535} width={210} height={8} fill="#64748b" />
      {/* Bento boxes top shelf */}
      {[425, 530].map((bx) => (
        <g key={bx}>
          <rect x={bx} y={472} width={88} height={60} rx={8} fill="#1e293b" stroke="#0f172a" strokeWidth={3} />
          <rect x={bx + 6} y={478} width={36} height={48} rx={4} fill="#ffffff" />
          <rect x={bx + 46} y={478} width={36} height={22} rx={4} fill="#f97316" />
          <rect x={bx + 46} y={504} width={36} height={22} rx={4} fill="#22c55e" />
        </g>
      ))}
      {/* Bento boxes bottom shelf */}
      {[425, 530].map((bx) => (
        <g key={bx}>
          <rect x={bx} y={562} width={88} height={60} rx={8} fill="#7f1d1d" stroke="#450a0a" strokeWidth={3} />
          <rect x={bx + 6} y={568} width={44} height={48} rx={4} fill="#fef3c7" />
          <rect x={bx + 54} y={568} width={28} height={48} rx={4} fill="#ef4444" />
        </g>
      ))}

      {/* Microwave (x: 710-950, y: 450-670) */}
      <rect x={710} y={455} width={240} height={170} rx={14} fill="#e2e8f0" stroke="#334155" strokeWidth={6} />
      <rect x={728} y={475} width={155} height={130} rx={8} fill="#1e293b" stroke="#475569" strokeWidth={3} />
      {/* Glowing interior + heated dish */}
      <rect x={736} y={484} width={139} height={112} rx={4} fill="#fef08a" opacity={0.28} />
      <rect x={768} y={552} width={76} height={26} rx={6} fill="#fb923c" />
      {/* Control panel */}
      <rect x={896} y={478} width={40} height={30} rx={4} fill="#0f172a" />
      <circle cx={916} cy={538} r={12} fill="#94a3b8" stroke="#334155" strokeWidth={2} />
      <rect x={898} y={568} width={36} height={24} rx={5} fill="#22c55e" />

      {/* ==================== TIER 3: CHECKOUT & SNACK RACK ==================== */}
      {/* Cashier character (x: 80-260, y: 760-1000) */}
      <g>
        {/* Hair & head */}
        <circle cx={170} cy={835} r={48} fill="#78350f" />
        <circle cx={170} cy={842} r={42} fill="#fed7aa" />
        {/* Eyes & smile */}
        <circle cx={155} cy={838} r={5} fill="#1e293b" />
        <circle cx={185} cy={838} r={5} fill="#1e293b" />
        <path d="M 158 856 Q 170 868 182 856" fill="none" stroke="#9a3412" strokeWidth={4} strokeLinecap="round" />
        {/* Uniform & apron */}
        <path d="M 110 960 Q 112 885 170 885 Q 228 885 230 960 Z" fill="#2563eb" />
        <rect x={135} y={895} width={70} height={65} rx={8} fill="#ffffff" />
        {/* Cap */}
        <path d="M 130 808 Q 170 778 210 808 Z" fill="#0284c7" />
      </g>

      {/* Checkout desk */}
      <rect x={45} y={955} width={435} height={145} fill="#e2e8f0" stroke="#475569" strokeWidth={5} />
      <rect x={45} y={955} width={435} height={22} fill="#0284c7" />

      {/* Cash Register (x: 280-450, y: 790-980) */}
      <g>
        {/* Drawer */}
        <rect x={290} y={905} width={150} height={50} rx={6} fill="#475569" stroke="#1e293b" strokeWidth={4} />
        <rect x={345} y={924} width={40} height={10} rx={3} fill="#cbd5e1" />
        {/* Monitor */}
        <rect x={305} y={810} width={115} height={82} rx={8} fill="#334155" stroke="#0f172a" strokeWidth={4} />
        <rect x={317} y={822} width={91} height={58} rx={4} fill="#38bdf8" />
        <rect x={352} y={892} width={22} height={14} fill="#1e293b" />
      </g>

      {/* Paper Receipt coming out near counter edge (x: 300-450, y: 990-1080) */}
      <g>
        <rect x={335} y={992} width={80} height={86} rx={4} fill="#ffffff" stroke="#64748b" strokeWidth={3} />
        <line x1={350} y1={1015} x2={400} y2={1015} stroke="#94a3b8" strokeWidth={4} />
        <line x1={350} y1={1032} x2={395} y2={1032} stroke="#94a3b8" strokeWidth={4} />
        <line x1={350} y1={1049} x2={402} y2={1049} stroke="#2563eb" strokeWidth={5} />
      </g>

      {/* Rice Ball / Onigiri display tray (x: 520-700, y: 760-900) */}
      <rect x={520} y={765} width={180} height={130} rx={10} fill="#fef3c7" stroke="#78350f" strokeWidth={4} />
      {[555, 610, 665].map((ox) => (
        <g key={ox}>
          <polygon points={`${ox},795 ${ox - 24},845 ${ox + 24},845`} fill="#ffffff" stroke="#334155" strokeWidth={3} strokeLinejoin="round" />
          <rect x={ox - 12} y={825} width={24} height={20} fill="#1e293b" />
        </g>
      ))}

      {/* Snack Shelf (x: 720-950, y: 760-935) */}
      <rect x={720} y={760} width={230} height={175} rx={10} fill="#f8fafc" stroke="#475569" strokeWidth={4} />
      <rect x={728} y={845} width={214} height={8} fill="#64748b" />
      {/* Potato chip bags & candy */}
      <rect x={740} y={780} width={52} height={62} rx={8} fill="#ef4444" stroke="#7f1d1d" strokeWidth={3} />
      <rect x={808} y={780} width={52} height={62} rx={8} fill="#eab308" stroke="#854d0e" strokeWidth={3} />
      <rect x={876} y={780} width={52} height={62} rx={8} fill="#22c55e" stroke="#14532d" strokeWidth={3} />
      <circle cx={770} cy={890} r={22} fill="#ec4899" stroke="#831843" strokeWidth={3} />
      <rect x={815} y={872} width={50} height={38} rx={8} fill="#8b5cf6" stroke="#4c1d95" strokeWidth={3} />
      <rect x={880} y={872} width={50} height={38} rx={8} fill="#f97316" stroke="#7c2d12" strokeWidth={3} />

      {/* Shopping Bag on the floor (x: 560-780, y: 925-1065) */}
      <g>
        <path d="M 625 948 Q 625 918 655 918 Q 685 918 685 948" fill="none" stroke="#92400e" strokeWidth={6} />
        <rect x={585} y={945} width={140} height={118} rx={10} fill="#fde68a" stroke="#b45309" strokeWidth={5} />
        <rect x={615} y={928} width={35} height={24} rx={4} fill="#ef4444" />
        <rect x={660} y={925} width={35} height={26} rx={4} fill="#22c55e" />
      </g>
    </svg>
  );
};
