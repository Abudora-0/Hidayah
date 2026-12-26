"use client";

import Link from "next/link";

import { HADITH_BOOKS } from "@/data/hadith";
import { useLanguage } from "@/lib/i18n";

export function BookList({ counts }: { counts: Record<string, number> }) {
  const { t, language } = useLanguage();

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {HADITH_BOOKS.map((book) => (
        <li key={book.id}>
          <Link
            href={`/hadith/${book.id}`}
            className="hd-card hd-lift flex h-full items-center gap-4 p-5"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-kufi text-base text-ink">
                {book.name[language]}
              </span>
              <span className="mt-1 block text-xs text-ink-dim">
                {book.compiler[language]}
              </span>
              <span className="mt-1.5 block text-[0.68rem] text-ink-faint">
                {t("hadith.count", { count: counts[book.id] })}
              </span>
            </span>
            <span
              dir="rtl"
              lang="ar"
              className="font-quran shrink-0 text-lg text-gold-ink"
            >
              {book.arabicName}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
