import type { GrammarTopic } from "./types.ts";

export const arabicGrammarTopics: GrammarTopic[] = [
  {
    id: "ar-a1-nominal-sentence-al",
    languageCode: "ar-SA",
    level: "A1",
    category: "foundations",
    title: "Nominal Sentences (الجملة الاسمية) & Definite 'الـ'",
    summary: "Arabic forms present-tense 'is/are' sentences directly by placing a definite subject (مبتدأ) before an indefinite predicate (خبر).",
    pattern: "[Definite Subject: الـ + Noun] + [Indefinite Predicate] (no verb 'is')",
    rules: [
      "Attach 'الـ' (al-) to make a noun definite; never add nunation (-un) to a noun with 'الـ'.",
      "Before 14 'sun letters' (ت، ث، د، ذ، ر، ز، س، ش، ص، ض، ط، ظ، ل، ن), the 'ل' of 'الـ' assimilates into the following consonant (الشمس → ash-shams).",
      "Adjectives follow the noun and match it in gender, number, and definiteness.",
    ],
    tables: [
      {
        title: "Phrase vs. Full Sentence",
        headers: ["Arabic", "Type", "Meaning"],
        rows: [
          ["البيتُ كبيرٌ", "Nominal sentence", "The house is big."],
          ["البيتُ الكبيرُ", "Definite noun phrase", "the big house"],
          ["بيتٌ كبيرٌ", "Indefinite noun phrase", "a big house"],
        ],
      },
    ],
    examples: [
      { sentence: "الطقس جميل اليوم.", translation: "The weather is nice today." },
      { sentence: "المدينة الكبيرة هادئة.", translation: "The big city is quiet." },
    ],
    commonMistakes: [
      { wrong: "البيت الكبير (intended: 'The house is big')", right: "البيت كبير.", why: "Making both words definite turns the sentence into a phrase ('the big house')." },
    ],
    quickChecks: [
      {
        prompt: "Which Arabic expression is a complete sentence meaning 'The book is new'?",
        options: ["الكتاب الجديد", "كتاب جديد", "الكتاب جديد", "جديد الكتاب"],
        correct: 2,
        explanation: "Definite subject ('الكتاب') + indefinite predicate ('جديد') forms a complete nominal sentence.",
      },
    ],
  },
  {
    id: "ar-a2-idafa-possessives",
    languageCode: "ar-SA",
    level: "A2",
    category: "nouns-articles",
    title: "The Idafa Construct (الإضافة) & Attached Pronouns",
    summary: "Arabic expresses possession ('of') by placing two nouns side by side without 'الـ' on the first noun, or by attaching pronoun suffixes directly to the noun.",
    pattern: "[Noun 1: NO الـ] + [Noun 2: Definite or Possessor] | Noun + ي / ك / ه / ها / نا",
    rules: [
      "The first noun of an Idafa never takes 'الـ' or nunation.",
      "The definiteness of the entire Idafa comes from the last noun (مفتاح البيت = the key of the house).",
      "Any adjective describing an Idafa noun goes after the entire Idafa chain.",
    ],
    examples: [
      { sentence: "هذا مكتب المدير الجديد.", translation: "This is the new manager's office / the manager's new office." },
      { sentence: "كتابي في حقيبتي.", translation: "My book is in my bag.", note: "Suffix 'ـي' marks 'my'." },
    ],
    commonMistakes: [
      { wrong: "المفتاح البيت", right: "مفتاح البيت", why: "The first noun in an Idafa must never take 'الـ'." },
    ],
    quickChecks: [
      {
        prompt: "How do you say 'the teacher's book' (كتاب + المعلم)?",
        options: ["الكتاب المعلم", "كتاب المعلم", "الكتاب للمعلمين", "المعلم كتاب"],
        correct: 1,
        explanation: "Drop 'الـ' on the first noun: 'كتاب المعلم'.",
      },
    ],
  },
  {
    id: "ar-b1-verb-roots-negation",
    languageCode: "ar-SA",
    level: "B1",
    category: "verbs-tenses",
    title: "Triliteral Roots & Tense-Specific Negation",
    summary: "Arabic builds families of words from 3-consonant roots (e.g., ك-ت-ب) and selects different negation particles for present, past, and future.",
    pattern: "Present: لا + مضارع | Past: لم + مضارع (jussive) or ما + ماضٍ | Future: لن + مضارع (subjunctive)",
    rules: [
      "Use 'لا' to negate present-tense actions (لا أعرف = I don't know).",
      "Use 'لم' + present-tense verb to negate the past in formal MSA (لم أذهب = I did not go).",
      "Use 'لن' + present-tense verb to negate the future (لن أسافر غداً = I will not travel tomorrow).",
    ],
    examples: [
      { sentence: "لم أحضر الاجتماع أمس.", translation: "I did not attend the meeting yesterday." },
      { sentence: "لن نتأخر عن الموعد.", translation: "We will not be late for the appointment." },
    ],
    commonMistakes: [
      { wrong: "لم ذهبت أمس.", right: "لم أذهب أمس.", why: "'لم' is always followed by the present-tense (jussive) stem, not the past tense." },
    ],
    quickChecks: [
      {
        prompt: "Which particle negates a future action in MSA?",
        options: ["لم", "لن", "ليس", "ما"],
        correct: 1,
        explanation: "'لن' negates future verbs ('will not').",
      },
    ],
  },
  {
    id: "ar-b2-derived-verb-forms",
    languageCode: "ar-SA",
    level: "B2",
    category: "verbs-tenses",
    title: "Derived Verb Measures (الأوزان II–X)",
    summary: "Arabic systematically modifies a 3-letter root into Measures (Forms I–X) to express causation, reciprocity, reflexivity, and seeking.",
    tables: [
      {
        title: "High-Frequency Measures (Root ع-ل-م)",
        headers: ["Form", "Pattern", "Example", "Core Shift"],
        rows: [
          ["Form I", "فَعَلَ", "عَلِمَ", "Base meaning (to know)"],
          ["Form II", "فَعَّلَ", "عَلَّمَ", "Causative / intensive (to teach)"],
          ["Form V", "تَفَعَّلَ", "تَعَلَّمَ", "Reflexive of II (to learn)"],
          ["Form X", "اِسْتَفْعَلَ", "اِسْتَعْلَمَ", "Seeking / requesting (to inquire)"],
        ],
      },
    ],
    rules: [
      "Form II (doubling the middle radical) often turns an intransitive verb into a causative one.",
      "Form III (فَاعَلَ) expresses interaction with another person (سَاعَدَ = to help, شَارَكَ = to participate).",
      "Form X (اِسْتَفْعَلَ) often means asking for or considering something (اِسْتَخْدَمَ = to use).",
    ],
    examples: [
      { sentence: "تعلّمت العربية ثم علّمتها لأخي.", translation: "I learned Arabic and then taught it to my brother." },
      { sentence: "نستعلم عن مواعيد القطار.", translation: "We are inquiring about the train schedule." },
    ],
    commonMistakes: [
      { wrong: "Confusing عَلَّمَ (taught) with تَعَلَّمَ (learned).", right: "علّم (Form II) = teach; تعلّم (Form V) = learn.", why: "The 'تَـ' prefix marks Form V reflexivity ('teach oneself' → learn)." },
    ],
    quickChecks: [
      {
        prompt: "Which verb form typically expresses 'seeking or requesting' (like استعلم)?",
        options: ["Form I", "Form II", "Form V", "Form X"],
        correct: 3,
        explanation: "Form X (استفعل) frequently conveys seeking or requesting.",
      },
    ],
  },
  {
    id: "ar-c1-inna-kana-sisters",
    languageCode: "ar-SA",
    level: "C1",
    category: "word-order",
    title: "Kana & Inna Sisters (كان وأخواتها / إنّ وأخواتها)",
    summary: "Nominal sentences shift case endings when introduced by 'كان' (past/state) or 'إنّ' (emphasis/subordination).",
    pattern: "كان + Nominative Subject + Accusative Predicate | إنّ + Accusative Subject + Nominative Predicate",
    rules: [
      "'كان' and its sisters (أصبح، صار، ليس، ما زال) put the predicate in the accusative (منصوب).",
      "'إنّ' and its sisters (أنّ، لكنّ، لأنّ، لعلّ) put the subject in the accusative (منصوب).",
      "Use 'إنّ' at the start of a sentence or after 'قال'; use 'أنّ' inside subordinate clauses (أعتقد أنّ...).",
    ],
    examples: [
      { sentence: "كان المشروع ناجحاً منذ البداية.", translation: "The project was successful from the beginning." },
      { sentence: "أعتقد أنّ الحلّ ممكن.", translation: "I believe that the solution is possible." },
    ],
    commonMistakes: [
      { wrong: "قال أنّ الوقت مناسب.", right: "قال إنّ الوقت مناسب.", why: "After the verb 'قال' (said), standard Arabic uses 'إنّ' with kasra, not 'أنّ'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: كان الجوّ ___ أمس.",
        options: ["باردٌ", "بارداً", "باردٍ", "الباردُ"],
        correct: 1,
        explanation: "The predicate of 'كان' takes the accusative ('بارداً').",
      },
    ],
  },
  {
    id: "ar-c2-passive-hal-rhetoric",
    languageCode: "ar-SA",
    level: "C2",
    category: "connectors-style",
    title: "Internal Passive (المبني للمجهول) & Circumstantial Hal (الحال)",
    summary: "High-register Arabic forms the passive through internal vowel changes (فُعِلَ / يُفْعَلُ) and describes concurrent states via the circumstantial Hal.",
    pattern: "Past passive: u-i (كُتِبَ) | Present passive: u-a (يُكْتَبُ) | Hal: accusative indefinite participle or 'و + nominal clause'",
    rules: [
      "Internal passive keeps focus on the affected patient (نُشِرَ التقرير = The report was published).",
      "Avoid adding 'by + agent' directly with internal passive in classical style; use active voice or 'من قِبل' only in modern journalism.",
      "Circumstantial 'و' (واو الحال) introduces a simultaneous background state: دخل وهو مبتسم.",
    ],
    examples: [
      { sentence: "أُعلن القرار خلال المؤتمر الصحفي.", translation: "The decision was announced during the press conference." },
      { sentence: "غادر القاعة وهو يشعر بالارتياح.", translation: "He left the hall feeling relieved." },
    ],
    commonMistakes: [
      { wrong: "Using active 'كتب التقرير' when meaning 'the report was written'.", right: "كُتِبَ التقرير.", why: "The internal passive vowel melody u-i marks 'was written'." },
    ],
    quickChecks: [
      {
        prompt: "What is the past passive vowel pattern in MSA?",
        options: ["a–a (كَتَبَ)", "u–i (كُتِبَ)", "i–a", "u–u"],
        correct: 1,
        explanation: "Past internal passive uses the u–i melody (e.g., كُتِبَ = was written).",
      },
    ],
  },
];
