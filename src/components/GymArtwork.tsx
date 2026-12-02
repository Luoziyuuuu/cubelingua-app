import React from 'react';

export const GymArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#f1f5f9" />
      <rect x={0} y={385} width={1000} height={330} fill="#e2e8f0" />
      <rect x={0} y={715} width={1000} height={385} fill="#cbd5e1" />
      <rect x={0} y={0} width={1000} height={42} fill="#0f172a" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#94a3b8" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#94a3b8" strokeWidth={4} />

      {/* TIER 1: TREADMILL (55-390), WALL CLOCK (430-650), LOCKER ROOM (685-950) */}
      {/* Treadmill */}
      <g>
        <path d="M 105 335 L 335 335 L 355 315 L 95 315 Z" fill="#1e293b" stroke="#0f172a" strokeWidth={4} />
        <line x1={295} y1={315} x2={265} y2={135} stroke="#475569" strokeWidth={14} strokeLinecap="round" />
        <rect x={215} y={105} width={95} height={45} rx={8} fill="#0f172a" stroke="#38bdf8" strokeWidth={4} />
        <rect x={232} y={117} width={60} height={20} rx={4} fill="#2dd4bf" />
      </g>

      {/* Wall Clock */}
      <g>
        <circle cx={540} cy={200} r={95} fill="#ffffff" stroke="#1e293b" strokeWidth={8} />
        <line x1={540} y1={200} x2={540} y2={135} stroke="#0f172a" strokeWidth={8} strokeLinecap="round" />
        <line x1={540} y1={200} x2={590} y2={225} stroke="#ef4444" strokeWidth={6} strokeLinecap="round" />
        <circle cx={540} cy={200} r={8} fill="#0f172a" />
      </g>

      {/* Lockers */}
      <g>
        <rect x={695} y={80} width={240} height={275} rx={10} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={6} />
        <line x1={815} y1={80} x2={815} y2={355} stroke="#1e3a8a" strokeWidth={5} />
        <line x1={725} y1={120} x2={785} y2={120} stroke="#1e3a8a" strokeWidth={5} />
        <line x1={725} y1={140} x2={785} y2={140} stroke="#1e3a8a" strokeWidth={5} />
        <line x1={845} y1={120} x2={905} y2={120} stroke="#1e3a8a" strokeWidth={5} />
        <line x1={845} y1={140} x2={905} y2={140} stroke="#1e3a8a" strokeWidth={5} />
        <circle cx={798} cy={220} r={8} fill="#fde047" />
        <circle cx={832} cy={220} r={8} fill="#fde047" />
      </g>

      {/* TIER 2: DUMBBELL (60-360), KETTLEBELL (395-645), YOGA MAT (680-955) */}
      {/* Dumbbell */}
      <g>
        <rect x={140} y={535} width={140} height={26} rx={6} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <rect x={85} y={485} width={58} height={125} rx={12} fill="#1e293b" stroke="#0f172a" strokeWidth={4} />
        <rect x={275} y={485} width={58} height={125} rx={12} fill="#1e293b" stroke="#0f172a" strokeWidth={4} />
      </g>

      {/* Kettlebell */}
      <g>
        <path d="M 480 485 C 480 435, 560 435, 560 485" fill="none" stroke="#1e293b" strokeWidth={18} strokeLinecap="round" />
        <circle cx={520} cy={565} r={74} fill="#ef4444" stroke="#7f1d1d" strokeWidth={6} />
        <text x={520} y={578} textAnchor="middle" fill="#ffffff" fontSize={32} fontWeight="900">12kg</text>
      </g>

      {/* Yoga Mat */}
      <g>
        <rect x={695} y={535} width={245} height={78} rx={36} fill="#a855f7" stroke="#581c87" strokeWidth={5} />
        <ellipse cx={725} cy={574} rx={24} ry={39} fill="#d8b4fe" stroke="#581c87" strokeWidth={4} />
        <ellipse cx={725} cy={574} rx={10} ry={16} fill="#581c87" />
      </g>

      {/* TIER 3: WATER BOTTLE (95-430), SPORTS TOWEL (520-910) */}
      {/* Water Bottle */}
      <g>
        <rect x={215} y={765} width={95} height={38} rx={8} fill="#0f172a" />
        <rect x={190} y={800} width={145} height={195} rx={24} fill="#38bdf8" stroke="#0369a1" strokeWidth={5} />
        <rect x={215} y={845} width={95} height={85} rx={10} fill="#bae6fd" opacity={0.65} />
      </g>

      {/* Sports Towel */}
      <g>
        <rect x={545} y={795} width={335} height={155} rx={16} fill="#f8fafc" stroke="#475569" strokeWidth={5} />
        <rect x={545} y={825} width={335} height={24} fill="#14b8a6" />
        <rect x={545} y={900} width={335} height={24} fill="#14b8a6" />
      </g>
    </svg>
  );
};
