"use client";

import Link from "next/link";

import type { HadithChapter } from "@/lib/hadith";
import { useLanguage } from "@/lib/i18n";

export function ChapterList({
  bookId,
  chapters,
}: {
  bookId: string;
  chapters: HadithChapter[];
}) {
  const { t } = useLanguage();

  return (
    <ul className="flex flex-col gap-2.5">
      {chapters.map((chapter) => (
        <li key={chapter.number}>
          <Link
            href={`/hadith/${bookId}/${chapter.number}`}
            className="hd-card flex items-center gap-4 p-4"
          >
            <span className="w-8 shrink-0 text-center font-kufi text-sm tabular-nums text-gold-ink">
              {chapter.number}
            </span>
            {/* Chapter titles exist only in English. */}
            <span className="min-w-0 flex-1 text-sm text-ink" lang="en" dir="ltr">
              {chapter.title}
            </span>
            <span className="shrink-0 text-[0.68rem] tabular-nums text-ink-faint">
              {t("hadith.count", { count: chapter.count })}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
