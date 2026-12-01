import React from 'react';

export interface HeadphoneCubeProps {
  cx: number;
  cy: number;
  size?: number;
  rotationDeg?: number;
  happy?: boolean;
  surprised?: boolean;
  scale?: number;
  variant?: 'primary' | 'secondary';
}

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
}) => {
  const half = size / 2;
  const radius = size * 0.24;

  const bodyFill = variant === 'primary' ? '#ff6b4a' : '#64748b';
  const bodyStroke = variant === 'primary' ? '#fb923c' : '#94a3b8';
  const earcupFill = variant === 'primary' ? '#2dd4bf' : '#38bdf8';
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
        fill={bodyFill}
        stroke={bodyStroke}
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
    </g>
  );
};
