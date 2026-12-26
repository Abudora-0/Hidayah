"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { GirihRule } from "@/components/ornament/GirihRule";
import { ReaderPager } from "@/components/quran/ReaderPager";
import type { HadithBook } from "@/data/hadith";
import type { Hadith, HadithChapter } from "@/lib/hadith";
import { useLanguage } from "@/lib/i18n";
import {
  LANGUAGES,
  LANGUAGE_DIRECTION,
  LANGUAGE_LABELS,
  type Language,
} from "@/lib/i18n-shared";

type HadithReaderProps = {
  book: HadithBook;
  chapter: HadithChapter;
  hadiths: Hadith[];
  /** Zero based, like the Quran reader. */
  page: number;
  pageCount: number;
  previous: HadithChapter | null;
  next: HadithChapter | null;
  /** The hadith a search result pointed at. */
  highlighted: number | null;
};

function HadithCard({
  book,
  hadith,
  language,
  highlighted,
}: {
  book: HadithBook;
  hadith: Hadith;
  language: Language;
  highlighted: boolean;
}) {
  const { t, language: uiLanguage } = useLanguage();
  const [copied, setCopied] = useState(false);

  const urdu = language === "ur" && Boolean(hadith.urdu);
  const translation = urdu ? hadith.urdu : hadith.english;

  async function copy() {
    const parts = [hadith.arabic, translation, `${book.name.en} ${hadith.number}`];
    try {
      await navigator.clipboard.writeText(parts.filter(Boolean).join("\n\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access can be blocked. Nothing useful to say here.
    }
  }

  return (
    <article
      id={`h-${hadith.number}`}
      className={`hd-card scroll-mt-24 p-5 sm:p-7 ${highlighted ? "!border-gold" : ""}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-kufi text-sm text-gold-ink">
          {book.name[uiLanguage]} {hadith.number}
        </h2>
        <button
          type="button"
          onClick={copy}
          className="rounded-full border border-line px-3 py-1 text-xs text-ink-faint transition-colors duration-300 hover:border-gold hover:text-ink"
        >
          {copied ? t("ayah.copied") : t("hadith.copy")}
        </button>
      </div>

      {hadith.arabic ? (
        <p dir="rtl" lang="ar" className="font-quran mt-4 text-[1.4rem] text-ink">
          {hadith.arabic}
        </p>
      ) : null}

      {translation ? (
        <p
          dir={urdu ? "rtl" : "ltr"}
          lang={urdu ? "ur" : "en"}
          className={`mt-5 whitespace-pre-line text-ink-dim ${
            urdu ? "font-urdu text-[1.05rem]" : "text-[0.95rem] leading-relaxed"
          }`}
        >
          {translation}
        </p>
      ) : null}

      {hadith.grades.length ? (
        <ul className="mt-4 flex flex-wrap gap-2" dir="ltr">
          {hadith.grades.map((grade) => (
            <li
              key={grade.name}
              className="rounded-full border border-line px-2.5 py-0.5 text-[0.66rem] text-ink-faint"
            >
              {grade.name}: {grade.grade}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function HadithReader({
  book,
  chapter,
  hadiths,
  page,
  pageCount,
  previous,
  next,
  highlighted,
}: HadithReaderProps) {
  const { t, language: uiLanguage } = useLanguage();
  const router = useRouter();
  const [chosen, setChosen] = useState<Language | null>(null);

  const language = book.hasUrdu ? (chosen ?? uiLanguage) : "en";
  const base = `/hadith/${book.id}`;

  const pager = (
    <ReaderPager
      page={page}
      pageCount={pageCount}
      onPage={(to) => router.push(`${base}/${chapter.number}?page=${to + 1}`)}
      rangeLabel={t("hadith.pageOf", { page: page + 1, total: pageCount })}
    />
  );

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <nav className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={base}
          className="text-sm text-ink-dim transition-colors duration-300 hover:text-gold-ink"
        >
          {book.name[uiLanguage]}
        </Link>

        {book.hasUrdu ? (
          <div className="flex gap-1 rounded-full border border-line p-1" role="group">
            {LANGUAGES.map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                dir={LANGUAGE_DIRECTION[option]}
                onClick={() => setChosen(option)}
                aria-pressed={language === option}
                className={`rounded-full px-3 py-1 text-xs transition-colors duration-300 ${
                  language === option
                    ? "bg-gold text-on-gold"
                    : "text-ink-dim hover:text-ink"
                }`}
              >
                {LANGUAGE_LABELS[option].native}
              </button>
            ))}
          </div>
        ) : null}
      </nav>

      <header className="hd-card px-6 py-8 text-center">
        <p className="font-kufi text-[0.62rem] uppercase tracking-[0.3em] text-ink-faint">
          {t("hadith.chapter", { number: chapter.number })}
        </p>
        <h1 className="font-kufi mt-3 text-2xl text-ink" lang="en" dir="ltr">
          {chapter.title}
        </h1>
        <p className="mt-2 text-xs text-ink-faint">
          {t("hadith.count", { count: chapter.count })}
        </p>
      </header>

      <GirihRule className="my-8" />
      {pager}

      <div className="mt-6 flex flex-col gap-4">
        {hadiths.map((hadith) => (
          <HadithCard
            key={hadith.number}
            book={book}
            hadith={hadith}
            language={language}
            highlighted={highlighted === hadith.number}
          />
        ))}
      </div>

      <GirihRule className="my-8" />
      {pager}

      <nav className="mt-8 flex items-stretch justify-between gap-3">
        {[previous, next].map((entry, index) =>
          entry ? (
            <Link
              key={entry.number}
              href={`${base}/${entry.number}`}
              className={`hd-card hd-lift min-w-0 flex-1 p-4 ${index === 1 ? "text-end" : ""}`}
            >
              <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-ink-faint">
                {index === 0 ? t("quran.previous") : t("quran.next")}
              </span>
              <span className="block truncate font-kufi text-sm text-ink" lang="en">
                {entry.title}
              </span>
            </Link>
          ) : (
            <span key={index} className="min-w-0 flex-1" />
          ),
        )}
      </nav>
    </div>
  );
}
