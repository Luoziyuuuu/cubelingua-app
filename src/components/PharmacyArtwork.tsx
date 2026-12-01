import React from 'react';

export const PharmacyArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background walls */}
      <rect x={0} y={0} width={1000} height={390} fill="#ecfeff" />
      <rect x={0} y={390} width={1000} height={330} fill="#f0fdf4" />
      <rect x={0} y={720} width={1000} height={380} fill="#f8fafc" />

      {/* Header cross banner */}
      <rect x={0} y={0} width={1000} height={54} fill="#0d9488" />
      <rect x={478} y={10} width={14} height={34} rx={3} fill="#ffffff" />
      <rect x={468} y={20} width={34} height={14} rx={3} fill="#ffffff" />

      <line x1={0} y1={390} x2={1000} y2={390} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={720} x2={1000} y2={720} stroke="#cbd5e1" strokeWidth={4} />

      {/* ==================== TIER 1: PRESCRIPTION, COUGH SYRUP, CAPSULES ==================== */}
      {/* Prescription clipboard (x: 60-280, y: 99-374) */}
      <g>
        <rect x={75} y={115} width={190} height={245} rx={12} fill="#cbd5e1" stroke="#475569" strokeWidth={5} />
        <rect x={125} y={96} width={90} height={28} rx={6} fill="#334155" />
        <rect x={95} y={140} width={150} height={200} rx={6} fill="#ffffff" stroke="#94a3b8" strokeWidth={2} />
        {/* Rx symbol (drawn via shapes, no text) */}
        <circle cx={125} cy={175} r={14} fill="none" stroke="#0d9488" strokeWidth={5} />
        <line x1={115} y1={165} x2={115} y2={200} stroke="#0d9488" strokeWidth={5} strokeLinecap="round" />
        <line x1={134} y1={184} x2={155} y2={208} stroke="#0d9488" strokeWidth={5} strokeLinecap="round" />
        <line x1={155} y1={184} x2={134} y2={208} stroke="#0d9488" strokeWidth={5} strokeLinecap="round" />
        {/* Prescription lines */}
        <line x1={112} y1={232} x2={224} y2={232} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
        <line x1={112} y1={258} x2={212} y2={258} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
        <line x1={112} y1={284} x2={224} y2={284} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
        <line x1={112} y1={310} x2={185} y2={310} stroke="#0d9488" strokeWidth={6} strokeLinecap="round" />
      </g>

      {/* Cough Syrup bottle + spoon (x: 340-580, y: 99-374) */}
      <g>
        <rect x={390} y={108} width={54} height={28} rx={5} fill="#ef4444" stroke="#7f1d1d" strokeWidth={4} />
        <rect x={375} y={136} width={84} height={32} rx={8} fill="#78350f" />
        <rect x={358} y={168} width={118} height={192} rx={18} fill="#92400e" stroke="#451a03" strokeWidth={5} />
        <rect x={374} y={210} width={86} height={95} rx={8} fill="#fef3c7" />
        <circle cx={417} cy={258} r={22} fill="#f97316" />
        {/* Measuring cup & spoon */}
        <polygon points="498,295 554,295 544,360 508,360" fill="#bae6fd" stroke="#0284c7" strokeWidth={4} opacity={0.85} />
        <line x1={498} y1={325} x2={548} y2={325} stroke="#0284c7" strokeWidth={3} />
      </g>

      {/* Capsules blister & giant capsules (x: 660-940, y: 99-374) */}
      <g>
        <rect x={675} y={115} width={250} height={240} rx={18} fill="#ffffff" stroke="#64748b" strokeWidth={5} />
        {[0, 1].map((row) =>
          [0, 1, 2].map((col) => {
            const cx = 725 + col * 74;
            const cy = 185 + row * 95;
            return (
              <g key={`${row}-${col}`} transform={`translate(${cx}, ${cy}) rotate(-28)`}>
                <rect x={-30} y={-14} width={30} height={28} rx={14} fill="#ef4444" stroke="#1e293b" strokeWidth={3} />
                <rect x={0} y={-14} width={30} height={28} rx={14} fill="#fde047" stroke="#1e293b" strokeWidth={3} />
              </g>
            );
          })
        )}
      </g>

      {/* ==================== TIER 2: PHARMACIST, PILLS, THERMOMETER ==================== */}
      {/* Countertop */}
      <rect x={0} y={640} width={1000} height={80} fill="#e2e8f0" stroke="#64748b" strokeWidth={4} />

      {/* Pharmacist (x: 80-340, y: 429-715) */}
      <g>
        {/* Head & gray hair */}
        <circle cx={210} cy={495} r={54} fill="#cbd5e1" />
        <circle cx={210} cy={505} r={46} fill="#fed7aa" />
        {/* Glasses */}
        <circle cx={192} cy={502} r={13} fill="none" stroke="#334155" strokeWidth={3.5} />
        <circle cx={228} cy={502} r={13} fill="none" stroke="#334155" strokeWidth={3.5} />
        <line x1={205} y1={502} x2={215} y2={502} stroke="#334155" strokeWidth={3.5} />
        <circle cx={192} cy={502} r={4} fill="#1e293b" />
        <circle cx={228} cy={502} r={4} fill="#1e293b" />
        <path d="M 196 525 Q 210 538 224 525" fill="none" stroke="#9a3412" strokeWidth={4} strokeLinecap="round" />
        {/* White lab coat */}
        <path d="M 125 640 Q 130 555 210 555 Q 290 555 295 640 Z" fill="#ffffff" stroke="#475569" strokeWidth={4} />
        <polygon points="190,558 210,615 230,558" fill="#0d9488" />
      </g>

      {/* Pills bottle + scattered tablets (x: 400-640, y: 462-704) */}
      <g>
        <rect x={430} y={472} width={88} height={28} rx={6} fill="#f97316" stroke="#9a3412" strokeWidth={4} />
        <rect x={418} y={500} width={112} height={140} rx={14} fill="#fb923c" stroke="#9a3412" strokeWidth={4} />
        <rect x={432} y={535} width={84} height={75} rx={6} fill="#ffffff" />
        {/* Round pills */}
        <circle cx={565} cy={605} r={20} fill="#ffffff" stroke="#475569" strokeWidth={3} />
        <line x1={549} y1={605} x2={581} y2={605} stroke="#94a3b8" strokeWidth={3} />
        <circle cx={610} cy={620} r={18} fill="#bae6fd" stroke="#0284c7" strokeWidth={3} />
        <circle cx={588} cy={565} r={16} fill="#ffffff" stroke="#475569" strokeWidth={3} />
      </g>

      {/* Thermometer (x: 700-940, y: 440-704) */}
      <g transform="translate(820, 560) rotate(-32)">
        <rect x={-110} y={-28} width={210} height={56} rx={28} fill="#ffffff" stroke="#334155" strokeWidth={5} />
        <rect x={-45} y={-15} width={82} height={30} rx={6} fill="#bae6fd" stroke="#0284c7" strokeWidth={3} />
        <circle cx={72} cy={0} r={14} fill="#ef4444" />
        <rect x={55} y={-7} width={45} height={14} rx={7} fill="#94a3b8" />
      </g>

      {/* ==================== TIER 3: BAND-AID, GAUZE, MASK, FIRST-AID KIT ==================== */}
      {/* Band-aid (x: 60-300, y: 781-1012) */}
      <g transform="translate(180, 895) rotate(-22)">
        <rect x={-105} y={-36} width={210} height={72} rx={36} fill="#fed7aa" stroke="#c2410c" strokeWidth={5} />
        <rect x={-40} y={-32} width={80} height={64} rx={8} fill="#fff7ed" stroke="#fdba74" strokeWidth={3} />
        {[-72, -58, 58, 72].map((dx) => (
          <g key={dx}>
            <circle cx={dx} cy={-12} r={3.5} fill="#c2410c" />
            <circle cx={dx} cy={12} r={3.5} fill="#c2410c" />
          </g>
        ))}
      </g>

      {/* Gauze roll (x: 340-540, y: 781-1012) */}
      <g>
        <rect x={365} y={845} width={115} height={110} rx={12} fill="#ffffff" stroke="#475569" strokeWidth={5} />
        <ellipse cx={422} cy={845} rx={57} ry={18} fill="#e2e8f0" stroke="#475569" strokeWidth={4} />
        <ellipse cx={422} cy={845} rx={22} ry={8} fill="#94a3b8" />
        <path d="M 480 915 L 525 915 L 525 955 L 480 955" fill="#f8fafc" stroke="#475569" strokeWidth={4} />
      </g>

      {/* Face Mask (x: 580-760, y: 781-1012) */}
      <g>
        <path d="M 605 875 Q 585 900 605 925" fill="none" stroke="#64748b" strokeWidth={5} />
        <path d="M 735 875 Q 755 900 735 925" fill="none" stroke="#64748b" strokeWidth={5} />
        <rect x={605} y={850} width={130} height={95} rx={14} fill="#bae6fd" stroke="#0284c7" strokeWidth={5} />
        <line x1={620} y1={880} x2={720} y2={880} stroke="#0284c7" strokeWidth={3} />
        <line x1={620} y1={902} x2={720} y2={902} stroke="#0284c7" strokeWidth={3} />
        <line x1={620} y1={924} x2={720} y2={924} stroke="#0284c7" strokeWidth={3} />
      </g>

      {/* First-aid Kit (x: 790-960, y: 781-1012) */}
      <g>
        <path d="M 850 840 L 850 818 L 900 818 L 900 840" fill="none" stroke="#475569" strokeWidth={7} strokeLinejoin="round" />
        <rect x={800} y={840} width={150} height={125} rx={16} fill="#ffffff" stroke="#dc2626" strokeWidth={6} />
        <rect x={864} y={872} width={22} height={62} rx={4} fill="#dc2626" />
        <rect x={844} y={892} width={62} height={22} rx={4} fill="#dc2626" />
      </g>
    </svg>
  );
};
