import React, { useEffect, useState } from 'react';
import {
  AccessoryId,
  CubeLoadout,
  CubeSkinId,
  FaceGearId,
  HeadphoneColorId,
  NeckGearId,
  SnackGearId,
} from '../app/gameState';

export interface HeadphoneCubeProps {
  cx: number;
  cy: number;
  size?: number;
  rotationDeg?: number;
  happy?: boolean;
  surprised?: boolean;
  scale?: number;
  variant?: 'primary' | 'secondary';
  loadout?: CubeLoadout;
  idleAnimate?: boolean;
}

const SKIN_PALETTE: Record<CubeSkinId, { fill: string; stroke: string }> = {
  coral: { fill: '#ff6b4a', stroke: '#fb923c' },
  sky: { fill: '#38bdf8', stroke: '#7dd3fc' },
  mint: { fill: '#34d399', stroke: '#6ee7b7' },
  sakura: { fill: '#f472b6', stroke: '#fbcfe8' },
  grape: { fill: '#a78bfa', stroke: '#c4b5fd' },
  midnight: { fill: '#312e81', stroke: '#818cf8' },
  gold: { fill: '#fbbf24', stroke: '#fde047' },
  galaxy: { fill: '#4f46e5', stroke: '#38bdf8' },
};

const HEADPHONE_PALETTE: Record<HeadphoneColorId, string> = {
  mint: '#2dd4bf',
  sakura: '#fb7185',
  ocean: '#3b82f6',
  amber: '#fbbf24',
  crimson: '#ef4444',
  cyber: '#c084fc',
};

