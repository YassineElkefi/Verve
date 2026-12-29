import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface ArabicVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  mudari: [string, string, string, string, string, string];
  amr: [string, string, string, string];
  madi: [string, string, string, string, string, string];
  mansub: [string, string, string, string, string, string];
  majzum: [string, string, string, string, string, string];
  madiMajhul: [string, string, string, string];
  mudariMajhul: [string, string, string, string];
  mushtaqqat: [string, string, string, string];
  muakkad: [string, string, string, string];
  example: { sentence: string; translation: string };
}

const AR_P = ["أنا (I)", "أنتَ (you m.)", "أنتِ (you f.)", "هو (he)", "هي (she)", "نحن (we)"] as const;
const AR_AMR = ["أنتَ (m.)", "أنتِ (f.)", "أنتم (pl.)", "أنتما (dual)"] as const;
const AR_MAJHUL = ["هو (m.)", "هي (f.)", "هما (dual)", "هم (pl.)"] as const;
const KANA = ["كنتُ", "كنتَ", "كنتِ", "كان", "كانت", "كنا"] as const;

function buildArabicVerb(s: ArabicVerbSpec): VerbEntry {
  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "ar-SA",
    regular: s.regular,
    example: s.example,
    conjugations: {
      mudari_marfu: rows(AR_P.map((p, i) => [p, s.mudari[i]])),
      amr: rows(AR_AMR.map((p, i) => [p, s.amr[i]])),
      madi_malum: rows(AR_P.map((p, i) => [p, s.madi[i]])),
      mustaqbal: rows(AR_P.map((p, i) => [p, `سَ${s.mudari[i]}`])),
      mudari_mansub: rows(AR_P.map((p, i) => [p, `أن ${s.mansub[i]}`])),
      mudari_majzum: rows(AR_P.map((p, i) => [p, `لم ${s.majzum[i]}`])),
      madi_majhul: rows(AR_MAJHUL.map((p, i) => [p, s.madiMajhul[i]])),
      mudari_majhul: rows(AR_MAJHUL.map((p, i) => [p, s.mudariMajhul[i]])),
      madi_mustamirr: rows(AR_P.map((p, i) => [p, `${KANA[i]} ${s.mudari[i]}`])),
      shart_law: rows([
        ["أنا", `لو ${s.madi[0]}`],
        ["أنتَ", `لو ${s.madi[1]}`],
        ["هو", `لو ${s.madi[3]}`],
        ["نحن", `لو ${s.madi[5]}`],
      ]),
      mushtaqqat: rows([
        ["اسم الفاعل (m.)", s.mushtaqqat[0]],
        ["اسم الفاعل (f.)", s.mushtaqqat[1]],
        ["اسم المفعول (m.)", s.mushtaqqat[2]],
        ["اسم المفعول (f.)", s.mushtaqqat[3]],
      ]),
      mudari_muakkad: rows([
        ["أنا", s.muakkad[0]],
        ["هو", s.muakkad[1]],
        ["هي", s.muakkad[2]],
        ["نحن", s.muakkad[3]],
      ]),
    },
  };
}

