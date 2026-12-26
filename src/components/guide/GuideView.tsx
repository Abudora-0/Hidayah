"use client";

import Link from "next/link";

import { PageHeader } from "@/components/ui/PageHeader";
import { passageKey } from "@/data/guide";
import type { Guide, Section, Step } from "@/data/guide/types";
import type { LoadedPassage } from "@/lib/guide-passages";
import { useLanguage } from "@/lib/i18n";
import { GuideFigure } from "./GuideFigure";
import { GuideNotice } from "./GuideNotice";
import { PassagePlayer } from "./PassagePlayer";
import { RecitationBlock } from "./RecitationBlock";

type Neighbour = Pick<Guide, "slug" | "title"> | undefined;

type GuideViewProps = {
  guide: Guide;
  passages: Record<string, LoadedPassage>;
  previous: Neighbour;
  next: Neighbour;
};

function StepItem({
  step,
  number,
  passages,
}: {
  step: Step;
  number?: number;
  passages: Record<string, LoadedPassage>;
}) {
  const { language } = useLanguage();

  return (
    <li className="flex gap-3 sm:gap-4">
      {number ? (
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line-strong font-kufi text-xs tabular-nums text-gold-ink">
          {number}
        </span>
      ) : null}

      <div className="min-w-0 flex-1">
        <h3 className="font-kufi text-base text-ink">{step.title[language]}</h3>
        {step.body ? (
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            {step.body[language]}
          </p>
        ) : null}

        {step.figure ? (
          <div className="mt-4">
            <GuideFigure name={step.figure} />
          </div>
        ) : null}

        {step.recite || step.passages ? (
          <div className="mt-4 flex flex-col gap-3">
            {step.recite?.map((recitation) => (
              <RecitationBlock key={recitation.arabic} recitation={recitation} />
            ))}
            {step.passages?.map((passage) => (
              <PassagePlayer key={passageKey(passage)} passage={passages[passageKey(passage)]} />
            ))}
          </div>
        ) : null}
      </div>
    </li>
  );
}

function GuideSection({
  section,
  id,
  passages,
}: {
  section: Section;
  id: string;
  passages: Record<string, LoadedPassage>;
}) {
  const { language } = useLanguage();
  const { title, intro, table, steps, unordered, points, note } = section;

  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-kufi text-xl text-gold-ink">{title[language]}</h2>
      {intro ? (
        <p className="mt-3 text-sm leading-relaxed text-ink-dim">{intro[language]}</p>
      ) : null}

      {table ? (
        <div className="hd-card mt-5 overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-line">
                {table.head.map((cell) => (
                  <th key={cell.en} scope="col" className="px-3 py-3 text-start font-kufi text-xs font-normal text-ink-faint">
                    {cell[language]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0].en} className="border-b border-line last:border-0">
                  {row.map((cell, index) => (
                    <td key={index} className={`px-3 py-3 ${index === 0 ? "text-ink" : "text-ink-dim"}`}>
                      {cell[language]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {steps ? (
        <ol className="mt-5 flex flex-col gap-7">
          {steps.map((step, index) => (
            <StepItem
              key={step.title.en}
              step={step}
              number={unordered ? undefined : index + 1}
              passages={passages}
            />
          ))}
        </ol>
      ) : null}

      {points ? (
        <ul className="mt-5 flex flex-col gap-2.5">
          {points.map((point) => (
            <li key={point.en} className="flex gap-3 text-sm leading-relaxed text-ink-dim">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              <span>{point[language]}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {note ? (
        <p className="mt-4 border-s-2 border-line-strong ps-4 text-xs leading-relaxed text-ink-faint">
          {note[language]}
        </p>
      ) : null}
    </section>
  );
}

export function GuideView({ guide, passages, previous, next }: GuideViewProps) {
  const { t, language } = useLanguage();

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <PageHeader title={guide.title} arabic={guide.arabic} intro={guide.summary} />
      <GuideNotice />

      {guide.sections.length > 2 ? (
        <nav aria-label={t("guide.contents")} className="mt-8 flex flex-wrap justify-center gap-2">
          {guide.sections.map((section, index) => (
            <a
              key={section.title.en}
              href={`#part-${index + 1}`}
              className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-dim transition-colors hover:border-gold hover:text-gold-ink"
            >
              {section.title[language]}
            </a>
          ))}
        </nav>
      ) : null}

      <div className="mt-10 flex flex-col gap-10">
        {guide.sections.map((section, index) => (
          <GuideSection
            key={section.title.en}
            id={`part-${index + 1}`}
            section={section}
            passages={passages}
          />
        ))}
      </div>

      <nav className="mt-12 grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link href={`/guide/${previous.slug}`} className="hd-card hd-lift p-4">
            <span className="block text-[0.68rem] text-ink-faint">{t("guide.previous")}</span>
            <span className="mt-1 block font-kufi text-sm text-ink">{previous.title[language]}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/guide/${next.slug}`} className="hd-card hd-lift p-4 text-end">
            <span className="block text-[0.68rem] text-ink-faint">{t("guide.next")}</span>
            <span className="mt-1 block font-kufi text-sm text-ink">{next.title[language]}</span>
          </Link>
        ) : null}
      </nav>

      <p className="mt-6 text-center">
        <Link href="/guide" className="text-xs text-gold-ink hover:underline">
          {t("guide.all")}
        </Link>
      </p>
    </div>
  );
}
