import { hisn } from "./audio";
import { text as t, type Guide, type Recitation } from "./types";

const talbiyah: Recitation = {
  audio: hisn(233),
  arabic:
    "لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
  translit:
    "Labbayk Allahumma labbayk, labbayka la sharika laka labbayk, innal hamda wan nimata laka wal mulk, la sharika lak",
  meaning: t(
    "Here I am, O Allah, here I am. You have no partner, here I am. All praise, favour and dominion are Yours. You have no partner.",
    "حاضر ہوں اے اللہ! حاضر ہوں۔ حاضر ہوں، تیرا کوئی شریک نہیں، حاضر ہوں۔ بے شک ہر تعریف، ہر نعمت اور بادشاہی تیری ہی ہے، تیرا کوئی شریک نہیں۔",
  ),
  source: { book: "bukhari", number: 1549 },
};

const tahlil: Recitation = {
  audio: hisn(93),
  arabic:
    "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
  translit:
    "La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamdu wa huwa ala kulli shayin qadir",
  meaning: t(
    "There is no god but Allah, alone, with no partner. His is the dominion and His the praise, and He has power over all things.",
    "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کی تعریف، اور وہ ہر چیز پر قادر ہے۔",
  ),
};

export const hajj: Guide = {
  slug: "hajj",
  title: t("Hajj and Umrah", "حج اور عمرہ"),
  arabic: "الحج والعمرة",
  summary: t(
    "Umrah and the five days of Hajj in order, with what to recite along the way.",
    "عمرہ اور حج کے پانچ دن ترتیب سے، ہر مقام کی دعاؤں کے ساتھ۔",
  ),
  sections: [
    {
      title: t("Before you go", "سفر سے پہلے"),
      intro: t(
        "Hajj is obligatory once in a lifetime for a Muslim who has the health and the means. There are three forms: Tamattu (Umrah, then a break, then Hajj), Qiran (both in one ihram) and Ifrad (Hajj alone). Most pilgrims from abroad do Tamattu, described here.",
        "صحت اور استطاعت رکھنے والے مسلمان پر زندگی میں ایک بار حج فرض ہے۔ حج کی تین قسمیں ہیں: تمتع (پہلے عمرہ، پھر احرام کھول کر حج)، قران (ایک ہی احرام میں دونوں) اور افراد (صرف حج)۔ باہر سے آنے والے اکثر حاجی تمتع کرتے ہیں، یہاں وہی بیان ہے۔",
      ),
    },
    {
      title: t("Umrah", "عمرہ کا طریقہ"),
      steps: [
        {
          title: t("Enter ihram", "احرام باندھیں"),
          body: t(
            "Before the miqat, bathe, and men wear two plain unstitched cloths. Women wear modest clothes. Pray two rakats, then intend Umrah and begin the talbiyah.",
            "میقات سے پہلے غسل کریں، مرد دو بغیر سلی چادریں پہنیں، خواتین پردے کا لباس۔ دو رکعت نفل پڑھیں، عمرے کی نیت کریں اور تلبیہ شروع کریں۔",
          ),
          recite: [
            {
              arabic: "لَبَّيْكَ اللّٰهُمَّ عُمْرَةً",
              translit: "Labbayk Allahumma umrah",
              meaning: t("Here I am, O Allah, for Umrah.", "حاضر ہوں اے اللہ! عمرے کے لیے۔"),
            },
            talbiyah,
          ],
        },
        {
          title: t("Tawaf", "طواف"),
          figure: "tawaf",
          body: t(
            "In wudu, circle the Kaaba seven times, anticlockwise, beginning and ending at the Black Stone. Men keep the right shoulder uncovered for all seven and walk briskly in the first three. Say any dhikr, and between the Yemeni Corner and the Black Stone say this.",
            "باوضو ہو کر حجر اسود سے شروع کر کے کعبے کے گرد سات چکر گھڑی کی الٹی سمت لگائیں۔ مرد ساتوں چکروں میں دایاں کندھا کھلا رکھیں اور پہلے تین چکروں میں تیز چلیں۔ جو ذکر چاہیں کریں، اور رکن یمانی اور حجر اسود کے درمیان یہ دعا پڑھیں۔",
          ),
          recite: [
            {
              audio: hisn(235),
              arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
              translit: "Rabbana atina fid dunya hasanatan wa fil akhirati hasanatan wa qina adhaban nar",
              meaning: t(
                "Our Lord, give us good in this world and good in the next, and protect us from the punishment of the Fire.",
                "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی دے اور آخرت میں بھی بھلائی دے، اور ہمیں آگ کے عذاب سے بچا۔",
              ),
              source: { quran: [2, 201] },
            },
          ],
        },
        {
          title: t("Two rakats and Zamzam", "دو رکعت اور زمزم"),
          body: t(
            "Pray two rakats behind the Station of Ibrahim, or anywhere in the mosque, then drink Zamzam.",
            "مقام ابراہیم کے پیچھے، یا مسجد میں جہاں جگہ ملے، دو رکعت پڑھیں، پھر زمزم پئیں۔",
          ),
        },
        {
          title: t("Sai between Safa and Marwah", "صفا و مروہ کی سعی"),
          figure: "sai",
          body: t(
            "Begin at Safa, face the Kaaba, say the words below and make your own dua. Walk to Marwah (men jog between the green lights) and do the same there. Safa to Marwah counts as one; seven ends at Marwah.",
            "صفا سے شروع کریں، کعبے کی طرف رخ کر کے یہ کلمات پڑھیں اور دعا مانگیں۔ مروہ تک چلیں (مرد سبز بتیوں کے درمیان دوڑیں) اور وہاں بھی یہی کریں۔ صفا سے مروہ ایک چکر ہے؛ سات چکر مروہ پر ختم ہوتے ہیں۔",
          ),
          recite: [tahlil],
        },
        {
          title: t("Shave or trim", "حلق یا قصر"),
          body: t(
            "Men shave the head or shorten all of the hair; women cut a fingertip's length. The Umrah is complete and ihram ends.",
            "مرد سر منڈوائیں یا بال چھوٹے کروائیں؛ خواتین انگلی کے پور کے برابر بال کاٹیں۔ عمرہ مکمل ہوا اور احرام کھل گیا۔",
          ),
        },
      ],
    },
    {
      title: t("The days of Hajj", "حج کے دن"),
      steps: [
        {
          title: t("8 Dhul Hijjah: Mina", "8 ذوالحجہ: منیٰ"),
          body: t(
            "Put on ihram again with the intention of Hajj and go to Mina. Pray Dhuhr, Asr, Maghrib, Isha and the next Fajr there.",
            "حج کی نیت سے دوبارہ احرام باندھ کر منیٰ جائیں۔ وہاں ظہر، عصر، مغرب، عشاء اور اگلی فجر ادا کریں۔",
          ),
          recite: [
            {
              arabic: "لَبَّيْكَ اللّٰهُمَّ حَجًّا",
              translit: "Labbayk Allahumma hajja",
              meaning: t("Here I am, O Allah, for Hajj.", "حاضر ہوں اے اللہ! حج کے لیے۔"),
            },
          ],
        },
        {
          title: t("9 Dhul Hijjah: Arafah", "9 ذوالحجہ: عرفات"),
          body: t(
            "Standing at Arafah is the heart of Hajj; missing it misses the Hajj. Stay until sunset, praying, remembering Allah and asking Him.",
            "وقوف عرفہ حج کا سب سے بڑا رکن ہے؛ یہ چھوٹ جائے تو حج نہیں ہوتا۔ غروب آفتاب تک دعا، ذکر اور استغفار میں رہیں۔",
          ),
          recite: [tahlil],
        },
        {
          title: t("Night at Muzdalifah", "مزدلفہ کی رات"),
          body: t(
            "After sunset go to Muzdalifah, pray Maghrib and Isha together there, rest, and gather pebbles. Stay for Fajr and supplicate.",
            "غروب کے بعد مزدلفہ جائیں، وہاں مغرب اور عشاء ملا کر پڑھیں، آرام کریں اور کنکریاں چن لیں۔ فجر پڑھ کر دعا کریں۔",
          ),
        },
        {
          title: t("10 Dhul Hijjah: the day of sacrifice", "10 ذوالحجہ: قربانی کا دن"),
          body: t(
            "Stone the large pillar with seven pebbles, saying Allahu akbar with each. Offer the sacrifice, then shave or trim; most ihram restrictions now lift. Perform Tawaf al Ifadah with its sai, after which all of them lift.",
            "بڑے جمرے کو سات کنکریاں ماریں، ہر ایک کے ساتھ اللہ اکبر کہیں۔ قربانی کریں، پھر حلق یا قصر کرائیں؛ اب احرام کی اکثر پابندیاں ختم ہو گئیں۔ طواف زیارت اور سعی کریں، اس کے بعد تمام پابندیاں ختم ہو جاتی ہیں۔",
          ),
        },
        {
          title: t("11 and 12 Dhul Hijjah", "11 اور 12 ذوالحجہ"),
          body: t(
            "Stay in Mina. After midday each day stone all three pillars, small, middle and large, with seven pebbles each. You may leave on the 12th before sunset, or stay for the 13th.",
            "منیٰ میں قیام کریں۔ ہر دن زوال کے بعد تینوں جمرات، چھوٹے، درمیانے اور بڑے، کو سات سات کنکریاں ماریں۔ 12 تاریخ کو غروب سے پہلے روانہ ہو سکتے ہیں، یا 13 تک ٹھہریں۔",
          ),
        },
        {
          title: t("Farewell tawaf", "طواف وداع"),
          body: t("Make a last tawaf just before leaving Makkah.", "مکہ سے رخصت ہوتے وقت آخری طواف کریں۔"),
        },
      ],
    },
    {
      title: t("Forbidden while in ihram", "احرام کی پابندیاں"),
      points: [
        t("Cutting hair or nails.", "بال یا ناخن کاٹنا۔"),
        t("Using perfume.", "خوشبو لگانا۔"),
        t("Marital relations or a marriage contract.", "ازدواجی تعلق یا نکاح۔"),
        t("Hunting.", "شکار کرنا۔"),
        t("For men: stitched clothes and covering the head.", "مردوں کے لیے: سلا ہوا لباس اور سر ڈھانپنا۔"),
        t("For women: the face veil touching the face, and gloves.", "خواتین کے لیے: نقاب کا چہرے سے لگنا اور دستانے۔"),
      ],
      note: t(
        "Breaking a restriction may call for a penalty. Ask your group's scholar, and follow the current arrangements of the Saudi authorities.",
        "پابندی ٹوٹنے پر دم یا صدقہ لازم ہو سکتا ہے۔ اپنے گروپ کے عالم سے پوچھیں اور سعودی حکام کے موجودہ انتظامات کی پابندی کریں۔",
      ),
    },
  ],
};
