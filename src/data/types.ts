export type RootAnimationKind =
  | 'root-spin'     // e.g. vert: cube spins inside circular arrow
  | 'invert-flip'   // e.g. invert: cube flips upside down
  | 'divert-branch' // e.g. divert: cube branches off the straight track
  | 'revert-back'   // e.g. revert: cube returns backward along path
  | 'precede-walk'  // e.g. precede: primary cube walks ahead of secondary cube
  | 'ex-out'        // e.g. ex-: cube exits outward from an enclosure
  | 'sub-under'     // e.g. sub-: cube dives underneath a surface line
  | 'trans-across'  // e.g. trans-: cube arcs across from one side to another
  | 'spect-look'    // e.g. spect/vis: magnifying lens scans target
  | 'tract-pull'    // e.g. tract: pulling/attracting a block along track
  | 'press-squeeze' // e.g. press: pressing down onto a cushion/stamp
  | 'struct-stack'  // e.g. struct: stacking blocks into a structure
  | 'rupt-break'    // e.g. rupt: breaking a bar apart with spark
  | 'mit-send'      // e.g. mit/ject: launching a parcel/beam across the stage
  | 'dict-speak'    // e.g. dict/aud: radiating soundwaves from mascot
  | 'pend-hang';    // e.g. pend: swinging pendulum attached from above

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
