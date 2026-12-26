import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ChapterList } from "@/components/hadith/ChapterList";
import { HadithSearch } from "@/components/hadith/HadithSearch";
import { PageHeader } from "@/components/ui/PageHeader";
import { findHadithBook } from "@/data/hadith";
import { getChapters } from "@/lib/hadith";

export async function generateMetadata({
  params,
}: PageProps<"/hadith/[book]">): Promise<Metadata> {
  const book = findHadithBook((await params).book);
  if (!book) return { title: "Book not found" };

  return {
    title: book.name.en,
    description: `${book.name.en}, compiled by ${book.compiler.en}, chapter by chapter with translation.`,
  };
}

export default async function HadithBookPage({
  params,
  searchParams,
}: PageProps<"/hadith/[book]">) {
  const book = findHadithBook((await params).book);
  if (!book) notFound();

  const { q } = await searchParams;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader title={book.name} arabic={book.arabicName} intro={book.compiler} />

      <div className="mt-10">
        <HadithSearch bookId={book.id} initialQuery={typeof q === "string" ? q : ""}>
          <ChapterList bookId={book.id} chapters={getChapters(book.id)} />
        </HadithSearch>
      </div>
    </div>
  );
}
