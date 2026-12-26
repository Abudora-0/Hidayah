import chapters from "@/data/hadith-chapters.json";
import type { HadithBook } from "@/data/hadith";
import { fetchJson } from "./fetch-json";
import { plainText } from "./html-text";

// jsDelivr refuses files it has not cached yet once a repository is this large,
// so the repository itself stands behind it.
const SOURCES = [
  "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions",
  "https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions",
];

/** Loads a path of the dataset from the first source that will serve it. */
export async function fromDataset<T>(
  path: string,
  load: (url: string) => Promise<T>,
): Promise<T> {
  const [primary, fallback] = SOURCES;
  try {
    return await load(`${primary}/${path}`);
  } catch {
    return load(`${fallback}/${path}`);
  }
}

export const HADITH_PAGE_SIZE = 20;

export type HadithChapter = {
  number: number;
  title: string;
  count: number;
  /** Numbers the dataset left out of the chapter's own file. */
  extra: number[];
};

export type Grade = { name: string; grade: string };

export type Hadith = {
  number: number;
  arabic: string;
  english: string;
  urdu: string;
  grades: Grade[];
};

type EditionSection = {
  hadiths: { hadithnumber: number; text: string; grades: Grade[] }[];
};

export function getChapters(bookId: string): HadithChapter[] {
  return (chapters as Record<string, HadithChapter[]>)[bookId] ?? [];
}

/** Hadith that turn up in one chapter's file but belong to another. */
function strays(bookId: string) {
  return new Set(getChapters(bookId).flatMap((chapter) => chapter.extra));
}

export async function fetchChapter(
  book: HadithBook,
  chapter: HadithChapter,
): Promise<Hadith[]> {
  const load = async (language: string): Promise<EditionSection> => {
    const parts = await Promise.all(
      [`sections/${chapter.number}`, ...chapter.extra].map((path) =>
        fromDataset(`${language}-${book.id}/${path}.min.json`, (url) =>
          fetchJson<EditionSection>(url),
        ),
      ),
    );
    const [own, ...extras] = parts.map((part) => part.hadiths);
    const misfiled = strays(book.id);
    return {
      hadiths: [
        ...own.filter((h) => !misfiled.has(h.hadithnumber)),
        ...extras.flat(),
      ].sort((a, b) => a.hadithnumber - b.hadithnumber),
    };
  };

  const [arabic, english, urdu] = await Promise.all([
    load("ara"),
    load("eng"),
    book.hasUrdu ? load("urd") : null,
  ]);

  const byNumber = (edition: EditionSection | null) =>
    new Map(edition?.hadiths.map((h) => [h.hadithnumber, h]));
  const englishByNumber = byNumber(english);
  const urduByNumber = byNumber(urdu);

  return arabic.hadiths
    .map((hadith) => {
      const translated = englishByNumber.get(hadith.hadithnumber);
      return {
        number: hadith.hadithnumber,
        arabic: plainText(hadith.text),
        english: plainText(translated?.text ?? ""),
        urdu: plainText(urduByNumber.get(hadith.hadithnumber)?.text ?? ""),
        grades: translated?.grades.length ? translated.grades : hadith.grades,
      };
    })
    .filter((hadith) => hadith.arabic || hadith.english);
}
