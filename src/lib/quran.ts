import { ARABIC_EDITION } from "@/data/editions";
import { fetchJson } from "./fetch-json";

const API = "https://api.alquran.cloud/v1";

// The IndoPak script has to come from here, since it is the text the IndoPak
// font was drawn for. Verse ids match the global ayah numbers of the API above.
const INDOPAK_API = "https://api.quran.com/api/v4/quran/verses/indopak_nastaleeq";

export const BISMILLAH = "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِیْمِ";

export type SurahSummary = {
  number: number;
  arabicName: string;
  englishName: string;
  translatedName: string;
  ayahCount: number;
  revelation: string;
};

export type Ayah = {
  numberInSurah: number;
  /** Position in the whole Quran, 1 to 6236. Used to build the audio URL. */
  globalNumber: number;
  arabic: string;
  juz: number;
  page: number;
  sajda: boolean;
  translations: Record<string, string>;
};

export type Surah = SurahSummary & {
  ayahs: Ayah[];
  /** At Tawbah is the one surah that does not open with the bismillah. */
  hasBismillah: boolean;
};

/* ==========================================================================
   Arabic text helpers
   ========================================================================== */

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\uFEFF]/g;

/** Bare letters, so a search matches however the text happens to be vowelled. */
export function withoutDiacritics(text: string) {
  return text
    .replace(DIACRITICS, "")
    .replace(/\u0671/g, "\u0627")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The IndoPak text ends each verse with an end mark and carries numbering
 * glyphs that only exist in its own font. Neither survives a paste elsewhere.
 */
export function copyableArabic(text: string) {
  return text
    .replace(/\s*\u06DF\S*$/, "")
    .replace(/[\uE000-\uF8FF]/g, "")
    .trim();
}

// Surah names arrive in Uthmani spelling, which looks foreign in IndoPak type.
function indopakName(name: string) {
  return name.replace(/\u0671/g, "\u0627").replace(/\u06E1/g, "\u0652");
}

/**
 * The IndoPak text leaves the bismillah of Al Fatihah unnumbered, so its end
 * glyphs run one behind the numbering used by the translations and audio.
 * The font lays its number glyphs out in order from U+F500.
 */
function renumberFatihah(text: string, numberInSurah: number) {
  const glyph = String.fromCharCode(0xf500 + numberInSurah - 1);
  return text.replace(/[\uF500-\uF61E]$/, glyph);
}

/* ==========================================================================
   Fetching
   ========================================================================== */

type CloudAyah = {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  sajda: boolean | { recommended?: boolean; obligatory?: boolean };
};

type CloudSurah = {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
  ayahs: CloudAyah[];
};

/** Unwraps the envelope every alquran.cloud response comes in. */
async function getJson<T>(url: string): Promise<T> {
  const body = await fetchJson<{ data: T }>(url);
  return body.data;
}

/** IndoPak Arabic keyed by global ayah number. */
async function fetchArabic(filter: string) {
  const body = await fetchJson<{
    verses: { id: number; text_indopak_nastaleeq: string }[];
  }>(`${INDOPAK_API}?${filter}`);

  const byNumber = new Map(
    body.verses.map((verse) => [verse.id, verse.text_indopak_nastaleeq]),
  );

  return (globalNumber: number) => {
    const text = byNumber.get(globalNumber);
    if (!text) throw new Error(`No Arabic text for ayah ${globalNumber}`);
    return text;
  };
}

export async function fetchSurahList(): Promise<SurahSummary[]> {
  const data = await getJson<CloudSurah[]>(`${API}/surah`);
  return data.map((surah) => ({
    number: surah.number,
    arabicName: indopakName(surah.name),
    englishName: surah.englishName,
    translatedName: surah.englishNameTranslation,
    ayahCount: surah.numberOfAyahs,
    revelation: surah.revelationType === "Meccan" ? "Meccan" : "Medinan",
  }));
}

/**
 * Loads one surah with the Arabic text and any number of translations in a
 * single request, which is the whole reason this API was chosen over the
 * alternatives.
 */
export async function fetchSurah(
  number: number,
  translationIds: string[],
): Promise<Surah> {
  const editions = [ARABIC_EDITION, ...translationIds].join(",");
  const [data, arabicText] = await Promise.all([
    getJson<CloudSurah[]>(`${API}/surah/${number}/editions/${editions}`),
    fetchArabic(`chapter_number=${number}`),
  ]);

  const [arabic, ...rest] = data;
  const hasBismillah = number !== 9;

  const ayahs: Ayah[] = arabic.ayahs.map((ayah, index) => {
    const translations: Record<string, string> = {};
    rest.forEach((edition, editionIndex) => {
      translations[translationIds[editionIndex]] =
        edition.ayahs[index]?.text ?? "";
    });

    return {
      numberInSurah: ayah.numberInSurah,
      globalNumber: ayah.number,
      arabic:
        number === 1
          ? renumberFatihah(arabicText(ayah.number), ayah.numberInSurah)
          : arabicText(ayah.number),
      juz: ayah.juz,
      page: ayah.page,
      sajda: Boolean(ayah.sajda),
      translations,
    };
  });

  return {
    number: arabic.number,
    arabicName: indopakName(arabic.name),
    englishName: arabic.englishName,
    translatedName: arabic.englishNameTranslation,
    ayahCount: arabic.numberOfAyahs,
    revelation: arabic.revelationType === "Meccan" ? "Meccan" : "Medinan",
    hasBismillah,
    ayahs,
  };
}

/** DOM id of a verse. A para holds several surahs, so there it names both. */
export function ayahAnchor(ayah: { numberInSurah: number; surahNumber?: number }) {
  const { surahNumber, numberInSurah } = ayah;
  return surahNumber ? `ayah-${surahNumber}-${numberInSurah}` : `ayah-${numberInSurah}`;
}

/**
 * Per ayah recitation. The global ayah number maps directly onto the file
 * name, so no extra request is needed to discover the audio URL.
 */
export function ayahAudioUrl(reciterId: string, globalNumber: number) {
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${globalNumber}.mp3`;
}

/* ==========================================================================
   Juz

   A juz spans surah boundaries, so each ayah carries its own surah metadata
   and the reader inserts a heading wherever it changes.

   The multi edition form of this endpoint does not exist: /v1/juz/{n}/editions
   answers 404, unlike the surah route. So each edition is fetched separately
   in parallel and merged on the global ayah number.
   ========================================================================== */

export type JuzAyah = Ayah & {
  surahNumber: number;
  surahArabicName: string;
  surahEnglishName: string;
  /** True for the first ayah of a surah, where a heading is inserted. */
  startsSurah: boolean;
};

export type Juz = {
  number: number;
  ayahs: JuzAyah[];
  /** Surahs touched by this juz, in order, for the heading and the index. */
  surahs: { number: number; englishName: string; arabicName: string }[];
};

type CloudJuzAyah = CloudAyah & {
  surah: {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
  };
};

export async function fetchJuz(
  number: number,
  translationIds: string[],
): Promise<Juz> {
  const editions = [ARABIC_EDITION, ...translationIds];

  const [responses, arabicText] = await Promise.all([
    Promise.all(
      editions.map((edition) =>
        getJson<{ number: number; ayahs: CloudJuzAyah[] }>(
          `${API}/juz/${number}/${edition}`,
        ),
      ),
    ),
    fetchArabic(`juz_number=${number}`),
  ]);

  const [arabic, ...rest] = responses;

  // Translations are keyed by the global ayah number so the merge does not
  // rely on the arrays lining up.
  const byEdition = rest.map((response, index) => {
    const map = new Map<number, string>();
    for (const ayah of response.ayahs) map.set(ayah.number, ayah.text);
    return { id: translationIds[index], map };
  });

  const surahs: Juz["surahs"] = [];
  let previousSurah = -1;

  const ayahs: JuzAyah[] = arabic.ayahs.map((ayah) => {
    const startsSurah = ayah.numberInSurah === 1;

    if (ayah.surah.number !== previousSurah) {
      surahs.push({
        number: ayah.surah.number,
        englishName: ayah.surah.englishName,
        arabicName: indopakName(ayah.surah.name),
      });
      previousSurah = ayah.surah.number;
    }

    const translations: Record<string, string> = {};
    for (const edition of byEdition) {
      translations[edition.id] = edition.map.get(ayah.number) ?? "";
    }

    return {
      numberInSurah: ayah.numberInSurah,
      globalNumber: ayah.number,
      arabic:
        ayah.surah.number === 1
          ? renumberFatihah(arabicText(ayah.number), ayah.numberInSurah)
          : arabicText(ayah.number),
      juz: ayah.juz,
      page: ayah.page,
      sajda: Boolean(ayah.sajda),
      translations,
      surahNumber: ayah.surah.number,
      surahArabicName: indopakName(ayah.surah.name),
      surahEnglishName: ayah.surah.englishName,
      startsSurah,
    };
  });

  return { number: arabic.number, ayahs, surahs };
}

export const JUZ_NUMBERS = Array.from({ length: 30 }, (_, i) => i + 1);
