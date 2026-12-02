import rootLessons from './rootAffixLessons.json';
import sceneLessons from './sceneLessons.json';

const PREBUILT_ROOT_IDS = new Set<string>(
  rootLessons.flatMap((l) => l.cards.map((c) => c.id))
);

const PREBUILT_SCENE_IDS = new Set<string>(
  sceneLessons.flatMap((s) => s.hotspots.map((h) => h.id))
);

export function getRootWordAudioUrl(cardId: string): string | undefined {
  return PREBUILT_ROOT_IDS.has(cardId) ? `/audio/root-${cardId}-word.mp3` : undefined;
}

export function getRootExampleAudioUrl(cardId: string): string | undefined {
  return PREBUILT_ROOT_IDS.has(cardId) ? `/audio/root-${cardId}-example.mp3` : undefined;
}

export function getSceneWordAudioUrl(hotspotId: string): string | undefined {
  return PREBUILT_SCENE_IDS.has(hotspotId) ? `/audio/scene-${hotspotId}-word.mp3` : undefined;
}

export function getSceneExampleAudioUrl(hotspotId: string): string | undefined {
  return PREBUILT_SCENE_IDS.has(hotspotId) ? `/audio/scene-${hotspotId}-example.mp3` : undefined;
}
