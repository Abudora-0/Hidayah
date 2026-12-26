import type { Localized } from "@/lib/i18n-shared";

export type HadithBook = {
  /** Matches the edition names of the dataset, as in eng-bukhari. */
  id: string;
  name: Localized;
  arabicName: string;
  compiler: Localized;
  /** Not every collection has an Urdu translation in the dataset. */
  hasUrdu: boolean;
};

export const HADITH_BOOKS: HadithBook[] = [
  {
    id: "bukhari",
    name: { en: "Sahih al Bukhari", ur: "صحیح بخاری" },
    arabicName: "صحيح البخاري",
    compiler: { en: "Imam Muhammad al Bukhari", ur: "امام محمد بن اسماعیل بخاری" },
    hasUrdu: true,
  },
  {
    id: "muslim",
    name: { en: "Sahih Muslim", ur: "صحیح مسلم" },
    arabicName: "صحيح مسلم",
    compiler: { en: "Imam Muslim ibn al Hajjaj", ur: "امام مسلم بن حجاج" },
    hasUrdu: true,
  },
  {
    id: "abudawud",
    name: { en: "Sunan Abu Dawud", ur: "سنن ابو داؤد" },
    arabicName: "سنن أبي داود",
    compiler: { en: "Imam Abu Dawud al Sijistani", ur: "امام ابو داؤد سجستانی" },
    hasUrdu: true,
  },
  {
    id: "tirmidhi",
    name: { en: "Jami at Tirmidhi", ur: "جامع ترمذی" },
    arabicName: "جامع الترمذي",
    compiler: { en: "Imam Abu Isa al Tirmidhi", ur: "امام ابو عیسیٰ ترمذی" },
    hasUrdu: true,
  },
  {
    id: "nasai",
    name: { en: "Sunan an Nasai", ur: "سنن نسائی" },
    arabicName: "سنن النسائي",
    compiler: { en: "Imam Ahmad al Nasai", ur: "امام احمد بن شعیب نسائی" },
    hasUrdu: true,
  },
  {
    id: "ibnmajah",
    name: { en: "Sunan Ibn Majah", ur: "سنن ابن ماجہ" },
    arabicName: "سنن ابن ماجه",
    compiler: { en: "Imam Ibn Majah", ur: "امام ابن ماجہ" },
    hasUrdu: true,
  },
  {
    id: "malik",
    name: { en: "Muwatta Malik", ur: "موطا امام مالک" },
    arabicName: "موطأ مالك",
    compiler: { en: "Imam Malik ibn Anas", ur: "امام مالک بن انس" },
    hasUrdu: true,
  },
  {
    id: "nawawi",
    name: { en: "Forty Hadith of an Nawawi", ur: "اربعین نووی" },
    arabicName: "الأربعون النووية",
    compiler: { en: "Imam al Nawawi", ur: "امام نووی" },
    hasUrdu: false,
  },
  {
    id: "qudsi",
    name: { en: "Forty Hadith Qudsi", ur: "چالیس احادیث قدسیہ" },
    arabicName: "الأحاديث القدسية",
    compiler: { en: "A selection of sacred narrations", ur: "احادیث قدسیہ کا انتخاب" },
    hasUrdu: false,
  },
  {
    id: "dehlawi",
    name: { en: "Forty Hadith of Shah Waliullah", ur: "اربعین شاہ ولی اللہ" },
    arabicName: "أربعين الدهلوي",
    compiler: { en: "Shah Waliullah Dehlawi", ur: "شاہ ولی اللہ محدث دہلوی" },
    hasUrdu: false,
  },
];

export function findHadithBook(id: string) {
  return HADITH_BOOKS.find((book) => book.id === id);
}
