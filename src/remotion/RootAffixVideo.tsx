import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { RootAffixCard, RootAffixLesson } from '../data/types';
import { RootMotionGraphic } from '../components/RootMotionGraphic';
import { HeadphoneCube } from '../components/HeadphoneCube';

export type RootAffixVideoProps = {
  lesson: RootAffixLesson;
};

const CardSlide: React.FC<{
  card: RootAffixCard;
  lessonTitle: string;
  index: number;
  total: number;
}> = ({ card, lessonTitle, index, total }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const textFade = spring({
    frame: frame - 5,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const exampleOpacity = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const highlightSentence = (sentence: string, token?: string) => {
    if (!token) return sentence;
    const splitRegex = new RegExp(`(${token}\\w*)`, 'gi');
    const matchRegex = new RegExp(`^${token}\\w*$`, 'i');
    const parts = sentence.split(splitRegex);
    return parts.map((chunk, i) =>
      matchRegex.test(chunk) ? (
        <span key={i} style={{ color: '#fbbf24', fontWeight: 800 }}>
          {chunk}
        </span>
      ) : (
        <React.Fragment key={i}>{chunk}</React.Fragment>
      )
    );
  };

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 22%, #172554 0%, #0b1120 62%, #070b14 100%)',
        fontFamily:
          '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '50px 54px 64px',
      }}
    >
      {/* Subtle Studio Dot-Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.14) 2px, transparent 2px)',
          backgroundSize: '36px 36px',
          pointerEvents: 'none',
        }}
      />

      {/* Voiceover + Animation SFX */}
      <Sequence from={0} layout="none">
        <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={14} layout="none">
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.22} />
      </Sequence>
      <Sequence from={8} layout="none">
        <Audio src={staticFile(`audio/root-${card.id}-word.mp3`)} />
      </Sequence>
      <Sequence from={36} layout="none">
        <Audio src={staticFile(`audio/root-${card.id}-example.mp3`)} />
      </Sequence>

      {/* Top Brand Header + Progress Bar */}
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width={52} height={52} viewBox="-80 -80 160 160">
              <HeadphoneCube cx={0} cy={6} size={96} happy />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: '#2dd4bf', letterSpacing: 0.5 }}>
                CubeLingua
              </span>
              <span style={{ fontSize: 22, color: '#94a3b8', fontWeight: 600 }}>
                {lessonTitle}
              </span>
            </div>
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(30, 41, 59, 0.9)',
              border: '2px solid #334155',
              color: '#cbd5e1',
            }}
          >
            {index + 1} / {total}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 8,
                borderRadius: 999,
                backgroundColor: i <= index ? '#2dd4bf' : 'rgba(51, 65, 85, 0.75)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Middle Studio Animation Stage */}
      <div
        style={{
          position: 'relative',
          height: 530,
          borderRadius: 36,
          backgroundColor: 'rgba(15, 23, 42, 0.78)',
          border: '2px solid rgba(51, 65, 85, 0.9)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        <RootMotionGraphic
          animation={card.animation}
          frame={frame}
          fps={fps}
          durationInFrames={durationInFrames}
        />
      </div>

      {/* Bottom Typography & Morpheme Puzzle Card */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 18,
          opacity: textFade,
          transform: `translateY(${interpolate(textFade, [0, 1], [24, 0])}px)`,
        }}
      >
        {/* Word with Mint-Teal highlight */}
        <div style={{ fontSize: 128, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>
          {card.parts.map((p, idx) => (
            <span
              key={idx}
              style={{ color: p.highlight ? '#2dd4bf' : '#f8fafc' }}
            >
              {p.text}
            </span>
          ))}
        </div>

        {/* Part of speech pill + IPA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              padding: '4px 16px',
              borderRadius: 999,
              backgroundColor: 'rgba(251, 191, 36, 0.16)',
              border: '1.5px solid rgba(251, 191, 36, 0.45)',
              color: '#fbbf24',
            }}
          >
            {card.partOfSpeech}
          </span>
          <span style={{ fontSize: 34, color: '#94a3b8', fontWeight: 500 }}>
            {card.ipa}
          </span>
        </div>

        {/* Main Chinese Meaning */}
        <div style={{ fontSize: 70, fontWeight: 800, color: '#ffffff', marginTop: 2 }}>
          {card.meaningZh}
        </div>

        {/* Interlocking Morpheme Pill Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
            marginTop: 6,
          }}
        >
          {card.parts.map((p, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <span style={{ color: '#64748b', fontSize: 34, fontWeight: 800 }}>+</span>
              )}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 22px',
                  borderRadius: 16,
                  backgroundColor: p.highlight
                    ? 'rgba(45, 212, 191, 0.14)'
                    : 'rgba(30, 41, 59, 0.9)',
                  border: p.highlight
                    ? '2px solid rgba(45, 212, 191, 0.55)'
                    : '2px solid #334155',
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: p.highlight ? '#2dd4bf' : '#f8fafc', fontWeight: 800 }}>
                  {p.text}
                </span>
                <span style={{ color: '#cbd5e1' }}>{p.meaning}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Other Meanings */}
        {card.otherMeanings && card.otherMeanings.length > 0 && (
          <div style={{ fontSize: 27, color: '#94a3b8', marginTop: 4 }}>
            <span style={{ letterSpacing: 1.5, fontSize: 22, marginRight: 12, color: '#64748b' }}>
              OTHER MEANINGS
            </span>
            <span style={{ color: '#cbd5e1', fontWeight: 600 }}>
              {card.otherMeanings.join(' · ')}
            </span>
          </div>
        )}

        {/* Example Sentence Card */}
        <div
          style={{
            marginTop: 18,
            padding: '26px 32px',
            borderRadius: 24,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '2px solid #1e293b',
            borderLeft: '8px solid #2dd4bf',
            width: '100%',
            textAlign: 'left',
            opacity: exampleOpacity,
          }}
        >
          <div style={{ fontSize: 33, lineHeight: 1.45, color: '#f1f5f9', fontWeight: 500 }}>
            {highlightSentence(card.exampleEn, card.highlightToken)}
          </div>
          <div style={{ fontSize: 27, color: '#94a3b8', marginTop: 10 }}>
            {card.exampleZh}
          </div>
        </div>

        {/* Brand Footer Handle */}
        <div style={{ fontSize: 22, color: '#475569', fontWeight: 700, marginTop: 4 }}>
          @CubeLingua · 方塊英語研究所
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RootAffixVideo: React.FC<RootAffixVideoProps> = ({ lesson }) => {
  const { fps } = useVideoConfig();

  let currentStart = 0;
  return (
    <AbsoluteFill>
      <Audio src={staticFile('audio/bgm-lofi.wav')} volume={0.14} loop />
      {lesson.cards.map((card, index) => {
        const durationInFrames = Math.round(card.durationSec * fps);
        const from = currentStart;
        currentStart += durationInFrames;
        return (
          <Sequence key={card.id} from={from} durationInFrames={durationInFrames}>
            <CardSlide
              card={card}
              lessonTitle={lesson.title}
              index={index}
              total={lesson.cards.length}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
