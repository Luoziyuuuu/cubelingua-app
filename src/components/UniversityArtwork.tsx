import React from 'react';

export const UniversityArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#fefce8" />
      <rect x={0} y={385} width={1000} height={330} fill="#f8fafc" />
      <rect x={0} y={715} width={1000} height={385} fill="#f5f3ff" />
      <rect x={0} y={0} width={1000} height={42} fill="#4338ca" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* TIER 1: Bookshelf, Projector Screen, Globe */}
      <g>
        <rect x={60} y={80} width={260} height={265} rx={12} fill="#78350f" stroke="#451a03" strokeWidth={5} />
        <line x1={60} y1={170} x2={320} y2={170} stroke="#451a03" strokeWidth={6} />
        <line x1={60} y1={260} x2={320} y2={260} stroke="#451a03" strokeWidth={6} />
        {['#ef4444', '#3b82f6', '#22c55e', '#fbbf24', '#a855f7'].map((c, idx) => (
          <rect key={idx} x={82 + idx * 44} y={98} width={34} height={68} rx={4} fill={c} />
        ))}
        {['#14b8a6', '#f97316', '#ec4899', '#6366f1'].map((c, idx) => (
          <rect key={idx} x={86 + idx * 52} y={185} width={40} height={70} rx={4} fill={c} />
        ))}
      </g>

      {/* Projector Screen */}
      <g>
        <rect x={375} y={80} width={285} height={215} rx={10} fill="#ffffff" stroke="#334155" strokeWidth={6} />
        <rect x={395} y={100} width={245} height={175} rx={6} fill="#e0e7ff" />
        <polyline points="420,235 480,175 540,195 610,125" fill="none" stroke="#4f46e5" strokeWidth={7} strokeLinecap="round" />
        <line x1={517} y1={295} x2={517} y2={345} stroke="#475569" strokeWidth={8} />
      </g>

      {/* Globe */}
      <g>
        <circle cx={820} cy={195} r={82} fill="#38bdf8" stroke="#1e293b" strokeWidth={5} />
        <path d="M 780 155 Q 820 135 850 175 Q 830 220 785 210 Z" fill="#4ade80" />
        <path d="M 835 205 Q 875 195 880 235 Q 845 255 830 230 Z" fill="#22c55e" />
        <rect x={785} y={295} width={70} height={22} rx={8} fill="#475569" />
      </g>

      {/* TIER 2: Lectern, Textbook, Microscope, Study Lamp */}
      <g>
        <polygon points="85,465 245,465 220,655 110,655" fill="#92400e" stroke="#451a03" strokeWidth={5} />
        <rect x={70} y={445} width={190} height={32} rx={8} fill="#b45309" stroke="#451a03" strokeWidth={4} />
        <line x1={165} y1={445} x2={165} y2={415} stroke="#1e293b" strokeWidth={6} />
      </g>

      {/* Textbook */}
      <g>
        <rect x={305} y={460} width={185} height={195} rx={12} fill="#4f46e5" stroke="#312e81" strokeWidth={5} />
        <rect x={330} y={490} width={135} height={48} rx={6} fill="#ffffff" />
        <rect x={335} y={565} width={120} height={14} rx={4} fill="#c7d2fe" />
      </g>

      {/* Microscope */}
      <g>
        <rect x={545} y={625} width={160} height={28} rx={8} fill="#334155" />
        <path d="M 655 625 C 685 550, 685 480, 625 450" fill="none" stroke="#475569" strokeWidth={18} strokeLinecap="round" />
        <rect x={580} y={430} width={38} height={95} rx={6} transform="rotate(20 599 477)" fill="#94a3b8" stroke="#1e293b" strokeWidth={4} />
        <rect x={565} y={560} width={88} height={14} rx={4} fill="#0f172a" />
      </g>

      {/* Study Lamp */}
      <g>
        <rect x={785} y={625} width={130} height={28} rx={10} fill="#475569" />
        <polyline points="850,625 895,515 820,445" fill="none" stroke="#64748b" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="770,455 835,415 865,470 795,495" fill="#fbbf24" stroke="#b45309" strokeWidth={4} />
      </g>

      {/* TIER 3: Diploma, Student ID, Study Carrel */}
      <g>
        <rect x={75} y={840} width={220} height={72} rx={36} fill="#fef3c7" stroke="#d97706" strokeWidth={5} />
        <rect x={165} y={832} width={38} height={88} rx={6} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />
      </g>

      {/* Student ID */}
      <g>
        <rect x={360} y={810} width={230} height={150} rx={14} fill="#ffffff" stroke="#4338ca" strokeWidth={5} />
        <rect x={360} y={810} width={230} height={38} rx={10} fill="#4338ca" />
        <rect x={382} y={865} width={58} height={70} rx={8} fill="#bae6fd" />
        <rect x={455} y={875} width={110} height={16} rx={4} fill="#94a3b8" />
        <rect x={455} y={905} width={85} height={16} rx={4} fill="#cbd5e1" />
      </g>

      {/* Study Carrel */}
      <g>
        <rect x={645} y={785} width={290} height={205} rx={14} fill="#d97706" stroke="#78350f" strokeWidth={5} />
        <rect x={670} y={815} width={240} height={110} rx={8} fill="#fef3c7" />
        <rect x={720} y={840} width={140} height={72} rx={8} fill="#38bdf8" stroke="#0f172a" strokeWidth={4} />
      </g>
    </svg>
  );
};
