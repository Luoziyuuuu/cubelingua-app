import React, { useState } from 'react';
import { VocabCategoryId, VocabEntry } from '../data/vocabBank';
import vocabPictures from '../data/vocabPictures.json';

interface BadgeStyle {
  bg: string;
  border: string;
  accent: string;
}

const CATEGORY_STYLE: Record<VocabCategoryId, BadgeStyle> = {
  roots: {
    bg: 'radial-gradient(circle at 30% 25%, rgba(45, 212, 191, 0.24), rgba(15, 23, 42, 0.9))',
    border: 'rgba(45, 212, 191, 0.45)',
    accent: '#2dd4bf',
  },
  daily: {
    bg: 'radial-gradient(circle at 30% 25%, rgba(251, 191, 36, 0.24), rgba(15, 23, 42, 0.9))',
    border: 'rgba(251, 191, 36, 0.45)',
    accent: '#fbbf24',
  },
  business: {
    bg: 'radial-gradient(circle at 30% 25%, rgba(56, 189, 248, 0.24), rgba(15, 23, 42, 0.9))',
    border: 'rgba(56, 189, 248, 0.45)',
    accent: '#38bdf8',
  },
  travel: {
    bg: 'radial-gradient(circle at 30% 25%, rgba(251, 113, 133, 0.24), rgba(15, 23, 42, 0.9))',
    border: 'rgba(251, 113, 133, 0.45)',
    accent: '#fb7185',
  },
  tech: {
    bg: 'radial-gradient(circle at 30% 25%, rgba(167, 139, 250, 0.24), rgba(15, 23, 42, 0.9))',
    border: 'rgba(167, 139, 250, 0.45)',
    accent: '#a78bfa',
  },
};

const PICTURE_MAP = vocabPictures as Record<string, string>;

export const VocabVectorBadge: React.FC<{
  entry: Pick<VocabEntry, 'word' | 'category'>;
  size?: number;
}> = ({ entry, size = 50 }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const palette = CATEGORY_STYLE[entry.category] ?? CATEGORY_STYLE.daily;
  const hex = PICTURE_MAP[entry.word.trim().toLowerCase()] ?? '1f4a1';
  const imgSize = Math.round(size * 0.68);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: palette.bg,
        border: `1.5px solid ${palette.border}`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      }}
      aria-hidden="true"
    >
      {!imgFailed ? (
        <img
          src={`/emoji/${hex}.svg`}
          alt=""
          width={imgSize}
          height={imgSize}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          style={{ display: 'block', objectFit: 'contain' }}
        />
      ) : (
        <svg width={imgSize} height={imgSize} viewBox="0 0 24 24">
          <rect x="4" y="4" width="16" height="16" rx="4" fill={palette.accent} opacity="0.85" />
        </svg>
      )}
    </div>
  );
};
