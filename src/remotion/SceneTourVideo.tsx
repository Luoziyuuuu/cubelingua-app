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
import { SceneHotspot, SceneLesson } from '../data/types';
import { SceneArtwork } from '../components/SceneArtwork';

export type SceneTourVideoProps = {
  lesson: SceneLesson;
};

const HotspotFocusSlide: React.FC<{
  sceneId: string;
  hotspot: SceneHotspot;
  lessonTitle: string;
  index: number;
  total: number;
}> = ({ sceneId, hotspot, lessonTitle, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const cx = hotspot.box.x + hotspot.box.w / 2;
  const cy = hotspot.box.y + hotspot.box.h / 2;

  // Target scale & clamped translation so the zoomed scene stays within frame bounds
  const targetScale = Math.min(1.9, Math.max(1.3, 62 / Math.max(hotspot.box.w, hotspot.box.h)));
  const scale = interpolate(zoomSpring, [0, 1], [1.0, targetScale]);
  const maxPan = ((scale - 1) / (2 * scale)) * 100;
  const rawPanX = interpolate(zoomSpring, [0, 1], [0, 50 - cx]);
  const rawPanY = interpolate(zoomSpring, [0, 1], [0, 50 - cy]);
  const translateX = Math.max(-maxPan, Math.min(maxPan, rawPanX));
  const translateY = Math.max(-maxPan, Math.min(maxPan, rawPanY));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        fontFamily:
          '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px 48px 64px',
      }}
    >
      {/* Voiceover + Camera Motion SFX */}
      <Sequence from={0} layout="none">
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.24} />
      </Sequence>
      <Sequence from={6} layout="none">
        <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.3} />
      </Sequence>
      <Sequence from={8} layout="none">
        <Audio src={staticFile(`audio/scene-${hotspot.id}-word.mp3`)} />
      </Sequence>
      <Sequence from={38} layout="none">
        <Audio src={staticFile(`audio/scene-${hotspot.id}-example.mp3`)} />
      </Sequence>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#2dd4bf', letterSpacing: 0.5 }}>
            CubeLingua · 方塊英語
          </span>
          <div style={{ fontSize: 34, fontWeight: 800, color: '#fde047' }}>
            {lessonTitle}
          </div>
        </div>
        <div
          style={{
            fontSize: 26,
            padding: '8px 20px',
            borderRadius: 999,
            backgroundColor: '#1e293b',
            color: '#cbd5e1',
          }}
        >
          {index + 1} / {total}
        </div>
      </div>

      {/* Camera Viewport over the Convenience Store SVG */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 1060,
          borderRadius: 32,
          overflow: 'hidden',
          border: '4px solid #334155',
          backgroundColor: '#0f172a',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transformOrigin: '50% 50%',
            transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
          }}
        >
          <SceneArtwork sceneId={sceneId} />

          {/* Highlight Bounding Box */}
          <div
            style={{
              position: 'absolute',
              left: `${hotspot.box.x}%`,
              top: `${hotspot.box.y}%`,
              width: `${hotspot.box.w}%`,
              height: `${hotspot.box.h}%`,
              border: '5px solid #2563eb',
              borderRadius: 16,
              backgroundColor: 'rgba(37, 99, 235, 0.14)',
              boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.35)',
            }}
          />
        </div>
      </div>

      {/* Bottom Vocabulary Callout Card */}
      <div
        style={{
          backgroundColor: '#1e293b',
          borderRadius: 28,
          padding: '32px 38px',
          border: '2px solid #334155',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 64, fontWeight: 800, color: '#ffffff' }}>
            {hotspot.word}
          </span>
          <span style={{ fontSize: 32, color: '#93c5fd', fontWeight: 500 }}>
            {hotspot.ipa}
          </span>
          <span
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: '#fde047',
              marginLeft: 'auto',
            }}
          >
            {hotspot.meaningZh}
          </span>
        </div>

        <div style={{ fontSize: 32, color: '#e2e8f0', lineHeight: 1.4, marginTop: 4 }}>
          {hotspot.exampleEn}
        </div>
        <div style={{ fontSize: 26, color: '#94a3b8' }}>
          {hotspot.exampleZh}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneTourVideo: React.FC<SceneTourVideoProps> = ({ lesson }) => {
  const { fps } = useVideoConfig();
  const perHotspotFrames = Math.round(4.5 * fps);

  return (
    <AbsoluteFill>
      <Audio src={staticFile('audio/bgm-lofi.wav')} volume={0.14} loop />
      {lesson.hotspots.map((hotspot, index) => (
        <Sequence
          key={hotspot.id}
          from={index * perHotspotFrames}
          durationInFrames={perHotspotFrames}
        >
          <HotspotFocusSlide
            sceneId={lesson.id}
            hotspot={hotspot}
            lessonTitle={`${lesson.title} · ${lesson.titleZh}`}
            index={index}
            total={lesson.hotspots.length}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
