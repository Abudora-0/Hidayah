import { hisn } from "./audio";
import { text as t, type Guide } from "./types";

export const fasting: Guide = {
  slug: "fasting",
  title: t("Fasting", "روزہ"),
  arabic: "الصيام",
  summary: t(
    "Ramadan and voluntary fasts: who fasts, how the day goes, the duas, and what breaks a fast.",
    "رمضان اور نفل روزے: روزہ کس پر فرض ہے، دن کیسے گزرے، دعائیں اور روزہ توڑنے والی چیزیں۔",
  ),
  sections: [
    {
      title: t("Who must fast", "روزہ کس پر فرض ہے"),
      intro: t(
        "Every adult Muslim of sound mind who is able. These are excused:",
        "ہر بالغ، عاقل مسلمان پر جو طاقت رکھتا ہو۔ ان لوگوں کو رخصت ہے:",
      ),
      points: [
        t("The ill and the traveller, who make the days up later.", "بیمار اور مسافر، بعد میں قضا رکھیں۔"),
        t("Women during menstruation or post natal bleeding, who must not fast and make the days up.", "حیض اور نفاس والی خواتین روزہ نہ رکھیں اور بعد میں قضا کریں۔"),
        t("Pregnant and nursing women who fear harm to themselves or the child, who make the days up.", "حاملہ اور دودھ پلانے والی خاتون کو اپنے یا بچے کے نقصان کا اندیشہ ہو تو بعد میں قضا کرے۔"),
        t("The very old and the permanently ill, who feed a poor person for each day instead.", "بہت بوڑھے اور دائمی مریض ہر روزے کے بدلے ایک مسکین کو کھانا دیں۔"),
      ],
    },
    {
      title: t("A day of fasting", "روزے کا دن"),
      steps: [
        {
          title: t("Suhur", "سحری"),
          body: t(
            "Eat before dawn, even a little. There is blessing in it. Stop when Fajr begins.",
            "فجر سے پہلے کچھ کھا لیں، چاہے تھوڑا ہی ہو، اس میں برکت ہے۔ فجر کا وقت شروع ہوتے ہی رک جائیں۔",
          ),
        },
        {
          title: t("Intention", "نیت"),
          body: t(
            "The intention is in the heart. The well known Arabic phrase for it is not from a hadith, so saying it is not required.",
            "نیت دل کے ارادے کا نام ہے۔ مشہور عربی الفاظ حدیث سے ثابت نہیں، اس لیے انہیں زبان سے کہنا ضروری نہیں۔",
          ),
        },
        {
          title: t("Guard the fast", "روزے کی حفاظت"),
          body: t(
            "Keep from food, drink and intimacy until sunset, and from lying, backbiting and quarrelling. If someone insults you, say: I am fasting.",
            "غروب آفتاب تک کھانے پینے اور ہمبستری سے رکیں، اور جھوٹ، غیبت اور جھگڑے سے بچیں۔ کوئی برا بھلا کہے تو کہہ دیں: میں روزے سے ہوں۔",
          ),
        },
        {
          title: t("Break the fast at sunset", "غروب پر افطار"),
          body: t(
            "Hasten to break it, with dates or water if you can.",
            "افطار میں جلدی کریں، ہو سکے تو کھجور یا پانی سے۔",
          ),
          recite: [
            {
              arabic: "اللّٰهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ",
              translit: "Allahumma laka sumtu wa ala rizqika aftartu",
              meaning: t(
                "O Allah, for You I fasted and with Your provision I break my fast.",
                "اے اللہ! میں نے تیرے ہی لیے روزہ رکھا اور تیرے ہی رزق سے افطار کیا۔",
              ),
              source: { book: "abudawud", number: 2358 },
            },
            {
              audio: hisn(176),
              arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ",
              translit: "Dhahabaz zamau wabtallatil uruqu wa thabatal ajru in sha Allah",
              meaning: t(
                "The thirst is gone, the veins are moistened, and the reward is assured, if Allah wills.",
                "پیاس بجھ گئی، رگیں تر ہو گئیں اور ان شاء اللہ اجر ثابت ہو گیا۔",
              ),
              source: { book: "abudawud", number: 2357 },
            },
          ],
        },
      ],
    },
    {
      title: t("What breaks the fast", "روزہ کن چیزوں سے ٹوٹتا ہے"),
      points: [
        t("Eating or drinking on purpose, including smoking.", "جان بوجھ کر کھانا پینا، سگریٹ نوشی بھی۔"),
        t("Intercourse, which also requires expiation in a Ramadan fast.", "ہمبستری، رمضان کے روزے میں اس پر کفارہ بھی لازم ہے۔"),
        t("Making oneself vomit a mouthful.", "جان بوجھ کر منہ بھر قے کرنا۔"),
        t("The start of menstruation.", "حیض کا شروع ہو جانا۔"),
      ],
      note: t(
        "Eating or drinking out of forgetfulness does not break it. Nor does swallowing your own saliva, bathing, or using a miswak. Ask a scholar about medicines and injections.",
        "بھول کر کھانے پینے، اپنا تھوک نگلنے، نہانے یا مسواک کرنے سے روزہ نہیں ٹوٹتا۔ دواؤں اور انجیکشن کے بارے میں کسی عالم سے پوچھیں۔",
      ),
    },
    {
      title: t("The last ten nights", "آخری عشرہ"),
      intro: t(
        "Laylat al Qadr, better than a thousand months, is sought in the odd nights of the last ten. Aishah asked what to say on it and was taught this.",
        "شب قدر، جو ہزار مہینوں سے بہتر ہے، آخری عشرے کی طاق راتوں میں تلاش کریں۔ حضرت عائشہ رضی اللہ عنہا کو اس رات کے لیے یہ دعا سکھائی گئی۔",
      ),
      unordered: true,
      steps: [
        {
          title: t("Dua for Laylat al Qadr", "شب قدر کی دعا"),
          recite: [
            {
              arabic: "اللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
              translit: "Allahumma innaka afuwwun tuhibbul afwa fafu anni",
              meaning: t(
                "O Allah, You are Pardoning and You love to pardon, so pardon me.",
                "اے اللہ! تو بہت معاف کرنے والا ہے اور معافی کو پسند کرتا ہے، پس مجھے معاف فرما دے۔",
              ),
              source: { book: "tirmidhi", number: 3513 },
            },
          ],
        },
      ],
      points: [
        t("Itikaf, staying in the mosque for worship, is from the Sunnah.", "اعتکاف، یعنی عبادت کے لیے مسجد میں ٹھہرنا، سنت ہے۔"),
        t("Give Zakat al Fitr before the Eid prayer, for every member of the household.", "عید کی نماز سے پہلے گھر کے ہر فرد کی طرف سے صدقہ فطر ادا کریں۔"),
      ],
    },
    {
      title: t("Voluntary fasts", "نفل روزے"),
      points: [
        t("Six days of Shawwal.", "شوال کے چھ روزے۔"),
        t("The day of Arafah, for those not on Hajj.", "یوم عرفہ، ان کے لیے جو حج پر نہ ہوں۔"),
        t("Ashura, with the day before or after it.", "عاشورہ، ایک دن پہلے یا بعد کے ساتھ۔"),
        t("Mondays and Thursdays.", "پیر اور جمعرات۔"),
        t("The thirteenth, fourteenth and fifteenth of each lunar month.", "ہر قمری مہینے کی تیرہ، چودہ اور پندرہ تاریخ۔"),
      ],
      note: t(
        "Fasting is forbidden on the two Eid days and the three days after Eid al Adha.",
        "عیدین اور عید الاضحیٰ کے بعد کے تین دنوں میں روزہ رکھنا منع ہے۔",
      ),
    },
  ],
};

