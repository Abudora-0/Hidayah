import { hisn, verses } from "./audio";
import { text as t, type Guide, type Recitation } from "./types";

const takbir: Recitation = {
  audio: hisn(241),
  arabic: "اللّٰهُ أَكْبَرُ",
  translit: "Allahu akbar",
  meaning: t("Allah is the greatest.", "اللہ سب سے بڑا ہے۔"),
};

const tashahhud: Recitation = {
  audio: hisn(52),
  arabic:
    "التَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللّٰهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
  translit:
    "Attahiyyatu lillahi was salawatu wat tayyibat. Assalamu alayka ayyuhan nabiyyu wa rahmatullahi wa barakatuh. Assalamu alayna wa ala ibadillahis salihin. Ash hadu al la ilaha illallahu wa ash hadu anna Muhammadan abduhu wa rasuluh",
  meaning: t(
    "All greetings, prayers and good things belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and that Muhammad is His servant and Messenger.",
    "تمام زبانی، بدنی اور مالی عبادتیں اللہ ہی کے لیے ہیں۔ اے نبی! آپ پر سلام ہو اور اللہ کی رحمت اور اس کی برکتیں۔ ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور محمد صلی اللہ علیہ وسلم اس کے بندے اور رسول ہیں۔",
  ),
  source: { book: "bukhari", number: 831 },
};

const durood: Recitation = {
  audio: hisn(53),
  arabic:
    "اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
  translit:
    "Allahumma salli ala Muhammadin wa ala ali Muhammad, kama sallayta ala Ibrahima wa ala ali Ibrahim, innaka hamidum majid. Allahumma barik ala Muhammadin wa ala ali Muhammad, kama barakta ala Ibrahima wa ala ali Ibrahim, innaka hamidum majid",
  meaning: t(
    "O Allah, send blessings on Muhammad and the family of Muhammad as You blessed Ibrahim and his family. You are Praiseworthy, Glorious. O Allah, grant favour to Muhammad and the family of Muhammad as You granted it to Ibrahim and his family. You are Praiseworthy, Glorious.",
    "اے اللہ! محمد صلی اللہ علیہ وسلم اور ان کی آل پر رحمت نازل فرما جیسے تو نے ابراہیم علیہ السلام اور ان کی آل پر رحمت نازل فرمائی، بے شک تو تعریف کے لائق اور بزرگی والا ہے۔ اے اللہ! محمد صلی اللہ علیہ وسلم اور ان کی آل پر برکت نازل فرما جیسے تو نے ابراہیم علیہ السلام اور ان کی آل پر برکت نازل فرمائی، بے شک تو تعریف کے لائق اور بزرگی والا ہے۔",
  ),
  source: { book: "bukhari", number: 3370 },
};

const prayerRow = (
  name: [string, string],
  before: [string, string],
  fard: string,
  after: [string, string],
) => [t(...name), t(...before), t(fard, fard), t(...after)];

