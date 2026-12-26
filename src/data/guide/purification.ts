import { hisn } from "./audio";
import { text as t, type Guide } from "./types";

export const wudu: Guide = {
  slug: "wudu",
  title: t("Wudu, the ablution", "وضو"),
  arabic: "الوضوء",
  summary: t(
    "How to wash before prayer, step by step, and what undoes it.",
    "نماز سے پہلے وضو کا طریقہ، قدم بہ قدم، اور کن چیزوں سے وضو ٹوٹتا ہے۔",
  ),
  sections: [
    {
      title: t("The four obligatory parts", "وضو کے چار فرائض"),
      intro: t(
        "Allah names these in Surah al Maidah, verse 6. Miss any one, even a dry patch, and the wudu is not complete.",
        "یہ چار اعمال سورۃ المائدہ کی آیت 6 میں بیان ہوئے ہیں۔ ان میں سے کوئی رہ جائے، یا ذرا سی جگہ بھی خشک رہ جائے، تو وضو مکمل نہیں ہوتا۔",
      ),
      points: [
        t("Washing the whole face, from hairline to under the chin and ear to ear.", "پورا چہرہ دھونا، پیشانی کے بالوں سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان تک۔"),
        t("Washing both arms including the elbows.", "دونوں ہاتھ کہنیوں سمیت دھونا۔"),
        t("Wiping over at least a quarter of the head.", "کم از کم چوتھائی سر کا مسح کرنا۔"),
        t("Washing both feet including the ankles.", "دونوں پاؤں ٹخنوں سمیت دھونا۔"),
      ],
    },
    {
      title: t("The full method", "وضو کا مکمل طریقہ"),
      steps: [
        {
          title: t("Intend and say Bismillah", "نیت کریں اور بسم اللہ پڑھیں"),
          body: t(
            "Make the intention in your heart to purify yourself for prayer.",
            "دل میں ارادہ کریں کہ آپ نماز کے لیے پاکی حاصل کر رہے ہیں۔",
          ),
          recite: [
            {
              audio: hisn(9),
              arabic: "بِسْمِ اللّٰهِ",
              translit: "Bismillah",
              meaning: t("In the name of Allah.", "اللہ کے نام سے۔"),
            },
          ],
        },
        {
          title: t("Wash your hands", "ہاتھ دھوئیں"),
          figure: "hands",
          body: t(
            "Wash both hands up to the wrists three times, passing water between the fingers.",
            "دونوں ہاتھ کلائیوں تک تین بار دھوئیں اور انگلیوں کا خلال کریں۔",
          ),
        },
        {
          title: t("Rinse your mouth", "کلی کریں"),
          figure: "mouth",
          body: t(
            "Rinse three times. Using a miswak or brushing first is from the Sunnah.",
            "تین بار کلی کریں۔ اس سے پہلے مسواک کرنا سنت ہے۔",
          ),
        },
        {
          title: t("Clean your nose", "ناک میں پانی ڈالیں"),
          figure: "nose",
          body: t(
            "Draw water into the nose with the right hand and blow it out with the left, three times. Go gently while fasting.",
            "دائیں ہاتھ سے ناک میں پانی ڈالیں اور بائیں ہاتھ سے صاف کریں، تین بار۔ روزے میں احتیاط کریں۔",
          ),
        },
        {
          title: t("Wash your face", "چہرہ دھوئیں"),
          figure: "face",
          body: t("Wash the whole face three times.", "پورا چہرہ تین بار دھوئیں۔"),
        },
        {
          title: t("Wash your arms", "بازو دھوئیں"),
          figure: "arms",
          body: t(
            "The right arm up to and including the elbow three times, then the left.",
            "پہلے دایاں ہاتھ کہنی سمیت تین بار دھوئیں، پھر بایاں۔",
          ),
        },
        {
          title: t("Wipe your head and ears", "سر اور کانوں کا مسح"),
          figure: "head-wipe",
          body: t(
            "With wet hands, wipe from the front of the head to the back once. Then wipe inside the ears with the index fingers and behind them with the thumbs.",
            "گیلے ہاتھوں سے ایک بار سر کے اگلے حصے سے پیچھے تک مسح کریں۔ پھر شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے کانوں کے پیچھے مسح کریں۔",
          ),
        },
        {
          title: t("Wash your feet", "پاؤں دھوئیں"),
          figure: "feet",
          body: t(
            "The right foot up to and including the ankle three times, then the left, cleaning between the toes.",
            "پہلے دایاں پاؤں ٹخنے سمیت تین بار دھوئیں، پھر بایاں، اور انگلیوں کا خلال کریں۔",
          ),
        },
        {
          title: t("Finish with the testimony", "آخر میں کلمہ شہادت"),
          body: t(
            "The Prophet (peace be upon him) said the gates of Paradise are opened for whoever does wudu well and then says this.",
            "نبی کریم صلی اللہ علیہ وسلم نے فرمایا کہ جو اچھی طرح وضو کر کے یہ کلمات پڑھے اس کے لیے جنت کے دروازے کھول دیے جاتے ہیں۔",
          ),
          recite: [
            {
              audio: hisn(13),
              arabic:
                "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
              translit:
                "Ash hadu al la ilaha illallahu wahdahu la sharika lah, wa ash hadu anna Muhammadan abduhu wa rasuluh",
              meaning: t(
                "I bear witness that there is no god but Allah, alone and without partner, and that Muhammad is His servant and Messenger.",
                "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اور محمد صلی اللہ علیہ وسلم اس کے بندے اور رسول ہیں۔",
              ),
              source: { book: "muslim", number: 553 },
            },
          ],
        },
      ],
    },
    {
      title: t("What breaks wudu", "وضو کن چیزوں سے ٹوٹتا ہے"),
      points: [
        t("Anything that leaves the front or back passage, including wind.", "پیشاب یا پاخانے کے راستے سے کسی چیز کا نکلنا، ریح بھی شامل ہے۔"),
        t("Blood or pus that flows from where it came out.", "خون یا پیپ کا نکل کر بہ جانا۔"),
        t("Vomiting a mouthful.", "منہ بھر کر قے آنا۔"),
        t("Sleeping while lying down or leaning on something.", "لیٹ کر یا ٹیک لگا کر سونا۔"),
        t("Fainting or losing one's senses.", "بے ہوشی یا عقل کا زائل ہونا۔"),
        t("Laughing aloud during prayer.", "نماز میں قہقہہ لگانا۔"),
      ],
      note: t(
        "This list follows the Hanafi school. Others differ on some points, such as bleeding and vomiting.",
        "یہ فہرست فقہ حنفی کے مطابق ہے۔ بعض مسائل، مثلاً خون اور قے، میں دوسرے مسالک کی رائے مختلف ہے۔",
      ),
    },
  ],
};

