"use client";

import { useState } from "react";

import { useLanguage } from "@/lib/i18n";
import {
  LANGUAGES,
  LANGUAGE_DIRECTION,
  LANGUAGE_LABELS,
  type Language,
} from "@/lib/i18n-shared";
import type { SurahInfoByLanguage } from "@/lib/surah-info";

/** The introduction to a surah: a summary, with the full account on request. */
export function SurahAbout({ info }: { info: SurahInfoByLanguage }) {
  const { language, t } = useLanguage();
  const [chosen, setChosen] = useState<Language | null>(null);
  const [expanded, setExpanded] = useState(false);

  const shown = chosen ?? language;
  const entry = info[shown] ?? info.en;
  if (!entry) return null;

  const contentLanguage = info[shown] ? shown : "en";
  const urdu = contentLanguage === "ur";
  const body = urdu ? "font-urdu text-[1.05rem]" : "text-[0.92rem] leading-relaxed";

  return (
    <section className="hd-card mt-6 p-5 sm:p-7" aria-label={t("surah.about")}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-kufi text-sm uppercase tracking-[0.24em] text-ink-faint">
          {t("surah.about")}
        </h2>
        <div className="flex gap-1 rounded-full border border-line p-1" role="group">
          {LANGUAGES.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setChosen(option)}
              aria-pressed={contentLanguage === option}
              lang={option}
              className={`rounded-full px-3 py-1 text-xs transition-colors duration-300 ${
                contentLanguage === option
                  ? "bg-gold text-on-gold"
                  : "text-ink-dim hover:text-ink"
              }`}
            >
              {LANGUAGE_LABELS[option].native}
            </button>
          ))}
        </div>
      </div>

      <div
        dir={LANGUAGE_DIRECTION[contentLanguage]}
        lang={contentLanguage}
        className="mt-4"
      >
        {expanded ? (
          <div className="flex flex-col gap-3">
            {entry.blocks.map((block, index) =>
              block.kind === "heading" ? (
                <h3 key={index} className={`${urdu ? "font-urdu text-lg" : "font-kufi text-base"} mt-3 text-gold-ink first:mt-0`}>
                  {block.text}
                </h3>
              ) : (
                <p
                  key={index}
                  className={`${body} whitespace-pre-line text-ink-dim ${
                    block.kind === "item" ? "border-s-2 border-line ps-4" : ""
                  }`}
                >
                  {block.text}
                </p>
              ),
            )}
          </div>
        ) : (
          <p className={`${body} text-ink-dim`}>{entry.summary}</p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="rounded-full border border-line px-4 py-2 text-xs text-ink-dim transition-colors duration-300 hover:border-gold hover:text-ink"
        >
          {expanded ? t("surah.showLess") : t("surah.readFull")}
        </button>
        <p className="text-[0.66rem] text-ink-faint" dir="auto">
          {entry.source}
        </p>
      </div>
    </section>
  );
}
