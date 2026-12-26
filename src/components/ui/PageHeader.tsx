"use client";

import { Wordmark } from "@/components/ornament/Wordmark";
import { useLanguage } from "@/lib/i18n";
import type { Localized } from "@/lib/i18n-shared";

type PageHeaderProps = {
  title: Localized;
  arabic: string;
  intro?: Localized;
};

export function PageHeader({ title, arabic, intro }: PageHeaderProps) {
  const { language } = useLanguage();

  return (
    <header className="flex flex-col items-center text-center">
      <Wordmark layout="stacked" size={30} />
      <h1 className="font-kufi mt-5 text-3xl text-ink">{title[language]}</h1>
      <p dir="rtl" lang="ar" className="font-quran mt-2 text-2xl text-gold-ink">
        {arabic}
      </p>
      {intro ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-dim">
          {intro[language]}
        </p>
      ) : null}
    </header>
  );
}