const AccessoryLayer: React.FC<{ accessory: AccessoryId; size: number }> = ({
  accessory,
  size,
}) => {
  const half = size / 2;
  if (accessory === 'sprout') {
    return (
      <g transform={`translate(0, ${-half - size * 0.14})`}>
        <path
          d={`M 0 ${size * 0.14} Q 0 0 ${size * 0.04} ${-size * 0.08}`}
          fill="none"
          stroke="#22c55e"
          strokeWidth={size * 0.045}
          strokeLinecap="round"
        />
        <ellipse
          cx={-size * 0.08}
          cy={-size * 0.06}
          rx={size * 0.09}
          ry={size * 0.05}
          transform={`rotate(-25 ${-size * 0.08} ${-size * 0.06})`}
          fill="#4ade80"
        />
        <ellipse
          cx={size * 0.11}
          cy={-size * 0.09}
          rx={size * 0.085}
          ry={size * 0.045}
          transform={`rotate(22 ${size * 0.11} ${-size * 0.09})`}
          fill="#22c55e"
        />
      </g>
    );
  }

  if (accessory === 'crown') {
    return (
      <g transform={`translate(0, ${-half - size * 0.12})`}>
        <polygon
          points={`${-size * 0.22},${size * 0.06} ${-size * 0.25},${-size * 0.14} ${-size * 0.1},${-size * 0.03} 0,${-size * 0.18} ${size * 0.1},${-size * 0.03} ${size * 0.25},${-size * 0.14} ${size * 0.22},${size * 0.06}`}
          fill="#facc15"
          stroke="#b45309"
          strokeWidth={size * 0.025}
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (accessory === 'cat-ears') {
    return (
      <g>
        {/* Left cat ear */}
        <polygon
          points={`${-half * 0.72},${-half + 4} ${-half * 0.54},${-half - size * 0.24} ${-half * 0.24},${-half + 2}`}
          fill="#1e293b"
          stroke="#f472b6"
          strokeWidth={size * 0.028}
          strokeLinejoin="round"
        />
        <polygon
          points={`${-half * 0.64},${-half + 1} ${-half * 0.52},${-half - size * 0.14} ${-half * 0.34},${-half + 1}`}
          fill="#fda4af"
        />
        {/* Right cat ear */}
        <polygon
          points={`${half * 0.24},${-half + 2} ${half * 0.54},${-half - size * 0.24} ${half * 0.72},${-half + 4}`}
          fill="#1e293b"
          stroke="#f472b6"
          strokeWidth={size * 0.028}
          strokeLinejoin="round"
        />
        <polygon
          points={`${half * 0.34},${-half + 1} ${half * 0.52},${-half - size * 0.14} ${half * 0.64},${-half + 1}`}
          fill="#fda4af"
        />
      </g>
    );
  }

  if (accessory === 'halo') {
    return (
      <g transform={`translate(0, ${-half - size * 0.31})`}>
        <ellipse
          cx={0}
          cy={0}
          rx={size * 0.26}
          ry={size * 0.065}
          fill="none"
          stroke="#fef08a"
          strokeWidth={size * 0.065}
          opacity={0.45}
        />
        <ellipse
          cx={0}
          cy={0}
          rx={size * 0.26}
          ry={size * 0.065}
          fill="none"
          stroke="#facc15"
          strokeWidth={size * 0.036}
        />
      </g>
    );
  }

  if (accessory === 'bunny-ears') {
    return (
      <g>
        <ellipse
          cx={-half * 0.42}
          cy={-half - size * 0.22}
          rx={size * 0.11}
          ry={size * 0.27}
          transform={`rotate(-12 ${-half * 0.42} ${-half - size * 0.22})`}
          fill="#fdf2f8"
          stroke="#f472b6"
          strokeWidth={size * 0.025}
        />
        <ellipse
          cx={-half * 0.42}
          cy={-half - size * 0.21}
          rx={size * 0.055}
          ry={size * 0.17}
          transform={`rotate(-12 ${-half * 0.42} ${-half - size * 0.21})`}
          fill="#fda4af"
        />
        <ellipse
          cx={half * 0.42}
          cy={-half - size * 0.22}
          rx={size * 0.11}
          ry={size * 0.27}
          transform={`rotate(12 ${half * 0.42} ${-half - size * 0.22})`}
          fill="#fdf2f8"
          stroke="#f472b6"
          strokeWidth={size * 0.025}
        />
        <ellipse
          cx={half * 0.42}
          cy={-half - size * 0.21}
          rx={size * 0.055}
          ry={size * 0.17}
          transform={`rotate(12 ${half * 0.42} ${-half - size * 0.21})`}
          fill="#fda4af"
        />
      </g>
    );
  }

  if (accessory === 'beret') {
    return (
      <g transform={`translate(${size * 0.06}, ${-half - size * 0.12}) rotate(8)`}>
        <ellipse
          cx={0}
          cy={0}
          rx={size * 0.36}
          ry={size * 0.13}
          fill="#be123c"
          stroke="#881337"
          strokeWidth={size * 0.025}
        />
        <path
          d={`M 0 ${-size * 0.12} Q ${size * 0.04} ${-size * 0.2} ${size * 0.08} ${-size * 0.16}`}
          fill="none"
          stroke="#881337"
          strokeWidth={size * 0.032}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (accessory === 'wizard-hat') {
    return (
      <g transform={`translate(0, ${-half - size * 0.06})`}>
        <ellipse cx={0} cy={0} rx={size * 0.44} ry={size * 0.08} fill="#4338ca" stroke="#c7d2fe" strokeWidth={size * 0.02} />
        <polygon
          points={`${-size * 0.24},0 ${size * 0.06},${-size * 0.44} ${size * 0.24},0`}
          fill="#4f46e5"
          stroke="#c7d2fe"
          strokeWidth={size * 0.02}
          strokeLinejoin="round"
        />
        <circle cx={size * 0.02} cy={-size * 0.18} r={size * 0.04} fill="#fde047" />
        <circle cx={-size * 0.08} cy={-size * 0.08} r={size * 0.028} fill="#fde047" />
      </g>
    );
  }

  if (accessory === 'grad-cap') {
    return (
      <g transform={`translate(0, ${-half - size * 0.08})`}>
        <rect x={-size * 0.22} y={-size * 0.08} width={size * 0.44} height={size * 0.12} rx={size * 0.03} fill="#1e293b" stroke="#fde047" strokeWidth={size * 0.018} />
        <polygon points={`${-size * 0.44},${-size * 0.08} 0,${-size * 0.22} ${size * 0.44},${-size * 0.08} 0,${size * 0.05}`} fill="#0f172a" stroke="#facc15" strokeWidth={size * 0.02} strokeLinejoin="round" />
        <line x1={size * 0.34} y1={-size * 0.08} x2={size * 0.38} y2={size * 0.12} stroke="#facc15" strokeWidth={size * 0.025} strokeLinecap="round" />
        <circle cx={size * 0.38} cy={size * 0.14} r={size * 0.032} fill="#fde047" />
      </g>
    );
  }

  return null;
};

const FaceGearLayer: React.FC<{ face: FaceGearId; size: number }> = ({ face, size }) => {
  if (face === 'none') return null;

  if (face === 'blush-stars') {
    return (
      <g>
        <circle cx={-size * 0.27} cy={size * 0.07} r={size * 0.048} fill="#fde047" stroke="#f59e0b" strokeWidth={size * 0.014} />
        <circle cx={size * 0.27} cy={size * 0.07} r={size * 0.048} fill="#fde047" stroke="#f59e0b" strokeWidth={size * 0.014} />
      </g>
    );
  }

  if (face === 'round-glasses') {
    return (
      <g>
        <circle cx={-size * 0.17} cy={-size * 0.06} r={size * 0.125} fill="rgba(255,255,255,0.14)" stroke="#e2e8f0" strokeWidth={size * 0.026} />
        <circle cx={size * 0.17} cy={-size * 0.06} r={size * 0.125} fill="rgba(255,255,255,0.14)" stroke="#e2e8f0" strokeWidth={size * 0.026} />
        <line x1={-size * 0.045} y1={-size * 0.06} x2={size * 0.045} y2={-size * 0.06} stroke="#e2e8f0" strokeWidth={size * 0.025} />
      </g>
    );
  }

  if (face === 'shades') {
    return (
      <g>
        <rect
          x={-size * 0.31}
          y={-size * 0.14}
          width={size * 0.25}
          height={size * 0.15}
          rx={size * 0.04}
          fill="#0f172a"
          stroke="#e2e8f0"
          strokeWidth={size * 0.02}
        />
        <rect
          x={size * 0.06}
          y={-size * 0.14}
          width={size * 0.25}
          height={size * 0.15}
          rx={size * 0.04}
          fill="#0f172a"
          stroke="#e2e8f0"
          strokeWidth={size * 0.02}
        />
        <line
          x1={-size * 0.06}
          y1={-size * 0.08}
          x2={size * 0.06}
          y2={-size * 0.08}
          stroke="#e2e8f0"
          strokeWidth={size * 0.025}
        />
      </g>
    );
  }

  if (face === 'star-glasses') {
    const drawStar = (ox: number, oy: number) => {
      const pts = Array.from({ length: 10 }, (_, idx) => {
        const ang = -Math.PI / 2 + (idx * Math.PI) / 5;
        const r = idx % 2 === 0 ? size * 0.155 : size * 0.075;
        return `${(ox + Math.cos(ang) * r).toFixed(2)},${(oy + Math.sin(ang) * r).toFixed(2)}`;
      }).join(' ');
      return <polygon points={pts} fill="rgba(236,72,153,0.45)" stroke="#f472b6" strokeWidth={size * 0.024} strokeLinejoin="round" />;
    };
    return (
      <g>
        {drawStar(-size * 0.17, -size * 0.06)}
        {drawStar(size * 0.17, -size * 0.06)}
        <line x1={-size * 0.05} y1={-size * 0.06} x2={size * 0.05} y2={-size * 0.06} stroke="#f472b6" strokeWidth={size * 0.025} />
      </g>
    );
  }

  if (face === 'monocle') {
    return (
      <g>
        <circle cx={size * 0.17} cy={-size * 0.06} r={size * 0.135} fill="rgba(254,240,138,0.16)" stroke="#facc15" strokeWidth={size * 0.026} />
        <path
          d={`M ${size * 0.305} ${-size * 0.04} Q ${size * 0.35} ${size * 0.16} ${size * 0.28} ${size * 0.36}`}
          fill="none"
          stroke="#facc15"
          strokeWidth={size * 0.018}
          strokeDasharray={`${size * 0.02} ${size * 0.02}`}
        />
      </g>
    );
  }

  return null;
};

const NeckGearLayer: React.FC<{ neck: NeckGearId; size: number }> = ({ neck, size }) => {
  const half = size / 2;
  if (neck === 'bowtie') {
    return (
      <g transform={`translate(0, ${half - size * 0.02})`}>
        <polygon
          points={`${-size * 0.16},${-size * 0.08} 0,0 ${-size * 0.16},${size * 0.08}`}
          fill="#ef4444"
          stroke="#7f1d1d"
          strokeWidth={size * 0.02}
          strokeLinejoin="round"
        />
        <polygon
          points={`${size * 0.16},${-size * 0.08} 0,0 ${size * 0.16},${size * 0.08}`}
          fill="#ef4444"
          stroke="#7f1d1d"
          strokeWidth={size * 0.02}
          strokeLinejoin="round"
        />
        <circle cx={0} cy={0} r={size * 0.048} fill="#fca5a5" stroke="#7f1d1d" strokeWidth={size * 0.02} />
      </g>
    );
  }

  if (neck === 'scarf') {
    return (
      <g>
        <rect
          x={-half + size * 0.06}
          y={half - size * 0.11}
          width={size - size * 0.12}
          height={size * 0.14}
          rx={size * 0.06}
          fill="#ea580c"
          stroke="#7c2d12"
          strokeWidth={size * 0.022}
        />
        <rect
          x={size * 0.12}
          y={half - size * 0.02}
          width={size * 0.14}
          height={size * 0.18}
          rx={size * 0.04}
          transform={`rotate(-10 ${size * 0.19} ${half + size * 0.07})`}
          fill="#f97316"
          stroke="#7c2d12"
          strokeWidth={size * 0.02}
        />
        <line
          x1={-half * 0.45}
          y1={half - size * 0.04}
          x2={half * 0.45}
          y2={half - size * 0.04}
          stroke="#fed7aa"
          strokeWidth={size * 0.025}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (neck === 'star-badge') {
    const rOuter = size * 0.11;
    const rInner = size * 0.048;
    const pts = Array.from({ length: 10 }, (_, idx) => {
      const ang = -Math.PI / 2 + (idx * Math.PI) / 5;
      const r = idx % 2 === 0 ? rOuter : rInner;
      return `${(Math.cos(ang) * r).toFixed(2)},${(Math.sin(ang) * r).toFixed(2)}`;
    }).join(' ');
    return (
      <g transform={`translate(${size * 0.25}, ${half - size * 0.14})`}>
        <circle cx={0} cy={0} r={size * 0.12} fill="#0284c7" stroke="#bae6fd" strokeWidth={size * 0.02} />
        <polygon points={pts} fill="#fde047" stroke="#a16207" strokeWidth={size * 0.015} />
      </g>
    );
  }

  if (neck === 'flower-pin') {
    return (
      <g transform={`translate(${-size * 0.24}, ${half - size * 0.14})`}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={Math.cos((deg * Math.PI) / 180) * size * 0.065}
            cy={Math.sin((deg * Math.PI) / 180) * size * 0.065}
            r={size * 0.045}
            fill="#facc15"
          />
        ))}
        <circle cx={0} cy={0} r={size * 0.048} fill="#78350f" />
      </g>
    );
  }

  if (neck === 'medal') {
    return (
      <g transform={`translate(0, ${half - size * 0.04})`}>
        <polygon points={`${-size * 0.11},${-size * 0.12} ${size * 0.11},${-size * 0.12} ${size * 0.05},0 ${-size * 0.05},0`} fill="#2563eb" />
        <circle cx={0} cy={size * 0.07} r={size * 0.1} fill="#fbbf24" stroke="#b45309" strokeWidth={size * 0.022} />
        <circle cx={0} cy={size * 0.07} r={size * 0.052} fill="#fef08a" />
      </g>
    );
  }

  if (neck === 'cape') {
    return (
      <g>
        <path
          d={`M ${-half + 4} ${half - size * 0.16} Q ${-half - size * 0.18} ${half + size * 0.16} ${-half - size * 0.02} ${half + size * 0.22} L ${half + size * 0.02} ${half + size * 0.22} Q ${half + size * 0.18} ${half + size * 0.16} ${half - 4} ${half - size * 0.16} Z`}
          fill="#dc2626"
          stroke="#7f1d1d"
          strokeWidth={size * 0.022}
          opacity={0.92}
        />
        <circle cx={-half * 0.48} cy={half - size * 0.14} r={size * 0.04} fill="#fde047" />
        <circle cx={half * 0.48} cy={half - size * 0.14} r={size * 0.04} fill="#fde047" />
      </g>
    );
  }

  if (neck === 'star-wings') {
    return (
      <g>
        <path
          d={`M ${-half + 2} ${-size * 0.06} Q ${-half - size * 0.36} ${-size * 0.26} ${-half - size * 0.28} ${size * 0.14} Q ${-half - size * 0.16} ${size * 0.26} ${-half + 2} ${size * 0.12} Z`}
          fill="#bae6fd"
          stroke="#38bdf8"
          strokeWidth={size * 0.022}
          opacity={0.9}
        />
        <path
          d={`M ${half - 2} ${-size * 0.06} Q ${half + size * 0.36} ${-size * 0.26} ${half + size * 0.28} ${size * 0.14} Q ${half + size * 0.16} ${size * 0.26} ${half - 2} ${size * 0.12} Z`}
          fill="#bae6fd"
          stroke="#38bdf8"
          strokeWidth={size * 0.022}
          opacity={0.9}
        />
      </g>
    );
  }

  return null;
};

const SnackLayer: React.FC<{ snack: SnackGearId; size: number }> = ({ snack, size }) => {
  if (snack === 'none' || size < 44) return null;
  const half = size / 2;
  const tx = half + size * 0.25;
  const ty = half - size * 0.12;

  if (snack === 'boba') {
    return (
      <g transform={`translate(${tx}, ${ty})`}>
        <line x1={size * 0.02} y1={-size * 0.18} x2={size * 0.07} y2={-size * 0.36} stroke="#2dd4bf" strokeWidth={size * 0.04} strokeLinecap="round" />
        <polygon points={`${-size * 0.12},${-size * 0.16} ${size * 0.12},${-size * 0.16} ${size * 0.09},${size * 0.14} ${-size * 0.09},${size * 0.14}`} fill="#fcd34d" stroke="#78350f" strokeWidth={size * 0.022} strokeLinejoin="round" />
        <rect x={-size * 0.135} y={-size * 0.19} width={size * 0.27} height={size * 0.045} rx={size * 0.02} fill="#f8fafc" stroke="#78350f" strokeWidth={size * 0.016} />
        <circle cx={-size * 0.045} cy={size * 0.08} r={size * 0.022} fill="#292524" />
        <circle cx={size * 0.015} cy={size * 0.09} r={size * 0.022} fill="#292524" />
        <circle cx={size * 0.055} cy={size * 0.06} r={size * 0.02} fill="#292524" />
        <circle cx={-size * 0.01} cy={size * 0.03} r={size * 0.02} fill="#292524" />
      </g>
    );
  }

  if (snack === 'donut') {
    return (
      <g transform={`translate(${tx}, ${ty})`}>
        <circle cx={0} cy={0} r={size * 0.165} fill="#fbbf24" stroke="#92400e" strokeWidth={size * 0.02} />
        <circle cx={0} cy={-size * 0.015} r={size * 0.145} fill="#f472b6" />
        <circle cx={0} cy={0} r={size * 0.055} fill="#1e293b" stroke="#92400e" strokeWidth={size * 0.014} />
        <circle cx={-size * 0.08} cy={-size * 0.07} r={size * 0.018} fill="#fef08a" />
        <circle cx={size * 0.08} cy={-size * 0.06} r={size * 0.018} fill="#38bdf8" />
        <circle cx={size * 0.05} cy={size * 0.09} r={size * 0.018} fill="#fef08a" />
      </g>
    );
  }

  if (snack === 'croissant') {
    return (
      <g transform={`translate(${tx}, ${ty}) rotate(-14)`}>
        <ellipse cx={0} cy={0} rx={size * 0.18} ry={size * 0.1} fill="#f59e0b" stroke="#78350f" strokeWidth={size * 0.02} />
        <path d={`M ${-size * 0.09} ${-size * 0.07} Q ${-size * 0.06} 0 ${-size * 0.09} ${size * 0.07}`} fill="none" stroke="#92400e" strokeWidth={size * 0.018} />
        <path d={`M ${size * 0.08} ${-size * 0.07} Q ${size * 0.05} 0 ${size * 0.08} ${size * 0.07}`} fill="none" stroke="#92400e" strokeWidth={size * 0.018} />
        <ellipse cx={0} cy={-size * 0.03} rx={size * 0.07} ry={size * 0.04} fill="#fde68a" opacity={0.65} />
      </g>
    );
  }

  if (snack === 'matcha') {
    return (
      <g transform={`translate(${tx}, ${ty})`}>
        <rect x={-size * 0.12} y={-size * 0.12} width={size * 0.24} height={size * 0.25} rx={size * 0.04} fill="#f8fafc" stroke="#166534" strokeWidth={size * 0.02} />
        <path d={`M ${size * 0.12} ${-size * 0.06} Q ${size * 0.2} ${-size * 0.06} ${size * 0.2} ${size * 0.02} Q ${size * 0.2} ${size * 0.08} ${size * 0.12} ${size * 0.08}`} fill="none" stroke="#166534" strokeWidth={size * 0.022} />
        <ellipse cx={0} cy={-size * 0.1} rx={size * 0.1} ry={size * 0.04} fill="#4ade80" />
        <circle cx={0} cy={size * 0.02} r={size * 0.045} fill="#22c55e" />
      </g>
    );
  }

  if (snack === 'cake') {
    return (
      <g transform={`translate(${tx}, ${ty})`}>
        <polygon points={`${-size * 0.15},${size * 0.12} ${size * 0.16},${size * 0.12} ${size * 0.14},${-size * 0.08} ${-size * 0.14},${-size * 0.01}`} fill="#fde68a" stroke="#92400e" strokeWidth={size * 0.02} strokeLinejoin="round" />
        <rect x={-size * 0.14} y={size * 0.01} width={size * 0.29} height={size * 0.035} fill="#f472b6" />
        <polygon points={`${-size * 0.15},${-size * 0.01} ${size * 0.15},${-size * 0.08} ${size * 0.02},${-size * 0.13}`} fill="#ffffff" stroke="#cbd5e1" strokeWidth={size * 0.015} strokeLinejoin="round" />
        <circle cx={size * 0.02} cy={-size * 0.15} r={size * 0.048} fill="#ef4444" stroke="#7f1d1d" strokeWidth={size * 0.015} />
      </g>
    );
  }

  // icecream
  return (
    <g transform={`translate(${tx}, ${ty})`}>
      <polygon points={`${-size * 0.11},${-size * 0.02} ${size * 0.11},${-size * 0.02} 0,${size * 0.2}`} fill="#f59e0b" stroke="#92400e" strokeWidth={size * 0.02} strokeLinejoin="round" />
      <circle cx={0} cy={-size * 0.06} r={size * 0.105} fill="#f472b6" stroke="#db2777" strokeWidth={size * 0.016} />
      <circle cx={0} cy={-size * 0.15} r={size * 0.085} fill="#38bdf8" stroke="#0284c7" strokeWidth={size * 0.016} />
      <circle cx={size * 0.02} cy={-size * 0.22} r={size * 0.028} fill="#ef4444" />
    </g>
  );
};

/**
 * CubeLingua original mascot: a rounded-square character wearing sleek headphones.
 */
export const HeadphoneCube: React.FC<HeadphoneCubeProps> = ({
  cx,
  cy,
  size = 112,
  rotationDeg = 0,
  happy = false,
  surprised = false,
  scale = 1,
  variant = 'primary',
  loadout,
  idleAnimate = false,
}) => {
  const half = size / 2;
  const radius = size * 0.24;

  const skinPalette =
    variant === 'primary'
      ? SKIN_PALETTE[loadout?.skin ?? 'coral']
      : { fill: '#64748b', stroke: '#94a3b8' };

  const earcupFill =
    variant === 'primary'
      ? HEADPHONE_PALETTE[loadout?.headphone ?? 'mint']
      : '#38bdf8';

  const accessory: AccessoryId =
    variant === 'primary' ? loadout?.accessory ?? 'none' : 'none';
  const face: FaceGearId =
    variant === 'primary' ? loadout?.face ?? 'none' : 'none';
  const neck: NeckGearId =
    variant === 'primary' ? loadout?.neck ?? 'none' : 'none';
  const snack: SnackGearId =
    variant === 'primary' ? loadout?.snack ?? 'none' : 'none';

  const bandStroke = '#0f172a';
  const [moodIdx, setMoodIdx] = useState(0);

  useEffect(() => {
    if (!idleAnimate) return;
    const id = window.setInterval(() => {
      setMoodIdx((m) => (m + 1) % 4);
    }, 2400);
    return () => window.clearInterval(id);
  }, [idleAnimate]);

  const activeMood = idleAnimate ? moodIdx : 0;

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotationDeg}) scale(${scale})`}>
      <g className={idleAnimate ? 'cube-idle-bob' : undefined}>
      {/* Headphone headband arching cleanly above the cube */}
      <path
        d={`M ${-half - 4} ${-2} C ${-half - 10} ${-half - 48}, ${half + 10} ${-half - 48}, ${half + 4} ${-2}`}
        fill="none"
        stroke={bandStroke}
        strokeWidth={size * 0.095}
        strokeLinecap="round"
      />
      <path
        d={`M ${-half - 4} ${-2} C ${-half - 10} ${-half - 48}, ${half + 10} ${-half - 48}, ${half + 4} ${-2}`}
        fill="none"
        stroke={earcupFill}
        strokeWidth={size * 0.036}
        strokeLinecap="round"
        opacity={0.95}
      />

      {/* Rounded square body */}
      <rect
        x={-half}
        y={-half}
        width={size}
        height={size}
        rx={radius}
        fill={skinPalette.fill}
        stroke={skinPalette.stroke}
        strokeWidth={3}
      />
      {/* Subtle top-left glossy highlight */}
      <rect
        x={-half + 10}
        y={-half + 8}
        width={size - 20}
        height={size * 0.22}
        rx={radius * 0.5}
        fill="#ffffff"
        opacity={0.18}
      />

      {/* Left & Right headphone earcups */}
      <rect
        x={-half - size * 0.12}
        y={-size * 0.16}
        width={size * 0.17}
        height={size * 0.34}
        rx={size * 0.08}
        fill={earcupFill}
        stroke={bandStroke}
        strokeWidth={3}
      />
      <rect
        x={half - size * 0.05}
        y={-size * 0.16}
        width={size * 0.17}
        height={size * 0.34}
        rx={size * 0.08}
        fill={earcupFill}
        stroke={bandStroke}
        strokeWidth={3}
      />

      {/* Rosy cheeks */}
      <ellipse cx={-size * 0.24} cy={size * 0.1} rx={size * 0.075} ry={size * 0.045} fill="#fda4af" opacity={0.55} />
      <ellipse cx={size * 0.24} cy={size * 0.1} rx={size * 0.075} ry={size * 0.045} fill="#fda4af" opacity={0.55} />

      {/* Facial expression */}
      {surprised ? (
        <>
          <circle cx={-size * 0.16} cy={-size * 0.06} r={size * 0.095} fill="#ffffff" />
          <circle cx={-size * 0.16} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.095} fill="#ffffff" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <ellipse cx={0} cy={size * 0.16} rx={size * 0.06} ry={size * 0.085} fill="#0f172a" />
        </>
      ) : idleAnimate && activeMood === 1 ? (
        <>
          {/* Blink / bright curious eyes */}
          <circle cx={-size * 0.16} cy={-size * 0.06} r={size * 0.092} fill="#ffffff" />
          <circle cx={-size * 0.135} cy={-size * 0.06} r={size * 0.046} fill="#0f172a" />
          <circle cx={-size * 0.12} cy={-size * 0.08} r={size * 0.018} fill="#ffffff" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.092} fill="#ffffff" />
          <circle cx={size * 0.185} cy={-size * 0.06} r={size * 0.046} fill="#0f172a" />
          <circle cx={size * 0.2} cy={-size * 0.08} r={size * 0.018} fill="#ffffff" />
          <path
            d={`M ${-size * 0.09} ${size * 0.12} Q 0 ${size * 0.22} ${size * 0.09} ${size * 0.12}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth={size * 0.048}
            strokeLinecap="round"
          />
        </>
      ) : idleAnimate && activeMood === 2 ? (
        <>
          {/* Playful wink */}
          <path
            d={`M ${-size * 0.23} ${-size * 0.06} Q ${-size * 0.15} ${-size * 0.18} ${-size * 0.07} ${-size * 0.06}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth={size * 0.052}
            strokeLinecap="round"
          />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.092} fill="#ffffff" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <path
            d={`M ${-size * 0.1} ${size * 0.1} Q 0 ${size * 0.24} ${size * 0.1} ${size * 0.1} Z`}
            fill="#0f172a"
          />
        </>
      ) : idleAnimate && activeMood === 3 ? (
        <>
          {/* Starry excited eyes */}
          <polygon
            points={`${-size * 0.15},${-size * 0.15} ${-size * 0.12},${-size * 0.08} ${-size * 0.05},${-size * 0.06} ${-size * 0.12},${-size * 0.04} ${-size * 0.15},${size * 0.03} ${-size * 0.18},${-size * 0.04} ${-size * 0.25},${-size * 0.06} ${-size * 0.18},${-size * 0.08}`}
            fill="#fde047"
            stroke="#0f172a"
            strokeWidth={size * 0.018}
          />
          <polygon
            points={`${size * 0.15},${-size * 0.15} ${size * 0.18},${-size * 0.08} ${size * 0.25},${-size * 0.06} ${size * 0.18},${-size * 0.04} ${size * 0.15},${size * 0.03} ${size * 0.12},${-size * 0.04} ${size * 0.05},${-size * 0.06} ${size * 0.12},${-size * 0.08}`}
            fill="#fde047"
            stroke="#0f172a"
            strokeWidth={size * 0.018}
          />
          <path
            d={`M ${-size * 0.11} ${size * 0.1} Q 0 ${size * 0.26} ${size * 0.11} ${size * 0.1} Z`}
            fill="#0f172a"
          />
        </>
      ) : happy ? (
        <>
          <path
            d={`M ${-size * 0.23} ${-size * 0.06} Q ${-size * 0.15} ${-size * 0.18} ${-size * 0.07} ${-size * 0.06}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth={size * 0.052}
            strokeLinecap="round"
          />
          <path
            d={`M ${size * 0.07} ${-size * 0.06} Q ${size * 0.15} ${-size * 0.18} ${size * 0.23} ${-size * 0.06}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth={size * 0.052}
            strokeLinecap="round"
          />
          <path
            d={`M ${-size * 0.1} ${size * 0.1} Q 0 ${size * 0.24} ${size * 0.1} ${size * 0.1} Z`}
            fill="#0f172a"
          />
        </>
      ) : (
        <>
          <circle cx={-size * 0.16} cy={-size * 0.06} r={size * 0.092} fill="#ffffff" />
          <circle cx={-size * 0.135} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.092} fill="#ffffff" />
          <circle cx={size * 0.185} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <path
            d={`M ${-size * 0.085} ${size * 0.13} Q 0 ${size * 0.22} ${size * 0.085} ${size * 0.13}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth={size * 0.045}
            strokeLinecap="round"
          />
        </>
      )}

      {/* Optional equipped accessories (headwear + face/glasses + neck/chest + sidekick snack!) */}
      <NeckGearLayer neck={neck} size={size} />
      <FaceGearLayer face={face} size={size} />
      <AccessoryLayer accessory={accessory} size={size} />
      <SnackLayer snack={snack} size={size} />
      </g>
    </g>
  );
};
