"use client";

import { useEffect, useMemo, useState } from "react";

import type { Ayah } from "./quran";

/** Verse text keyed by global ayah number. */
type Edition = Map<number, string>;

/** Fetches one translation edition, straight from the open API. */
async function fetchEdition(scope: string, id: string): Promise<Edition> {
  const res = await fetch(`https://api.alquran.cloud/v1/${scope}/${id}`);
  if (!res.ok) throw new Error(`Edition unavailable (${res.status})`);
  const body = (await res.json()) as {
    data: { ayahs: { number: number; text: string }[] };
  };
  return new Map(body.data.ayahs.map((ayah) => [ayah.number, ayah.text]));
}

/**
 * Adds any chosen translation the server did not preload.
 *
 * @param scope "surah/2" or "juz/30".
 * @param wanted The editions currently switched on.
 * @param loaded The editions already on the ayahs.
 */
export function useTranslations<T extends Ayah>(
  scope: string,
  ayahs: T[],
  wanted: string[],
  loaded: string[],
): T[] {
  const [extra, setExtra] = useState<Record<string, Edition>>({});
  const missing = wanted
    .filter((id) => !loaded.includes(id) && !(id in extra))
    .join(",");

  useEffect(() => {
    if (!missing) return;
    let cancelled = false;

    Promise.all(
      missing
        .split(",")
        .map(async (id) => [id, await fetchEdition(scope, id)] as const),
    )
      .then((pairs) => {
        if (cancelled) return;
        setExtra((current) => ({ ...current, ...Object.fromEntries(pairs) }));
      })
      // The reader still shows Arabic and whatever else loaded.
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [scope, missing]);

  return useMemo(() => {
    const editions = Object.entries(extra);
    if (editions.length === 0) return ayahs;

    return ayahs.map((ayah) => {
      const translations = { ...ayah.translations };
      for (const [id, verses] of editions) {
        const text = verses.get(ayah.globalNumber);
        if (text) translations[id] = text;
      }
      return { ...ayah, translations };
    });
  }, [ayahs, extra]);
}
