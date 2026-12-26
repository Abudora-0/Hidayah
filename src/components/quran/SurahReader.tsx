"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { GirihRule } from "@/components/ornament/GirihRule";
import { SurahOpening } from "@/components/ornament/SurahOpening";
import { AudioPlayer } from "./AudioPlayer";
import { AyahRow } from "./AyahRow";
import { AyahSheet } from "./AyahSheet";
import { MushafView } from "./MushafView";
import { PdfButton } from "./PdfButton";
import { ReaderControls } from "./ReaderControls";
import { ReaderPager } from "./ReaderPager";
import { SurahAbout } from "./SurahAbout";
import { TafsirPanel } from "./TafsirPanel";
import { updateSettings, useSettings } from "@/lib/settings";
import { useLanguage } from "@/lib/i18n";
import {
  isBookmarked,
  setLastRead,
  toggleBookmark,
  useReading,
} from "@/lib/reading";
import { PAGE_SIZE, useAyahPagination } from "@/lib/pagination";
import { useRecitation } from "@/lib/recitation";
import { type Ayah, type Surah } from "@/lib/quran";
import { useWords } from "@/lib/words";
import type { SurahInfoByLanguage } from "@/lib/surah-info";
import { useTranslations } from "@/lib/translations";

type SurahReaderProps = {
  surah: Surah;
  info: SurahInfoByLanguage;
  /** Editions the server already loaded, so we know what is missing. */
  loadedEditions: string[];
  previous: { number: number; name: string } | null;
  next: { number: number; name: string } | null;
};

