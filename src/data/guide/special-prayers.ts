import { hisn, words } from "./audio";
import { text as t, type Guide } from "./types";

export const specialPrayers: Guide = {
  slug: "special-prayers",
  title: t("Other prayers", "دیگر نمازیں"),
  arabic: "الجمعة والعيدان",
  summary: t(
    "Friday, the two Eids, travel, missed prayers, the night prayers and Istikhara.",
    "جمعہ، عیدین، سفر، قضا، رات کی نمازیں اور استخارہ۔",
  ),
  sections: [
    {
      title: t("Friday prayer", "نماز جمعہ"),
      intro: t(
        "Obligatory for adult men in place of Dhuhr, prayed in congregation. Women may attend, or pray Dhuhr at home.",
        "بالغ مردوں پر ظہر کی جگہ جماعت کے ساتھ فرض ہے۔ خواتین شریک ہو سکتی ہیں یا گھر پر ظہر پڑھیں۔",
      ),
      steps: [
        { title: t("Prepare", "تیاری"), body: t("Bathe, wear clean clothes and go early.", "غسل کریں، صاف کپڑے پہنیں اور جلدی مسجد جائیں۔") },
        { title: t("Sunnah", "سنتیں"), body: t("Pray four rakats before the sermon.", "خطبے سے پہلے چار رکعت سنت پڑھیں۔") },
        { title: t("Listen to the sermon", "خطبہ سنیں"), body: t("Sit quietly. Do not talk, even to hush someone else.", "خاموشی سے سنیں۔ بات نہ کریں، کسی کو چپ کرانے کے لیے بھی نہیں۔") },
        { title: t("Two rakats with the imam", "امام کے ساتھ دو رکعت"), body: t("These are the fard of Jumuah.", "یہ جمعہ کے فرض ہیں۔") },
        { title: t("Sunnah after", "بعد کی سنتیں"), body: t("Pray four rakats, then two.", "چار رکعت اور پھر دو رکعت پڑھیں۔") },
      ],
    },
    {
      title: t("Eid prayer", "نماز عید"),
      intro: t(
        "Two rakats with extra takbirs, in congregation after sunrise, with no adhan or iqamah. The sermon follows the prayer.",
        "سورج نکلنے کے بعد جماعت کے ساتھ دو رکعت زائد تکبیروں کے ساتھ، بغیر اذان و اقامت۔ خطبہ نماز کے بعد ہوتا ہے۔",
      ),
      steps: [
        { title: t("First rakat", "پہلی رکعت"), body: t("After the opening praise, three extra takbirs, raising the hands each time. Fold them after the third and listen to the recitation.", "ثنا کے بعد تین زائد تکبیریں، ہر بار ہاتھ اٹھائیں۔ تیسری کے بعد ہاتھ باندھ لیں اور قراءت سنیں۔") },
        { title: t("Second rakat", "دوسری رکعت"), body: t("After the recitation, three extra takbirs with raised hands, then a fourth to bow.", "قراءت کے بعد ہاتھ اٹھا کر تین زائد تکبیریں، پھر چوتھی تکبیر کہہ کر رکوع۔") },
      ],
      note: t(
        "This is the Hanafi method. Others say seven takbirs in the first rakat and five in the second; follow your imam.",
        "یہ حنفی طریقہ ہے۔ دوسرے مسالک میں پہلی رکعت میں سات اور دوسری میں پانچ تکبیریں ہیں؛ اپنے امام کی پیروی کریں۔",
      ),
    },
    {
      title: t("Praying while travelling", "سفر کی نماز"),
      points: [
        t("A traveller going about 77 km or more shortens the four rakat fard prayers to two.", "تقریباً 77 کلومیٹر یا اس سے زیادہ سفر کرنے والا چار رکعت والے فرض دو پڑھے۔"),
        t("This continues while staying somewhere for fewer than fifteen days.", "کسی جگہ پندرہ دن سے کم قیام ہو تو قصر جاری رہے گی۔"),
        t("Fajr, Maghrib and witr stay as they are.", "فجر، مغرب اور وتر اپنی حالت پر رہتے ہیں۔"),
        t("Behind a resident imam, pray the full four.", "مقیم امام کے پیچھے پوری چار رکعت پڑھیں۔"),
      ],
    },
    {
      title: t("Missed prayers", "قضا نماز"),
      intro: t(
        "The Prophet (peace be upon him) said that whoever forgets a prayer should pray it when he remembers it. Make up the fard, and witr, as soon as you can.",
        "نبی کریم صلی اللہ علیہ وسلم نے فرمایا کہ جو نماز بھول جائے وہ یاد آنے پر پڑھ لے۔ فرض اور وتر کی قضا جلد از جلد ادا کریں۔",
      ),
    },
    {
      title: t("Night prayers", "رات کی نمازیں"),
      points: [
        t("Tarawih is prayed after Isha in Ramadan, in sets of two, commonly twenty rakats. Some pray eight.", "تراویح رمضان میں عشاء کے بعد دو دو رکعت کر کے پڑھی جاتی ہے، عموماً بیس رکعت۔ بعض آٹھ پڑھتے ہیں۔"),
        t("Tahajjud is prayed after waking in the night, in pairs, with the last third the best time.", "تہجد رات کو سو کر اٹھنے کے بعد دو دو رکعت پڑھی جاتی ہے، رات کا آخری تہائی سب سے افضل ہے۔"),
      ],
    },
    {
      title: t("Istikhara, asking for guidance", "نماز استخارہ"),
      intro: t(
        "When facing a lawful choice, pray two voluntary rakats and then ask Allah with these words, naming the matter. Then act on what seems best.",
        "کسی جائز کام کا فیصلہ کرنا ہو تو دو رکعت نفل پڑھیں، پھر اپنے معاملے کا خیال کرتے ہوئے یہ دعا مانگیں، اور جو بہتر لگے اس پر عمل کریں۔",
      ),
      unordered: true,
      steps: [
        {
          title: t("Dua of Istikhara", "دعائے استخارہ"),
          recite: [
            {
              audio: hisn(74, t("The recording opens with the narrator introducing the dua.", "آڈیو کے شروع میں راوی دعا کا تعارف کراتے ہیں۔")),
              arabic:
                "اللّٰهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللّٰهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هٰذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هٰذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
              translit:
                "Allahumma inni astakhiruka bi ilmik, wa astaqdiruka bi qudratik, wa asaluka min fadlikal azim, fa innaka taqdiru wa la aqdir, wa talamu wa la alam, wa anta allamul ghuyub. Allahumma in kunta talamu anna hadhal amra khayrun li fi dini wa maashi wa aqibati amri faqdurhu li wa yassirhu li thumma barik li fih. Wa in kunta talamu anna hadhal amra sharrun li fi dini wa maashi wa aqibati amri fasrifhu anni wasrifni anh, waqdur liyal khayra haythu kana thumma ardini bih",
              meaning: t(
                "O Allah, I seek Your guidance through Your knowledge and Your help through Your power, and I ask of Your great bounty. You are able and I am not, You know and I do not, and You know the unseen. If You know this matter to be good for my faith, my livelihood and my end, decree it for me, make it easy and bless it. If You know it to be bad for my faith, my livelihood and my end, turn it from me and turn me from it, decree good for me wherever it is, and make me content with it.",
                "اے اللہ! میں تیرے علم کے ذریعے تجھ سے بھلائی مانگتا ہوں، تیری قدرت سے طاقت مانگتا ہوں اور تیرے بڑے فضل کا سوال کرتا ہوں۔ تو قادر ہے اور میں قادر نہیں، تو جانتا ہے اور میں نہیں جانتا، اور تو غیب کی باتیں خوب جانتا ہے۔ اے اللہ! اگر تیرے علم میں یہ کام میرے دین، میری معیشت اور میرے انجام کے لیے بہتر ہے تو اسے میرے مقدر میں کر، آسان فرما اور اس میں برکت دے۔ اور اگر تیرے علم میں یہ کام میرے دین، میری معیشت اور میرے انجام کے لیے برا ہے تو اسے مجھ سے دور کر اور مجھے اس سے دور کر، اور جہاں بھلائی ہو وہ میرے مقدر میں کر اور مجھے اس پر راضی کر دے۔",
              ),
              source: { book: "bukhari", number: 1166 },
            },
          ],
        },
      ],
    },
  ],
};

