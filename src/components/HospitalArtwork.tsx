import React from 'react';

export const HospitalArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#f0fdf4" />
      <rect x={0} y={385} width={1000} height={330} fill="#f8fafc" />
      <rect x={0} y={715} width={1000} height={385} fill="#ecfeff" />
      <rect x={0} y={0} width={1000} height={42} fill="#0f766e" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* TIER 1: Clinic Reception (x:50-340, y:75-355), X-ray Display (x:380-660, y:75-355), Medicine Cabinet (x:700-950, y:75-355) */}
      <g>
        <rect x={60} y={90} width={270} height={240} rx={14} fill="#ffffff" stroke="#0f766e" strokeWidth={5} />
        <rect x={60} y={205} width={270} height={125} rx={8} fill="#ccfbf1" stroke="#0d9488" strokeWidth={4} />
        <circle cx={195} cy={148} r={28} fill="#fed7aa" stroke="#334155" strokeWidth={3} />
        <rect x={150} y={110} width={90} height={18} rx={6} fill="#14b8a6" />
        <rect x={187} y={238} width={16} height={54} rx={3} fill="#ef4444" />
        <rect x={168} y={257} width={54} height={16} rx={3} fill="#ef4444" />
      </g>

      {/* X-Ray Display */}
      <g>
        <rect x={390} y={85} width={255} height={250} rx={14} fill="#1e293b" stroke="#475569" strokeWidth={6} />
        <rect x={410} y={105} width={215} height={210} rx={8} fill="#0f172a" />
        <ellipse cx={517} cy={175} rx={52} ry={58} fill="none" stroke="#93c5fd" strokeWidth={6} />
        <line x1={517} y1={120} x2={517} y2={285} stroke="#e2e8f0" strokeWidth={8} strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M ${470} ${145 + i * 26} Q 517 ${135 + i * 26} 564 ${145 + i * 26}`}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={5}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Medicine Cabinet */}
      <g>
        <rect x={710} y={85} width={230} height={255} rx={14} fill="#ffffff" stroke="#334155" strokeWidth={5} />
        <line x1={710} y1={170} x2={940} y2={170} stroke="#cbd5e1" strokeWidth={4} />
        <line x1={710} y1={255} x2={940} y2={255} stroke="#cbd5e1" strokeWidth={4} />
        <rect x={740} y={110} width={45} height={52} rx={8} fill="#38bdf8" />
        <rect x={805} y={115} width={45} height={47} rx={8} fill="#f43f5e" />
        <rect x={870} y={108} width={42} height={54} rx={8} fill="#22c55e" />
        <rect x={745} y={195} width={60} height={48} rx={6} fill="#fbbf24" />
        <rect x={830} y={195} width={75} height={48} rx={6} fill="#a855f7" />
      </g>

      {/* TIER 2: Stethoscope (x:60-280, y:415-680), Blood Pressure (x:310-520, y:415-680), Syringe (x:550-750, y:415-680), Bandage (x:770-950, y:415-680) */}
      <g>
        <path d="M 110 460 C 110 570, 225 570, 225 460" fill="none" stroke="#0f172a" strokeWidth={12} strokeLinecap="round" />
        <path d="M 168 545 L 168 615 Q 168 650 205 645" fill="none" stroke="#0f172a" strokeWidth={10} strokeLinecap="round" />
        <circle cx={215} cy={642} r={26} fill="#94a3b8" stroke="#334155" strokeWidth={5} />
        <circle cx={215} cy={642} r={12} fill="#e2e8f0" />
      </g>

      {/* Blood Pressure Monitor */}
      <g>
        <rect x={335} y={450} width={160} height={140} rx={14} fill="#ffffff" stroke="#334155" strokeWidth={5} />
        <rect x={355} y={470} width={120} height={70} rx={8} fill="#0f172a" />
        <text x={415} y={515} textAnchor="middle" fill="#4ade80" fontSize={28} fontWeight="bold">120/80</text>
        <rect x={345} y={605} width={140} height={55} rx={12} fill="#0284c7" stroke="#0f172a" strokeWidth={4} />
      </g>

      {/* Syringe */}
      <g>
        <rect x={630} y={445} width={40} height={150} rx={6} fill="#e0f2fe" stroke="#0284c7" strokeWidth={5} />
        <rect x={635} y={510} width={30} height={80} fill="#38bdf8" />
        <line x1={650} y1={595} x2={650} y2={660} stroke="#64748b" strokeWidth={5} strokeLinecap="round" />
        <rect x={620} y={435} width={60} height={14} rx={4} fill="#334155" />
      </g>

      {/* Bandage Roll */}
      <g>
        <rect x={800} y={485} width={120} height={115} rx={18} fill="#ffffff" stroke="#64748b" strokeWidth={5} />
        <ellipse cx={860} cy={485} rx={60} ry={18} fill="#f1f5f9" stroke="#64748b" strokeWidth={4} />
        <ellipse cx={860} cy={485} rx={22} ry={8} fill="#cbd5e1" />
        <rect x={785} y={545} width={150} height={28} rx={8} fill="#fef3c7" stroke="#d97706" strokeWidth={3} />
      </g>

      {/* TIER 3: Wheelchair (x:60-350, y:750-1040), IV Drip (x:390-590, y:750-1040), Hospital Bed (x:630-950, y:750-1040) */}
      <g>
        <path d="M 135 795 L 135 915 L 250 915" fill="none" stroke="#1e293b" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={190} cy={955} r={68} fill="none" stroke="#334155" strokeWidth={12} />
        <circle cx={190} cy={955} r={18} fill="#94a3b8" />
        <circle cx={290} cy={995} r={26} fill="none" stroke="#334155" strokeWidth={8} />
      </g>

      {/* IV Drip */}
      <g>
        <line x1={490} y1={765} x2={490} y2={1035} stroke="#64748b" strokeWidth={8} strokeLinecap="round" />
        <line x1={430} y1={765} x2={550} y2={765} stroke="#64748b" strokeWidth={8} strokeLinecap="round" />
        <rect x={450} y={790} width={80} height={115} rx={16} fill="#bae6fd" stroke="#0284c7" strokeWidth={4} />
        <path d="M 490 905 L 490 980" stroke="#38bdf8" strokeWidth={4} />
        <line x1={440} y1={1035} x2={540} y2={1035} stroke="#334155" strokeWidth={8} strokeLinecap="round" />
      </g>

      {/* Hospital Bed */}
      <g>
        <rect x={650} y={875} width={285} height={70} rx={14} fill="#ffffff" stroke="#0f766e" strokeWidth={5} />
        <rect x={650} y={825} width={24} height={180} rx={6} fill="#475569" />
        <rect x={911} y={845} width={24} height={160} rx={6} fill="#475569" />
        <rect x={682} y={848} width={65} height={28} rx={10} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={3} />
        <rect x={755} y={875} width={150} height={58} rx={8} fill="#99f6e4" />
      </g>
    </svg>
  );
};
