/**
 * Writes src/data/hadith-chapters.json from the open Hadith dataset.
 *
 * The dataset's own index is about 10 MB because it also lists every grading,
 * which is far too much to fetch for a table of contents. The chapters never
 * change, so a small copy is committed instead.
 *
 * The dataset also files a few hundred hadith under chapter zero although they
 * sit in the middle of a later chapter. They are listed here as that chapter's
 * extras, since its own file leaves them out.
 */
import { writeFileSync } from "node:fs";

const BASE = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1";
const BOOKS = [
  "bukhari",
  "muslim",
  "abudawud",
  "tirmidhi",
  "nasai",
  "ibnmajah",
  "malik",
  "nawawi",
  "qudsi",
  "dehlawi",
];

const index = {};

for (const book of BOOKS) {
  const res = await fetch(`${BASE}/editions/eng-${book}.min.json`);
  if (!res.ok) throw new Error(`${book}: ${res.status}`);
  const { metadata, hadiths } = await res.json();

  const chapters = new Map(
    Object.entries(metadata.sections)
      .filter(([, title]) => title.trim())
      .map(([number, title]) => [
        Number(number),
        { number: Number(number), title: title.trim(), count: 0, extra: [] },
      ]),
  );

  let current;
  for (const { hadithnumber, reference } of hadiths) {
    // Chapter zero is only genuine before the first chapter proper.
    const stray = reference.book === 0 && current !== undefined && current.number !== 0;
    const own = stray ? undefined : chapters.get(reference.book);
    current = own ?? current;
    if (!current) continue;
    current.count += 1;
    if (!own) current.extra.push(hadithnumber);
  }

  index[book] = [...chapters.values()].filter((chapter) => chapter.count > 0);

  const extras = index[book].map((chapter) => chapter.extra.length);
  console.log(book, index[book].length, "chapters, extras max", Math.max(...extras));
}

writeFileSync("src/data/hadith-chapters.json", `${JSON.stringify(index)}\n`);
