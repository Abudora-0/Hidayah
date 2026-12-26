import { describe, expect, it } from "vitest";

import {
  ayahAudioUrl,
  copyableArabic,
  withoutDiacritics,
} from "../quran";

const BISMILLAH = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";

describe("withoutDiacritics", () => {
  it("removes vowel marks but keeps every letter", () => {
    expect(withoutDiacritics(BISMILLAH)).toBe("بسم الله الرحمن الرحيم");
  });

  it("does not collapse distinct verses to the same bare form", () => {
    const tawbah = withoutDiacritics("بَرَآءَةٌۭ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ");
    const ikhlas = withoutDiacritics("قُلْ هُوَ ٱللَّهُ أَحَدٌ");
    expect(tawbah).not.toBe(ikhlas);
    expect(tawbah).not.toBe(withoutDiacritics(BISMILLAH));
    expect(ikhlas).toBe("قل هو الله أحد");
  });
});

describe("copyableArabic", () => {
  it("drops the end mark and the font only numbering glyph", () => {
    const verse = "قُلْ هُوَ اللّٰهُ اَحَدٌ \u06df\u06da\uf500";
    expect(copyableArabic(verse)).toBe("قُلْ هُوَ اللّٰهُ اَحَدٌ");
  });

  it("leaves ordinary text alone", () => {
    expect(copyableArabic(BISMILLAH)).toBe(BISMILLAH);
  });
});

describe("ayahAudioUrl", () => {
  it("builds the per ayah url from the global ayah number", () => {
    expect(ayahAudioUrl("ar.alafasy", 6222)).toBe(
      "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6222.mp3",
    );
  });
});
