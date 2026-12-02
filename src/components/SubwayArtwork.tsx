import React from 'react';

export const SubwayArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#e0f2fe" />
      <rect x={0} y={385} width={1000} height={330} fill="#f1f5f9" />
      <rect x={0} y={715} width={1000} height={385} fill="#e2e8f0" />
      <rect x={0} y={0} width={1000} height={42} fill="#0f172a" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#94a3b8" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#94a3b8" strokeWidth={4} />

      {/* TIER 1: ROUTE MAP (50-380), TICKET MACHINE (415-670), EXIT SIGN (705-950) */}
      {/* Route Map */}
      <g>
        <rect x={60} y={85} width={310} height={240} rx={12} fill="#ffffff" stroke="#334155" strokeWidth={6} />
        <path d="M 95 160 H 335" stroke="#ef4444" strokeWidth={10} strokeLinecap="round" />
        <path d="M 130 265 L 210 160 L 295 265" fill="none" stroke="#2563eb" strokeWidth={10} strokeLinecap="round" />
        {[95, 165, 235, 335].map((cx) => (
          <circle key={cx} cx={cx} cy={160} r={10} fill="#ffffff" stroke="#ef4444" strokeWidth={4} />
        ))}
        {[130, 295].map((cx) => (
          <circle key={cx} cx={cx} cy={265} r={10} fill="#ffffff" stroke="#2563eb" strokeWidth={4} />
        ))}
      </g>

      {/* Ticket Machine */}
      <g>
        <rect x={435} y={75} width={210} height={280} rx={14} fill="#1d4ed8" stroke="#1e3a8a" strokeWidth={6} />
        <rect x={460} y={108} width={160} height={110} rx={8} fill="#38bdf8" stroke="#0f172a" strokeWidth={4} />
        <rect x={465} y={240} width={70} height={26} rx={6} fill="#e2e8f0" />
        <rect x={555} y={240} width={60} height={42} rx={6} fill="#0f172a" />
        <rect x={485} y={300} width={110} height={32} rx={6} fill="#0f172a" />
      </g>

      {/* Exit Sign */}
      <g>
        <rect x={715} y={125} width={225} height={115} rx={12} fill="#16a34a" stroke="#14532d" strokeWidth={6} />
        <text x={827} y={198} textAnchor="middle" fill="#ffffff" fontSize={44} fontWeight="900">EXIT ↗</text>
        <line x1={765} y1={42} x2={765} y2={125} stroke="#475569" strokeWidth={6} />
        <line x1={890} y1={42} x2={890} y2={125} stroke="#475569" strokeWidth={6} />
      </g>

      {/* TIER 2: TURNSTILE (60-360), METRO CARD (390-640), ESCALATOR (675-955) */}
      {/* Turnstile Gates */}
      <g>
        <rect x={80} y={455} width={62} height={200} rx={10} fill="#94a3b8" stroke="#334155" strokeWidth={5} />
        <rect x={285} y={455} width={62} height={200} rx={10} fill="#94a3b8" stroke="#334155" strokeWidth={5} />
        <polygon points="142,520 205,545 205,605 142,605" fill="#ef4444" stroke="#7f1d1d" strokeWidth={4} />
        <polygon points="285,520 222,545 222,605 285,605" fill="#ef4444" stroke="#7f1d1d" strokeWidth={4} />
        <circle cx={111} cy={482} r={14} fill="#22c55e" />
        <circle cx={316} cy={482} r={14} fill="#22c55e" />
      </g>

      {/* Metro Card */}
      <g>
        <rect x={410} y={475} width={210} height={135} rx={16} fill="#14b8a6" stroke="#115e59" strokeWidth={5} />
        <circle cx={465} cy={530} r={22} fill="#fde047" />
        <path d="M 520 515 A 22 22 0 0 1 520 555" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
        <path d="M 540 505 A 36 36 0 0 1 540 565" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
        <text x={515} y={592} textAnchor="middle" fill="#ffffff" fontSize={18} fontWeight="800">METRO PASS</text>
      </g>

      {/* Escalator */}
      <g>
        <polygon points="690,655 935,440 935,515 745,675 690,675" fill="#64748b" stroke="#334155" strokeWidth={5} />
        <path d="M 690 615 L 905 425" fill="none" stroke="#0f172a" strokeWidth={16} strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={715 + i * 44} y1={635 - i * 38} x2={750 + i * 44} y2={635 - i * 38} stroke="#facc15" strokeWidth={5} />
        ))}
      </g>

      {/* TIER 3: SUBWAY TRAIN (55-620), PLATFORM BENCH (660-955) */}
      {/* Subway Train */}
      <g>
        <rect x={70} y={765} width={530} height={225} rx={28} fill="#f8fafc" stroke="#1e293b" strokeWidth={6} />
        <rect x={70} y={885} width={530} height={36} fill="#2563eb" />
        <rect x={105} y={795} width={95} height={70} rx={10} fill="#38bdf8" stroke="#334155" strokeWidth={4} />
        <rect x={225} y={795} width={95} height={70} rx={10} fill="#38bdf8" stroke="#334155" strokeWidth={4} />
        <rect x={345} y={795} width={95} height={70} rx={10} fill="#38bdf8" stroke="#334155" strokeWidth={4} />
        <rect x={465} y={795} width={105} height={70} rx={10} fill="#38bdf8" stroke="#334155" strokeWidth={4} />
        <circle cx={115} cy={955} r={16} fill="#fde047" stroke="#ca8a04" strokeWidth={3} />
        <line x1={40} y1={1000} x2={640} y2={1000} stroke="#475569" strokeWidth={12} />
      </g>

      {/* Platform Bench */}
      <g>
        <rect x={680} y={845} width={255} height={28} rx={8} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <rect x={680} y={900} width={255} height={30} rx={8} fill="#475569" stroke="#1e293b" strokeWidth={4} />
        <rect x={715} y={930} width={22} height={60} fill="#334155" />
        <rect x={875} y={930} width={22} height={60} fill="#334155" />
      </g>
    </svg>
  );
};
