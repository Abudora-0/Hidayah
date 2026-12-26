"use client";

import Link from "next/link";

import { PageHeader } from "@/components/ui/PageHeader";
import { GUIDES } from "@/data/guide";
import { text } from "@/data/guide/types";
import { useLanguage } from "@/lib/i18n";
import { GuideNotice } from "./GuideNotice";

const TITLE = text("Guide", "رہنمائی");
const INTRO = text(
  "The essentials of a Muslim's life, step by step: for those who are new, and for anyone who wants to check something they have forgotten.",
  "ایک مسلمان کی زندگی کی ضروری باتیں، قدم بہ قدم: نئے آنے والوں کے لیے، اور ہر اس شخص کے لیے جو کوئی بھولی ہوئی بات دیکھنا چاہے۔",
);

export function GuideIndex() {
  const { language } = useLanguage();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader title={TITLE} arabic="الدليل" intro={INTRO} />
      <GuideNotice />

      <ol className="mt-10 grid gap-3 sm:grid-cols-2">
        {GUIDES.map((guide, index) => (
          <li key={guide.slug}>
            <Link href={`/guide/${guide.slug}`} className="hd-card hd-lift flex h-full gap-4 p-5">
              <span className="font-kufi text-sm tabular-nums text-gold-ink">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-kufi text-base text-ink">{guide.title[language]}</span>
                <span className="mt-1.5 block text-xs leading-relaxed text-ink-dim">
                  {guide.summary[language]}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
