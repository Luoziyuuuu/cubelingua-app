import React from 'react';
import { Composition, Still } from 'remotion';
import { rootAffixLessons } from '../data/rootAffixLessons';
import { sceneLessons } from '../data/sceneLessons';
import { RootAffixVideo } from './RootAffixVideo';
import { SceneTourVideo } from './SceneTourVideo';
import { ChannelAvatar } from './ChannelAvatar';

const FPS = 30;

const vertLesson = rootAffixLessons[0];
const cedeLesson = rootAffixLessons[1];
const storeLesson = sceneLessons[0];

const calcRootDuration = (cards: { durationSec: number }[]) =>
  cards.reduce((acc, c) => acc + Math.round(c.durationSec * FPS), 0);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Automatically register every root/affix series in rootAffixLessons.json */}
      {rootAffixLessons.map((lesson) => (
        <Composition
          key={lesson.id}
          id={`RootAffix-${lesson.id}`}
          component={RootAffixVideo}
          durationInFrames={calcRootDuration(lesson.cards)}
          fps={FPS}
          width={1080}
          height={1920}
          defaultProps={{ lesson }}
        />
      ))}

      {/* Automatically register every scene tour in sceneLessons.json */}
      {sceneLessons.map((scene) => (
        <Composition
          key={scene.id}
          id={`SceneTour-${scene.id}`}
          component={SceneTourVideo}
          durationInFrames={scene.hotspots.length * Math.round(4.5 * FPS)}
          fps={FPS}
          width={1080}
          height={1920}
          defaultProps={{ lesson: scene }}
        />
      ))}

      {/* Legacy alias IDs kept for existing npm scripts */}
      <Composition
        id="RootAffixWord"
        component={RootAffixVideo}
        durationInFrames={calcRootDuration(vertLesson.cards)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ lesson: vertLesson }}
      />
      <Composition
        id="RootAffixPrecede"
        component={RootAffixVideo}
        durationInFrames={calcRootDuration(cedeLesson.cards)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ lesson: cedeLesson }}
      />
      <Composition
        id="SceneTour"
        component={SceneTourVideo}
        durationInFrames={storeLesson.hotspots.length * Math.round(4.5 * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ lesson: storeLesson }}
      />

      {/* 1024x1024 Channel Profile Avatar */}
      <Still
        id="ChannelAvatar"
        component={ChannelAvatar}
        width={1024}
        height={1024}
      />
    </>
  );
};