export function SurahReader({
  surah,
  info,
  loadedEditions,
  previous,
  next,
}: SurahReaderProps) {
  const { t } = useLanguage();
  const settings = useSettings();
  const reading = useReading();
  const [tafsirAyah, setTafsirAyah] = useState<number | null>(null);
  const [sheetAyah, setSheetAyah] = useState<Ayah | null>(null);

  const { englishEdition, urduEdition, showEnglish, showUrdu, readingMode } =
    settings.quran;
  const mushaf = readingMode === "mushaf";
  const wordLanguage = settings.quran.wordMeanings;
  const { words, loading, failed } = useWords(
    `by_chapter/${surah.number}`,
    mushaf ? "off" : wordLanguage,
  );

  const editions = mushaf
    ? []
    : [showEnglish && englishEdition, showUrdu && urduEdition].filter(
        (id) => typeof id === "string",
      );
  const ayahs = useTranslations(
    `surah/${surah.number}`,
    surah.ayahs,
    editions,
    loadedEditions,
  );

  // Ayahs are numbered from one within a surah, so an anchor maps straight
  // onto an index.
  const findIndexForAnchor = useCallback(
    (anchor: string) => Number(anchor.replace("ayah-", "")) - 1,
    [],
  );

  const pageSize = mushaf ? PAGE_SIZE.mushaf : PAGE_SIZE.study;
  const paged = useAyahPagination(ayahs, pageSize, findIndexForAnchor);
  const goToIndex = paged.goToIndex;

  const globalNumberAt = useCallback(
    (position: number) => ayahs[position]?.globalNumber,
    [ayahs],
  );

  // Recitation runs across the whole surah and the page follows it, so a
  // reading that crosses a page boundary keeps going.
  const onIndexChange = useCallback(
    (position: number) => {
      goToIndex(position);
    },
    [goToIndex],
  );

  const {
    audioRef,
    seekRef,
    elapsedRef,
    index: playingIndex,
    playing,
    visible: playerVisible,
    duration,
    rate,
    repeat,
    setRate,
    setRepeat,
    playAt,
    goTo,
    toggle: togglePlay,
    seek,
    close: closePlayer,
    onEnded,
    onDurationChange,
    onTimeUpdate,
    onPlay,
  } = useRecitation({
    count: ayahs.length,
    globalNumberAt,
    reciterId: settings.quran.reciter,
    onIndexChange,
  });

  const activeAyah =
    playingIndex === null
      ? null
      : (ayahs[playingIndex]?.numberInSurah ?? null);

  const playAyah = useCallback(
    (numberInSurah: number) => playAt(numberInSurah - 1),
    [playAt],
  );

  // Keep the recited ayah in view without yanking the page around.
  useEffect(() => {
    if (!activeAyah || !playing) return;
    const node = document.getElementById(`ayah-${activeAyah}`);
    node?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeAyah, playing, paged.page]);

  // Record where the reader has got to, so the resume card can offer it back.
  // The topmost ayah intersecting the viewport is the one being read.
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[id^="ayah-"]');
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;

        const ayah = Number(visible.target.id.replace("ayah-", ""));
        if (!Number.isFinite(ayah)) return;

        setLastRead({
          kind: "surah",
          number: surah.number,
          ayah,
          label: `${surah.englishName} ${surah.number}:${ayah}`,
        });
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0 },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [surah.number, surah.englishName, mushaf, ayahs.length, paged.page]);

  const rangeLabel = t("reader.pageRange", {
    from: paged.offset + 1,
    to: Math.min(paged.offset + pageSize, ayahs.length),
    total: ayahs.length,
  });

  return (
    <div className="relative">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <nav className="mb-8 flex items-center justify-between gap-3">
          <Link
            href="/quran"
            className="flex items-center gap-2 text-sm text-ink-dim transition-colors duration-300 hover:text-gold-ink"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="m14 6-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t("quran.allSurahs")}
          </Link>

          <ReaderControls settings={settings} />
        </nav>

        <SurahOpening
          number={surah.number}
          arabicName={surah.arabicName}
          englishName={surah.englishName}
          translatedName={surah.translatedName}
          ayahCount={surah.ayahCount}
          revelation={surah.revelation}
          showBismillah={surah.hasBismillah && surah.number !== 1}
        />

        <SurahAbout info={info} />

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => playAyah(1)}
            className="flex items-center gap-2.5 rounded-full border border-gold px-5 py-2.5 text-sm text-gold-ink transition-all duration-300 hover:bg-gold/12"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
            {t("quran.reciteSurah")}
          </button>
          <PdfButton
            title={`Surah ${surah.englishName}`}
            surahs={[
              {
                number: surah.number,
                arabicName: surah.arabicName,
                englishName: surah.englishName,
                ayahs,
              },
            ]}
            editions={editions}
          />
        </div>

        <GirihRule className="my-10" />

        <ReaderPager
          page={paged.page}
          pageCount={paged.pageCount}
          onPage={paged.setPage}
          rangeLabel={rangeLabel}
        />

        <div className="mt-8">
          {mushaf ? (
            <MushafView
              ayahs={paged.items}
              arabicSize={settings.quran.arabicSize}
              activeAyah={
                playingIndex === null
                  ? null
                  : (ayahs[playingIndex]?.globalNumber ?? null)
              }
              onSelect={(ayah) => setSheetAyah(ayah as Ayah)}
            />
          ) : (
            <div className="flex flex-col gap-2">
              {loading || failed ? (
                <p role="status" className="mb-4 text-center text-xs text-ink-faint">
                  {t(failed ? "reader.wordsFailed" : "reader.wordsLoading")}
                </p>
              ) : null}
              {paged.items.map((ayah) => (
                <AyahRow
                  key={ayah.numberInSurah}
                  ayah={ayah}
                  surahNumber={surah.number}
                  arabicSize={settings.quran.arabicSize}
                  englishEdition={englishEdition}
                  urduEdition={urduEdition}
                  showEnglish={showEnglish}
                  showUrdu={showUrdu}
                  isPlaying={playing && activeAyah === ayah.numberInSurah}
                  words={words?.get(ayah.globalNumber)}
                  wordLanguage={wordLanguage === "off" ? undefined : wordLanguage}
                  onPlay={() => {
                    if (activeAyah === ayah.numberInSurah) togglePlay();
                    else playAyah(ayah.numberInSurah);
                  }}
                  onTafsir={() => setTafsirAyah(ayah.numberInSurah)}
                />
              ))}
            </div>
          )}
        </div>

        <GirihRule className="my-10" />

        <ReaderPager
          page={paged.page}
          pageCount={paged.pageCount}
          onPage={paged.setPage}
          rangeLabel={rangeLabel}
        />

        <GirihRule className="my-10" />

        <nav className="flex items-stretch justify-between gap-3 pb-24">
          {previous ? (
            <Link
              href={`/quran/${previous.number}`}
              className="hd-card hd-lift flex flex-1 items-center gap-3 p-4"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="none" aria-hidden="true">
                <path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="min-w-0">
                <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-ink-faint">
                  {t("quran.previous")}
                </span>
                <span className="block truncate font-kufi text-sm text-ink">
                  {previous.name}
                </span>
              </span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}

          {next ? (
            <Link
              href={`/quran/${next.number}`}
              className="hd-card hd-lift flex flex-1 items-center justify-end gap-3 p-4 text-right"
            >
              <span className="min-w-0">
                <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-ink-faint">
                  {t("quran.next")}
                </span>
                <span className="block truncate font-kufi text-sm text-ink">
                  {next.name}
                </span>
              </span>
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="none" aria-hidden="true">
                <path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
        </nav>
      </div>

      <audio
        ref={audioRef}
        preload="auto"
        onEnded={onEnded}
        onPlay={onPlay}
        onTimeUpdate={onTimeUpdate}
        onDurationChange={(event) =>
          onDurationChange(event.currentTarget.duration)
        }
      />

      <AudioPlayer
        visible={playerVisible}
        playing={playing}
        ayahLabel={`${t("quran.ayah")} ${activeAyah ?? 1}`}
        surahName={surah.englishName}
        reciterId={settings.quran.reciter}
        duration={duration}
        repeat={repeat}
        rate={rate}
        atStart={(playingIndex ?? 0) <= 0}
        atEnd={(playingIndex ?? 0) >= ayahs.length - 1}
        seekRef={seekRef}
        elapsedRef={elapsedRef}
        onToggle={togglePlay}
        onPrevious={() => goTo((playingIndex ?? 0) - 1)}
        onNext={() => goTo((playingIndex ?? 0) + 1)}
        onSeek={seek}
        onReciter={(id) =>
          updateSettings((current) => ({
            ...current,
            quran: { ...current.quran, reciter: id },
          }))
        }
        onRepeat={setRepeat}
        onRate={setRate}
        onClose={closePlayer}
      />

      <AyahSheet
        ayah={sheetAyah}
        surahNumber={surah.number}
        surahName={surah.englishName}
        englishEdition={englishEdition}
        urduEdition={urduEdition}
        isPlaying={playing && activeAyah === sheetAyah?.numberInSurah}
        isBookmarked={
          sheetAyah
            ? isBookmarked(reading, surah.number, sheetAyah.numberInSurah)
            : false
        }
        onPlay={() => {
          if (!sheetAyah) return;
          if (activeAyah === sheetAyah.numberInSurah) togglePlay();
          else playAyah(sheetAyah.numberInSurah);
        }}
        onTafsir={() => {
          if (!sheetAyah) return;
          setTafsirAyah(sheetAyah.numberInSurah);
          setSheetAyah(null);
        }}
        onBookmark={() => {
          if (!sheetAyah) return;
          toggleBookmark(
            surah.number,
            sheetAyah.numberInSurah,
            `${surah.englishName} ${surah.number}:${sheetAyah.numberInSurah}`,
          );
        }}
        onClose={() => setSheetAyah(null)}
      />

      <TafsirPanel
        open={tafsirAyah !== null}
        surahNumber={surah.number}
        surahName={surah.englishName}
        ayahNumber={tafsirAyah}
        editionId={settings.quran.tafsirEdition}
        onEdition={(id) =>
          updateSettings((current) => ({
            ...current,
            quran: { ...current.quran, tafsirEdition: id },
          }))
        }
        onClose={() => setTafsirAyah(null)}
      />
    </div>
  );
}