export const ghusl: Guide = {
  slug: "ghusl",
  title: t("Ghusl, the full bath", "غسل"),
  arabic: "الغسل",
  summary: t(
    "When a full bath is required and how the Prophet (peace be upon him) performed it.",
    "غسل کب فرض ہوتا ہے اور نبی کریم صلی اللہ علیہ وسلم اسے کیسے کرتے تھے۔",
  ),
  sections: [
    {
      title: t("When it is required", "غسل کب فرض ہے"),
      points: [
        t("After intercourse.", "ہمبستری کے بعد۔"),
        t("After the release of semen with desire, awake or asleep.", "شہوت کے ساتھ منی خارج ہونے پر، جاگتے میں ہو یا سوتے میں۔"),
        t("When menstruation ends.", "حیض ختم ہونے پر۔"),
        t("When bleeding after childbirth ends.", "نفاس ختم ہونے پر۔"),
      ],
      note: t(
        "It is also recommended on Fridays, for the two Eids, before ihram and on entering Islam.",
        "جمعہ، عیدین، احرام باندھنے سے پہلے اور اسلام قبول کرنے پر غسل مستحب ہے۔",
      ),
    },
    {
      title: t("The three obligatory parts", "غسل کے تین فرائض"),
      points: [
        t("Rinsing the whole mouth.", "پورے منہ میں پانی پہنچانا، یعنی کلی کرنا۔"),
        t("Drawing water into the nose up to the soft part.", "ناک کی نرم ہڈی تک پانی پہنچانا۔"),
        t("Washing the whole body so that no spot is left dry.", "پورے جسم پر اس طرح پانی بہانا کہ بال برابر جگہ بھی خشک نہ رہے۔"),
      ],
    },
    {
      title: t("The Sunnah method", "غسل کا مسنون طریقہ"),
      steps: [
        {
          title: t("Intend and wash your hands", "نیت کریں اور ہاتھ دھوئیں"),
          figure: "hands",
          body: t(
            "Intend to purify yourself, say Bismillah and wash both hands to the wrists.",
            "پاکی کی نیت کریں، بسم اللہ پڑھیں اور دونوں ہاتھ کلائیوں تک دھوئیں۔",
          ),
        },
        {
          title: t("Remove any impurity", "نجاست دور کریں"),
          body: t(
            "Wash the private parts and remove any impurity from the body with the left hand.",
            "بائیں ہاتھ سے شرمگاہ دھوئیں اور جسم پر لگی نجاست صاف کریں۔",
          ),
        },
        {
          title: t("Perform wudu", "وضو کریں"),
          body: t(
            "Do a complete wudu. If water gathers where you stand, leave the feet until the end.",
            "پورا وضو کریں۔ اگر نیچے پانی جمع ہو رہا ہو تو پاؤں آخر میں دھوئیں۔",
          ),
        },
        {
          title: t("Pour water over your head", "سر پر پانی ڈالیں"),
          figure: "pour",
          body: t(
            "Pour three times, working the water to the roots of the hair.",
            "تین بار پانی ڈالیں اور بالوں کی جڑوں تک پہنچائیں۔",
          ),
        },
        {
          title: t("Wash the whole body", "پورا جسم دھوئیں"),
          figure: "body",
          body: t(
            "The right side first, then the left, then everywhere else, including the navel, behind the ears and between the toes.",
            "پہلے دائیں جانب، پھر بائیں جانب، پھر باقی پورے جسم پر۔ ناف، کانوں کے پیچھے اور انگلیوں کے درمیان کا خیال رکھیں۔",
          ),
        },
      ],
    },
  ],
};

