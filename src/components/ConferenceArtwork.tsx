import React from 'react';

export const ConferenceArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#eff6ff" />
      <rect x={0} y={385} width={1000} height={330} fill="#f8fafc" />
      <rect x={0} y={715} width={1000} height={385} fill="#f1f5f9" />
      <rect x={0} y={0} width={1000} height={42} fill="#0f172a" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* TIER 1: Stage Podium, Bar Chart Board, Server Rack */}
      <g>
        <polygon points="95,165 275,165 250,340 120,340" fill="#1e293b" stroke="#0f172a" strokeWidth={5} />
        <rect x={75} y={140} width={220} height={30} rx={8} fill="#334155" />
        <circle cx={185} cy={100} r={16} fill="#38bdf8" />
        <line x1={185} y1={116} x2={185} y2={140} stroke="#0f172a" strokeWidth={6} />
      </g>

      {/* Bar Chart Presentation */}
      <g>
        <rect x={365} y={85} width={285} height={245} rx={12} fill="#ffffff" stroke="#1e40af" strokeWidth={6} />
        <rect x={410} y={220} width={38} height={80} rx={6} fill="#38bdf8" />
        <rect x={470} y={175} width={38} height={125} rx={6} fill="#2563eb" />
        <rect x={530} y={140} width={38} height={160} rx={6} fill="#22c55e" />
        <rect x={590} y={115} width={38} height={185} rx={6} fill="#fbbf24" />
      </g>

      {/* Server Rack */}
      <g>
        <rect x={715} y={80} width={225} height={265} rx={14} fill="#0f172a" stroke="#334155" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={738} y={102 + i * 58} width={178} height={42} rx={6} fill="#1e293b" stroke="#475569" strokeWidth={2} />
            <circle cx={762} cy={123 + i * 58} r={7} fill="#4ade80" />
            <circle cx={788} cy={123 + i * 58} r={7} fill="#38bdf8" />
          </g>
        ))}
      </g>

      {/* TIER 2: Microphone, Name Badge, Tablet, VR Headset */}
      <g>
        <rect x={120} y={445} width={52} height={95} rx={26} fill="#475569" stroke="#0f172a" strokeWidth={5} />
        <path d="M 98 510 Q 146 575 194 510" fill="none" stroke="#1e293b" strokeWidth={7} strokeLinecap="round" />
        <line x1={146} y1={542} x2={146} y2={625} stroke="#1e293b" strokeWidth={9} />
        <rect x={102} y={625} width={88} height={18} rx={9} fill="#334155" />
      </g>

      {/* Name Badge */}
      <g>
        <rect x={280} y={470} width={190} height={140} rx={14} fill="#ffffff" stroke="#0284c7" strokeWidth={5} />
        <rect x={280} y={470} width={190} height={42} rx={10} fill="#0284c7" />
        <text x={375} y={499} textAnchor="middle" fill="#ffffff" fontSize={18} fontWeight="bold">SPEAKER VIP</text>
        <rect x={315} y={535} width={120} height={20} rx={6} fill="#334155" />
        <rect x={335} y={568} width={80} height={14} rx={5} fill="#94a3b8" />
      </g>

      {/* Tablet Device */}
      <g>
        <rect x={515} y={440} width={175} height={215} rx={16} fill="#1e293b" stroke="#0f172a" strokeWidth={5} />
        <rect x={532} y={460} width={141} height={170} rx={8} fill="#38bdf8" />
        <circle cx={602} cy={642} r={8} fill="#94a3b8" />
      </g>

      {/* VR Headset */}
      <g>
        <rect x={740} y={475} width={190} height={115} rx={26} fill="#1e293b" stroke="#6366f1" strokeWidth={5} />
        <rect x={762} y={498} width={146} height={68} rx={18} fill="#4f46e5" />
        <circle cx={802} cy={532} r={14} fill="#38bdf8" />
        <circle cx={868} cy={532} r={14} fill="#38bdf8" />
      </g>

      {/* TIER 3: Roundtable, Notebook, Coffee Station */}
      <g>
        <ellipse cx={205} cy={905} rx={135} ry={68} fill="#cbd5e1" stroke="#475569" strokeWidth={6} />
        <circle cx={115} cy={835} r={24} fill="#38bdf8" />
        <circle cx={295} cy={835} r={24} fill="#fbbf24" />
        <circle cx={115} cy={975} r={24} fill="#f472b6" />
        <circle cx={295} cy={975} r={24} fill="#22c55e" />
      </g>

      {/* Notebook */}
      <g>
        <rect x={415} y={785} width={185} height={215} rx={12} fill="#fbbf24" stroke="#b45309" strokeWidth={5} />
        <rect x={445} y={825} width={125} height={42} rx={6} fill="#ffffff" />
        <line x1={432} y1={785} x2={432} y2={1000} stroke="#78350f" strokeWidth={8} />
      </g>

      {/* Coffee Station */}
      <g>
        <rect x={670} y={800} width={250} height={195} rx={14} fill="#334155" stroke="#0f172a" strokeWidth={5} />
        <rect x={700} y={830} width={90} height={70} rx={8} fill="#1e293b" />
        <rect x={820} y={850} width={65} height={85} rx={8} fill="#f8fafc" stroke="#475569" strokeWidth={3} />
        <rect x={828} y={870} width={48} height={35} rx={4} fill="#92400e" />
      </g>
    </svg>
  );
};
