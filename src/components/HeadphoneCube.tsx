import React from 'react';
import {
  AccessoryId,
  CubeLoadout,
  CubeSkinId,
  HeadphoneColorId,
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

      {/* Optional equipped accessory */}
      <AccessoryLayer accessory={accessory} size={size} />
    </g>
  );
};
