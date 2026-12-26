import { hisn, words } from "./audio";
import { text as t, type Clip, type Guide, type Source, type Step } from "./types";

function dua(
  title: [string, string],
  arabic: string,
  translit: string,
  meaning: [string, string],
  source: Source,
  audio?: Clip,
): Step {
  return {
    title: t(...title),
    recite: [{ arabic, translit, meaning: t(...meaning), source, audio }],
  };
}

export const duas: Guide = {
  slug: "duas",
  title: t("Everyday duas", "روزمرہ کی دعائیں"),
  arabic: "الأدعية",
  summary: t(
    "Short supplications for waking, sleeping, eating, leaving home and more, with their sources.",
    "سونے، جاگنے، کھانے، گھر سے نکلنے اور دیگر مواقع کی مختصر دعائیں، حوالوں کے ساتھ۔",
  ),
  sections: [
    {
      title: t("Through the day", "دن بھر کی دعائیں"),
      unordered: true,
      steps: [
        {
          title: t("Ayat al Kursi", "آیت الکرسی"),
          passages: [{ surah: 2, from: 255, to: 255 }],
        },
        dua(
          ["On waking", "جاگنے پر"],
          "الْحَمْدُ لِلّٰهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
          "Alhamdu lillahil ladhi ahyana bada ma amatana wa ilayhin nushur",
          ["Praise be to Allah who gave us life after taking it, and to Him is the return.", "تمام تعریف اللہ کے لیے جس نے ہمیں موت دینے کے بعد زندگی دی، اور اسی کی طرف اٹھ کر جانا ہے۔"],
          { book: "bukhari", number: 6312 },
          hisn(1),
        ),
        dua(
          ["Before sleeping", "سونے سے پہلے"],
          "بِاسْمِكَ اللّٰهُمَّ أَمُوتُ وَأَحْيَا",
          "Bismika Allahumma amutu wa ahya",
          ["In Your name, O Allah, I die and I live.", "اے اللہ! تیرے ہی نام سے مرتا ہوں اور جیتا ہوں۔"],
          { book: "bukhari", number: 6324 },
          hisn(105),
        ),
        dua(
          ["The best way to seek forgiveness, morning and evening", "سید الاستغفار، صبح و شام"],
          "اللّٰهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
          "Allahumma anta rabbi la ilaha illa ant, khalaqtani wa ana abduk, wa ana ala ahdika wa wadika mastatat, audhu bika min sharri ma sanat, abuu laka binimatika alayya, wa abuu bidhanbi faghfir li, fa innahu la yaghfirudh dhunuba illa ant",
          ["O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I keep Your covenant as far as I am able. I seek refuge in You from the evil I have done. I acknowledge Your favour and I acknowledge my sin, so forgive me, for none forgives sins but You.", "اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور جہاں تک ہو سکے تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے کے شر سے تیری پناہ مانگتا ہوں۔ تیری نعمت کا اقرار کرتا ہوں اور اپنے گناہ کا اعتراف کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہ نہیں بخش سکتا۔"],
          { book: "bukhari", number: 6306 },
          hisn(79),
        ),
        dua(
          ["Entering the toilet", "بیت الخلا جاتے وقت"],
          "اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
          "Allahumma inni audhu bika minal khubuthi wal khabaith",
          ["O Allah, I seek refuge in You from male and female devils.", "اے اللہ! میں ناپاک جنوں اور جنیوں سے تیری پناہ مانگتا ہوں۔"],
          { book: "bukhari", number: 142 },
          hisn(10),
        ),
        dua(
          ["Leaving the toilet", "بیت الخلا سے نکل کر"],
          "غُفْرَانَكَ",
          "Ghufranak",
          ["I ask Your forgiveness.", "اے اللہ! میں تیری بخشش چاہتا ہوں۔"],
          { book: "abudawud", number: 30 },
          hisn(11),
        ),
        dua(
          ["After eating", "کھانے کے بعد"],
          "الْحَمْدُ لِلّٰهِ الَّذِي أَطْعَمَنِي هٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
          "Alhamdu lillahil ladhi atamani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
          ["Praise be to Allah who fed me this and provided it without any strength or power of mine.", "تمام تعریف اللہ کے لیے جس نے مجھے یہ کھلایا اور میری کسی طاقت اور قوت کے بغیر مجھے عطا کیا۔"],
          { book: "tirmidhi", number: 3458 },
          hisn(180),
        ),
        dua(
          ["Leaving home", "گھر سے نکلتے وقت"],
          "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ",
          "Bismillah, tawakkaltu alallah, la hawla wa la quwwata illa billah",
          ["In the name of Allah, I rely on Allah. There is no power or might except with Allah.", "اللہ کے نام سے، میں نے اللہ پر بھروسا کیا، گناہ سے بچنے کی طاقت اور نیکی کی قوت اللہ ہی کی طرف سے ہے۔"],
          { book: "abudawud", number: 5095 },
          hisn(16),
        ),
        dua(
          ["Entering the mosque", "مسجد میں داخل ہوتے وقت"],
          "اللّٰهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
          "Allahummaftah li abwaba rahmatik",
          ["O Allah, open for me the doors of Your mercy.", "اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔"],
          { book: "muslim", number: 1652 },
        ),
        dua(
          ["Leaving the mosque", "مسجد سے نکلتے وقت"],
          "اللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
          "Allahumma inni asaluka min fadlik",
          ["O Allah, I ask You of Your bounty.", "اے اللہ! میں تجھ سے تیرا فضل مانگتا ہوں۔"],
          { book: "muslim", number: 1652 },
        ),
        dua(
          ["When setting out on a journey", "سواری پر سوار ہوتے وقت"],
          "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
          "Subhanal ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun",
          ["Glory be to Him who put this at our service when we could not have done it ourselves, and to our Lord we shall return.", "پاک ہے وہ ذات جس نے اسے ہمارے قابو میں کر دیا حالانکہ ہم اسے قابو میں کرنے والے نہ تھے، اور ہم اپنے رب ہی کی طرف لوٹنے والے ہیں۔"],
          { quran: [43, 13, 14] },
          words([43, 13, 12, 20], [43, 14, 1, 4]),
        ),
      ],
    },
    {
      title: t("For particular moments", "خاص مواقع کی دعائیں"),
      unordered: true,
      steps: [
        dua(
          ["For your parents", "والدین کے لیے"],
          "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
          "Rabbir hamhuma kama rabbayani saghira",
          ["My Lord, have mercy on them both as they raised me when I was small.", "اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں مجھے پالا۔"],
          { quran: [17, 24] },
          words([17, 24, 8, 12]),
        ),
        dua(
          ["For knowledge", "علم میں اضافے کے لیے"],
          "رَبِّ زِدْنِي عِلْمًا",
          "Rabbi zidni ilma",
          ["My Lord, increase me in knowledge.", "اے میرے رب! میرے علم میں اضافہ فرما۔"],
          { quran: [20, 114] },
          words([20, 114, 15, 17]),
        ),
        dua(
          ["In distress", "پریشانی میں"],
          "لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
          "La ilaha illa anta subhanaka inni kuntu minaz zalimin",
          ["There is no god but You, glory be to You. Truly I have been among the wrongdoers.", "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصور واروں میں سے تھا۔"],
          { quran: [21, 87] },
          hisn(124),
        ),
        dua(
          ["Visiting the sick", "بیمار کی عیادت پر"],
          "لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللّٰهُ",
          "La basa tahurun in sha Allah",
          ["No harm, it is a purification, if Allah wills.", "کوئی حرج نہیں، ان شاء اللہ یہ گناہوں سے پاکی کا ذریعہ ہے۔"],
          { book: "bukhari", number: 3616 },
          hisn(147),
        ),
      ],
    },
  ],
};
