import { DEFAULT_ENGLISH, DEFAULT_URDU } from "@/data/editions";
import { TRANSLITERATION } from "@/data/guide/transliteration";
import type { Passage } from "@/data/guide/types";
import { fetchSurah } from "./quran";
import type { Localized } from "./i18n-shared";

export type PassageVerse = {
  number: number;
  globalNumber: number;
  arabic: string;
  translit: string;
  meaning: Localized;
};

export type LoadedPassage = {
  surah: number;
  name: string;
  arabicName: string;
  bismillah: boolean;
  verses: PassageVerse[];
};

export async function loadPassage({
  surah,
  from = 1,
  to,
}: Passage): Promise<LoadedPassage> {
  const data = await fetchSurah(surah, [DEFAULT_ENGLISH, DEFAULT_URDU]);

  return {
    surah,
    name: data.englishName,
    arabicName: data.arabicName,
    // Al Fatihah counts it as its first verse.
    bismillah: from === 1 && surah !== 1 && data.hasBismillah,
    verses: data.ayahs.slice(from - 1, to).map((ayah) => ({
      number: ayah.numberInSurah,
      globalNumber: ayah.globalNumber,
      arabic: ayah.arabic,
      translit: TRANSLITERATION[`${surah}:${ayah.numberInSurah}`] ?? "",
      meaning: {
        en: ayah.translations[DEFAULT_ENGLISH],
        ur: ayah.translations[DEFAULT_URDU],
      },
    })),
  };
}
