import { hisn } from "./audio";
import { text as t, type Guide } from "./types";

export const newMuslim: Guide = {
  slug: "new-muslim",
  title: t("Starting out", "ابتدائی باتیں"),
  arabic: "أركان الإسلام",
  summary: t(
    "The testimony of faith, what a Muslim believes, the five pillars, and where to begin.",
    "کلمہ شہادت، ایمان کی بنیادی باتیں، اسلام کے پانچ ارکان اور آغاز کہاں سے کریں۔",
  ),
  sections: [
    {
      title: t("The Shahadah", "کلمہ شہادت"),
      intro: t(
        "A person enters Islam by saying this with understanding and conviction. No ceremony or permission is needed.",
        "انسان اس کلمے کو سمجھ کر اور دل سے یقین کے ساتھ کہنے سے اسلام میں داخل ہوتا ہے۔ اس کے لیے کسی تقریب یا اجازت کی ضرورت نہیں۔",
      ),
      unordered: true,
      steps: [
        {
          title: t("Say it and mean it", "دل سے کہیں"),
          recite: [
            {
              audio: hisn(13),
              arabic:
                "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
              translit:
                "Ash hadu al la ilaha illallahu wahdahu la sharika lah, wa ash hadu anna Muhammadan abduhu wa rasuluh",
              meaning: t(
                "I bear witness that there is no god but Allah, alone and without partner, and I bear witness that Muhammad is His servant and Messenger.",
                "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد صلی اللہ علیہ وسلم اس کے بندے اور رسول ہیں۔",
              ),
            },
          ],
        },
      ],
    },
    {
      title: t("What a Muslim believes", "ایمان کیا ہے"),
      intro: t(
        "The six articles of faith, as the Prophet (peace be upon him) listed them when the angel Jibril asked him what faith is.",
        "ایمان کے چھ ارکان، جیسا کہ جبریل علیہ السلام کے سوال پر نبی کریم صلی اللہ علیہ وسلم نے بیان فرمائے۔",
      ),
      points: [
        t("Belief in Allah, who is One, with no partner, child or equal.", "اللہ پر ایمان، جو ایک ہے، جس کا کوئی شریک، اولاد یا ہمسر نہیں۔"),
        t("Belief in His angels.", "اس کے فرشتوں پر ایمان۔"),
        t("Belief in His books: the Tawrah, Zabur, Injil and finally the Quran.", "اس کی کتابوں پر ایمان: تورات، زبور، انجیل اور آخر میں قرآن۔"),
        t("Belief in His messengers, from Adam to Muhammad, the last of them.", "اس کے رسولوں پر ایمان، آدم علیہ السلام سے لے کر آخری نبی محمد صلی اللہ علیہ وسلم تک۔"),
        t("Belief in the Last Day: resurrection, judgement, Paradise and the Fire.", "قیامت کے دن پر ایمان: دوبارہ اٹھایا جانا، حساب، جنت اور دوزخ۔"),
        t("Belief in the decree of Allah, both what seems good and what seems hard.", "تقدیر پر ایمان، خواہ بظاہر اچھی ہو یا سخت۔"),
      ],
    },
    {
      title: t("The five pillars", "اسلام کے پانچ ارکان"),
      unordered: true,
      steps: [
        {
          title: t("Shahadah", "شہادت"),
          body: t(
            "Testifying that there is no god but Allah and that Muhammad is His Messenger.",
            "اس بات کی گواہی کہ اللہ کے سوا کوئی معبود نہیں اور محمد صلی اللہ علیہ وسلم اللہ کے رسول ہیں۔",
          ),
        },
        {
          title: t("Salah, the prayer", "نماز"),
          body: t(
            "Five prayers each day, at dawn, midday, afternoon, sunset and night.",
            "دن میں پانچ نمازیں: فجر، ظہر، عصر، مغرب اور عشاء۔",
          ),
        },
        {
          title: t("Zakat", "زکوٰۃ"),
          body: t(
            "A yearly share of 2.5 percent of savings, given by those who own more than a set minimum.",
            "جس کے پاس مقررہ نصاب سے زیادہ مال ہو وہ ہر سال اس کا ڈھائی فیصد ادا کرے۔",
          ),
        },
        {
          title: t("Sawm, fasting", "روزہ"),
          body: t(
            "Fasting from dawn to sunset through the month of Ramadan.",
            "رمضان کے پورے مہینے میں صبح صادق سے غروب آفتاب تک روزہ رکھنا۔",
          ),
        },
        {
          title: t("Hajj", "حج"),
          body: t(
            "The pilgrimage to Makkah, once in a lifetime, for those able to make it.",
            "استطاعت رکھنے والے پر زندگی میں ایک بار مکہ مکرمہ کا حج۔",
          ),
        },
      ],
    },
    {
      title: t("Where to begin", "آغاز کیسے کریں"),
      intro: t(
        "Take it one step at a time. Allah does not burden a soul beyond what it can bear.",
        "ایک ایک قدم آگے بڑھیں۔ اللہ کسی جان پر اس کی طاقت سے زیادہ بوجھ نہیں ڈالتا۔",
      ),
      steps: [
        {
          title: t("Take a bath", "غسل کریں"),
          body: t(
            "A full wash on entering Islam is from the Sunnah. See the Ghusl guide.",
            "اسلام قبول کرنے پر غسل کرنا سنت ہے۔ غسل کی رہنمائی دیکھیں۔",
          ),
        },
        {
          title: t("Learn wudu", "وضو سیکھیں"),
          body: t(
            "You need it before every prayer.",
            "ہر نماز سے پہلے وضو ضروری ہے۔",
          ),
        },
        {
          title: t("Start praying", "نماز شروع کریں"),
          body: t(
            "Learn Al Fatihah and the short phrases first. Until you know them, say what you can, such as SubhanAllah, Alhamdulillah and Allahu Akbar, and keep learning.",
            "پہلے سورۃ الفاتحہ اور نماز کے مختصر کلمات یاد کریں۔ جب تک یاد نہ ہوں، جو پڑھ سکتے ہیں پڑھیں، مثلاً سبحان اللہ، الحمد للہ اور اللہ اکبر، اور سیکھتے رہیں۔",
          ),
        },
        {
          title: t("Find your people", "مسلمانوں سے جڑیں"),
          body: t(
            "Visit a mosque, find a teacher you trust, and keep good ties with your family.",
            "مسجد جائیں، کسی قابل اعتماد استاد سے رابطہ رکھیں اور اپنے خاندان سے اچھا تعلق قائم رکھیں۔",
          ),
        },
      ],
    },
  ],
};
