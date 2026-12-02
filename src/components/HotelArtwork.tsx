import React from 'react';

export const HotelArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Three vertical scene tiers */}
      <rect x={0} y={0} width={1000} height={385} fill="#fef3c7" />
      <rect x={0} y={385} width={1000} height={330} fill="#fefce8" />
      <rect x={0} y={715} width={1000} height={385} fill="#eff6ff" />
      <rect x={0} y={0} width={1000} height={42} fill="#78350f" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* TIER 1: RECEPTION (50-380), CHANDELIER (410-630), ELEVATOR (670-950) */}
      {/* Reception Counter */}
      <g>
        <rect x={60} y={180} width={310} height={155} rx={12} fill="#92400e" stroke="#451a03" strokeWidth={6} />
        <rect x={52} y={165} width={326} height={26} rx={8} fill="#d97706" stroke="#451a03" strokeWidth={4} />
        <circle cx={215} cy={118} r={28} fill="#fed7aa" stroke="#7c2d12" strokeWidth={4} />
        <rect x={182} y={145} width={66} height={24} rx={8} fill="#1e3a8a" />
        <rect x={125} y={150} width={34} height={16} rx={6} fill="#fbbf24" />
        <line x1={142} y1={142} x2={142} y2={150} stroke="#78350f" strokeWidth={4} />
      </g>

      {/* Chandelier */}
      <g>
        <line x1={520} y1={42} x2={520} y2={115} stroke="#b45309" strokeWidth={7} />
        <ellipse cx={520} cy={175} rx={95} ry={40} fill="none" stroke="#d97706" strokeWidth={8} />
        {[435, 475, 520, 565, 605].map((cx, i) => (
          <g key={i}>
            <rect x={cx - 6} y={135} width={12} height={24} rx={4} fill="#fffbeb" stroke="#d97706" strokeWidth={2} />
            <circle cx={cx} cy={125} r={10} fill="#fde047" />
          </g>
        ))}
        <polygon points="520,215 505,248 535,248" fill="#fef08a" stroke="#ca8a04" strokeWidth={3} />
      </g>

      {/* Elevator */}
      <g>
        <rect x={695} y={85} width={235} height={270} rx={10} fill="#cbd5e1" stroke="#334155" strokeWidth={6} />
        <rect x={720} y={120} width={90} height={235} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <rect x={814} y={120} width={90} height={235} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <rect x={782} y={92} width={60} height={22} rx={6} fill="#0f172a" />
        <text x={812} y={108} textAnchor="middle" fill="#4ade80" fontSize={14} fontWeight="800">8 ▲</text>
      </g>

      {/* TIER 2: LUGGAGE CART (55-350), KEYCARD (385-620), BELLHOP (660-950) */}
      {/* Luggage Cart */}
      <g>
        <path d="M 105 635 L 105 470 Q 200 415 295 470 L 295 635" fill="none" stroke="#eab308" strokeWidth={12} strokeLinecap="round" />
        <rect x={85} y={620} width={230} height={28} rx={10} fill="#b91c1c" stroke="#7f1d1d" strokeWidth={4} />
        <rect x={125} y={530} width={95} height={90} rx={10} fill="#2563eb" stroke="#1e3a8a" strokeWidth={4} />
        <rect x={225} y={555} width={60} height={65} rx={8} fill="#f59e0b" stroke="#92400e" strokeWidth={4} />
        <circle cx={125} cy={665} r={18} fill="#1e293b" />
        <circle cx={275} cy={665} r={18} fill="#1e293b" />
      </g>

      {/* Keycard */}
      <g>
        <rect x={410} y={470} width={195} height={125} rx={14} fill="#1e293b" stroke="#fbbf24" strokeWidth={5} />
        <rect x={410} y={495} width={195} height={26} fill="#0f172a" />
        <rect x={432} y={540} width={44} height={32} rx={6} fill="#fde047" />
        <text x={540} y={562} textAnchor="middle" fill="#f8fafc" fontSize={20} fontWeight="800">ROOM 802</text>
      </g>

      {/* Bellhop / Staff */}
      <g>
        <circle cx={805} cy={465} r={42} fill="#fed7aa" stroke="#7c2d12" strokeWidth={4} />
        <rect x={775} y={405} width={60} height={24} rx={8} fill="#991b1b" stroke="#fbbf24" strokeWidth={3} />
        <rect x={755} y={512} width={100} height={155} rx={18} fill="#b91c1c" stroke="#7f1d1d" strokeWidth={4} />
        {[540, 575, 610].map((y) => (
          <circle key={y} cx={805} cy={y} r={6} fill="#fde047" />
        ))}
      </g>

      {/* TIER 3: QUEEN BED (55-465), PILLOW SET (495-720), HAIRDRYER (750-955) */}
      {/* Queen Bed */}
      <g>
        <rect x={70} y={765} width={380} height={120} rx={14} fill="#78350f" stroke="#451a03" strokeWidth={5} />
        <rect x={70} y={845} width={380} height={150} rx={16} fill="#ffffff" stroke="#334155" strokeWidth={5} />
        <rect x={70} y={905} width={380} height={95} rx={14} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={4} />
        <rect x={95} y={850} width={150} height={48} rx={12} fill="#e0f2fe" stroke="#64748b" strokeWidth={3} />
        <rect x={275} y={850} width={150} height={48} rx={12} fill="#e0f2fe" stroke="#64748b" strokeWidth={3} />
      </g>

      {/* Fluffy Pillows Stack */}
      <g>
        <rect x={515} y={815} width={185} height={74} rx={22} fill="#ffffff" stroke="#38bdf8" strokeWidth={5} />
        <rect x={515} y={905} width={185} height={74} rx={22} fill="#f0f9ff" stroke="#0284c7" strokeWidth={5} />
        <line x1={535} y1={852} x2={680} y2={852} stroke="#bae6fd" strokeWidth={4} strokeDasharray="8 8" />
        <line x1={535} y1={942} x2={680} y2={942} stroke="#bae6fd" strokeWidth={4} strokeDasharray="8 8" />
      </g>

      {/* Hairdryer */}
      <g>
        <rect x={765} y={805} width={155} height={72} rx={24} fill="#ec4899" stroke="#831843" strokeWidth={5} />
        <rect x={910} y={818} width={30} height={46} rx={6} fill="#475569" stroke="#1e293b" strokeWidth={4} />
        <rect x={805} y={874} width={44} height={105} rx={12} transform="rotate(-12 827 920)" fill="#be185d" stroke="#831843" strokeWidth={4} />
        <circle cx={795} cy={841} r={18} fill="#fbcfe8" />
      </g>
    </svg>
  );
};