export const salah: Guide = {
  slug: "salah",
  title: t("How to pray", "نماز کا طریقہ"),
  arabic: "الصلاة",
  summary: t(
    "The five daily prayers, every movement and every word, from the first takbir to the salam.",
    "پانچوں نمازیں، ہر رکن اور ہر کلمہ، تکبیر تحریمہ سے سلام تک۔",
  ),
  sections: [
    {
      title: t("Before you begin", "نماز سے پہلے"),
      points: [
        t("You are in a state of wudu, or ghusl where required.", "وضو ہو، اور جہاں غسل فرض ہو وہاں غسل۔"),
        t("Your body, clothes and place of prayer are clean.", "بدن، کپڑے اور جگہ پاک ہو۔"),
        t("The body is properly covered: for men at least navel to knee, for women all but the face, hands and feet.", "ستر ڈھکا ہو: مرد کے لیے کم از کم ناف سے گھٹنوں تک، عورت کے لیے چہرے، ہاتھوں اور پاؤں کے سوا پورا جسم۔"),
        t("The time of the prayer has started.", "نماز کا وقت شروع ہو چکا ہو۔"),
        t("You are facing the qiblah. The prayer page of this app shows its direction.", "قبلہ رخ ہوں۔ اس ایپ کے نماز والے صفحے پر قبلہ کی سمت دیکھیں۔"),
        t("You know which prayer you intend. The intention is in the heart.", "دل میں معلوم ہو کہ کون سی نماز پڑھ رہے ہیں۔ نیت دل کے ارادے کا نام ہے۔"),
      ],
    },
    {
      title: t("The rakats of each prayer", "ہر نماز کی رکعتیں"),
      intro: t(
        "Fard is obligatory. The sunnah prayers around it were kept by the Prophet (peace be upon him) and are strongly encouraged.",
        "فرض لازم ہے۔ اس کے ساتھ کی سنتیں نبی کریم صلی اللہ علیہ وسلم ادا فرماتے تھے اور ان کی بڑی تاکید ہے۔",
      ),
      table: {
        head: [t("Prayer", "نماز"), t("Before", "پہلے"), t("Fard", "فرض"), t("After", "بعد میں")],
        rows: [
          prayerRow(["Fajr", "فجر"], ["2 sunnah", "2 سنت"], "2", ["None", "کوئی نہیں"]),
          prayerRow(["Dhuhr", "ظہر"], ["4 sunnah", "4 سنت"], "4", ["2 sunnah, 2 nafl", "2 سنت، 2 نفل"]),
          prayerRow(["Asr", "عصر"], ["4 optional", "4 غیر مؤکدہ"], "4", ["None", "کوئی نہیں"]),
          prayerRow(["Maghrib", "مغرب"], ["None", "کوئی نہیں"], "3", ["2 sunnah, 2 nafl", "2 سنت، 2 نفل"]),
          prayerRow(["Isha", "عشاء"], ["4 optional", "4 غیر مؤکدہ"], "4", ["2 sunnah, 2 nafl, 3 witr, 2 nafl", "2 سنت، 2 نفل، 3 وتر، 2 نفل"]),
        ],
      },
    },
    {
      title: t("Two rakats, step by step", "دو رکعت نماز، قدم بہ قدم"),
      steps: [
        {
          title: t("Opening takbir", "تکبیر تحریمہ"),
          figure: "takbir",
          body: t(
            "Stand facing the qiblah, raise your hands (men to the ears, women to the shoulders) and say the takbir. Then place the right hand over the left, men below the navel and women on the chest, and look where your forehead will rest.",
            "قبلہ رخ کھڑے ہوں، ہاتھ اٹھائیں (مرد کانوں تک، عورتیں کندھوں تک) اور تکبیر کہیں۔ پھر دایاں ہاتھ بائیں پر باندھیں، مرد ناف کے نیچے اور عورتیں سینے پر، اور نگاہ سجدے کی جگہ رکھیں۔",
          ),
          recite: [takbir],
        },
        {
          title: t("Opening praise", "ثنا"),
          figure: "qiyam",
          recite: [
            {
              audio: hisn(28),
              arabic:
                "سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ",
              translit:
                "Subhanakallahumma wa bihamdika wa tabarakasmuka wa taala jadduka wa la ilaha ghayruk",
              meaning: t(
                "Glory be to You, O Allah, and praise. Blessed is Your name, exalted is Your majesty, and there is no god but You.",
                "اے اللہ! تو پاک ہے اور تیری ہی تعریف ہے، تیرا نام بابرکت ہے، تیری شان بلند ہے اور تیرے سوا کوئی معبود نہیں۔",
              ),
              source: { book: "abudawud", number: 776 },
            },
            {
              audio: hisn(193),
              arabic: "أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
              translit: "Audhu billahi minash shaytanir rajim",
              meaning: t("I seek refuge in Allah from Satan, the rejected.", "میں شیطان مردود سے اللہ کی پناہ مانگتا ہوں۔"),
            },
            {
              audio: verses(1),
              arabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ",
              translit: "Bismillahir rahmanir rahim",
              meaning: t("In the name of Allah, the Most Merciful, the Ever Merciful.", "اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔"),
            },
          ],
        },
        {
          title: t("Recite Al Fatihah", "سورۃ الفاتحہ پڑھیں"),
          body: t(
            "After the last verse say Ameen quietly. Behind an imam, stay silent and listen: do not recite Al Fatihah or a surah yourself.",
            "آخری آیت کے بعد آہستہ آمین کہیں۔ امام کے پیچھے خاموشی سے سنیں، خود سورۃ الفاتحہ یا کوئی سورت نہ پڑھیں۔",
          ),
          passages: [{ surah: 1 }],
        },
        {
          title: t("Add a surah", "کوئی سورت ملائیں"),
          body: t(
            "Follow with any surah or at least three short verses. Al Ikhlas is a good first one to learn.",
            "اس کے بعد کوئی سورت یا کم از کم تین چھوٹی آیات پڑھیں۔ شروع میں سورۃ الاخلاص یاد کرنا آسان ہے۔",
          ),
          passages: [{ surah: 112 }],
        },
        {
          title: t("Bow: ruku", "رکوع"),
          figure: "ruku",
          body: t(
            "Say the takbir and bow with a level back, hands on the knees. Stay until still and repeat the words at least three times.",
            "تکبیر کہہ کر رکوع میں جائیں، کمر سیدھی اور ہاتھ گھٹنوں پر رکھیں۔ اطمینان سے ٹھہریں اور کم از کم تین بار تسبیح پڑھیں۔",
          ),
          recite: [
            {
              audio: hisn(33),
              arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
              translit: "Subhana rabbiyal azim",
              meaning: t("Glory be to my Lord, the Magnificent.", "پاک ہے میرا رب جو عظمت والا ہے۔"),
              times: 3,
            },
          ],
        },
        {
          title: t("Stand up again: qawmah", "قومہ"),
          figure: "qawmah",
          body: t(
            "Rise fully and pause. Praying alone, say the first phrase on the way up and the second once upright. Behind an imam, say only the second.",
            "پوری طرح سیدھے کھڑے ہوں۔ اکیلے نماز پڑھتے ہوئے اٹھتے وقت پہلا کلمہ اور کھڑے ہو کر دوسرا کلمہ کہیں۔ امام کے پیچھے صرف دوسرا کلمہ کہیں۔",
          ),
          recite: [
            {
              audio: hisn(38),
              arabic: "سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ",
              translit: "Samiallahu liman hamidah",
              meaning: t("Allah hears whoever praises Him.", "اللہ نے اس کی سن لی جس نے اس کی تعریف کی۔"),
            },
            {
              arabic: "رَبَّنَا لَكَ الْحَمْدُ",
              translit: "Rabbana lakal hamd",
              meaning: t("Our Lord, all praise is Yours.", "اے ہمارے رب! تمام تعریف تیرے ہی لیے ہے۔"),
              source: { book: "bukhari", number: 789 },
            },
          ],
        },
        {
          title: t("Prostrate: sajdah", "سجدہ"),
          figure: "sajdah",
          body: t(
            "Say the takbir and go down on seven points: forehead with nose, both palms, both knees and the toes of both feet.",
            "تکبیر کہہ کر سات اعضاء پر سجدہ کریں: پیشانی ناک سمیت، دونوں ہتھیلیاں، دونوں گھٹنے اور دونوں پاؤں کی انگلیاں۔",
          ),
          recite: [
            {
              audio: hisn(41),
              arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
              translit: "Subhana rabbiyal ala",
              meaning: t("Glory be to my Lord, the Most High.", "پاک ہے میرا رب جو سب سے بلند ہے۔"),
              times: 3,
            },
          ],
        },
        {
          title: t("Sit, then prostrate again", "جلسہ اور دوسرا سجدہ"),
          figure: "sitting",
          body: t(
            "Sit up with the takbir until still, then make a second sajdah the same way. That completes one rakat. The words below are optional; sitting until still is what is required.",
            "تکبیر کہہ کر اطمینان سے بیٹھیں، پھر اسی طرح دوسرا سجدہ کریں۔ اس طرح ایک رکعت مکمل ہوئی۔ نیچے کے کلمات اختیاری ہیں، اطمینان سے بیٹھنا ضروری ہے۔",
          ),
          recite: [
            {
              audio: hisn(48),
              arabic: "رَبِّ اغْفِرْ لِي",
              translit: "Rabbighfir li",
              meaning: t("My Lord, forgive me.", "اے میرے رب! مجھے بخش دے۔"),
            },
          ],
        },
        {
          title: t("The second rakat", "دوسری رکعت"),
          body: t(
            "Stand with the takbir. Recite Bismillah, Al Fatihah and a surah, then bow and prostrate as before. There is no opening praise this time.",
            "تکبیر کہہ کر کھڑے ہوں۔ بسم اللہ، سورۃ الفاتحہ اور کوئی سورت پڑھیں، پھر پہلے کی طرح رکوع اور سجدے کریں۔ اس رکعت میں ثنا نہیں پڑھی جاتی۔",
          ),
        },
        {
          title: t("Sit for the tashahhud", "تشہد"),
          figure: "tashahhud",
          body: t(
            "After the second sajdah remain sitting. Raise the right index finger at the words of testimony.",
            "دوسرے سجدے کے بعد بیٹھے رہیں۔ شہادت کے کلمات پر دائیں ہاتھ کی شہادت کی انگلی اٹھائیں۔",
          ),
          recite: [tashahhud],
        },
        {
          title: t("Send blessings on the Prophet", "درود ابراہیمی"),
          body: t("In the last sitting only.", "صرف آخری قعدے میں۔"),
          recite: [durood],
        },
        {
          title: t("A closing supplication", "آخری دعا"),
          recite: [
            {
              audio: verses(1790, 1791),
              arabic:
                "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ، رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
              translit:
                "Rabbijalni muqimas salati wa min dhurriyyati, rabbana wa taqabbal dua. Rabbanaghfir li wa li walidayya wa lil muminina yawma yaqumul hisab",
              meaning: t(
                "My Lord, make me keep up the prayer, and my descendants too. Our Lord, accept my supplication. Our Lord, forgive me, my parents and the believers on the Day of Account.",
                "اے میرے رب! مجھے اور میری اولاد کو نماز قائم کرنے والا بنا۔ اے ہمارے رب! میری دعا قبول فرما۔ اے ہمارے رب! مجھے، میرے والدین کو اور تمام مومنوں کو حساب کے دن بخش دے۔",
              ),
              source: { quran: [14, 40, 41] },
            },
          ],
        },
        {
          title: t("End with the salam", "سلام"),
          figure: "salam",
          body: t(
            "Turn your face to the right and say it, then to the left. The prayer is complete.",
            "پہلے دائیں طرف چہرہ پھیر کر سلام کہیں، پھر بائیں طرف۔ نماز مکمل ہو گئی۔",
          ),
          recite: [
            {
              arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ",
              translit: "Assalamu alaykum wa rahmatullah",
              meaning: t("Peace be upon you, and the mercy of Allah.", "تم پر سلامتی ہو اور اللہ کی رحمت۔"),
            },
          ],
        },
      ],
      note: t(
        "The drawings show how men pray. In the Hanafi school women keep their limbs close: hands folded on the chest, a shallower bow, a low and compact sajdah with the forearms resting on the ground, and sitting with both feet out to the right.",
        "تصویروں میں مردوں کی نماز کا طریقہ دکھایا گیا ہے۔ حنفی مسلک میں عورتیں اعضاء سمیٹ کر رکھیں: ہاتھ سینے پر باندھیں، رکوع میں کم جھکیں، سجدہ سمٹ کر کریں اور بازو زمین پر رکھیں، اور دونوں پاؤں دائیں طرف نکال کر بیٹھیں۔",
      ),
    },
    {
      title: t("Three and four rakats", "تین اور چار رکعت والی نماز"),
      points: [
        t("After the second rakat sit and recite only the tashahhud, then stand with the takbir.", "دو رکعت کے بعد بیٹھ کر صرف تشہد پڑھیں، پھر تکبیر کہہ کر کھڑے ہو جائیں۔"),
        t("In the third and fourth rakats of a fard prayer recite Al Fatihah only.", "فرض نماز کی تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ پڑھیں۔"),
        t("In sunnah, nafl and witr, add a surah in every rakat.", "سنت، نفل اور وتر کی ہر رکعت میں سورت ملائیں۔"),
        t("In the final sitting recite the tashahhud, the durood and a supplication, then give the salam.", "آخری قعدے میں تشہد، درود اور دعا پڑھ کر سلام پھیریں۔"),
      ],
    },
    {
      title: t("Witr", "نماز وتر"),
      intro: t(
        "Witr is wajib in the Hanafi school: three rakats after Isha with one salam, sitting for the tashahhud after the second. In the third, after the surah, say the takbir with hands raised, fold them again and recite the qunut, then bow.",
        "حنفی مسلک میں وتر واجب ہے: عشاء کے بعد تین رکعت ایک سلام سے، دوسری رکعت کے بعد تشہد کے لیے بیٹھیں۔ تیسری رکعت میں سورت کے بعد ہاتھ اٹھا کر تکبیر کہیں، دوبارہ ہاتھ باندھیں، دعائے قنوت پڑھیں اور پھر رکوع کریں۔",
      ),
      unordered: true,
      steps: [
        {
          title: t("Dua al Qunut", "دعائے قنوت"),
          body: t(
            "There is no recording of this wording yet. Check your pronunciation with a teacher.",
            "انہی الفاظ کی آڈیو ابھی دستیاب نہیں۔ اپنا تلفظ کسی استاد سے درست کرائیں۔",
          ),
          recite: [
            {
              arabic:
                "اللّٰهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ، وَنَشْكُرُكَ وَلَا نَكْفُرُكَ، وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ، اللّٰهُمَّ إِيَّاكَ نَعْبُدُ، وَلَكَ نُصَلِّي وَنَسْجُدُ، وَإِلَيْكَ نَسْعَى وَنَحْفِدُ، وَنَرْجُو رَحْمَتَكَ، وَنَخْشَى عَذَابَكَ، إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ",
              translit:
                "Allahumma inna nastainuka wa nastaghfiruka wa numinu bika wa natawakkalu alayka wa nuthni alaykal khayr, wa nashkuruka wa la nakfuruk, wa nakhlau wa natruku man yafjuruk. Allahumma iyyaka nabud, wa laka nusalli wa nasjud, wa ilayka nasa wa nahfid, wa narju rahmatak, wa nakhsha adhabak, inna adhabaka bil kuffari mulhiq",
              meaning: t(
                "O Allah, we ask Your help and Your forgiveness, we believe in You and rely on You, and we praise You for all good. We thank You and are not ungrateful, and we turn away from whoever disobeys You. O Allah, You alone we worship, to You we pray and prostrate, to You we hasten. We hope for Your mercy and fear Your punishment. Your punishment will surely reach those who reject faith.",
                "اے اللہ! ہم تجھ سے مدد مانگتے ہیں اور بخشش چاہتے ہیں، تجھ پر ایمان رکھتے ہیں اور بھروسا کرتے ہیں اور تیری بہترین تعریف کرتے ہیں۔ ہم تیرا شکر کرتے ہیں ناشکری نہیں کرتے، اور جو تیری نافرمانی کرے اسے چھوڑتے ہیں۔ اے اللہ! ہم تیری ہی عبادت کرتے ہیں، تیرے ہی لیے نماز پڑھتے اور سجدہ کرتے ہیں، تیری ہی طرف دوڑتے ہیں، تیری رحمت کی امید رکھتے اور تیرے عذاب سے ڈرتے ہیں، بے شک تیرا عذاب کافروں کو پہنچنے والا ہے۔",
              ),
            },
          ],
        },
      ],
    },
    {
      title: t("Mistakes and what breaks the prayer", "بھول چوک اور نماز توڑنے والی چیزیں"),
      intro: t(
        "If you forget or delay a necessary part, make the prostration of forgetfulness: after the tashahhud give one salam to the right, make two sajdahs, then recite the tashahhud, durood and supplication again and finish.",
        "اگر کوئی واجب بھول جائے یا اس میں تاخیر ہو تو سجدہ سہو کریں: تشہد کے بعد دائیں طرف ایک سلام پھیریں، دو سجدے کریں، پھر تشہد، درود اور دعا پڑھ کر سلام پھیر دیں۔",
      ),
      points: [
        t("Speaking, even a greeting.", "بات کرنا، سلام کا جواب دینا بھی۔"),
        t("Eating or drinking.", "کھانا یا پینا۔"),
        t("Turning the chest away from the qiblah.", "سینہ قبلے سے پھیر لینا۔"),
        t("Much unnecessary movement.", "بلا ضرورت بہت زیادہ حرکت۔"),
        t("Laughing, or losing wudu.", "ہنسنا، یا وضو ٹوٹ جانا۔"),
      ],
    },
    {
      title: t("After the prayer", "نماز کے بعد"),
      unordered: true,
      steps: [
        {
          title: t("Seek forgiveness and give salam", "استغفار اور دعا"),
          recite: [
            {
              arabic: "أَسْتَغْفِرُ اللّٰهَ",
              translit: "Astaghfirullah",
              meaning: t("I ask Allah to forgive me.", "میں اللہ سے مغفرت مانگتا ہوں۔"),
              times: 3,
            },
            {
              audio: hisn(66, t("The recording starts with Astaghfirullah three times.", "آڈیو تین بار استغفر اللہ سے شروع ہوتی ہے۔")),
              arabic:
                "اللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
              translit: "Allahumma antas salamu wa minkas salam, tabarakta dhal jalali wal ikram",
              meaning: t(
                "O Allah, You are Peace and from You comes peace. Blessed are You, Owner of majesty and honour.",
                "اے اللہ! تو سلامتی والا ہے اور تجھ ہی سے سلامتی ہے، اے عظمت اور بزرگی والے! تو بابرکت ہے۔",
              ),
              source: { book: "muslim", number: 1334 },
            },
          ],
        },
        {
          title: t("Tasbih", "تسبیح"),
          body: t(
            "SubhanAllah 33 times, Alhamdulillah 33 times and Allahu akbar 34 times. The Tasbih page keeps count for you.",
            "33 بار سبحان اللہ، 33 بار الحمد للہ اور 34 بار اللہ اکبر۔ تسبیح والا صفحہ گنتی میں مدد دیتا ہے۔",
          ),
        },
        {
          title: t("Ayat al Kursi", "آیت الکرسی"),
          passages: [{ surah: 2, from: 255, to: 255 }],
        },
      ],
    },
  ],
};

