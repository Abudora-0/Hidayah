import { describe, expect, it, vi } from "vitest";

vi.mock("@/data/hadith", () => ({ HADITH_BOOKS: [] }));
vi.mock("../hadith", () => ({ getChapters: () => [] }));

import { interleave, matcher, searchForm } from "../hadith-search";

const row = (text: string, number = 1) => ({ number, plain: searchForm(text) });

describe("matcher", () => {
  it("needs every word, in any order and case", () => {
    const matches = matcher("Actions intentions");
    expect(matches(row("Actions are judged by intentions"))).toBe(true);
    expect(matches(row("Actions alone"))).toBe(false);
  });

  it("finds a hadith by its number", () => {
    expect(matcher("8")(row("anything", 8))).toBe(true);
    expect(matcher("8")(row("8 camels", 9))).toBe(false);
  });

  it("ignores vowel marks and Urdu keyboard letter forms", () => {
    expect(matcher("بنی الاسلام")(row("بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ"))).toBe(true);
  });
});

describe("interleave", () => {
  it("takes from each list in turn up to the limit", () => {
    expect(interleave([[1, 2, 3], [4], [5, 6]], 5)).toEqual([1, 4, 5, 2, 6]);
  });
});
