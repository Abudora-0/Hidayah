"use client";

import { useEffect, useState } from "react";

import type { Language } from "./i18n-shared";

const API = "https://api.quran.com/api/v4/verses";
const AUDIO = "https://audio.qurancdn.com/";

export type Word = { arabic: string; meaning: string; audio: string | null };

/** Keyed by global ayah number. */
export type WordsByAyah = Map<number, Word[]>;

type Verse = {
  id: number;
  words: {
    char_type_name: string;
    text_indopak: string;
    audio_url: string | null;
    translation: { text: string | null };
  }[];
};

const cache = new Map<string, Promise<WordsByAyah>>();

function toWords(verse: Verse): Word[] {
  return verse.words
    .filter((word) => word.char_type_name === "word")
    .map((word) => ({
      // A few special spaces the font has no glyph for.
      arabic: word.text_indopak.replace(/[\u2002\u2003\u200B\uFEFF]/g, " ").trim(),
      meaning: word.translation.text ?? "",
      audio: word.audio_url ? AUDIO + word.audio_url : null,
    }));
}

function load(scope: string, language: Language) {
  const url = `${API}/${scope}?words=true&per_page=1000&language=${language}&word_fields=text_indopak`;
  let pending = cache.get(url);

  if (!pending) {
    pending = fetch(url).then(async (res) => {
      if (!res.ok) throw new Error(`Word meanings unavailable (${res.status})`);
      const body = (await res.json()) as { verses: Verse[] };
      return new Map(body.verses.map((verse) => [verse.id, toWords(verse)]));
    });
    // A failure should not be remembered.
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }

  return pending;
}

/** Word by word meanings for a surah or a para, fetched only when asked for. */
export function useWords(scope: string, language: Language | "off") {
  const key = language === "off" ? null : `${scope}:${language}`;
  const [loaded, setLoaded] = useState<{
    key: string;
    words: WordsByAyah | null;
  } | null>(null);

  useEffect(() => {
    if (language === "off") return;
    const wanted = `${scope}:${language}`;
    let cancelled = false;

    load(scope, language)
      .then((words) => !cancelled && setLoaded({ key: wanted, words }))
      .catch(() => !cancelled && setLoaded({ key: wanted, words: null }));

    return () => {
      cancelled = true;
    };
  }, [scope, language]);

  const current = loaded && loaded.key === key ? loaded : null;

  return {
    words: current?.words ?? null,
    loading: key !== null && !current,
    failed: current !== null && current.words === null,
  };
}
