import React from 'react';

export const CafeArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#fef3c7" />
      <rect x={0} y={385} width={1000} height={330} fill="#fffbeb" />
      <rect x={0} y={715} width={1000} height={385} fill="#fef2f2" />

      <rect x={0} y={0} width={1000} height={46} fill="#78350f" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#d6d3d1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#d6d3d1" strokeWidth={4} />

      {/* TIER 1: MENU BOARD, ESPRESSO MACHINE, CAKE DISPLAY */}
      {/* Menu Board (x: 50-330, y: 80-360) */}
      <g>
        <rect x={55} y={85} width={270} height={265} rx={12} fill="#1e293b" stroke="#78350f" strokeWidth={10} />
        <rect x={85} y={115} width={120} height={18} rx={4} fill="#fde047" />
        {[155, 195, 235, 275, 315].map((y, idx) => (
          <g key={y}>
            <rect x={85} y={y} width={135 - idx * 8} height={12} rx={4} fill="#e2e8f0" />
            <rect x={255} y={y} width={45} height={12} rx={4} fill="#2dd4bf" />
          </g>
        ))}
      </g>

      {/* Espresso Machine (x: 370-660, y: 80-365) */}
      <g>
        <rect x={375} y={100} width={280} height={260} rx={18} fill="#94a3b8" stroke="#334155" strokeWidth={6} />
        <rect x={395} y={120} width={240} height={58} rx={8} fill="#334155" />
        <circle cx={435} cy={149} r={12} fill="#ef4444" />
        <circle cx={475} cy={149} r={12} fill="#22c55e" />
        <rect x={410} y={195} width={210} height={135} rx={8} fill="#1e293b" />
        {/* Two group heads + cups */}
        <rect x={445} y={195} width={45} height={35} fill="#cbd5e1" />
        <rect x={540} y={195} width={45} height={35} fill="#cbd5e1" />
        <rect x={448} y={272} width={38} height={44} rx={6} fill="#ffffff" />
        <rect x={543} y={272} width={38} height={44} rx={6} fill="#ffffff" />
      </g>

      {/* Cake Display Case (x: 690-950, y: 80-365) */}
      <g>
        <rect x={695} y={95} width={250} height={265} rx={14} fill="#e0f2fe" stroke="#475569" strokeWidth={6} />
        <line x1={700} y1={225} x2={940} y2={225} stroke="#64748b" strokeWidth={6} />
        {/* Cakes top */}
        <polygon points="735,215 795,215 795,165" fill="#fb7185" stroke="#9f1239" strokeWidth={3} />
        <rect x={830} y={168} width={85} height={47} rx={8} fill="#fde047" stroke="#92400e" strokeWidth={3} />
        {/* Cakes bottom */}
        <rect x={730} y={285} width={80} height={52} rx={10} fill="#78350f" stroke="#451a03" strokeWidth={3} />
        <circle cx={875} cy={308} r={28} fill="#fdba74" stroke="#9a3412" strokeWidth={3} />
      </g>

      {/* TIER 2: BARISTA, LATTE ART CUP, CROISSANT */}
      <rect x={0} y={635} width={1000} height={80} fill="#d6d3d1" stroke="#78716c" strokeWidth={4} />

      {/* Barista (x: 80-340, y: 400-700) */}
      <g>
        <circle cx={210} cy={475} r={48} fill="#fed7aa" stroke="#475569" strokeWidth={4} />
        <path d="M 160 465 Q 210 420 260 465" fill="#451a03" />
        <circle cx={195} cy={475} r={5} fill="#1e293b" />
        <circle cx={225} cy={475} r={5} fill="#1e293b" />
        <path d="M 196 496 Q 210 508 224 496" fill="none" stroke="#9a3412" strokeWidth={4} strokeLinecap="round" />
        <path d="M 135 635 Q 140 538 210 538 Q 280 538 285 635 Z" fill="#1e293b" />
        <rect x={160} y={548} width={100} height={87} rx={8} fill="#15803d" />
      </g>

      {/* Latte Cup (x: 410-650, y: 420-690) */}
      <g>
        <ellipse cx={530} cy={622} rx={98} ry={22} fill="#ffffff" stroke="#64748b" strokeWidth={4} />
        <path d="M 455 510 L 605 510 L 585 615 Q 530 632 475 615 Z" fill="#ffffff" stroke="#475569" strokeWidth={5} />
        <path d="M 600 530 Q 642 530 642 565 Q 642 595 592 595" fill="none" stroke="#475569" strokeWidth={10} />
        <ellipse cx={530} cy={510} rx={75} ry={22} fill="#b45309" stroke="#78350f" strokeWidth={3} />
        {/* Heart latte art */}
        <circle cx={520} cy={508} r={11} fill="#fef3c7" />
        <circle cx={540} cy={508} r={11} fill="#fef3c7" />
        <polygon points="510,512 550,512 530,526" fill="#fef3c7" />
      </g>

      {/* Croissant Plate (x: 700-940, y: 430-690) */}
      <g>
        <ellipse cx={820} cy={600} rx={105} ry={34} fill="#ffffff" stroke="#64748b" strokeWidth={4} />
        <path d="M 745 588 Q 820 510 895 588 Q 820 618 745 588 Z" fill="#f59e0b" stroke="#92400e" strokeWidth={5} />
        <line x1={790} y1={555} x2={795} y2={600} stroke="#b45309" strokeWidth={4} />
        <line x1={820} y1={548} x2={820} y2={602} stroke="#b45309" strokeWidth={4} />
        <line x1={850} y1={555} x2={845} y2={600} stroke="#b45309" strokeWidth={4} />
      </g>

      {/* TIER 3: TAKEAWAY CUP, STRAW, NAPKIN, TIP JAR */}
      {/* Takeaway Cup (x: 70-280, y: 760-1040) */}
      <g>
        <polygon points="120,835 230,835 212,1025 138,1025" fill="#fde68a" stroke="#78350f" strokeWidth={5} />
        <rect x={125} y={890} width={100} height={68} fill="#92400e" />
        <rect x={110} y={805} width={130} height={32} rx={8} fill="#ffffff" stroke="#475569" strokeWidth={4} />
        <rect x={145} y={785} width={60} height={22} rx={6} fill="#ffffff" stroke="#475569" strokeWidth={4} />
      </g>

      {/* Straw (x: 320-500, y: 760-1040) */}
      <g>
        <rect x={375} y={865} width={75} height={155} rx={12} fill="#bae6fd" stroke="#0284c7" strokeWidth={5} />
        <path d="M 412 970 L 412 800 L 470 775" fill="none" stroke="#22c55e" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Napkin Holder (x: 540-730, y: 775-1035) */}
      <g>
        <polygon points="575,830 695,830 715,960 555,960" fill="#ffffff" stroke="#94a3b8" strokeWidth={4} />
        <rect x={555} y={910} width={160} height={105} rx={10} fill="#cbd5e1" stroke="#475569" strokeWidth={5} />
      </g>

      {/* Tip Jar (x: 770-940, y: 775-1035) */}
      <g>
        <rect x={790} y={830} width={130} height={185} rx={20} fill="#e0f2fe" stroke="#334155" strokeWidth={5} opacity={0.9} />
        <rect x={805} y={802} width={100} height={28} rx={6} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <circle cx={835} cy={975} r={16} fill="#fbbf24" stroke="#b45309" strokeWidth={3} />
        <circle cx={875} cy={982} r={16} fill="#fbbf24" stroke="#b45309" strokeWidth={3} />
        <rect x={820} y={920} width={70} height={36} rx={4} fill="#4ade80" stroke="#15803d" strokeWidth={3} />
      </g>
    </svg>
  );
};
