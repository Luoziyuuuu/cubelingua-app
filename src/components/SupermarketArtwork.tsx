import React from 'react';

export const SupermarketArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#fef2f2" />
      <rect x={0} y={385} width={1000} height={330} fill="#fffbeb" />
      <rect x={0} y={715} width={1000} height={385} fill="#ecfdf5" />
      <rect x={0} y={0} width={1000} height={42} fill="#166534" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#cbd5e1" strokeWidth={4} />

      {/* TIER 1: FRESH FRUIT (55-360), BAKERY BREAD (395-690), PRICE TAG (720-955) */}
      {/* Fresh Fruit Stand */}
      <g>
        <rect x={65} y={145} width={290} height={195} rx={12} fill="#78350f" stroke="#451a03" strokeWidth={5} />
        <circle cx={130} cy={195} r={34} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />
        <circle cx={210} cy={195} r={34} fill="#f97316" stroke="#9a3412" strokeWidth={3} />
        <path d="M 260 220 Q 290 155 320 215 Q 290 235 260 220 Z" fill="#facc15" stroke="#a16207" strokeWidth={3} />
        <circle cx={145} cy={275} r={32} fill="#22c55e" stroke="#166534" strokeWidth={3} />
        <circle cx={225} cy={275} r={32} fill="#a855f7" stroke="#6b21a8" strokeWidth={3} />
      </g>

      {/* Bakery Bread */}
      <g>
        <rect x={405} y={120} width={270} height={225} rx={14} fill="#fef3c7" stroke="#b45309" strokeWidth={5} />
        <ellipse cx={485} cy={195} rx={52} ry={34} fill="#d97706" stroke="#78350f" strokeWidth={4} />
        <ellipse cx={600} cy={195} rx={48} ry={32} fill="#f59e0b" stroke="#78350f" strokeWidth={4} />
        <rect x={445} y={260} width={185} height={54} rx={18} fill="#b45309" stroke="#78350f" strokeWidth={4} />
      </g>

      {/* Price Tag */}
      <g>
        <polygon points="755,115 925,115 925,255 840,320 755,255" fill="#ef4444" stroke="#7f1d1d" strokeWidth={5} strokeLinejoin="round" />
        <circle cx={840} cy={148} r={12} fill="#ffffff" />
        <text x={840} y={232} textAnchor="middle" fill="#fde047" fontSize={44} fontWeight="900">$4.99</text>
      </g>

      {/* TIER 2: SHOPPING CART (60-360), DAIRY MILK (395-645), CHECKOUT LANE (680-955) */}
      {/* Shopping Cart */}
      <g>
        <polygon points="105,470 325,470 295,605 130,605" fill="#e2e8f0" stroke="#334155" strokeWidth={6} />
        <line x1={75} y1={445} x2={105} y2={470} stroke="#ef4444" strokeWidth={12} strokeLinecap="round" />
        <line x1={155} y1={470} x2={165} y2={605} stroke="#64748b" strokeWidth={4} />
        <line x1={215} y1={470} x2={215} y2={605} stroke="#64748b" strokeWidth={4} />
        <line x1={275} y1={470} x2={265} y2={605} stroke="#64748b" strokeWidth={4} />
        <circle cx={145} cy={645} r={20} fill="#0f172a" />
        <circle cx={280} cy={645} r={20} fill="#0f172a" />
      </g>

      {/* Dairy / Milk Cartons */}
      <g>
        <rect x={420} y={470} width={86} height={160} rx={8} fill="#ffffff" stroke="#2563eb" strokeWidth={5} />
        <polygon points="420,470 463,430 506,470" fill="#3b82f6" stroke="#1d4ed8" strokeWidth={4} />
        <rect x={530} y={485} width={86} height={145} rx={8} fill="#dbeafe" stroke="#0284c7" strokeWidth={5} />
        <polygon points="530,485 573,448 616,485" fill="#0ea5e9" stroke="#0369a1" strokeWidth={4} />
      </g>

      {/* Checkout Lane */}
      <g>
        <rect x={695} y={535} width={245} height={120} rx={10} fill="#334155" stroke="#0f172a" strokeWidth={5} />
        <rect x={695} y={525} width={245} height={22} rx={4} fill="#1e293b" />
        <rect x={765} y={450} width={95} height={75} rx={8} fill="#94a3b8" stroke="#1e293b" strokeWidth={4} />
        <rect x={782} y={462} width={60} height={32} rx={4} fill="#2dd4bf" />
      </g>

      {/* TIER 3: VEGETABLES (55-360), FROZEN FOOD (395-670), BARCODE SCANNER (705-950) */}
      {/* Broccoli / Vegetables */}
      <g>
        <rect x={185} y={885} width={52} height={95} rx={12} fill="#84cc16" stroke="#3f6212" strokeWidth={4} />
        <circle cx={165} cy={835} r={54} fill="#16a34a" stroke="#14532d" strokeWidth={4} />
        <circle cx={245} cy={835} r={54} fill="#22c55e" stroke="#14532d" strokeWidth={4} />
        <circle cx={205} cy={795} r={58} fill="#15803d" stroke="#14532d" strokeWidth={4} />
      </g>

      {/* Frozen Food Freezer */}
      <g>
        <rect x={410} y={765} width={245} height={220} rx={14} fill="#e0f2fe" stroke="#0284c7" strokeWidth={6} />
        <rect x={432} y={805} width={92} height={115} rx={10} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={4} />
        <rect x={542} y={805} width={92} height={115} rx={10} fill="#bae6fd" stroke="#0369a1" strokeWidth={4} />
        <text x={532} y={962} textAnchor="middle" fill="#0369a1" fontSize={22} fontWeight="900">FROZEN ❄️</text>
      </g>

      {/* Barcode Scanner */}
      <g>
        <path d="M 745 840 L 875 795 L 905 840 L 820 875 L 855 965 L 800 980 L 765 880 Z" fill="#1e293b" stroke="#0f172a" strokeWidth={5} strokeLinejoin="round" />
        <line x1={710} y1={855} x2={755} y2={840} stroke="#ef4444" strokeWidth={8} strokeLinecap="round" />
      </g>
    </svg>
  );
};
