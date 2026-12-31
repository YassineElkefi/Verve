import type { GrammarTopic } from "./types.ts";

export const turkishGrammarTopics: GrammarTopic[] = [
  {
    id: "tr-a1-vowel-harmony-agglutination",
    languageCode: "tr-TR",
    level: "A1",
    category: "foundations",
    title: "2-Way & 4-Way Vowel Harmony",
    summary: "Turkish builds grammar by stacking suffixes onto a word stem, and every suffix adjusts its vowel to harmonize with the last vowel of the stem.",
    pattern: "2-way (A-type): a,ı,o,u → a | e,i,ö,ü → e  ||  4-way (I-type): a/ı→ı, e/i→i, o/u→u, ö/ü→ü",
    rules: [
      "Plural suffix (-ler / -lar) uses 2-way harmony: kitaplar (books), evler (houses).",
      "Locative (-de / -da / -te / -ta) also assimilates voiced d → t after voiceless consonants (f, s, t, k, ç, ş, h, p — 'Fıstıkçı Şahap').",
      " Turkish has no grammatical gender and no definite article 'the'.",
    ],
    tables: [
      {
        title: "Vowel Harmony Quick Map",
        headers: ["Last Stem Vowel", "2-Way (e.g. -lAr)", "4-Way (e.g. -(y)I)"],
        rows: [
          ["a, ı", "a (masalar)", "ı (kapıyı)"],
          ["e, i", "e (evler)", "i (evi)"],
          ["o, u", "a (yollar)", "u (yolu)"],
          ["ö, ü", "e (gözler)", "ü (gözü)"],
        ],
      },
    ],
    examples: [
      { sentence: "Okulda yeni arkadaşlarım var.", translation: "I have new friends at school." },
      { sentence: "Mutfakta sıcak çay var.", translation: "There is hot tea in the kitchen.", note: "k is voiceless → -ta instead of -da." },
    ],
    commonMistakes: [
      { wrong: "mutfakda", right: "mutfakta", why: "After voiceless 'k', the locative suffix mutates from -da to -ta." },
    ],
    quickChecks: [
      {
        prompt: "Choose the correct plural of 'gün' (day):",
        options: ["günlar", "günler", "günlür", "günlır"],
        correct: 1,
        explanation: "'ü' is a front vowel, so 2-way harmony selects '-ler' → 'günler'.",
      },
    ],
  },
  {
    id: "tr-a2-cases-definite-object",
    languageCode: "tr-TR",
    level: "A2",
    category: "pronouns-cases",
    title: "The Six Noun Cases & Definite Accusative",
    summary: "Turkish marks grammatical roles with case suffixes on nouns, distinguishing indefinite objects (unmarked) from specific definite objects (-(y)I).",
    pattern: "Acc: -(y)I | Dat (to): -(y)A | Loc (in/at): -DA | Abl (from): -DAn | Gen (of): -(n)In",
    rules: [
      "Only specific/definite direct objects take the accusative suffix: Kitap okuyorum (I read a book) vs. Kitabı okuyorum (I am reading the book).",
      "Final voiceless stops p, ç, t, k soften to b, c, d, ğ before a vowel suffix (kitap → kitabı).",
      "Use buffer consonant 'y' between two vowels (araba → arabayı).",
    ],
    examples: [
      { sentence: "Kahveyi şekersiz içiyorum.", translation: "I drink the coffee without sugar." },
      { sentence: "İstanbul'dan Ankara'ya trenle gidiyoruz.", translation: "We are going from Istanbul to Ankara by train." },
    ],
    commonMistakes: [
      { wrong: "Bu kitap çok beğendim.", right: "Bu kitabı çok beğendim.", why: "A specific object with 'bu' ('this book') requires the definite accusative suffix (-ı) and softening p → b." },
    ],
    quickChecks: [
      {
        prompt: "Complete: ___ (ev) gidiyorum. (I am going home / to the house.)",
        options: ["Evde", "Evden", "Eve", "Evi"],
        correct: 2,
        explanation: "Direction 'to' uses the dative suffix '-e' → 'Eve'.",
      },
    ],
  },
  {
    id: "tr-b1-past-di-vs-mis",
    languageCode: "tr-TR",
    level: "B1",
    category: "verbs-tenses",
    title: "Witnessed Past (-DI) vs. Reported Past (-mIş)",
    summary: "Turkish obligates speakers to signal evidentiality in the past: -DI for directly witnessed facts, -mIş for hearsay, inference, or sudden realization.",
    pattern: "Witnessed: Stem + -dı/di/du/dü (or -tı...) | Reported/Inferred: Stem + -mış/miş/muş/müş",
    rules: [
      "Use -DI when you saw or experienced the event yourself (Dün yağmur yağdı).",
      "Use -mIş when someone told you, you inferred it from evidence, or you just noticed it (Gece kar yağmış! = Look, it snowed overnight!).",
      "Fairy tales and historical rumors traditionally use -mIş.",
    ],
    examples: [
      { sentence: "Dün toplantıya katıldım.", translation: "I attended the meeting yesterday (direct experience)." },
      { sentence: "Ali dün erken ayrılmış.", translation: "Apparently Ali left early yesterday (heard/inferred)." },
    ],
    commonMistakes: [
      { wrong: "Using -mIş for your own deliberate witnessed action.", right: "Use -DI for actions you consciously performed.", why: "-mIş on 1st person implies you didn't realize it at the time (e.g., Uyuyakalmışım = I must have fallen asleep)." },
    ],
    quickChecks: [
      {
        prompt: "You wake up and see wet streets outside. Which sentence is most natural?",
        options: ["Gece yağmur yağdı.", "Gece yağmur yağmış.", "Gece yağmur yağıyor.", "Gece yağmur yağacak."],
        correct: 1,
        explanation: "Inferred past from visual evidence uses '-mış' ('yağmış').",
      },
    ],
  },
  {
    id: "tr-b2-relative-participles",
    languageCode: "tr-TR",
    level: "B2",
    category: "word-order",
    title: "Relative Clauses with -(y)An and -DIK",
    summary: "Turkish places relative clauses before the noun using -(y)An when the noun is the subject, and -DIK + possessive when the noun is the object.",
    pattern: "Subject relative: [Verb + -(y)An] + Noun | Object relative: [Verb + -DIK + Poss.] + Noun",
    rules: [
      "Use -(y)An when the head noun performs the action: Türkçe konuşan turist (the tourist who speaks Turkish).",
      "Use -DIK + possessive suffix when the head noun is the object: Okuduğum kitap (the book that I read).",
      "For future object relatives, use -(y)AcAk + possessive: Gideceğimiz şehir (the city we will go to).",
    ],
    examples: [
      { sentence: "Burada çalışan mühendis çok deneyimli.", translation: "The engineer who works here is very experienced." },
      { sentence: "Dün izlediğimiz film harikaydı.", translation: "The film that we watched yesterday was wonderful." },
    ],
    commonMistakes: [
      { wrong: "Okuyan kitap (intended: 'the book I read')", right: "Okuduğum kitap", why: "The book is the object, not the reader, so use '-DIK + possessive' ('okuduğum')." },
    ],
    quickChecks: [
      {
        prompt: "How do you say 'the coffee I drank' (içmek + kahve)?",
        options: ["içen kahve", "içtiğim kahve", "içecek kahve", "içmek kahve"],
        correct: 1,
        explanation: "Object relative in past/present uses -DIK + 1sg possessive: 'içtiğim kahve'.",
      },
    ],
  },
  {
    id: "tr-c1-converbs-subordination",
    languageCode: "tr-TR",
    level: "C1",
    category: "connectors-style",
    title: "Converbs (-(y)Ip, -(y)ArAk, -DIkçA, -mAdAn)",
    summary: "Fluent Turkish links multiple clauses smoothly with verbal adverbs (ulaçlar) instead of repeating finite verbs.",
    rules: [
      "-(y)Ip chains two sequential actions sharing the same tense and subject: Eve gelip dinlendim.",
      "-(y)ArAk expresses manner or means ('by doing'): Çok çalışarak başardı.",
      "-DIkçA expresses proportional progression ('the more..., as long as'): Pratik yaptıkça gelişiyorsun.",
    ],
    examples: [
      { sentence: "Notları gözden geçirip sunuma hazırlandık.", translation: "We reviewed the notes and prepared for the presentation." },
      { sentence: "Dinledikçe yeni ifadeler fark ediyorum.", translation: "The more I listen, the more new expressions I notice." },
    ],
    commonMistakes: [
      { wrong: "Repeating full tense/person suffixes on every chained action in formal writing.", right: "Use -(y)Ip on the first verb so it inherits tense/person from the final verb.", why: "Converb chaining makes Turkish prose idiomatic and concise." },
    ],
    quickChecks: [
      {
        prompt: "Which suffix means 'by doing' (manner/means)?",
        options: ["-(y)Ip", "-(y)ArAk", "-mAdAn", "-DIkçA"],
        correct: 1,
        explanation: "-(y)ArAk expresses means or manner ('by doing').",
      },
    ],
  },
  {
    id: "tr-c2-passive-causative-stacking",
    languageCode: "tr-TR",
    level: "C2",
    category: "verbs-tenses",
    title: "Voice Stacking: Causative + Passive + Potential",
    summary: "Advanced Turkish combines multiple voice and modality suffixes onto a single verb stem in a strict morphological order.",
    pattern: "Stem + [Causative -DIr/-t] + [Passive -Il/-In] + [Potential -(y)Abil] + [Negation -mA] + [Tense] + [Person]",
    rules: [
      "Voice suffixes always precede modality (-(y)Abil), negation, tense, and person.",
      "Causative + Passive expresses 'to be made to / to be commissioned': Rapor hazırlattırıldı.",
      "Double passives and impersonal passives (Burada sigara içilmez) are ubiquitous in official Turkish.",
    ],
    examples: [
      { sentence: "Bu karar yeniden değerlendirilebilir.", translation: "This decision can be re-evaluated." },
      { sentence: "Belgeler zamanında onaylatılamadı.", translation: "The documents could not be got approved on time." },
    ],
    commonMistakes: [
      { wrong: "Putting passive after potential (değerlendirebilinir).", right: "değerlendirilebilir", why: "Passive (-il) comes before potential (-ebil) in Turkish verb morphology." },
    ],
    quickChecks: [
      {
        prompt: "Which order of suffixes is grammatical in Turkish?",
        options: [
          "Stem + Tense + Passive + Person",
          "Stem + Passive + Potential + Tense + Person",
          "Stem + Potential + Passive + Tense",
          "Stem + Person + Passive + Tense",
        ],
        correct: 1,
        explanation: "Turkish stacks voice (passive) → modality (potential) → tense → person.",
      },
    ],
  },
];