export const zakat: Guide = {
  slug: "zakat",
  title: t("Zakat", "زکوٰۃ"),
  arabic: "الزكاة",
  summary: t(
    "Who owes it, on what, how much, and who may receive it.",
    "زکوٰۃ کس پر، کس مال پر، کتنی، اور کسے دی جا سکتی ہے۔",
  ),
  sections: [
    {
      title: t("Who owes Zakat", "زکوٰۃ کس پر فرض ہے"),
      intro: t(
        "An adult Muslim whose wealth stays above the nisab, the minimum, for a full lunar year. The nisab is the value of 87.48 grams of gold or 612.36 grams of silver. For cash and mixed wealth the silver value is commonly used.",
        "وہ بالغ مسلمان جس کے پاس پورا قمری سال نصاب کے برابر یا زیادہ مال رہے۔ نصاب 87.48 گرام سونا یا 612.36 گرام چاندی کی مالیت ہے۔ نقد رقم اور ملے جلے مال میں عموماً چاندی کا نصاب لیا جاتا ہے۔",
      ),
    },
    {
      title: t("How to work it out", "حساب کیسے کریں"),
      steps: [
        {
          title: t("Fix your date", "تاریخ مقرر کریں"),
          body: t("The lunar date you first reached the nisab is your Zakat date each year.", "جس قمری تاریخ کو پہلی بار نصاب کے مالک بنے، وہی ہر سال زکوٰۃ کی تاریخ ہے۔"),
        },
        {
          title: t("Add up what counts", "قابل زکوٰۃ مال جمع کریں"),
          body: t(
            "Cash, bank balances, gold and silver including jewellery, trade goods, shares held for trade, and money owed to you that you expect to receive.",
            "نقدی، بینک کی رقم، سونا چاندی (زیورات سمیت)، تجارتی مال، تجارت کی نیت سے خریدے گئے حصص، اور وہ قرض جس کی واپسی کی امید ہو۔",
          ),
        },
        {
          title: t("Subtract what you owe now", "واجب الادا قرض منہا کریں"),
          body: t("Debts and bills that are due.", "وہ قرض اور بل جو اس وقت ادا کرنے ہیں۔"),
        },
        {
          title: t("Give one fortieth", "چالیسواں حصہ ادا کریں"),
          body: t(
            "If what remains reaches the nisab, give 2.5 percent. On 100,000 that is 2,500.",
            "اگر باقی مال نصاب کو پہنچے تو ڈھائی فیصد دیں۔ ایک لاکھ پر 2,500 بنتے ہیں۔",
          ),
        },
      ],
      note: t(
        "Your home, car, furniture and tools of work are not counted. Crops and livestock have their own rates. Other schools differ on jewellery in regular use.",
        "رہائشی گھر، گاڑی، گھریلو سامان اور کام کے اوزار شمار نہیں ہوتے۔ کھیتی اور مویشیوں کے اپنے احکام ہیں۔ استعمال کے زیورات میں دوسرے مسالک کی رائے مختلف ہے۔",
      ),
    },
    {
      title: t("Who may receive it", "زکوٰۃ کسے دی جائے"),
      intro: t(
        "Surah at Tawbah, verse 60, names them: the poor, the needy, those who collect it, those whose hearts are to be reconciled, freeing captives, those in debt, in the way of Allah, and the stranded traveller.",
        "سورۃ التوبہ کی آیت 60 میں مصارف بیان ہوئے ہیں: فقیر، مسکین، زکوٰۃ کے عامل، تالیف قلب والے، گردنیں چھڑانے میں، قرض دار، اللہ کی راہ میں، اور مسافر۔",
      ),
      note: t(
        "It cannot be given to your parents, grandparents, children, grandchildren or spouse. A brother, sister or other relative in need is a good choice.",
        "والدین، دادا دادی، نانا نانی، اولاد، پوتے نواسے اور میاں بیوی ایک دوسرے کو زکوٰۃ نہیں دے سکتے۔ ضرورت مند بہن بھائی یا دیگر رشتہ دار کو دینا بہتر ہے۔",
      ),
    },
  ],
};
