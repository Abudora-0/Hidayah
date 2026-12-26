"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { Clip, Recitation, Source } from "@/data/guide/types";
import { findHadithBook } from "@/data/hadith";
import { useLanguage } from "@/lib/i18n";
import { playClips } from "@/lib/recitation";

function SourceLink({ source }: { source: Source }) {
  const { t, language } = useLanguage();

  let href: string;
  let label: string;

  if ("quran" in source) {
    const [surah, from, to] = source.quran;
    href = `/quran/${surah}#ayah-${from}`;
    label = t("guide.quran", { ref: `${surah}:${from}${to ? `-${to}` : ""}` });
  } else {
    href = `/hadith/${source.book}?q=${source.number}`;
    label = `${findHadithBook(source.book)?.name[language]} ${source.number}`;
  }

  return (
    <Link href={href} className="text-[0.68rem] text-ink-faint underline-offset-4 hover:text-gold-ink hover:underline">
      {label}
    </Link>
  );
}

function Listen({ clip }: { clip: Clip }) {
  const { t, language } = useLanguage();
  const [playing, setPlaying] = useState(false);

  const stop = useRef<(() => void) | null>(null);

  // Leaving the page should not leave it talking.
  useEffect(() => () => stop.current?.(), []);

  function toggle() {
    if (playing) return stop.current?.();
    stop.current = playClips(clip.urls, () => setPlaying(false));
    setPlaying(true);
  }

  return (
    <div className="mt-4 flex flex-col items-center gap-1.5">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs transition-colors hover:border-gold hover:text-ink ${
          playing ? "border-gold text-ink" : "border-line text-ink-dim"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-3 w-3 text-gold" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5.2v13.6L19 12z"} />
        </svg>
        {t(playing ? "guide.pause" : "guide.listen")}
      </button>
      {clip.note ? (
        <p className="text-[0.68rem] text-ink-faint">{clip.note[language]}</p>
      ) : null}
      <a
        href={clip.href}
        target="_blank"
        rel="noreferrer"
        className="text-[0.62rem] text-ink-faint underline-offset-4 hover:text-gold-ink hover:underline"
      >
        {t("guide.audioBy", { source: clip.credit[language] })}
      </a>
    </div>
  );
}

export function RecitationBlock({ recitation }: { recitation: Recitation }) {
  const { t, language } = useLanguage();
  const { arabic, translit, meaning, times, source, audio } = recitation;

  return (
    <figure className="hd-card px-4 py-5 text-center">
      <p dir="rtl" lang="ar" className="font-quran text-[1.6rem] text-ink">
        {arabic}
      </p>
      <p dir="ltr" lang="ar-Latn" className="mt-3 text-sm italic text-gold-ink">
        {translit}
      </p>
      <p
        lang={language}
        className={`mt-2 text-sm text-ink-dim ${language === "ur" ? "font-urdu" : "leading-relaxed"}`}
      >
        {meaning[language]}
      </p>
      {audio ? <Listen clip={audio} /> : null}
      {times || source ? (
        <figcaption className="mt-3 flex items-center justify-center gap-3">
          {times ? (
            <span className="rounded-full border border-line px-2.5 py-0.5 text-[0.68rem] text-gold-ink">
              {t("guide.times", { count: times })}
            </span>
          ) : null}
          {source ? <SourceLink source={source} /> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