export const arabicVerbBank: LanguageVerbBank = {
  languageCode: "ar-SA",
  tensesByLevel: {
    A1: [
      { id: "mudari_marfu", label: "Present Indicative", nativeLabel: "المضارع المرفوع", usage: "Current actions, daily habits, and general truths.", level: "A1" },
      { id: "amr", label: "Imperative", nativeLabel: "فعل الأمر", usage: "Polite instructions, directions, and everyday requests.", level: "A1" },
    ],
    A2: [
      { id: "madi_malum", label: "Past Active", nativeLabel: "الماضي المعلوم", usage: "Completed past events using attached subject suffixes.", level: "A2" },
      { id: "mustaqbal", label: "Future (سَـ)", nativeLabel: "المستقبل القريب", usage: "Upcoming plans and predictions using the prefix سَـ.", level: "A2" },
    ],
    B1: [
      { id: "mudari_mansub", label: "Present Subjunctive", nativeLabel: "المضارع المنصوب (أن +)", usage: "Used after أن، لن، لِـ to express wishes, plans, and future negation.", level: "B1" },
      { id: "mudari_majzum", label: "Jussive (لم +)", nativeLabel: "المضارع المجزوم (لم +)", usage: "Standard formal past negation with لم + jussive verb.", level: "B1" },
    ],
    B2: [
      { id: "madi_majhul", label: "Past Passive", nativeLabel: "الماضي المبني للمجهول", usage: "Journalistic and formal past passive using internal vowel change (فُعِلَ).", level: "B2" },
      { id: "mudari_majhul", label: "Present Passive", nativeLabel: "المضارع المبني للمجهول", usage: "Formal present passive (يُفعَلُ) common in news and policy briefs.", level: "B2" },
    ],
    C1: [
      { id: "madi_mustamirr", label: "Past Continuous", nativeLabel: "الماضي المستمر (كان +)", usage: "Ongoing past background or habits (كان + present verb).", level: "C1" },
      { id: "shart_law", label: "Counterfactual (لو)", nativeLabel: "أسلوب الشرط مع لو", usage: "Unreal hypotheses and analytical counterfactuals (لو ... لَـ).", level: "C1" },
    ],
    C2: [
      { id: "mushtaqqat", label: "Active & Passive Participles", nativeLabel: "اسم الفاعل واسم المفعول", usage: "Derived participles essential for dense academic and literary Arabic.", level: "C2" },
      { id: "mudari_muakkad", label: "Emphatic Forms", nativeLabel: "المضارع المؤكد بنون التوكيد", usage: "Classical and oratorical emphasis (لَـ + verb + نَّ).", level: "C2" },
    ],
  },
  verbs: [
    buildArabicVerb({
      id: "ar-kataba", infinitive: "كَتَبَ", meaning: "to write", regular: true,
      mudari: ["أكتب", "تكتب", "تكتبين", "يكتب", "تكتب", "نكتب"],
      amr: ["اكتب!", "اكتبي!", "اكتبوا!", "اكتبا!"],
      madi: ["كتبتُ", "كتبتَ", "كتبتِ", "كتب", "كتبت", "كتبنا"],
      mansub: ["أكتبَ", "تكتبَ", "تكتبي", "يكتبَ", "تكتبَ", "نكتبَ"],
      majzum: ["أكتبْ", "تكتبْ", "تكتبي", "يكتبْ", "تكتبْ", "نكتبْ"],
      madiMajhul: ["كُتِبَ", "كُتِبَتْ", "كُتِبَا", "كُتِبُوا"],
      mudariMajhul: ["يُكْتَبُ", "تُكْتَبُ", "يُكْتَبَانِ", "يُكْتَبُونَ"],
      mushtaqqat: ["كاتب", "كاتبة", "مكتوب", "مكتوبة"],
      muakkad: ["لَأَكْتُبَنَّ", "لَيَكْتُبَنَّ", "لَتَكْتُبَنَّ", "لَنَكْتُبَنَّ"],
      example: { sentence: "كُتِبَتْ الرسالة بلغة واضحة وأنيقة.", translation: "The letter was written in clear and elegant language." },
    }),
    buildArabicVerb({
      id: "ar-dhahaba", infinitive: "ذَهَبَ", meaning: "to go", regular: true,
      mudari: ["أذهب", "تذهب", "تذهبين", "يذهب", "تذهب", "نذهب"],
      amr: ["اذهب!", "اذهبي!", "اذهبوا!", "اذهبا!"],
      madi: ["ذهبتُ", "ذهبتَ", "ذهبتِ", "ذهب", "ذهبت", "ذهبنا"],
      mansub: ["أذهبَ", "تذهبَ", "تذهبي", "يذهبَ", "تذهبَ", "نذهبَ"],
      majzum: ["أذهبْ", "تذهبْ", "تذهبي", "يذهبْ", "تذهبْ", "نذهبْ"],
      madiMajhul: ["ذُهِبَ", "ذُهِبَتْ", "ذُهِبَا", "ذُهِبُوا"],
      mudariMajhul: ["يُذْهَبُ", "تُذْهَبُ", "يُذْهَبَانِ", "يُذْهَبُونَ"],
      mushtaqqat: ["ذاهب", "ذاهبة", "مذهوب", "مذهوبة"],
      muakkad: ["لَأَذْهَبَنَّ", "لَيَذْهَبَنَّ", "لَتَذْهَبَنَّ", "لَنَذْهَبَنَّ"],
      example: { sentence: "سأذهب إلى المكتبة ثم ألتقي بصديقي.", translation: "I will go to the library and then meet my friend." },
    }),
    buildArabicVerb({
      id: "ar-qaraa", infinitive: "قَرَأَ", meaning: "to read", regular: true,
      mudari: ["أقرأ", "تقرأ", "تقرئين", "يقرأ", "تقرأ", "نقرأ"],
      amr: ["اقرأ!", "اقرئي!", "اقرؤوا!", "اقرأا!"],
      madi: ["قرأتُ", "قرأتَ", "قرأتِ", "قرأ", "قرأت", "قرأنا"],
      mansub: ["أقرأَ", "تقرأَ", "تقرئي", "يقرأَ", "تقرأَ", "نقرأَ"],
      majzum: ["أقرأْ", "تقرأْ", "تقرئي", "يقرأْ", "تقرأْ", "نقرأْ"],
      madiMajhul: ["قُرِئَ", "قُرِئَتْ", "قُرِئَا", "قُرِئُوا"],
      mudariMajhul: ["يُقْرَأُ", "تُقْرَأُ", "يُقْرَآنِ", "يُقْرَؤُونَ"],
      mushtaqqat: ["قارئ", "قارئة", "مقروء", "مقروءة"],
      muakkad: ["لَأَقْرَأَنَّ", "لَيَقْرَأَنَّ", "لَتَقْرَأَنَّ", "لَنَقْرَأَنَّ"],
      example: { sentence: "كلما قُرِئَ النص بعناية، ظهرت معانٍ جديدة.", translation: "Whenever the text is read carefully, new meanings emerge." },
    }),
    buildArabicVerb({
      id: "ar-amila", infinitive: "عَمِلَ", meaning: "to work", regular: true,
      mudari: ["أعمل", "تعمل", "تعملين", "يعمل", "تعمل", "نعمل"],
      amr: ["اعمل!", "اعملي!", "اعملوا!", "اعملا!"],
      madi: ["عملتُ", "عملتَ", "عملتِ", "عمل", "عملت", "عملنا"],
      mansub: ["أعملَ", "تعملَ", "تعملي", "يعملَ", "تعملَ", "نعملَ"],
      majzum: ["أعملْ", "تعملْ", "تعملي", "يعملْ", "تعملْ", "نعملْ"],
      madiMajhul: ["عُمِلَ", "عُمِلَتْ", "عُمِلَا", "عُمِلُوا"],
      mudariMajhul: ["يُعْمَلُ", "تُعْمَلُ", "يُعْمَلَانِ", "يُعْمَلُونَ"],
      mushtaqqat: ["عامل", "عاملة", "معمول", "معمولة"],
      muakkad: ["لَأَعْمَلَنَّ", "لَيَعْمَلَنَّ", "لَتَعْمَلَنَّ", "لَنَعْمَلَنَّ"],
      example: { sentence: "كنا نعمل على هذا المشروع منذ الربيع الماضي.", translation: "We were working on this project since last spring." },
    }),
    buildArabicVerb({
      id: "ar-zara", infinitive: "زَارَ", meaning: "to visit", regular: false,
      mudari: ["أزور", "تزور", "تزورين", "يزور", "تزور", "نزور"],
      amr: ["زُرْ!", "زوري!", "زوروا!", "زورا!"],
      madi: ["زرتُ", "زرتَ", "زرتِ", "زار", "زارت", "زرنا"],
      mansub: ["أزورَ", "تزورَ", "تزوري", "يزورَ", "تزورَ", "نزورَ"],
      majzum: ["أزُرْ", "تزُرْ", "تزوري", "يزُرْ", "تزُرْ", "نزُرْ"],
      madiMajhul: ["زِيرَ", "زِيرَتْ", "زِيرَا", "زِيرُوا"],
      mudariMajhul: ["يُزَارُ", "تُزَارُ", "يُزَارَانِ", "يُزَارُونَ"],
      mushtaqqat: ["زائر", "زائرة", "مَزُور", "مَزُورة"],
      muakkad: ["لَأَزُورَنَّ", "لَيَزُورَنَّ", "لَتَزُورَنَّ", "لَنَزُورَنَّ"],
      example: { sentence: "لم أزُرْ مدينة فاس بعد، لكنني سأزورها قريباً.", translation: "I have not visited Fes yet, but I will visit it soon." },
    }),
    buildArabicVerb({
      id: "ar-nashara", infinitive: "نَشَرَ", meaning: "to publish / spread", regular: true,
      mudari: ["أنشر", "تنشر", "تنشرين", "ينشر", "تنشر", "ننشر"],
      amr: ["انشر!", "انشري!", "انشروا!", "انشرا!"],
      madi: ["نشرتُ", "نشرتَ", "نشرتِ", "نشر", "نشرت", "نشرنا"],
      mansub: ["أنشرَ", "تنشرَ", "تنشري", "ينشرَ", "تنشرَ", "ننشرَ"],
      majzum: ["أنشرْ", "تنشرْ", "تنشري", "ينشرْ", "تنشرْ", "ننشرْ"],
      madiMajhul: ["نُشِرَ", "نُشِرَتْ", "نُشِرَا", "نُشِرُوا"],
      mudariMajhul: ["يُنْشَرُ", "تُنْشَرُ", "يُنْشَرَانِ", "يُنْشَرُونَ"],
      mushtaqqat: ["ناشر", "ناشرة", "منشور", "منشورة"],
      muakkad: ["لَأَنْشُرَنَّ", "لَيَنْشُرَنَّ", "لَتَنْشُرَنَّ", "لَنَنْشُرَنَّ"],
      example: { sentence: "يُنْشَرُ التقرير السنوي في بداية كل عام.", translation: "The annual report is published at the beginning of each year." },
    }),
    buildArabicVerb({
      id: "ar-bahatha", infinitive: "بَحَثَ", meaning: "to research / examine", regular: true,
      mudari: ["أبحث", "تبحث", "تبحثين", "يبحث", "تبحث", "نبحث"],
      amr: ["ابحث!", "ابحثي!", "ابحثوا!", "ابحثا!"],
      madi: ["بحثتُ", "بحثتَ", "بحثتِ", "بحث", "بحثت", "بحثنا"],
      mansub: ["أبحثَ", "تبحثَ", "تبحثي", "يبحثَ", "تبحثَ", "نبحثَ"],
      majzum: ["أبحثْ", "تبحثْ", "تبحثي", "يبحثْ", "تبحثْ", "نبحثْ"],
      madiMajhul: ["بُحِثَ", "بُحِثَتْ", "بُحِثَا", "بُحِثُوا"],
      mudariMajhul: ["يُبْحَثُ", "تُبْحَثُ", "يُبْحَثَانِ", "يُبْحَثُونَ"],
      mushtaqqat: ["باحث", "باحثة", "مبحوث", "مبحوثة"],
      muakkad: ["لَأَبْحَثَنَّ", "لَيَبْحَثَنَّ", "لَتَبْحَثَنَّ", "لَنَبْحَثَنَّ"],
      example: { sentence: "لو بحثنا في المصادر مبكراً لتجنّبنا الخطأ.", translation: "Had we researched the sources earlier, we would have avoided the error." },
    }),
    buildArabicVerb({
      id: "ar-hafiza", infinitive: "حَفِظَ", meaning: "to preserve / memorise", regular: true,
      mudari: ["أحفظ", "تحفظ", "تحفظين", "يحفظ", "تحفظ", "نحفظ"],
      amr: ["احفظ!", "احفظي!", "احفظوا!", "احفظا!"],
      madi: ["حفظتُ", "حفظتَ", "حفظتِ", "حفظ", "حفظت", "حفظنا"],
      mansub: ["أحفظَ", "تحفظَ", "تحفظي", "يحفظَ", "تحفظَ", "نحفظَ"],
      majzum: ["أحفظْ", "تحفظْ", "تحفظي", "يحفظْ", "تحفظْ", "نحفظْ"],
      madiMajhul: ["حُفِظَ", "حُفِظَتْ", "حُفِظَا", "حُفِظُوا"],
      mudariMajhul: ["يُحْفَظُ", "تُحْفَظُ", "يُحْفَظَانِ", "يُحْفَظُونَ"],
      mushtaqqat: ["حافظ", "حافظة", "محفوظ", "محفوظة"],
      muakkad: ["لَأَحْفَظَنَّ", "لَيَحْفَظَنَّ", "لَتَحْفَظَنَّ", "لَنَحْفَظَنَّ"],
      example: { sentence: "لَنَحْفَظَنَّ هذا التراث للأجيال القادمة.", translation: "We shall surely preserve this heritage for future generations." },
    }),
  ],
};
