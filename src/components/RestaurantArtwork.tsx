import React from 'react';

export const RestaurantArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#fff1f2" />
      <rect x={0} y={385} width={1000} height={330} fill="#fef2f2" />
      <rect x={0} y={715} width={1000} height={385} fill="#fefce8" />

      <rect x={0} y={0} width={1000} height={44} fill="#881337" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#e2e8f0" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#e2e8f0" strokeWidth={4} />

      {/* TIER 1: WAITER, MENU, SALAD */}
      {/* Waiter (x: 65-320, y: 80-365) */}
      <g>
        <circle cx={190} cy={160} r={48} fill="#fed7aa" stroke="#475569" strokeWidth={4} />
        <path d="M 142 145 Q 190 105 238 145" fill="#1e293b" />
        <circle cx={175} cy={158} r={5} fill="#1e293b" />
        <circle cx={205} cy={158} r={5} fill="#1e293b" />
        <path d="M 176 180 Q 190 192 204 180" fill="none" stroke="#9a3412" strokeWidth={4} strokeLinecap="round" />
        <path d="M 115 355 Q 125 225 190 225 Q 255 225 265 355 Z" fill="#1e293b" />
        <polygon points="175,235 205,235 190,252" fill="#ef4444" />
        <rect x={225} y={240} width={85} height={14} rx={7} fill="#94a3b8" />
      </g>

      {/* Menu Folder (x: 375-625, y: 85-360) */}
      <g>
        <rect x={390} y={95} width={220} height={255} rx={12} fill="#881337" stroke="#4c0519" strokeWidth={6} />
        <rect x={425} y={135} width={150} height={85} rx={8} fill="#fef3c7" />
        <line x1={445} y1={165} x2={555} y2={165} stroke="#881337" strokeWidth={5} />
        <line x1={445} y1={190} x2={535} y2={190} stroke="#881337" strokeWidth={5} />
      </g>

      {/* Salad Bowl (x: 680-950, y: 85-360) */}
      <g>
        <path d="M 705 230 Q 815 355 925 230 Z" fill="#ffffff" stroke="#475569" strokeWidth={5} />
        <circle cx={765} cy={205} r={34} fill="#22c55e" />
        <circle cx={815} cy={190} r={38} fill="#4ade80" />
        <circle cx={865} cy={205} r={32} fill="#16a34a" />
        <circle cx={785} cy={195} r={14} fill="#ef4444" />
        <circle cx={845} cy={198} r={14} fill="#ef4444" />
      </g>

      {/* TIER 2: STEAK, SOUP APPETIZER, WINE GLASS */}
      {/* Steak Plate (x: 60-380, y: 420-690) */}
      <g>
        <circle cx={220} cy={555} r={120} fill="#ffffff" stroke="#64748b" strokeWidth={5} />
        <path d="M 145 545 Q 160 485 245 495 Q 305 510 290 585 Q 240 620 165 600 Q 135 585 145 545 Z" fill="#7c2d12" stroke="#451a03" strokeWidth={5} />
        <line x1={175} y1={535} x2={255} y2={565} stroke="#451a03" strokeWidth={6} strokeLinecap="round" />
        <line x1={195} y1={515} x2={270} y2={545} stroke="#451a03" strokeWidth={6} strokeLinecap="round" />
        <circle cx={275} cy={595} r={18} fill="#fde047" />
      </g>

      {/* Appetizer Soup Bowl (x: 420-680, y: 425-690) */}
      <g>
        <ellipse cx={550} cy={610} rx={110} ry={28} fill="#ffffff" stroke="#64748b" strokeWidth={4} />
        <path d="M 455 520 Q 550 630 645 520 Z" fill="#ffffff" stroke="#475569" strokeWidth={5} />
        <ellipse cx={550} cy={520} rx={95} ry={22} fill="#fb923c" />
        <circle cx={535} cy={518} r={8} fill="#fef3c7" />
        <circle cx={565} cy={522} r={8} fill="#fef3c7" />
      </g>

      {/* Wine Glass (x: 725-940, y: 415-690) */}
      <g>
        <path d="M 780 435 L 885 435 Q 895 545 832 555 Q 770 545 780 435 Z" fill="#e0f2fe" stroke="#475569" strokeWidth={5} />
        <path d="M 786 495 Q 832 548 879 495 Z" fill="#be123c" />
        <line x1={832} y1={555} x2={832} y2={650} stroke="#475569" strokeWidth={8} />
        <ellipse cx={832} cy={655} rx={48} ry={12} fill="#cbd5e1" stroke="#475569" strokeWidth={4} />
      </g>

      {/* TIER 3: FORK & KNIFE, DESSERT, BILL */}
      {/* Fork and Knife (x: 65-340, y: 760-1045) */}
      <g>
        {/* Fork */}
        <rect x={142} y={865} width={16} height={155} rx={8} fill="#94a3b8" stroke="#334155" strokeWidth={4} />
        <path d="M 125 780 L 125 850 Q 125 875 150 875 Q 175 875 175 850 L 175 780" fill="none" stroke="#334155" strokeWidth={7} strokeLinecap="round" />
        <line x1={150} y1={780} x2={150} y2={870} stroke="#334155" strokeWidth={7} strokeLinecap="round" />
        {/* Knife */}
        <rect x={235} y={905} width={18} height={115} rx={8} fill="#475569" stroke="#1e293b" strokeWidth={4} />
        <path d="M 235 905 L 235 780 Q 268 790 260 905 Z" fill="#cbd5e1" stroke="#334155" strokeWidth={4} />
      </g>

      {/* Dessert Ice Cream (x: 385-645, y: 760-1045) */}
      <g>
        <path d="M 455 940 L 575 940 L 545 1015 L 485 1015 Z" fill="#cbd5e1" stroke="#475569" strokeWidth={5} />
        <circle cx={485} cy={890} r={38} fill="#fbcfe8" stroke="#be185d" strokeWidth={4} />
        <circle cx={545} cy={890} r={38} fill="#fef08a" stroke="#ca8a04" strokeWidth={4} />
        <circle cx={515} cy={840} r={38} fill="#a7f3d0" stroke="#059669" strokeWidth={4} />
        <circle cx={515} cy={795} r={14} fill="#dc2626" />
      </g>

      {/* Bill / Check (x: 695-940, y: 760-1045) */}
      <g>
        <rect x={735} y={785} width={165} height={235} rx={10} fill="#ffffff" stroke="#475569" strokeWidth={5} />
        <line x1={765} y1={835} x2={870} y2={835} stroke="#94a3b8" strokeWidth={6} />
        <line x1={765} y1={875} x2={855} y2={875} stroke="#94a3b8" strokeWidth={6} />
        <line x1={765} y1={915} x2={870} y2={915} stroke="#94a3b8" strokeWidth={6} />
        <line x1={765} y1={965} x2={870} y2={965} stroke="#2563eb" strokeWidth={8} />
      </g>
    </svg>
  );
};
