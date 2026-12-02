import React from 'react';

export const OfficeArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#eef2ff" />
      <rect x={0} y={385} width={1000} height={330} fill="#f8fafc" />
      <rect x={0} y={715} width={1000} height={385} fill="#f1f5f9" />

      <rect x={0} y={0} width={1000} height={42} fill="#312e81" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* TIER 1: WHITEBOARD, CALENDAR, MEETING ROOM */}
      {/* Whiteboard (x: 50-380, y: 75-355) */}
      <g>
        <rect x={55} y={85} width={320} height={240} rx={10} fill="#ffffff" stroke="#475569" strokeWidth={8} />
        <polyline points="95,255 155,195 215,220 315,135" fill="none" stroke="#2563eb" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={315} cy={135} r={10} fill="#22c55e" />
        <rect x={115} y={325} width={200} height={14} rx={4} fill="#64748b" />
      </g>

      {/* Wall Calendar (x: 420-660, y: 80-355) */}
      <g>
        <rect x={430} y={95} width={220} height={245} rx={12} fill="#ffffff" stroke="#334155" strokeWidth={5} />
        <rect x={430} y={95} width={220} height={54} rx={10} fill="#ef4444" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={452 + col * 46}
              y={170 + row * 48}
              width={34}
              height={34}
              rx={6}
              fill={row === 1 && col === 2 ? '#2dd4bf' : '#e2e8f0'}
            />
          ))
        )}
      </g>

      {/* Meeting Room Glass Wall (x: 695-950, y: 80-360) */}
      <g>
        <rect x={700} y={85} width={245} height={275} rx={10} fill="#e0f2fe" stroke="#334155" strokeWidth={6} />
        <ellipse cx={822} cy={265} rx={85} ry={34} fill="#94a3b8" stroke="#475569" strokeWidth={4} />
        <circle cx={770} cy={195} r={26} fill="#fed7aa" stroke="#475569" strokeWidth={3} />
        <circle cx={875} cy={195} r={26} fill="#fed7aa" stroke="#475569" strokeWidth={3} />
      </g>

      {/* TIER 2: MONITOR, LAPTOP, KEYBOARD */}
      <rect x={0} y={640} width={1000} height={75} fill="#e2e8f0" stroke="#64748b" strokeWidth={4} />

      {/* Monitor (x: 65-350, y: 415-690) */}
      <g>
        <rect x={80} y={425} width={255} height={175} rx={12} fill="#1e293b" stroke="#0f172a" strokeWidth={6} />
        <rect x={96} y={441} width={223} height={143} rx={6} fill="#38bdf8" />
        <rect x={188} y={600} width={40} height={36} fill="#475569" />
        <rect x={148} y={632} width={120} height={14} rx={6} fill="#334155" />
      </g>

      {/* Laptop (x: 390-660, y: 430-690) */}
      <g>
        <rect x={420} y={445} width={210} height={138} rx={10} fill="#334155" stroke="#0f172a" strokeWidth={5} />
        <rect x={434} y={459} width={182} height={110} rx={4} fill="#e0f2fe" />
        <polygon points="415,583 635,583 660,645 390,645" fill="#cbd5e1" stroke="#475569" strokeWidth={5} />
      </g>

      {/* Keyboard (x: 695-950, y: 485-690) */}
      <g>
        <rect x={705} y={525} width={235} height={110} rx={14} fill="#334155" stroke="#0f172a" strokeWidth={5} />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={724 + col * 34}
              y={543 + row * 26}
              width={26}
              height={18}
              rx={4}
              fill="#e2e8f0"
            />
          ))
        )}
      </g>

      {/* TIER 3: PRINTER, FOLDER, COFFEE MUG */}
      {/* Printer (x: 65-360, y: 760-1045) */}
      <g>
        <rect x={125} y={775} width={170} height={70} rx={6} fill="#ffffff" stroke="#475569" strokeWidth={4} />
        <rect x={75} y={840} width={270} height={140} rx={16} fill="#cbd5e1" stroke="#334155" strokeWidth={6} />
        <rect x={135} y={935} width={150} height={85} rx={6} fill="#ffffff" stroke="#475569" strokeWidth={4} />
        <circle cx={305} cy={875} r={10} fill="#22c55e" />
      </g>

      {/* Folder Stack (x: 410-650, y: 775-1040) */}
      <g>
        <path d="M 430 825 L 515 825 L 535 855 L 635 855 L 635 1020 L 430 1020 Z" fill="#fbbf24" stroke="#b45309" strokeWidth={5} strokeLinejoin="round" />
        <rect x={450} y={880} width={165} height={120} rx={8} fill="#fef3c7" stroke="#d97706" strokeWidth={3} />
      </g>

      {/* Coffee Mug (x: 700-935, y: 775-1040) */}
      <g>
        <path d="M 855 885 Q 915 885 915 935 Q 915 985 855 985" fill="none" stroke="#334155" strokeWidth={14} />
        <rect x={735} y={855} width={125} height={160} rx={16} fill="#2dd4bf" stroke="#0f766e" strokeWidth={6} />
        <path d="M 775 830 Q 765 800 785 780" fill="none" stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
        <path d="M 815 830 Q 825 800 805 780" fill="none" stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
      </g>
    </svg>
  );
};
