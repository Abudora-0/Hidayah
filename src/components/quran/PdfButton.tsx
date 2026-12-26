"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { useLanguage } from "@/lib/i18n";
import { BISMILLAH, type Ayah } from "@/lib/quran";

export type PrintSurah = {
  number: number;
  arabicName: string;
  englishName: string;
  ayahs: Ayah[];
};

type PdfButtonProps = {
  /** Also becomes the suggested file name. */
  title: string;
  surahs: PrintSurah[];
  /** Translations to include. With none, the Arabic runs as continuous text. */
  editions: string[];
};

function Sheet({ title, surahs, editions }: PdfButtonProps) {
  return (
    <div className="hd-print" dir="ltr">
      <h1 className="font-kufi mb-6 text-center text-xl">{title}</h1>

      {surahs.map((surah) => (
        <section key={surah.number} className="mb-8">
          <header className="mb-4 break-inside-avoid break-after-avoid text-center">
            <h2 lang="ar" dir="rtl" className="font-quran text-2xl">
              {surah.arabicName}
            </h2>
            <p className="text-xs">
              {surah.number}. {surah.englishName}
            </p>
            {surah.number !== 1 &&
            surah.number !== 9 &&
            surah.ayahs[0]?.numberInSurah === 1 ? (
              <p lang="ar" dir="rtl" className="font-quran mt-2 text-xl">
                {BISMILLAH}
              </p>
            ) : null}
          </header>

          {editions.length === 0 ? (
            <p lang="ar" dir="rtl" className="font-quran text-justify text-[22pt]">
              {surah.ayahs.map((ayah) => (
                <span key={ayah.globalNumber}>{ayah.arabic} </span>
              ))}
            </p>
          ) : (
            surah.ayahs.map((ayah) => (
              <div key={ayah.globalNumber} className="mb-4 break-inside-avoid">
                <p lang="ar" dir="rtl" className="font-quran text-[20pt]">
                  {ayah.arabic}
                </p>
                {editions.map((id) => {
                  const urdu = id.startsWith("ur");
                  return ayah.translations[id] ? (
                    <p
                      key={id}
                      lang={urdu ? "ur" : "en"}
                      dir={urdu ? "rtl" : "ltr"}
                      className={
                        urdu ? "font-urdu text-[12pt]" : "mt-1 text-[10.5pt] leading-relaxed"
                      }
                    >
                      {ayah.translations[id]}
                    </p>
                  ) : null;
                })}
              </div>
            ))
          )}
        </section>
      ))}

      <p className="text-center text-[8pt]">
        Hidayah. Arabic text from Quran.com, translations from Al Quran Cloud.
      </p>
    </div>
  );
}

/**
 * Saves a surah or para through the browser's own print dialog. That is what
 * keeps the Nastaleeq joined and placed correctly, which PDF libraries do not.
 */
export function PdfButton(props: PdfButtonProps) {
  const { t } = useLanguage();
  const [request, setRequest] = useState(0);
  const { title } = props;

  useEffect(() => {
    if (!request) return;

    const previousTitle = document.title;
    const done = () => setRequest(0);
    window.addEventListener("afterprint", done);

    let cancelled = false;
    // A frame first, so the sheet has asked for its fonts.
    const frame = requestAnimationFrame(() => {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        document.title = title;
        window.print();
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("afterprint", done);
      document.title = previousTitle;
    };
  }, [request, title]);

  return (
    <>
      <button
        type="button"
        onClick={() => setRequest((count) => count + 1)}
        title={t("reader.pdfHint")}
        className="flex items-center gap-2.5 rounded-full border border-line px-5 py-2.5 text-sm text-ink-dim transition-all duration-300 hover:border-gold hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none" aria-hidden="true">
          <path
            d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {t("reader.pdf")}
      </button>

      {request ? createPortal(<Sheet {...props} />, document.body) : null}
    </>
  );
}
