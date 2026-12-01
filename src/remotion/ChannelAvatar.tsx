import React from 'react';
import { AbsoluteFill } from 'remotion';
import { HeadphoneCube } from '../components/HeadphoneCube';

/**
 * 1024x1024 Channel Profile Avatar for CubeLingua (方塊英語研究所).
 * Designed to stay crisp and centered inside circular social-media avatar crops.
 */
export const ChannelAvatar: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #1e3a8a 0%, #0f172a 65%, #070b14 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg viewBox="0 0 1024 1024" className="w-full h-full">
        {/* Subtle circular grid & glowing studio ring */}
        <circle
          cx={512}
          cy={512}
          r={430}
          fill="none"
          stroke="#2dd4bf"
          strokeWidth={10}
          opacity={0.22}
        />
        <circle
          cx={512}
          cy={512}
          r={365}
          fill="none"
          stroke="#fbbf24"
          strokeWidth={6}
          strokeDasharray="18 22"
          opacity={0.25}
        />

        {/* Soundwave arcs on left & right */}
        <path
          d="M 190 430 A 130 130 0 0 0 190 610"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth={18}
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M 135 385 A 190 190 0 0 0 135 655"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.35}
        />
        <path
          d="M 834 430 A 130 130 0 0 1 834 610"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth={18}
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M 889 385 A 190 190 0 0 1 889 655"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.35}
        />

        {/* Hero Mascot: BeatCube */}
        <HeadphoneCube cx={512} cy={535} size={410} happy />
      </svg>
    </AbsoluteFill>
  );
};
