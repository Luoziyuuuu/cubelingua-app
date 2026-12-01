export type RootAnimationKind =
  | 'root-spin'     // e.g. vert: circle spins inside circular arrow
  | 'invert-flip'   // e.g. invert: circle flips upside down
  | 'divert-branch' // e.g. divert: circle branches off the straight track
  | 'revert-back'   // e.g. revert: circle returns backward along path
  | 'precede-walk'  // e.g. precede: orange circle walks ahead of gray circle with footprints
  | 'ex-out'        // e.g. ex-: circle exits outward from an enclosure
  | 'sub-under'     // e.g. sub-: circle dives underneath a surface line
  | 'trans-across'; // e.g. trans-: circle arcs across from one side to another

export interface WordMorphemePart {
  text: string;
  meaning: string;
  highlight?: boolean;
}

export interface RootAffixCard {
  id: string;
  word: string;
  partOfSpeech: string;
  ipa: string;
  meaningZh: string;
  otherMeanings?: string[];
  parts: WordMorphemePart[];
  exampleEn: string;
  exampleZh: string;
  highlightToken?: string;
  animation: RootAnimationKind;
  durationSec: number;
}

export interface RootAffixLesson {
  id: string;
  title: string;
  subtitle: string;
  rootLabel: string;
  cards: RootAffixCard[];
}

export interface SceneHotspot {
  id: string;
  word: string;
  ipa: string;
  meaningZh: string;
  category: string;
  exampleEn: string;
  exampleZh: string;
  /** Normalized percentage coordinates (0-100) relative to the scene SVG canvas (1000x1100) */
  box: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  /** Label placement offset relative to hotspot center */
  labelSide?: 'top' | 'bottom' | 'left' | 'right';
}

export interface SceneLesson {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  hotspots: SceneHotspot[];
}
