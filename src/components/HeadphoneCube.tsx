import React from 'react';
import {
  AccessoryId,
  CubeLoadout,
  CubeSkinId,
  HeadphoneColorId,
  NeckGearId,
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
}

const SKIN_PALETTE: Record<CubeSkinId, { fill: string; stroke: string }> = {
  coral: { fill: '#ff6b4a', stroke: '#fb923c' },
  sky: { fill: '#38bdf8', stroke: '#7dd3fc' },
  mint: { fill: '#34d399', stroke: '#6ee7b7' },
  grape: { fill: '#a78bfa', stroke: '#c4b5fd' },
  gold: { fill: '#fbbf24', stroke: '#fde047' },
};

const HEADPHONE_PALETTE: Record<HeadphoneColorId, string> = {
  mint: '#2dd4bf',
  sakura: '#fb7185',
  amber: '#fbbf24',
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

  if (accessory === 'shades') {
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

  return null;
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
  const neck: NeckGearId =
    variant === 'primary' ? loadout?.neck ?? 'none' : 'none';

  const bandStroke = '#0f172a';

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotationDeg}) scale(${scale})`}>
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
      {happy ? (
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
      ) : surprised ? (
        <>
          <circle cx={-size * 0.16} cy={-size * 0.06} r={size * 0.095} fill="#ffffff" />
          <circle cx={-size * 0.16} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.095} fill="#ffffff" />
          <circle cx={size * 0.16} cy={-size * 0.06} r={size * 0.045} fill="#0f172a" />
          <ellipse cx={0} cy={size * 0.16} rx={size * 0.06} ry={size * 0.085} fill="#0f172a" />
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

      {/* Optional equipped accessories (head/face + neck/chest can stack) */}
      <NeckGearLayer neck={neck} size={size} />
      <AccessoryLayer accessory={accessory} size={size} />
    </g>
  );
};
