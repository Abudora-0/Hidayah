import type { Metadata } from "next";

import { BookList } from "@/components/hadith/BookList";
import { HadithSearch } from "@/components/hadith/HadithSearch";
import { PageHeader } from "@/components/ui/PageHeader";
import { HADITH_BOOKS, findHadithBook } from "@/data/hadith";
import { getChapters } from "@/lib/hadith";

export const metadata: Metadata = {
  title: "Hadith",
  description:
    "Sahih al Bukhari, Sahih Muslim, the four Sunan, the Muwatta and more in Arabic, English and Urdu, with search.",
};

export default async function HadithPage({ searchParams }: PageProps<"/hadith">) {
  const { q, book } = await searchParams;

  const counts = Object.fromEntries(
    HADITH_BOOKS.map(({ id }) => [
      id,
      getChapters(id).reduce((sum, chapter) => sum + chapter.count, 0),
    ]),
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader
        title={{ en: "Hadith", ur: "حدیث" }}
        arabic="الحديث الشريف"
        intro={{
          en: "The well known books of the Sunnah, in Arabic with translation. Search by word or by hadith number.",
          ur: "سنت کی مشہور کتابیں، عربی متن اور ترجمے کے ساتھ۔ لفظ یا حدیث نمبر سے تلاش کریں۔",
        }}
      />

      <div className="mt-10">
        <HadithSearch
          initialQuery={typeof q === "string" ? q : ""}
          initialBook={typeof book === "string" && findHadithBook(book) ? book : "all"}
        >
          <BookList counts={counts} />
        </HadithSearch>
      </div>
    </div>
  );
}
