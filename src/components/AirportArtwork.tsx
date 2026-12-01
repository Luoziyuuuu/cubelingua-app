import React from 'react';

export const AirportArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* 3 Tiers */}
      <rect x={0} y={0} width={1000} height={385} fill="#e0f2fe" />
      <rect x={0} y={385} width={1000} height={330} fill="#f8fafc" />
      <rect x={0} y={715} width={1000} height={385} fill="#f1f5f9" />

      <rect x={0} y={0} width={1000} height={44} fill="#1e3a8a" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* ==================== TIER 1: AIRPLANE & DEPARTURE BOARD ==================== */}
      {/* Glass terminal window + airplane outside (x: 50-510, y: 88-374) */}
      <g>
        <rect x={55} y={85} width={450} height={275} rx={14} fill="#7dd3fc" stroke="#334155" strokeWidth={6} />
        {/* Clouds */}
        <circle cx={150} cy={160} r={28} fill="#ffffff" opacity={0.85} />
        <circle cx={182} cy={155} r={34} fill="#ffffff" opacity={0.85} />
        <circle cx={215} cy={165} r={24} fill="#ffffff" opacity={0.85} />
        {/* Runway */}
        <rect x={55} y={305} width={450} height={55} fill="#475569" />
        <line x1={80} y1={332} x2={480} y2={332} stroke="#fde047" strokeWidth={5} strokeDasharray="24 18" />
        {/* Airplane */}
        <g transform="translate(290, 235) rotate(-8)">
          <ellipse cx={0} cy={0} rx={115} ry={24} fill="#ffffff" stroke="#1e293b" strokeWidth={4} />
          <polygon points="-15,-8 45,-52 70,-52 25,-8" fill="#2563eb" stroke="#1e293b" strokeWidth={3} />
          <polygon points="-100,-6 -125,-52 -92,-52 -72,-6" fill="#2563eb" stroke="#1e293b" strokeWidth={3} />
          <circle cx={-50} cy={-2} r={5} fill="#0284c7" />
          <circle cx={-25} cy={-2} r={5} fill="#0284c7" />
          <circle cx={0} cy={-2} r={5} fill="#0284c7" />
          <circle cx={25} cy={-2} r={5} fill="#0284c7" />
          <path d="M 75 -12 Q 105 -12 110 4 L 75 4 Z" fill="#1e293b" />
        </g>
      </g>

      {/* Departure Board (x: 550-950, y: 88-374) */}
      <g>
        <rect x={555} y={85} width={390} height={275} rx={14} fill="#0f172a" stroke="#334155" strokeWidth={6} />
        <rect x={575} y={108} width={350} height={36} rx={6} fill="#1e3a8a" />
        {[0, 1, 2, 3].map((row) => {
          const ry = 165 + row * 48;
          return (
            <g key={row}>
              <rect x={575} y={ry} width={90} height={28} rx={4} fill="#1e293b" />
              <rect x={678} y={ry} width={155} height={28} rx={4} fill="#1e293b" />
              <rect
                x={846}
                y={ry}
                width={79}
                height={28}
                rx={4}
                fill={row === 0 ? '#22c55e' : row === 1 ? '#f59e0b' : '#38bdf8'}
              />
            </g>
          );
        })}
      </g>

      {/* ==================== TIER 2: CHECK-IN COUNTER, PASSPORT, BOARDING PASS ==================== */}
      {/* Check-in Counter (x: 50-370, y: 440-715) */}
      <g>
        {/* Agent */}
        <circle cx={205} cy={495} r={42} fill="#fed7aa" stroke="#475569" strokeWidth={4} />
        <path d="M 162 485 Q 205 445 248 485" fill="#334155" />
        <circle cx={192} cy={494} r={4.5} fill="#1e293b" />
        <circle cx={218} cy={494} r={4.5} fill="#1e293b" />
        <path d="M 193 512 Q 205 522 217 512" fill="none" stroke="#9a3412" strokeWidth={4} strokeLinecap="round" />
        <path d="M 140 595 Q 145 538 205 538 Q 265 538 270 595 Z" fill="#1e3a8a" />
        {/* Desk */}
        <rect x={55} y={592} width={310} height={115} rx={8} fill="#e2e8f0" stroke="#475569" strokeWidth={5} />
        <rect x={55} y={592} width={310} height={24} fill="#2563eb" />
        <rect x={145} y={550} width={80} height={42} rx={4} fill="#334155" />
      </g>

      {/* Passport (x: 410-570, y: 462-704) */}
      <g>
        <rect x={420} y={468} width={142} height={210} rx={12} fill="#1e3a8a" stroke="#0f172a" strokeWidth={5} />
        <circle cx={491} cy={560} r={34} fill="none" stroke="#fbbf24" strokeWidth={4} />
        <ellipse cx={491} cy={560} rx={16} ry={34} fill="none" stroke="#fbbf24" strokeWidth={3} />
        <line x1={457} y1={560} x2={525} y2={560} stroke="#fbbf24" strokeWidth={3} />
        <rect x={448} y={625} width={86} height={14} rx={4} fill="#fbbf24" />
      </g>

      {/* Boarding Pass (x: 610-940, y: 462-704) */}
      <g>
        <rect x={615} y={490} width={320} height={175} rx={14} fill="#ffffff" stroke="#334155" strokeWidth={5} />
        <rect x={615} y={490} width={320} height={44} rx={10} fill="#0284c7" />
        {/* Perforation line */}
        <line x1={835} y1={490} x2={835} y2={665} stroke="#94a3b8" strokeWidth={4} strokeDasharray="8 8" />
        {/* Barcode bars */}
        {[0, 1, 2, 3, 4, 5, 6].map((b) => (
          <rect
            key={b}
            x={645 + b * 20}
            y={560}
            width={b % 2 === 0 ? 10 : 6}
            height={72}
            fill="#1e293b"
          />
        ))}
        {/* Stub square */}
        <rect x={858} y={565} width={54} height={54} rx={8} fill="#bae6fd" stroke="#0284c7" strokeWidth={3} />
      </g>

      {/* ==================== TIER 3: LUGGAGE, SECURITY CHECK, BOARDING GATE ==================== */}
      {/* Luggage Suitcase (x: 60-300, y: 770-1045) */}
      <g>
        {/* Pull handle */}
        <path d="M 145 835 L 145 782 L 215 782 L 215 835" fill="none" stroke="#334155" strokeWidth={8} />
        {/* Suitcase body */}
        <rect x={95} y={835} width={170} height={185} rx={18} fill="#f97316" stroke="#9a3412" strokeWidth={5} />
        <line x1={135} y1={855} x2={135} y2={1000} stroke="#c2410c" strokeWidth={6} strokeLinecap="round" />
        <line x1={180} y1={855} x2={180} y2={1000} stroke="#c2410c" strokeWidth={6} strokeLinecap="round" />
        <line x1={225} y1={855} x2={225} y2={1000} stroke="#c2410c" strokeWidth={6} strokeLinecap="round" />
        {/* Wheels */}
        <circle cx={125} cy={1030} r={14} fill="#1e293b" />
        <circle cx={235} cy={1030} r={14} fill="#1e293b" />
      </g>

      {/* Security Check X-Ray Arch & Belt (x: 350-650, y: 770-1045) */}
      <g>
        {/* Walk-through metal detector arch */}
        <path d="M 380 1030 L 380 795 L 510 795 L 510 1030" fill="none" stroke="#334155" strokeWidth={18} strokeLinejoin="round" />
        <rect x={415} y={782} width={60} height={14} rx={4} fill="#22c55e" />
        {/* X-ray bag tunnel */}
        <rect x={525} y={875} width={115} height={155} rx={10} fill="#475569" stroke="#1e293b" strokeWidth={4} />
        <rect x={545} y={910} width={75} height={70} rx={6} fill="#0f172a" />
        <rect x={562} y={928} width={40} height={36} rx={4} fill="#38bdf8" />
      </g>

      {/* Boarding Gate (x: 690-950, y: 770-1045) */}
      <g>
        <rect x={700} y={785} width={240} height={245} rx={12} fill="#e2e8f0" stroke="#475569" strokeWidth={5} />
        <rect x={730} y={805} width={180} height={42} rx={8} fill="#2563eb" />
        <rect x={745} y={868} width={150} height={162} rx={6} fill="#bae6fd" stroke="#334155" strokeWidth={4} />
        <line x1={820} y1={868} x2={820} y2={1030} stroke="#334155" strokeWidth={4} />
        {/* Green arrow icon */}
        <polygon points="820,820 842,832 820,844" fill="#fde047" />
      </g>
    </svg>
  );
};
