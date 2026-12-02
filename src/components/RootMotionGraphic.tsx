import React from 'react';
import { interpolate, spring } from 'remotion';
import { RootAnimationKind } from '../data/types';
import { CubeLoadout } from '../app/gameState';
import { HeadphoneCube } from './HeadphoneCube';

interface RootMotionGraphicProps {
  animation: RootAnimationKind;
  frame: number;
  fps: number;
  durationInFrames: number;
  loadout?: CubeLoadout;
}

const ACCENT_MINT = '#2dd4bf';
const ACCENT_AMBER = '#fbbf24';
const TRACK_COLOR = '#475569';

const StudioTrack: React.FC<{ x1?: number; x2?: number; y?: number }> = ({
  x1 = 40,
  x2 = 760,
  y = 415,
}) => (
  <g>
    <line
      x1={x1}
      y1={y}
      x2={x2}
      y2={y}
      stroke={TRACK_COLOR}
      strokeWidth={7}
      strokeLinecap="round"
    />
    {/* Subtle tick marks for an original studio stage feel */}
    {[120, 260, 400, 540, 680].map(
      (tx) =>
        tx >= x1 &&
        tx <= x2 && (
          <line
            key={tx}
            x1={tx}
            y1={y - 6}
            x2={tx}
            y2={y + 6}
            stroke="#64748b"
            strokeWidth={3}
            strokeLinecap="round"
          />
        )
    )}
  </g>
);

const MintStepMark: React.FC<{ x: number; y: number; opacity: number }> = ({
  x,
  y,
  opacity,
}) => (
  <g transform={`translate(${x}, ${y})`} opacity={opacity}>
    <rect x={-14} y={-6} width={28} height={12} rx={6} fill={ACCENT_MINT} />
  </g>
);

