import type { Localized } from "@/lib/i18n-shared";

export type Source =
  /** Numbering of the Hadith books in this app. */
  | { book: string; number: number }
  /** Surah, first ayah and, for a range, the last. */
  | { quran: [number, number, number?] };

/** A recording of the words on screen. */
export type Clip = {
  /** Played one after another. */
  urls: string[];
  credit: Localized;
  href: string;
  /** Anything the recording says that the text does not. */
  note?: Localized;
};

export type Recitation = {
  arabic: string;
  translit: string;
  meaning: Localized;
  times?: number;
  source?: Source;
  audio?: Clip;
};

/** Quran text is loaded from the reader's source rather than retyped here. */
export type Passage = { surah: number; from?: number; to?: number };

/** The drawings in GuideFigure. */
export type FigureName =
  | "takbir"
  | "qiyam"
  | "qawmah"
  | "ruku"
  | "sajdah"
  | "sitting"
  | "tashahhud"
  | "salam"
  | "hands"
  | "mouth"
  | "nose"
  | "face"
  | "arms"
  | "head-wipe"
  | "feet"
  | "pour"
  | "body"
  | "strike"
  | "wipe-arms"
  | "tawaf"
  | "sai";

export type Step = {
  title: Localized;
  figure?: FigureName;
  body?: Localized;
  recite?: Recitation[];
  passages?: Passage[];
};

export type Section = {
  title: Localized;
  intro?: Localized;
  table?: { head: Localized[]; rows: Localized[][] };
  steps?: Step[];
  /** Steps are numbered unless they can be done in any order. */
  unordered?: boolean;
  points?: Localized[];
  note?: Localized;
};

export type Guide = {
  slug: string;
  title: Localized;
  arabic: string;
  summary: Localized;
  sections: Section[];
};

export const text = (en: string, ur: string): Localized => ({ en, ur });
