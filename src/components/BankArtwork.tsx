import React from 'react';

export const BankArtwork: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 1000 1100" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x={0} y={0} width={1000} height={385} fill="#f8fafc" />
      <rect x={0} y={385} width={1000} height={330} fill="#f1f5f9" />
      <rect x={0} y={715} width={1000} height={385} fill="#e2e8f0" />
      <rect x={0} y={0} width={1000} height={42} fill="#1e3a8a" />
      <line x1={0} y1={385} x2={1000} y2={385} stroke="#94a3b8" strokeWidth={4} />
      <line x1={0} y1={715} x2={1000} y2={715} stroke="#94a3b8" strokeWidth={4} />

      {/* TIER 1: Currency Board, Bank Teller Counter, Vault Door */}
      <g>
        <rect x={55} y={80} width={285} height={240} rx={12} fill="#0f172a" stroke="#334155" strokeWidth={6} />
        <rect x={75} y={98} width={245} height={36} rx={6} fill="#1d4ed8" />
        <text x={198} y={123} textAnchor="middle" fill="#ffffff" fontSize={20} fontWeight="bold">EXCHANGE RATE</text>
        <text x={95} y={180} fill="#4ade80" fontSize={24} fontWeight="bold">USD  32.45</text>
        <text x={95} y={230} fill="#38bdf8" fontSize={24} fontWeight="bold">EUR  34.90</text>
        <text x={95} y={280} fill="#fbbf24" fontSize={24} fontWeight="bold">JPY  0.215</text>
      </g>

      {/* Bank Teller */}
      <g>
        <rect x={380} y={95} width={265} height={245} rx={14} fill="#ffffff" stroke="#1e3a8a" strokeWidth={5} />
        <circle cx={512} cy={155} r={30} fill="#fed7aa" stroke="#334155" strokeWidth={3} />
        <rect x={465} y={190} width={94} height={55} rx={10} fill="#1e40af" />
        <rect x={380} y={235} width={265} height={105} rx={8} fill="#dbeafe" stroke="#1e3a8a" strokeWidth={4} />
      </g>

      {/* Vault Door */}
      <g>
        <rect x={695} y={80} width={245} height={265} rx={16} fill="#475569" stroke="#1e293b" strokeWidth={6} />
        <circle cx={817} cy={212} r={82} fill="#94a3b8" stroke="#1e293b" strokeWidth={6} />
        <circle cx={817} cy={212} r={34} fill="#cbd5e1" stroke="#334155" strokeWidth={5} />
        <line x1={760} y1={212} x2={874} y2={212} stroke="#1e293b" strokeWidth={7} />
        <line x1={817} y1={155} x2={817} y2={269} stroke="#1e293b" strokeWidth={7} />
      </g>

      {/* TIER 2: ATM Machine, Credit Card, Passbook, Deposit Slip */}
      <g>
        <rect x={75} y={425} width={190} height={245} rx={14} fill="#1e293b" stroke="#0f172a" strokeWidth={5} />
        <rect x={100} y={455} width={140} height={90} rx={8} fill="#38bdf8" />
        <rect x={105} y={565} width={130} height={24} rx={4} fill="#4ade80" />
        <rect x={105} y={605} width={80} height={42} rx={6} fill="#cbd5e1" />
      </g>

      {/* Credit Card */}
      <g>
        <rect x={310} y={465} width={215} height={140} rx={16} fill="#2563eb" stroke="#1e3a8a" strokeWidth={5} />
        <rect x={310} y={500} width={215} height={28} fill="#0f172a" />
        <rect x={338} y={548} width={44} height={32} rx={6} fill="#fbbf24" />
        <rect x={410} y={558} width={88} height={16} rx={4} fill="#93c5fd" />
      </g>

      {/* Passbook */}
      <g>
        <rect x={560} y={455} width={175} height={170} rx={12} fill="#0f766e" stroke="#134e4a" strokeWidth={5} />
        <rect x={582} y={482} width={130} height={34} rx={6} fill="#ffffff" />
        <rect x={582} y={534} width={110} height={12} rx={4} fill="#99f6e4" />
        <rect x={582} y={558} width={88} height={12} rx={4} fill="#99f6e4" />
      </g>

      {/* Deposit Slip */}
      <g>
        <rect x={765} y={445} width={175} height={195} rx={10} fill="#ffffff" stroke="#475569" strokeWidth={4} />
        <rect x={785} y={468} width={135} height={22} rx={4} fill="#38bdf8" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={785} y1={515 + i * 28} x2={920} y2={515 + i * 28} stroke="#94a3b8" strokeWidth={4} />
        ))}
      </g>

      {/* TIER 3: Loan Desk, Security Guard, Piggy Bank */}
      <g>
        <rect x={60} y={845} width={275} height={165} rx={12} fill="#b45309" stroke="#78350f" strokeWidth={5} />
        <rect x={120} y={765} width={155} height={60} rx={10} fill="#fef3c7" stroke="#d97706" strokeWidth={4} />
        <text x={197} y={804} textAnchor="middle" fill="#92400e" fontSize={22} fontWeight="bold">LOAN DESK</text>
      </g>

      {/* Security Guard */}
      <g>
        <circle cx={490} cy={810} r={36} fill="#fed7aa" stroke="#334155" strokeWidth={4} />
        <rect x={445} y={755} width={90} height={24} rx={8} fill="#0f172a" />
        <rect x={432} y={850} width={116} height={145} rx={18} fill="#1e293b" stroke="#0f172a" strokeWidth={4} />
        <circle cx={512} cy={890} r={14} fill="#fbbf24" />
      </g>

      {/* Piggy Bank */}
      <g>
        <ellipse cx={795} cy={900} rx={105} ry={75} fill="#f472b6" stroke="#be185d" strokeWidth={5} />
        <rect x={765} y={822} width={60} height={12} rx={6} fill="#9d174d" />
        <circle cx={725} cy={880} r={9} fill="#1e293b" />
        <rect x={735} y={962} width={26} height={38} rx={6} fill="#ec4899" stroke="#be185d" strokeWidth={4} />
        <rect x={825} y={962} width={26} height={38} rx={6} fill="#ec4899" stroke="#be185d" strokeWidth={4} />
      </g>
    </svg>
  );
};