export const tayammum: Guide = {
  slug: "tayammum",
  title: t("Tayammum, dry ablution", "تیمم"),
  arabic: "التيمم",
  summary: t(
    "Purification with clean earth when water cannot be found or used.",
    "پانی نہ ملنے یا استعمال نہ کر سکنے کی صورت میں پاک مٹی سے پاکی حاصل کرنا۔",
  ),
  sections: [
    {
      title: t("When it is allowed", "تیمم کب جائز ہے"),
      points: [
        t("No water can be found nearby.", "قریب میں پانی دستیاب نہ ہو۔"),
        t("Using water would cause or worsen an illness or injury.", "پانی کے استعمال سے بیماری یا زخم کے بڑھنے کا اندیشہ ہو۔"),
        t("The little water available is needed for drinking.", "موجود تھوڑا پانی پینے کے لیے درکار ہو۔"),
      ],
      note: t(
        "It replaces both wudu and ghusl until water is available again.",
        "پانی ملنے تک تیمم وضو اور غسل دونوں کا بدل ہے۔",
      ),
    },
    {
      title: t("How to do it", "تیمم کا طریقہ"),
      steps: [
        {
          title: t("Intend", "نیت کریں"),
          body: t("Intend to become pure for prayer.", "نماز کے لیے پاکی کی نیت کریں۔"),
        },
        {
          title: t("Strike clean earth and wipe your face", "پاک مٹی پر ہاتھ ماریں اور چہرے کا مسح کریں"),
          figure: "strike",
          body: t(
            "Pat both palms on clean earth, sand or stone, shake off the excess and wipe the whole face.",
            "دونوں ہتھیلیاں پاک مٹی، ریت یا پتھر پر ماریں، زائد مٹی جھاڑیں اور پورے چہرے پر پھیریں۔",
          ),
        },
        {
          title: t("Strike again and wipe your arms", "دوبارہ ہاتھ ماریں اور بازوؤں کا مسح کریں"),
          figure: "wipe-arms",
          body: t(
            "Pat the earth a second time and wipe both arms including the elbows.",
            "دوسری بار ہاتھ مار کر دونوں بازوؤں کا کہنیوں سمیت مسح کریں۔",
          ),
        },
      ],
      note: t(
        "The Hanafi method is two strikes, as above. Some other scholars hold that one is enough, following the report of Ammar.",
        "حنفی طریقہ دو ضربوں کا ہے جیسا اوپر بیان ہوا۔ بعض دوسرے علماء کے نزدیک حضرت عمار رضی اللہ عنہ کی روایت کے مطابق چہرے اور ہاتھوں کے لیے ایک ہی ضرب کافی ہے۔",
      ),
    },
  ],
};