export const RootMotionGraphic: React.FC<RootMotionGraphicProps> = ({
  animation,
  frame,
  fps,
  durationInFrames,
  loadout,
}) => {
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  if (animation === 'root-spin') {
    const spin = interpolate(frame, [0, durationInFrames], [0, -360], {
      extrapolateRight: 'clamp',
    });
    const pulse = 0.94 + 0.06 * Math.sin((frame / fps) * Math.PI * 2);

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        <g transform={`translate(400, 225) rotate(${spin})`}>
          <path
            d="M 10 -150 A 150 150 0 1 1 -118 -92"
            fill="none"
            stroke={ACCENT_MINT}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <polygon points="-150,-122 -90,-130 -116,-68" fill={ACCENT_MINT} />
        </g>
        <HeadphoneCube cx={400} cy={225} size={118} happy scale={entrance * pulse} loadout={loadout} />
      </svg>
    );
  }

  if (animation === 'invert-flip') {
    const flipAngle = interpolate(frame, [15, Math.min(70, durationInFrames - 15)], [0, 180], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const arcDraw = interpolate(frame, [10, 60], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        <g opacity={arcDraw}>
          <path
            d="M 245 270 A 165 165 0 0 1 555 265"
            fill="none"
            stroke={ACCENT_AMBER}
            strokeWidth={22}
            strokeDasharray={600}
            strokeDashoffset={600 * (1 - arcDraw)}
            strokeLinecap="round"
          />
          <polygon points="582,250 520,254 552,308" fill={ACCENT_AMBER} />
        </g>
        <HeadphoneCube
          cx={400}
          cy={346}
          size={116}
          rotationDeg={flipAngle}
          surprised={flipAngle > 90}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'divert-branch') {
    const moveX = interpolate(frame, [0, 55], [140, 340], {
      extrapolateRight: 'clamp',
    });
    const curveT = interpolate(frame, [45, durationInFrames - 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const buddyX = moveX + curveT * 145;
    const buddyY = 346 - Math.sin(curveT * Math.PI * 0.7) * 120;
    const buddyRot = curveT * 38;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack x1={40} x2={520} />
        <path
          d="M 390 400 A 110 110 0 1 1 565 340"
          fill="none"
          stroke={ACCENT_MINT}
          strokeWidth={22}
          strokeDasharray={520}
          strokeDashoffset={520 * (1 - curveT)}
          strokeLinecap="round"
        />
        {curveT > 0.2 && (
          <polygon
            points="585,365 535,342 574,312"
            fill={ACCENT_MINT}
            opacity={interpolate(curveT, [0.2, 0.45], [0, 1], { extrapolateRight: 'clamp' })}
          />
        )}
        <HeadphoneCube
          cx={buddyX}
          cy={buddyY}
          size={114}
          rotationDeg={buddyRot}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'revert-back') {
    const goRight = interpolate(frame, [0, 45], [210, 540], {
      extrapolateRight: 'clamp',
    });
    const returnPhase = interpolate(frame, [50, durationInFrames - 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const cx = returnPhase > 0 ? interpolate(returnPhase, [0, 1], [540, 220]) : goRight;
    const cy = returnPhase > 0 ? 346 - Math.sin(returnPhase * Math.PI) * 110 : 346;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        <rect
          x={172}
          y={296}
          width={96}
          height={96}
          rx={22}
          fill="none"
          stroke="#64748b"
          strokeWidth={5}
          strokeDasharray="10 8"
        />
        <path
          d="M 540 265 Q 380 125 225 265"
          fill="none"
          stroke={ACCENT_AMBER}
          strokeWidth={20}
          strokeDasharray={480}
          strokeDashoffset={480 * (1 - returnPhase)}
          strokeLinecap="round"
        />
        {returnPhase > 0.25 && (
          <polygon points="205,283 220,235 255,269" fill={ACCENT_AMBER} />
        )}
        <HeadphoneCube
          cx={cx}
          cy={cy}
          size={112}
          rotationDeg={-returnPhase * 360}
          happy={returnPhase > 0.85}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'ex-out') {
    const exitProgress = interpolate(frame, [15, Math.min(95, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const buddyX = interpolate(exitProgress, [0, 1], [235, 590]);
    const bounce = Math.sin(exitProgress * Math.PI) * 35;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        <path
          d="M 340 215 L 145 215 L 145 412 L 340 412"
          fill="#1e293b"
          fillOpacity={0.85}
          stroke="#94a3b8"
          strokeWidth={10}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <line
          x1={290}
          y1={155}
          x2={interpolate(exitProgress, [0, 1], [310, 580])}
          y2={155}
          stroke={ACCENT_MINT}
          strokeWidth={20}
          strokeLinecap="round"
        />
        {exitProgress > 0.15 && (
          <polygon
            points={`${interpolate(exitProgress, [0, 1], [335, 615])},155 ${interpolate(exitProgress, [0, 1], [295, 560])},125 ${interpolate(exitProgress, [0, 1], [295, 560])},185`}
            fill={ACCENT_MINT}
          />
        )}
        <HeadphoneCube
          cx={buddyX}
          cy={346 - bounce}
          size={112}
          happy={exitProgress > 0.75}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'sub-under') {
    const diveProgress = interpolate(frame, [15, Math.min(95, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const buddyX = interpolate(diveProgress, [0, 1], [210, 560]);
    const buddyY = interpolate(diveProgress, [0, 0.45, 1], [165, 325, 325]);

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <rect x={40} y={240} width={720} height={190} rx={18} fill="#0ea5e9" fillOpacity={0.14} />
        <line x1={40} y1={240} x2={760} y2={240} stroke="#94a3b8" strokeWidth={7} strokeLinecap="round" />
        <path
          d="M 210 130 Q 260 330 520 325"
          fill="none"
          stroke={ACCENT_MINT}
          strokeWidth={20}
          strokeDasharray={520}
          strokeDashoffset={520 * (1 - diveProgress)}
          strokeLinecap="round"
        />
        {diveProgress > 0.4 && (
          <polygon points="555,325 505,298 505,352" fill={ACCENT_MINT} />
        )}
        <HeadphoneCube
          cx={buddyX}
          cy={buddyY}
          size={108}
          surprised={diveProgress > 0.2 && diveProgress < 0.7}
          happy={diveProgress >= 0.7}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'trans-across') {
    const crossProgress = interpolate(frame, [15, Math.min(100, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const buddyX = interpolate(crossProgress, [0, 1], [175, 625]);
    const buddyY = 305 - Math.sin(crossProgress * Math.PI) * 165;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <rect x={60} y={365} width={230} height={54} rx={14} fill="#334155" stroke="#64748b" strokeWidth={3} />
        <rect x={510} y={365} width={230} height={54} rx={14} fill="#334155" stroke="#64748b" strokeWidth={3} />
        <path
          d="M 185 255 Q 400 35 615 255"
          fill="none"
          stroke={ACCENT_AMBER}
          strokeWidth={20}
          strokeDasharray={620}
          strokeDashoffset={620 * (1 - crossProgress)}
          strokeLinecap="round"
        />
        {crossProgress > 0.3 && (
          <polygon points="635,278 582,260 620,225" fill={ACCENT_AMBER} />
        )}
        <HeadphoneCube
          cx={buddyX}
          cy={buddyY}
          size={108}
          rotationDeg={crossProgress * 360}
          happy={crossProgress > 0.85}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'spect-look') {
    const scanT = interpolate(frame, [10, Math.min(110, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const lensX = 360 + Math.sin(scanT * Math.PI * 1.5) * 150;
    const lensY = 230 + Math.cos(scanT * Math.PI * 2) * 35;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Target object being inspected */}
        <rect x={470} y={280} width={140} height={110} rx={20} fill="#334155" stroke="#64748b" strokeWidth={4} />
        <circle cx={540} cy={335} r={22} fill={ACCENT_AMBER} opacity={0.85} />
        {/* Looking beam */}
        <polygon
          points={`260,315 ${lensX - 20},${lensY - 50} ${lensX + 30},${lensY + 50}`}
          fill={ACCENT_MINT}
          opacity={0.14}
        />
        {/* Magnifying glass */}
        <g transform={`translate(${lensX}, ${lensY})`}>
          <circle cx={0} cy={0} r={66} fill="#0ea5e9" fillOpacity={0.16} stroke={ACCENT_MINT} strokeWidth={12} />
          <line x1={46} y1={46} x2={92} y2={92} stroke={ACCENT_MINT} strokeWidth={16} strokeLinecap="round" />
        </g>
        <HeadphoneCube cx={215} cy={340} size={114} happy={scanT > 0.7} scale={entrance} loadout={loadout} />
      </svg>
    );
  }

  if (animation === 'tract-pull') {
    const pullT = interpolate(frame, [15, Math.min(100, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const boxX = interpolate(pullT, [0, 1], [590, 365]);

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Pulling beam / rope */}
        <line x1={270} y1={345} x2={boxX} y2={345} stroke={ACCENT_AMBER} strokeWidth={10} strokeDasharray="14 10" />
        <polygon
          points={`${boxX - 28},345 ${boxX + 12},320 ${boxX + 12},370`}
          fill={ACCENT_AMBER}
        />
        {/* Pulled block */}
        <rect x={boxX} y={295} width={115} height={110} rx={18} fill="#334155" stroke={ACCENT_MINT} strokeWidth={6} />
        <HeadphoneCube cx={210} cy={342} size={112} happy={pullT > 0.8} scale={entrance} loadout={loadout} />
      </svg>
    );
  }

  if (animation === 'press-squeeze') {
    const t = interpolate(frame, [10, Math.min(95, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const pressDepth = Math.sin(t * Math.PI);
    const buddyY = 215 + pressDepth * 105;
    const padHeight = 68 - pressDepth * 30;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Downward press arrow */}
        <line x1={400} y1={65} x2={400} y2={135 + pressDepth * 40} stroke={ACCENT_AMBER} strokeWidth={16} strokeLinecap="round" />
        <polygon points={`400,${162 + pressDepth * 40} 372,${124 + pressDepth * 40} 428,${124 + pressDepth * 40}`} fill={ACCENT_AMBER} />
        {/* Springy cushion pad */}
        <rect
          x={280}
          y={412 - padHeight}
          width={240}
          height={padHeight}
          rx={18}
          fill={ACCENT_MINT}
          fillOpacity={0.35}
          stroke={ACCENT_MINT}
          strokeWidth={6}
        />
        <HeadphoneCube
          cx={400}
          cy={buddyY}
          size={114}
          surprised={pressDepth > 0.65}
          happy={t > 0.88}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'struct-stack') {
    const b1 = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 120 } });
    const b2 = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 120 } });
    const b3 = spring({ frame: frame - 44, fps, config: { damping: 14, stiffness: 120 } });

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Stacked building blocks */}
        <rect
          x={435}
          y={interpolate(b1, [0, 1], [100, 342])}
          width={190}
          height={68}
          rx={14}
          fill="#334155"
          stroke={ACCENT_MINT}
          strokeWidth={5}
          opacity={b1}
        />
        <rect
          x={455}
          y={interpolate(b2, [0, 1], [60, 266])}
          width={150}
          height={68}
          rx={14}
          fill="#1e293b"
          stroke={ACCENT_AMBER}
          strokeWidth={5}
          opacity={b2}
        />
        <rect
          x={480}
          y={interpolate(b3, [0, 1], [20, 190])}
          width={100}
          height={68}
          rx={14}
          fill={ACCENT_MINT}
          fillOpacity={0.35}
          stroke={ACCENT_MINT}
          strokeWidth={5}
          opacity={b3}
        />
        <HeadphoneCube cx={230} cy={342} size={114} happy={b3 > 0.8} scale={entrance} loadout={loadout} />
      </svg>
    );
  }

  if (animation === 'rupt-break') {
    const breakT = interpolate(frame, [20, Math.min(85, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const gap = breakT * 65;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Left & Right broken bar pieces */}
        <g transform={`translate(${-gap}, 0) rotate(${-breakT * 14}, 320, 360)`}>
          <rect x={165} y={330} width={225} height={52} rx={12} fill="#334155" stroke="#94a3b8" strokeWidth={5} />
        </g>
        <g transform={`translate(${gap}, 0) rotate(${breakT * 14}, 480, 360)`}>
          <rect x={410} y={330} width={225} height={52} rx={12} fill="#334155" stroke="#94a3b8" strokeWidth={5} />
        </g>
        {/* Lightning crack */}
        {breakT > 0.1 && (
          <polyline
            points="400,200 375,260 420,268 388,335"
            fill="none"
            stroke={ACCENT_AMBER}
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={breakT}
          />
        )}
        <HeadphoneCube
          cx={400}
          cy={190 - breakT * 45}
          size={112}
          surprised={breakT > 0.2}
          scale={entrance}
          loadout={loadout}
        />
      </svg>
    );
  }

  if (animation === 'mit-send') {
    const sendT = interpolate(frame, [12, Math.min(95, durationInFrames - 15)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const pkgX = interpolate(sendT, [0, 1], [275, 610]);
    const pkgY = 300 - Math.sin(sendT * Math.PI) * 95;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Target receiver zone */}
        <rect x={580} y={295} width={115} height={110} rx={18} fill="none" stroke="#64748b" strokeWidth={5} strokeDasharray="10 8" />
        {/* Flight trail */}
        <path
          d="M 275 300 Q 442 150 610 300"
          fill="none"
          stroke={ACCENT_MINT}
          strokeWidth={10}
          strokeDasharray="14 10"
          opacity={0.7}
        />
        {/* Flying parcel block */}
        <rect
          x={pkgX - 28}
          y={pkgY - 28}
          width={56}
          height={56}
          rx={14}
          fill={ACCENT_AMBER}
          stroke="#0f172a"
          strokeWidth={4}
          transform={`rotate(${sendT * 180} ${pkgX} ${pkgY})`}
        />
        <HeadphoneCube cx={195} cy={342} size={112} happy={sendT > 0.6} scale={entrance} loadout={loadout} />
      </svg>
    );
  }

  if (animation === 'dict-speak') {
    const waveT = (frame % 60) / 60;
    const w1 = interpolate(waveT, [0, 1], [0.4, 1.3]);
    const o1 = interpolate(waveT, [0, 0.2, 1], [0, 0.9, 0]);
    const waveT2 = ((frame + 30) % 60) / 60;
    const w2 = interpolate(waveT2, [0, 1], [0.4, 1.3]);
    const o2 = interpolate(waveT2, [0, 0.2, 1], [0, 0.9, 0]);

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        <StudioTrack />
        {/* Radiating speech waves */}
        <g transform={`translate(350, 290) scale(${w1})`} opacity={o1}>
          <path d="M 40 -70 A 90 90 0 0 1 40 70" fill="none" stroke={ACCENT_MINT} strokeWidth={14} strokeLinecap="round" />
          <path d="M 85 -105 A 135 135 0 0 1 85 105" fill="none" stroke={ACCENT_AMBER} strokeWidth={12} strokeLinecap="round" />
        </g>
        <g transform={`translate(350, 290) scale(${w2})`} opacity={o2}>
          <path d="M 40 -70 A 90 90 0 0 1 40 70" fill="none" stroke={ACCENT_MINT} strokeWidth={14} strokeLinecap="round" />
        </g>
        <HeadphoneCube cx={240} cy={336} size={116} happy scale={entrance} loadout={loadout} />
      </svg>
    );
  }

  if (animation === 'pend-hang') {
    const swingDeg = Math.sin((frame / fps) * Math.PI * 1.4) * 26;

    return (
      <svg viewBox="0 0 800 460" className="w-full h-full">
        {/* Top anchor beam */}
        <line x1={220} y1={48} x2={580} y2={48} stroke="#64748b" strokeWidth={12} strokeLinecap="round" />
        <circle cx={400} cy={48} r={14} fill={ACCENT_AMBER} />
        <g transform={`rotate(${swingDeg} 400 48)`}>
          <line x1={400} y1={48} x2={400} y2={265} stroke={ACCENT_MINT} strokeWidth={8} strokeLinecap="round" />
          <HeadphoneCube cx={400} cy={310} size={112} happy scale={entrance} loadout={loadout} />
        </g>
      </svg>
    );
  }

  // precede-walk: primary coral headphone cube steps ahead of secondary slate headphone cube
  const grayX = interpolate(frame, [10, 95], [140, 305], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const primaryX = interpolate(frame, [10, 105], [190, 465], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bounceGray = Math.abs(Math.sin((frame / fps) * Math.PI * 2.2)) * 12;
  const bouncePrimary = Math.abs(Math.sin((frame / fps) * Math.PI * 2.6 + 1)) * 14;

  const steps = [80, 145, 210, 275, 340, 405];

  return (
    <svg viewBox="0 0 800 460" className="w-full h-full">
      <StudioTrack />
      {/* Target goal block */}
      <rect x={580} y={304} width={145} height={106} rx={20} fill="#334155" stroke="#64748b" strokeWidth={4} />
      {steps.map((sx, idx) => {
        const visible = interpolate(primaryX, [sx - 20, sx + 25], [0, 0.9], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <MintStepMark
            key={sx}
            x={sx}
            y={394 + (idx % 2 === 0 ? -5 : 5)}
            opacity={visible}
          />
        );
      })}
      <HeadphoneCube cx={grayX} cy={340 - bounceGray} size={106} variant="secondary" />
      <HeadphoneCube cx={primaryX} cy={344 - bouncePrimary} size={110} happy={primaryX > 410} loadout={loadout} />
    </svg>
  );
};
