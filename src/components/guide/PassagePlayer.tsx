"use client";

import { useCallback, useEffect, useId } from "react";

import type { LoadedPassage } from "@/lib/guide-passages";
import { useLanguage } from "@/lib/i18n";
import { BISMILLAH } from "@/lib/quran";
import { useRecitation } from "@/lib/recitation";
import { useSettings } from "@/lib/settings";

// Only one passage should be heard at a time.
const STARTED = "hidayah:passage-started";

export function PassagePlayer({ passage }: { passage: LoadedPassage }) {
  const { t, language } = useLanguage();
  const reciterId = useSettings().quran.reciter;
  const id = useId();

  const { verses } = passage;
  const globalNumberAt = useCallback(
    (index: number) => verses[index]?.globalNumber,
    [verses],
  );

  const {
    audioRef,
    index,
    playing,
    repeat,
    setRepeat,
    playAt,
    toggle,
    close,
    onEnded,
    onPlay,
  } = useRecitation({ count: verses.length, globalNumberAt, reciterId });

  useEffect(() => {
    function stopIfOther(event: Event) {
      if ((event as CustomEvent<string>).detail !== id) close();
    }
    window.addEventListener(STARTED, stopIfOther);
    return () => window.removeEventListener(STARTED, stopIfOther);
  }, [id, close]);

  function announce() {
    window.dispatchEvent(new CustomEvent(STARTED, { detail: id }));
  }

  function playFrom(next: number) {
    announce();
    playAt(next);
  }

  function playOrPause() {
    if (playing) return toggle();
    if (index === null || audioRef.current?.ended) return playFrom(0);
    announce();
    toggle();
  }

  return (
    <div className="hd-card overflow-hidden">
      <audio ref={audioRef} preload="none" onEnded={onEnded} onPlay={onPlay} />

      <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
        <button
          type="button"
          onClick={playOrPause}
          className="flex items-center gap-2 rounded-full border border-line-strong px-4 py-1.5 text-xs text-gold-ink transition-colors hover:border-gold"
        >
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
            {playing ? (
              <path d="M8 5h3v14H8zM13 5h3v14h-3z" />
            ) : (
              <path d="M8 5.5v13l11-6.5z" />
            )}
          </svg>
          {playing ? t("guide.pause") : t("guide.listen")}
        </button>

        <button
          type="button"
          aria-pressed={repeat}
          onClick={() => setRepeat((value) => !value)}
          className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
            repeat
              ? "border-gold text-gold-ink"
              : "border-line text-ink-faint hover:text-ink"
          }`}
        >
          {t("guide.repeat")}
        </button>

        <span className="ms-auto text-xs text-ink-faint">
          {language === "ur" ? (
            <span lang="ar" className="font-quran">
              {passage.arabicName}
            </span>
          ) : (
            passage.name
          )}
          <span className="tabular-nums"> · {passage.surah}</span>
        </span>
      </div>

      <div className="flex flex-col gap-1 p-2">
        {passage.bismillah ? (
          <p dir="rtl" lang="ar" className="font-quran pt-2 text-center text-xl text-ink-dim">
            {BISMILLAH}
          </p>
        ) : null}

        {verses.map((verse, position) => (
          <button
            key={verse.number}
            type="button"
            onClick={() => playFrom(position)}
            aria-label={t("guide.playVerse", { number: verse.number })}
            aria-current={index === position}
            className={`block w-full rounded-xl px-3 py-4 text-center transition-colors ${
              index === position ? "bg-gold/10" : "hover:bg-surface-1/60"
            }`}
          >
            <span dir="rtl" lang="ar" className="font-quran block text-[1.7rem] text-ink">
              {verse.arabic}
            </span>
            {verse.translit ? (
              <span dir="ltr" lang="ar-Latn" className="mt-3 block text-sm italic text-gold-ink">
                {verse.translit}
              </span>
            ) : null}
            <span
              lang={language}
              className={`mt-2 block text-sm text-ink-dim ${language === "ur" ? "font-urdu" : "leading-relaxed"}`}
            >
              {verse.meaning[language]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
