import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HadithReader } from "@/components/hadith/HadithReader";
import { findHadithBook } from "@/data/hadith";
import { HADITH_PAGE_SIZE, fetchChapter, getChapters } from "@/lib/hadith";

async function resolve(params: PageProps<"/hadith/[book]/[section]">["params"]) {
  const { book: bookId, section } = await params;
  const book = findHadithBook(bookId);
  const chapters = book ? getChapters(book.id) : [];
  const index = chapters.findIndex((c) => String(c.number) === section);

  if (!book || index < 0) return null;
  return { book, chapters, index, chapter: chapters[index] };
}

export async function generateMetadata({
  params,
}: PageProps<"/hadith/[book]/[section]">): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return { title: "Chapter not found" };

  return { title: `${found.chapter.title}, ${found.book.name.en}` };
}

export default async function HadithChapterPage({
  params,
  searchParams,
}: PageProps<"/hadith/[book]/[section]">) {
  const found = await resolve(params);
  if (!found) notFound();

  const { book, chapters, index, chapter } = found;
  const { page: rawPage, hadith: rawHadith } = await searchParams;
  const all = await fetchChapter(book, chapter);

  const highlighted = Number(rawHadith) || null;
  const position = all.findIndex((h) => h.number === highlighted);
  const pageCount = Math.max(1, Math.ceil(all.length / HADITH_PAGE_SIZE));
  const requested =
    position >= 0
      ? Math.floor(position / HADITH_PAGE_SIZE)
      : (Number(rawPage) || 1) - 1;
  const page = Math.min(Math.max(Math.trunc(requested), 0), pageCount - 1);

  return (
    <HadithReader
      key={`${book.id}-${chapter.number}`}
      book={book}
      chapter={chapter}
      hadiths={all.slice(page * HADITH_PAGE_SIZE, (page + 1) * HADITH_PAGE_SIZE)}
      page={page}
      pageCount={pageCount}
      previous={chapters[index - 1] ?? null}
      next={chapters[index + 1] ?? null}
      highlighted={highlighted}
    />
  );
}