export const surahs: Guide = {
  slug: "surahs",
  title: t("Surahs for prayer", "نماز کی سورتیں"),
  arabic: "قصار السور",
  summary: t(
    "Al Fatihah and the short surahs, with transliteration, meaning and recitation to learn them by ear.",
    "سورۃ الفاتحہ اور چھوٹی سورتیں، ترجمے اور تلاوت کے ساتھ، سن کر یاد کرنے کے لیے۔",
  ),
  sections: [
    {
      title: t("Listen and repeat", "سنیں اور دہرائیں"),
      intro: t(
        "Play a surah, repeat each verse after the reciter, and learn one at a time.",
        "سورت چلائیں، قاری کے بعد ہر آیت دہرائیں اور ایک ایک کر کے یاد کریں۔",
      ),
      unordered: true,
      steps: [
        { title: t("Al Fatihah, the Opening", "سورۃ الفاتحہ"), passages: [{ surah: 1 }] },
        { title: t("Al Asr, Time", "سورۃ العصر"), passages: [{ surah: 103 }] },
        { title: t("Al Fil, the Elephant", "سورۃ الفیل"), passages: [{ surah: 105 }] },
        { title: t("Quraysh", "سورۃ قریش"), passages: [{ surah: 106 }] },
        { title: t("Al Maun, Small Kindnesses", "سورۃ الماعون"), passages: [{ surah: 107 }] },
        { title: t("Al Kawthar, Abundance", "سورۃ الکوثر"), passages: [{ surah: 108 }] },
        { title: t("Al Kafirun, the Disbelievers", "سورۃ الکافرون"), passages: [{ surah: 109 }] },
        { title: t("An Nasr, Help", "سورۃ النصر"), passages: [{ surah: 110 }] },
        { title: t("Al Masad, the Palm Fibre", "سورۃ اللہب"), passages: [{ surah: 111 }] },
        { title: t("Al Ikhlas, Sincerity", "سورۃ الاخلاص"), passages: [{ surah: 112 }] },
        { title: t("Al Falaq, Daybreak", "سورۃ الفلق"), passages: [{ surah: 113 }] },
        { title: t("An Nas, Mankind", "سورۃ الناس"), passages: [{ surah: 114 }] },
        { title: t("Ayat al Kursi", "آیت الکرسی"), passages: [{ surah: 2, from: 255, to: 255 }] },
      ],
    },
  ],
};
