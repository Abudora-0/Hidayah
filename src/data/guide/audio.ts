/**
 * Recordings for the recitations. Each one was matched to the Arabic on screen,
 * and a recitation with no matching recording is left without one.
 */

import { ayahAudioUrl } from "@/lib/quran";
import type { Localized } from "@/lib/i18n-shared";
import { text, type Clip } from "./types";

const QARI = "ar.alafasy";

/** Recordings that go with the book Hisn al Muslim. */
export function hisn(id: number, note?: Localized): Clip {
  return {
    urls: [`https://www.hisnmuslim.com/audio/ar/${id}.mp3`],
    credit: text("Hisn al Muslim", "حصن المسلم"),
    href: "https://www.hisnmuslim.com",
    note,
  };
}

/** Whole verses, by their number counted from the start of the Quran. */
export function verses(...numbers: number[]): Clip {
  return {
    urls: numbers.map((number) => ayahAudioUrl(QARI, number)),
    credit: text("Mishary Alafasy", "مشاری العفاسی"),
    href: "https://alquran.cloud",
  };
}

/** Part of a verse, word by word: surah, ayah, first word and last. */
export function words(...ranges: [number, number, number, number][]): Clip {
  const pad = (value: number) => String(value).padStart(3, "0");

  return {
    urls: ranges.flatMap(([surah, ayah, from, to]) =>
      Array.from(
        { length: to - from + 1 },
        (_, index) =>
          `https://audio.qurancdn.com/wbw/${pad(surah)}_${pad(ayah)}_${pad(from + index)}.mp3`,
      ),
    ),
    credit: text("Quran.com, word by word", "Quran.com، لفظ بہ لفظ"),
    href: `https://quran.com/${ranges[0][0]}/${ranges[0][1]}`,
  };
}

/** A recording on Wikimedia Commons, whose licence asks for the credit. */
export function commons(path: string, licence: string): Clip {
  const file = path.split("/")[2];
  const credit = `Hawk786, ${licence}, Wikimedia Commons`;

  return {
    urls: [`https://upload.wikimedia.org/wikipedia/commons/transcoded/${path}/${file}.mp3`],
    credit: text(credit, credit),
    href: `https://commons.wikimedia.org/wiki/File:${file}`,
  };
}
