"use client";

import { GUIDE_NOTE } from "@/data/guide";
import { useLanguage } from "@/lib/i18n";

const ISSUES = "https://github.com/Abudora-0/Hidayah/issues";

export function GuideNotice() {
  const { t, language } = useLanguage();

  return (
    <aside className="mt-8 rounded-[14px] border border-gold/40 bg-gold/5 px-5 py-4">
      <h2 className="font-kufi text-sm text-gold-ink">{t("guide.noticeTitle")}</h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-dim">{GUIDE_NOTE[language]}</p>
      <a
        href={ISSUES}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-2 inline-block text-xs text-gold-ink underline-offset-4 hover:underline"
      >
        {t("guide.report")}
      </a>
    </aside>
  );
}
