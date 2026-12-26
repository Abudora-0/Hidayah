"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { GirihRule } from "@/components/ornament/GirihRule";
import { Select } from "@/components/ui/Select";
import { HADITH_BOOKS, findHadithBook } from "@/data/hadith";
import type { HadithMatch, SearchLanguage } from "@/lib/hadith-search";
import { useLanguage } from "@/lib/i18n";

type Found = {
  key: string;
  total: number;
  results: HadithMatch[];
  failed: boolean;
};

type HadithSearchProps = {
  /** Set on a book page, where the search stays inside that book. */
  bookId?: string;
  initialQuery?: string;
  initialBook?: string;
  /** Shown while nothing is being searched. */
  children: React.ReactNode;
};

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "ur", label: "اردو", rtl: true },
  { value: "ar", label: "العربية", rtl: true },
];

export function HadithSearch({
  bookId,
  initialQuery = "",
  initialBook = "all",
  children,
}: HadithSearchProps) {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [book, setBook] = useState(bookId ?? initialBook);
  const [chosen, setChosen] = useState<SearchLanguage | null>(null);
  const [found, setFound] = useState<Found | null>(null);

  const urduAvailable = book === "all" || Boolean(findHadithBook(book)?.hasUrdu);
  const wanted = chosen ?? language;
  const searchIn = wanted === "ur" && !urduAvailable ? "en" : wanted;

  const trimmed = query.trim();
  const active = trimmed.length >= 2 || /^\d+$/.test(trimmed);

  const params = new URLSearchParams({ q: trimmed, lang: searchIn });
  if (book !== "all") params.set("book", book);
  const key = params.toString();

  useEffect(() => {
    if (!active) return;

    const controller = new AbortController();
    // Debounced, so typing does not fire a request per keystroke.
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/hadith/search?${key}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(String(res.status));
        const body = (await res.json()) as Pick<Found, "total" | "results">;
        setFound({ key, ...body, failed: false });
      } catch {
        if (controller.signal.aborted) return;
        setFound({ key, total: 0, results: [], failed: true });
      }
    }, 450);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [key, active]);

  // Kept in the address so that going back from a result restores the search.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (trimmed) url.searchParams.set("q", trimmed);
    else url.searchParams.delete("q");
    if (!bookId && book !== "all") url.searchParams.set("book", book);
    else url.searchParams.delete("book");
    window.history.replaceState(null, "", url);
  }, [trimmed, book, bookId]);

  const showing = found?.key === key ? found : null;
  const rtl = searchIn !== "en";

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label className="sr-only" htmlFor="hadith-search">
            {t("hadith.searchPlaceholder")}
          </label>
          <input
            id="hadith-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("hadith.searchPlaceholder")}
            autoComplete="off"
          />
        </div>

        {bookId ? null : (
          <Select
            className="sm:w-64"
            value={book}
            onChange={setBook}
            label={t("hadith.chooseBook")}
            options={[
              { value: "all", label: t("hadith.allBooks") },
              ...HADITH_BOOKS.map((item) => ({
                value: item.id,
                label: item.name[language],
                rtl: language === "ur",
              })),
            ]}
          />
        )}

        <Select
          className="sm:w-36"
          value={searchIn}
          onChange={(value) => setChosen(value as SearchLanguage)}
          label={t("hadith.searchLanguage")}
          options={LANGUAGE_OPTIONS.filter(
            (option) => option.value !== "ur" || urduAvailable,
          )}
        />
      </div>

      <GirihRule className="my-8" />

      {!active ? (
        children
      ) : !showing ? (
        <div className="flex flex-col gap-3" role="status" aria-label={t("hadith.searching")}>
          <p className="text-center text-xs text-ink-faint">{t("hadith.searching")}</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="hd-card p-5">
              <div className="h-3 w-24 animate-pulse rounded-full bg-surface-2" />
              <div className="mt-3 h-3.5 animate-pulse rounded-full bg-surface-2" />
              <div className="mt-2 h-3.5 w-3/4 animate-pulse rounded-full bg-surface-2" />
            </div>
          ))}
        </div>
      ) : showing.failed ? (
        <p className="py-12 text-center text-sm text-ink-dim">{t("search.failed")}</p>
      ) : showing.total === 0 ? (
        <p className="py-12 text-center text-sm text-ink-dim">
          {t("hadith.noResults", { query: trimmed })}
        </p>
      ) : (
        <>
          <p className="mb-5 text-xs uppercase tracking-[0.22em] text-ink-faint">
            {t("search.results", { count: showing.total })}
            {showing.results.length < showing.total
              ? `, ${t("hadith.showingFirst", { count: showing.results.length })}`
              : ""}
          </p>
          <ul className="flex flex-col gap-3">
            {showing.results.map((match) => (
              <li key={`${match.book}-${match.number}`}>
                <Link
                  href={`/hadith/${match.book}/${match.section}?hadith=${match.number}#h-${match.number}`}
                  className="hd-card block p-5"
                >
                  <span className="font-kufi text-sm text-gold-ink">
                    {findHadithBook(match.book)?.name[language]} {match.number}
                  </span>
                  <span
                    dir={rtl ? "rtl" : "ltr"}
                    lang={searchIn}
                    className={`mt-2 line-clamp-5 text-ink-dim ${
                      searchIn === "ar"
                        ? "font-quran text-lg"
                        : searchIn === "ur"
                          ? "font-urdu"
                          : "text-[0.92rem] leading-relaxed"
                    }`}
                  >
                    {match.text}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
