import { htmlToBlocks, plainText, type TextBlock } from "./html-text";
import { fetchJson } from "./fetch-json";
import type { Language } from "./i18n-shared";

export type SurahInfo = {
  summary: string;
  source: string;
  blocks: TextBlock[];
};

export type SurahInfoByLanguage = Record<Language, SurahInfo | null>;

type ChapterInfo = {
  chapter_info: { short_text: string; text: string; source: string };
};

async function fetchInfo(number: number, language: Language) {
  try {
    const { chapter_info: info } = await fetchJson<ChapterInfo>(
      `https://api.quran.com/api/v4/chapters/${number}/info?language=${language}`,
    );
    return {
      summary: plainText(info.short_text),
      source: info.source.replace(/\s+/g, " ").trim(),
      blocks: htmlToBlocks(info.text),
    };
  } catch {
    // The introduction is an extra, the surah itself must still render.
    return null;
  }
}

export async function fetchSurahInfo(number: number): Promise<SurahInfoByLanguage> {
  const [en, ur] = await Promise.all([
    fetchInfo(number, "en"),
    fetchInfo(number, "ur"),
  ]);
  return { en, ur };
}
