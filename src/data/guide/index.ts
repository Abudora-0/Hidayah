import { duas } from "./duas";
import { fasting, zakat } from "./fasting-zakat";
import { hajj } from "./hajj";
import { kalimas } from "./kalimas";
import { newMuslim } from "./new-muslim";
import { ghusl, tayammum, wudu } from "./purification";
import { salah, surahs } from "./salah";
import { janazah, specialPrayers } from "./special-prayers";
import { text, type Guide, type Passage } from "./types";

/** In the order a newcomer would want them. */
export const GUIDES: Guide[] = [
  newMuslim,
  kalimas,
  wudu,
  ghusl,
  tayammum,
  salah,
  surahs,
  specialPrayers,
  janazah,
  fasting,
  zakat,
  hajj,
  duas,
];

export const GUIDE_NOTE = text(
  "These guides follow the Hanafi method. They were put together with care, but there may be mistakes in the text, translations, transliterations, drawings or recordings. Use them as a reference, do not rely on them blindly, and check anything that matters with a scholar you trust. They are not a fatwa.",
  "یہ رہنمائی فقہ حنفی کے مطابق ہے۔ اسے احتیاط سے تیار کیا گیا ہے، پھر بھی متن، ترجمے، تلفظ، تصویروں یا آڈیو میں غلطی ہو سکتی ہے۔ اسے حوالے کے طور پر استعمال کریں، آنکھ بند کر کے بھروسا نہ کریں، اور اہم مسئلہ کسی قابل اعتماد عالم سے تصدیق کر لیں۔ یہ فتویٰ نہیں ہے۔",
);

export function findGuide(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function passageKey({ surah, from, to }: Passage) {
  return `${surah}:${from ?? ""}:${to ?? ""}`;
}

/** Every Quran passage a guide shows, each listed once. */
export function guidePassages(guide: Guide): Passage[] {
  const all = guide.sections.flatMap(
    (section) => section.steps?.flatMap((step) => step.passages ?? []) ?? [],
  );
  return [...new Map(all.map((p) => [passageKey(p), p])).values()];
}
