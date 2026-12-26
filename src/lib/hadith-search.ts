import { HADITH_BOOKS, type HadithBook } from "@/data/hadith";
import { fromDataset, getChapters } from "./hadith";
import { plainText } from "./html-text";
import { withoutDiacritics } from "./quran";

export const SEARCH_LANGUAGES = ["en", "ur", "ar"] as const;

export type SearchLanguage = (typeof SEARCH_LANGUAGES)[number];

export type HadithMatch = {
  book: string;
  number: number;
  section: number;
  text: string;
};

type Row = { number: number; section: number; text: string; plain: string };

// ara1 is the Arabic without vowel marks, which is what a search wants.
const EDITION: Record<SearchLanguage, (book: string) => string> = {
  en: (book) => `eng-${book}`,
  ur: (book) => `urd-${book}`,
  ar: (book) => `ara-${book}1`,
};

/**
 * Folds the spellings a reader is likely to mix up: hamza carriers, and the
 * Urdu keyboard's forms of yeh, kaf and heh against the Arabic ones.
 */
export function searchForm(text: string) {
  return withoutDiacritics(text.toLowerCase())
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ىیۓے]/g, "ي")
    .replace(/ک/g, "ك")
    .replace(/[ہھةۃ]/g, "ه");
}

/** Whole editions are too large for the data cache, so they are held in memory. */
const editions = new Map<string, Promise<Row[]>>();

function loadEdition(bookId: string, edition: string) {
  let rows = editions.get(edition);
  if (rows) return rows;

  rows = fromDataset(`${edition}.min.json`, async (url) => {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`${edition}: ${res.status}`);
    return res;
  })
    .then(async (res) => {
      const body = (await res.json()) as {
        hadiths: {
          hadithnumber: number;
          text: string;
          reference: { book: number };
        }[];
      };

      // Strays filed under chapter zero belong to the chapter around them.
      // Chapter zero is only genuine before the first chapter proper.
      const chapters = new Set(getChapters(bookId).map((c) => c.number));
      let section = 0;

      return body.hadiths.flatMap((hadith) => {
        const { book } = hadith.reference;
        if (chapters.has(book) && (book !== 0 || section === 0)) section = book;
        if (!hadith.text) return [];

        const text = plainText(hadith.text);
        return { number: hadith.hadithnumber, section, text, plain: searchForm(text) };
      });
    })
    .catch((error) => {
      editions.delete(edition);
      throw error;
    });

  editions.set(edition, rows);
  return rows;
}

/** Takes from each book in turn, so one large book cannot fill the page. */
export function interleave<T>(lists: T[][], limit: number) {
  const out: T[] = [];
  const longest = Math.max(0, ...lists.map((list) => list.length));

  for (let i = 0; i < longest && out.length < limit; i++) {
    for (const list of lists) {
      if (i < list.length && out.length < limit) out.push(list[i]);
    }
  }
  return out;
}

/** A bare number finds that hadith, anything else must contain every word. */
export function matcher(query: string) {
  const trimmed = query.trim();
  if (/^\d+$/.test(trimmed)) {
    const number = Number(trimmed);
    return (row: Pick<Row, "number" | "plain">) => row.number === number;
  }

  const words = searchForm(trimmed).split(" ");
  return (row: Pick<Row, "number" | "plain">) =>
    words.every((word) => row.plain.includes(word));
}

export async function searchHadith(
  query: string,
  language: SearchLanguage,
  bookId: string | null,
  limit = 40,
) {
  const books = HADITH_BOOKS.filter(
    (book: HadithBook) =>
      (!bookId || book.id === bookId) && (language !== "ur" || book.hasUrdu),
  );
  const matches = matcher(query);

  const perBook = await Promise.all(
    books.map(async (book) => {
      const rows = await loadEdition(book.id, EDITION[language](book.id));
      return rows.filter(matches).map((row) => ({
        book: book.id,
        number: row.number,
        section: row.section,
        text: row.text,
      }));
    }),
  );

  return {
    total: perBook.reduce((sum, list) => sum + list.length, 0),
    results: interleave<HadithMatch>(perBook, limit),
  };
}
