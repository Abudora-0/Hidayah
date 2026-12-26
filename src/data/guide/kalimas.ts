import { commons, hisn, words } from "./audio";
import { text as t, type Guide } from "./types";

export const kalimas: Guide = {
  slug: "kalimas",
  title: t("The six Kalimas", "چھ کلمے"),
  arabic: "الكلمات",
  summary: t(
    "The six kalimas with meanings and recordings to check your pronunciation against.",
    "چھ کلمے ترجمے کے ساتھ، اور تلفظ جانچنے کے لیے آڈیو۔",
  ),
  sections: [
    {
      title: t("Learn and check", "سیکھیں اور جانچیں"),
      intro: t(
        "These are a teaching collection, widely taught in the Indian subcontinent to help memorise the core beliefs. Not every one is found word for word as a single report in the Hadith books.",
        "یہ بنیادی عقائد یاد کرانے کے لیے ایک تعلیمی مجموعہ ہے جو برصغیر میں عام طور پر سکھایا جاتا ہے۔ ہر کلمہ حدیث کی کتابوں میں انہی الفاظ کے ساتھ ایک روایت کی صورت میں موجود نہیں۔",
      ),
      steps: [
        {
          title: t("Kalima Tayyibah, purity", "پہلا کلمہ طیبہ"),
          recite: [
            {
              arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ",
              translit: "La ilaha illallahu Muhammadur rasulullah",
              meaning: t(
                "There is no god but Allah, Muhammad is the Messenger of Allah.",
                "اللہ کے سوا کوئی معبود نہیں، محمد صلی اللہ علیہ وسلم اللہ کے رسول ہیں۔",
              ),
              audio: words([37, 35, 6, 9], [48, 29, 1, 3]),
            },
          ],
        },
        {
          title: t("Kalima Shahadat, testimony", "دوسرا کلمہ شہادت"),
          recite: [
            {
              arabic:
                "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
              translit:
                "Ash hadu al la ilaha illallahu wahdahu la sharika lah, wa ash hadu anna Muhammadan abduhu wa rasuluh",
              meaning: t(
                "I bear witness that there is no god but Allah, alone and without partner, and I bear witness that Muhammad is His servant and Messenger.",
                "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد صلی اللہ علیہ وسلم اس کے بندے اور رسول ہیں۔",
              ),
              audio: hisn(13),
            },
          ],
        },
        {
          title: t("Kalima Tamjeed, glory", "تیسرا کلمہ تمجید"),
          recite: [
            {
              arabic:
                "سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ",
              translit:
                "Subhanallahi wal hamdu lillahi wa la ilaha illallahu wallahu akbar, wa la hawla wa la quwwata illa billahil aliyyil azim",
              meaning: t(
                "Glory be to Allah, all praise is for Allah, there is no god but Allah, and Allah is the greatest. There is no power and no strength except through Allah, the Most High, the Most Great.",
                "اللہ پاک ہے، تمام تعریف اللہ کے لیے ہے، اللہ کے سوا کوئی معبود نہیں اور اللہ سب سے بڑا ہے۔ گناہ سے بچنے اور نیکی کرنے کی طاقت صرف اللہ ہی سے ہے جو بلند اور عظمت والا ہے۔",
              ),
              audio: commons("f/fc/Kalimah3.ogg", "CC BY-SA 3.0"),
            },
          ],
        },
        {
          title: t("Kalima Tawheed, oneness", "چوتھا کلمہ توحید"),
          recite: [
            {
              arabic:
                "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ أَبَدًا أَبَدًا، ذُو الْجَلَالِ وَالْإِكْرَامِ، بِيَدِهِ الْخَيْرُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
              translit:
                "La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamd, yuhyi wa yumitu wa huwa hayyul la yamutu abadan abada, dhul jalali wal ikram, biyadihil khayr, wa huwa ala kulli shayin qadir",
              meaning: t(
                "There is no god but Allah, alone and without partner. His is the dominion and His is the praise. He gives life and causes death, and He is living and will never die. He is the Lord of majesty and honour. All good is in His hand, and He has power over all things.",
                "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں۔ اسی کی بادشاہی ہے اور اسی کے لیے تعریف ہے۔ وہ زندہ کرتا اور مارتا ہے، اور وہ خود زندہ ہے، اسے کبھی موت نہیں۔ وہ عظمت اور بزرگی والا ہے، اسی کے ہاتھ میں بھلائی ہے اور وہ ہر چیز پر قادر ہے۔",
              ),
              audio: commons("d/d5/Kalimah4.ogg", "CC BY-SA 3.0"),
            },
          ],
        },
        {
          title: t("Kalima Istighfar, seeking forgiveness", "پانچواں کلمہ استغفار"),
          recite: [
            {
              arabic:
                "أَسْتَغْفِرُ اللّٰهَ رَبِّي مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوبُ إِلَيْهِ مِنَ الذَّنْبِ الَّذِي أَعْلَمُ وَمِنَ الذَّنْبِ الَّذِي لَا أَعْلَمُ، إِنَّكَ أَنْتَ عَلَّامُ الْغُيُوبِ وَسَتَّارُ الْعُيُوبِ وَغَفَّارُ الذُّنُوبِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ",
              translit:
                "Astaghfirullaha rabbi min kulli dhambin adhnabtuhu amadan aw khataan sirran aw alaniyatan wa atubu ilayhi minadh dhambil ladhi alamu wa minadh dhambil ladhi la alam, innaka anta allamul ghuyubi wa sattarul uyubi wa ghaffarudh dhunubi wa la hawla wa la quwwata illa billahil aliyyil azim",
              meaning: t(
                "I seek the forgiveness of Allah, my Lord, for every sin I committed, on purpose or by mistake, in secret or in the open. I turn to Him in repentance from the sins I know and the sins I do not know. You know the unseen, You cover faults and You forgive sins. There is no power and no strength except through Allah, the Most High, the Most Great.",
                "میں اللہ سے، جو میرا رب ہے، ہر اس گناہ کی معافی مانگتا ہوں جو میں نے جان بوجھ کر کیا یا بھول کر، چھپ کر کیا یا ظاہر۔ اور میں اس کی بارگاہ میں توبہ کرتا ہوں اس گناہ سے جسے میں جانتا ہوں اور اس گناہ سے بھی جسے میں نہیں جانتا۔ بے شک تو غیبوں کو جاننے والا، عیبوں کو چھپانے والا اور گناہوں کو بخشنے والا ہے۔ گناہ سے بچنے اور نیکی کرنے کی طاقت صرف اللہ ہی سے ہے جو بلند اور عظمت والا ہے۔",
              ),
              audio: commons("a/a0/Kalimah5.ogg", "CC BY 3.0"),
            },
          ],
        },
        {
          title: t("Kalima Radd e Kufr, rejecting disbelief", "چھٹا کلمہ رد کفر"),
          body: t(
            "There is no recording for this one yet. Check your pronunciation with a teacher.",
            "اس کلمے کی آڈیو ابھی دستیاب نہیں۔ اپنا تلفظ کسی استاد سے درست کرائیں۔",
          ),
          recite: [
            {
              arabic:
                "اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهِ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ، تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ الْكُفْرِ وَالشِّرْكِ وَالْكِذْبِ وَالْغِيبَةِ وَالْبِدْعَةِ وَالنَّمِيمَةِ وَالْفَوَاحِشِ وَالْبُهْتَانِ وَالْمَعَاصِي كُلِّهَا، وَأَسْلَمْتُ وَأَقُولُ لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ",
              translit:
                "Allahumma inni audhu bika min an ushrika bika shayan wa ana alamu bih, wa astaghfiruka lima la alamu bih, tubtu anhu wa tabarratu minal kufri wash shirki wal kidhbi wal ghibati wal bidati wan namimati wal fawahishi wal buhtani wal maasi kulliha, wa aslamtu wa aqulu la ilaha illallahu Muhammadur rasulullah",
              meaning: t(
                "O Allah, I seek refuge in You from knowingly joining anything with You, and I ask Your forgiveness for what I do not know. I repent of it, and I reject disbelief, idolatry, lying, backbiting, innovation, tale bearing, indecency, slander and all sins. I submit, and I say there is no god but Allah, Muhammad is the Messenger of Allah.",
                "اے اللہ! میں تیری پناہ مانگتا ہوں اس سے کہ جان بوجھ کر کسی کو تیرا شریک بناؤں، اور جو میں نہیں جانتا اس کی تجھ سے معافی مانگتا ہوں۔ میں نے اس سے توبہ کی اور میں کفر، شرک، جھوٹ، غیبت، بدعت، چغلی، بے حیائی، بہتان اور تمام گناہوں سے بیزار ہوا۔ میں اسلام لایا اور کہتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، محمد صلی اللہ علیہ وسلم اللہ کے رسول ہیں۔",
              ),
            },
          ],
        },
      ],
    },
  ],
};