export const janazah: Guide = {
  slug: "janazah",
  title: t("Death and the funeral prayer", "نماز جنازہ"),
  arabic: "صلاة الجنازة",
  summary: t(
    "What to say and do when a Muslim dies, and the funeral prayer with its duas.",
    "کسی مسلمان کی وفات پر کیا کہیں اور کیا کریں، اور نماز جنازہ دعاؤں کے ساتھ۔",
  ),
  sections: [
    {
      title: t("At the time of death", "وفات کے وقت"),
      points: [
        t("Gently remind the dying person of the testimony of faith, without pressing them.", "قریب المرگ کے پاس نرمی سے کلمہ پڑھیں، اصرار نہ کریں۔"),
        t("Close the eyes and cover the body.", "آنکھیں بند کر دیں اور میت کو ڈھانپ دیں۔"),
        t("Settle their debts and prepare for burial without delay.", "قرض ادا کرنے اور تدفین میں جلدی کریں۔"),
        t("The body is washed, shrouded in plain white cloth, prayed over and buried facing the qiblah.", "میت کو غسل دیا جاتا ہے، سادہ سفید کفن پہنایا جاتا ہے، نماز پڑھی جاتی ہے اور قبلہ رخ دفن کیا جاتا ہے۔"),
      ],
      unordered: true,
      steps: [
        {
          title: t("On hearing the news", "خبر سن کر"),
          recite: [
            {
              audio: words([2, 156, 6, 10]),
              arabic: "إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
              translit: "Inna lillahi wa inna ilayhi rajiun",
              meaning: t("We belong to Allah and to Him we return.", "بے شک ہم اللہ ہی کے ہیں اور اسی کی طرف لوٹنے والے ہیں۔"),
              source: { quran: [2, 156] },
            },
          ],
        },
      ],
    },
    {
      title: t("The funeral prayer", "نماز جنازہ کا طریقہ"),
      intro: t(
        "A duty on the community: if some perform it, the rest are excused. It is prayed standing, with four takbirs and no bowing or prostration. The imam stands level with the body and the rows form behind.",
        "یہ فرض کفایہ ہے: کچھ لوگ ادا کر لیں تو سب کی طرف سے ہو جاتا ہے۔ کھڑے ہو کر چار تکبیروں کے ساتھ پڑھی جاتی ہے، اس میں رکوع اور سجدہ نہیں۔ امام میت کے سامنے کھڑا ہوتا ہے اور صفیں پیچھے بنتی ہیں۔",
      ),
      steps: [
        {
          title: t("First takbir: praise", "پہلی تکبیر: ثنا"),
          figure: "takbir",
          body: t("Intend, raise your hands with the takbir, fold them and recite.", "نیت کریں، تکبیر کے ساتھ ہاتھ اٹھائیں، باندھیں اور ثنا پڑھیں۔"),
          recite: [
            {
              arabic:
                "سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَجَلَّ ثَنَاؤُكَ وَلَا إِلٰهَ غَيْرُكَ",
              translit:
                "Subhanakallahumma wa bihamdika wa tabarakasmuka wa taala jadduka wa jalla thanauka wa la ilaha ghayruk",
              meaning: t(
                "Glory be to You, O Allah, and praise. Blessed is Your name, exalted is Your majesty, great is Your praise, and there is no god but You.",
                "اے اللہ! تو پاک ہے اور تیری ہی تعریف ہے، تیرا نام بابرکت ہے، تیری شان بلند ہے، تیری تعریف عظیم ہے اور تیرے سوا کوئی معبود نہیں۔",
              ),
            },
          ],
        },
        {
          title: t("Second takbir: durood", "دوسری تکبیر: درود"),
          body: t(
            "Say the takbir without raising the hands and recite the durood of Ibrahim, the same as in the daily prayer.",
            "ہاتھ اٹھائے بغیر تکبیر کہیں اور درود ابراہیمی پڑھیں، وہی جو نماز میں پڑھتے ہیں۔",
          ),
        },
        {
          title: t("Third takbir: pray for the deceased", "تیسری تکبیر: میت کے لیے دعا"),
          body: t("For an adult:", "بالغ میت کے لیے:"),
          recite: [
            {
              audio: hisn(157, t("The recording adds one more sentence at the end.", "آڈیو کے آخر میں ایک جملہ زائد ہے۔")),
              arabic:
                "اللّٰهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا، اللّٰهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ",
              translit:
                "Allahummaghfir li hayyina wa mayyitina wa shahidina wa ghaibina wa saghirina wa kabirina wa dhakarina wa unthana. Allahumma man ahyaytahu minna fa ahyihi alal islam, wa man tawaffaytahu minna fa tawaffahu alal iman",
              meaning: t(
                "O Allah, forgive our living and our dead, those present and those absent, our young and our old, our men and our women. O Allah, whomever of us You keep alive, keep him alive upon Islam, and whomever of us You take, take him upon faith.",
                "اے اللہ! ہمارے زندوں اور مردوں، حاضر اور غائب، چھوٹوں اور بڑوں، مردوں اور عورتوں کو بخش دے۔ اے اللہ! ہم میں سے جسے تو زندہ رکھے اسے اسلام پر زندہ رکھ، اور جسے موت دے اسے ایمان پر موت دے۔",
              ),
              source: { book: "tirmidhi", number: 1024 },
            },
          ],
        },
        {
          title: t("For a child", "نابالغ بچے کے لیے"),
          body: t("The first for a boy, the second for a girl.", "پہلی دعا لڑکے کے لیے، دوسری لڑکی کے لیے۔"),
          recite: [
            {
              arabic:
                "اللّٰهُمَّ اجْعَلْهُ لَنَا فَرَطًا، وَاجْعَلْهُ لَنَا أَجْرًا وَذُخْرًا، وَاجْعَلْهُ لَنَا شَافِعًا وَمُشَفَّعًا",
              translit:
                "Allahummajalhu lana faratan, wajalhu lana ajran wa dhukhran, wajalhu lana shafian wa mushaffaa",
              meaning: t(
                "O Allah, make him go ahead of us, make him a reward and a treasure for us, and make him one who intercedes for us and is heard.",
                "اے اللہ! اس بچے کو ہمارے لیے آگے جا کر سامان کرنے والا بنا، اسے ہمارے لیے اجر اور ذخیرہ بنا، اور ہمارا سفارشی بنا جس کی سفارش قبول ہو۔",
              ),
            },
            {
              arabic:
                "اللّٰهُمَّ اجْعَلْهَا لَنَا فَرَطًا، وَاجْعَلْهَا لَنَا أَجْرًا وَذُخْرًا، وَاجْعَلْهَا لَنَا شَافِعَةً وَمُشَفَّعَةً",
              translit:
                "Allahummajalha lana faratan, wajalha lana ajran wa dhukhran, wajalha lana shafiatan wa mushaffaah",
              meaning: t(
                "The same prayer, for a girl.",
                "یہی دعا، لڑکی کے لیے۔",
              ),
            },
          ],
        },
        {
          title: t("Fourth takbir and salam", "چوتھی تکبیر اور سلام"),
          body: t("Say the takbir, then give the salam to the right and the left.", "تکبیر کہیں، پھر دائیں اور بائیں سلام پھیریں۔"),
        },
      ],
    },
  ],
};
