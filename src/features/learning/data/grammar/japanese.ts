import type { GrammarTopic } from "./types.ts";

export const japaneseGrammarTopics: GrammarTopic[] = [
  {
    id: "ja-a1-particles-wa-ga-wo-ni",
    languageCode: "ja-JP",
    level: "A1",
    category: "pronouns-cases",
    title: "Core Particles (は・が・を・に・で)",
    summary: "Japanese is a verb-final (SOV) language where postpositional particles mark each noun's role in the sentence.",
    pattern: "[Topic] は + [Time/Place] に/で + [Object] を + [Verb]",
    rules: [
      "は (wa) marks the topic ('as for...'); が (ga) marks the grammatical subject or new focus.",
      "を (o) marks the direct object of an action (コーヒーを飲みます).",
      "に marks destination, specific time, and static existence; で marks the location where an action happens and means/transport.",
    ],
    tables: [
      {
        title: "Essential Particle Map",
        headers: ["Particle", "Role", "Example"],
        rows: [
          ["は (wa)", "Topic", "わたしは学生です。"],
          ["を (o)", "Direct object", "本を読みます。"],
          ["に (ni)", "Destination / time / existence", "七時に起きます。"],
          ["で (de)", "Action location / means", "電車で行きます。"],
        ],
      },
    ],
    examples: [
      { sentence: "図書館で日本語を勉強します。", translation: "I study Japanese at the library.", note: "Action location uses で." },
      { sentence: "明日東京に行きます。", translation: "I am going to Tokyo tomorrow.", note: "Destination uses に." },
    ],
    commonMistakes: [
      { wrong: "カフェにコーヒーを飲みます。", right: "カフェでコーヒーを飲みます。", why: "Use で (not に) for the place where an action occurs." },
    ],
    quickChecks: [
      {
        prompt: "Complete: 毎日バス___会社に行きます。(by bus)",
        options: ["を", "に", "で", "は"],
        correct: 2,
        explanation: "Means of transport takes で ('バスで').",
      },
    ],
  },
  {
    id: "ja-a2-te-form-connections",
    languageCode: "ja-JP",
    level: "A2",
    category: "verbs-tenses",
    title: "The て-Form (Requests, Ongoing Actions & Sequences)",
    summary: "The て-form is the Swiss-army knife of Japanese grammar, powering polite requests, progressive states, permission, and chaining actions.",
    pattern: "〜てください (please do) | 〜ています (doing / state) | 〜てもいいですか (may I?)",
    rules: [
      "Ru-verbs (ichidan) simply replace る with て (食べる → 食べて).",
      "U-verbs (godan) follow sound-change groups: う/つ/る → って, む/ぶ/ぬ → んで, く → いて, ぐ → いで, す → して (exception: 行く → 行って).",
      "Chain sequential actions with て: 朝起きて、コーヒーを飲みました。",
    ],
    examples: [
      { sentence: "もう少しゆっくり話してください。", translation: "Please speak a little more slowly." },
      { sentence: "今、駅で友達を待っています。", translation: "Right now I am waiting for a friend at the station." },
    ],
    commonMistakes: [
      { wrong: "行いてください。", right: "行ってください。", why: "行く is the single exception in the く group → 行って." },
    ],
    quickChecks: [
      {
        prompt: "What is the て-form of 飲む (to drink)?",
        options: ["飲いて", "飲って", "飲んで", "飲して"],
        correct: 2,
        explanation: "Verbs ending in む take んで (飲む → 飲んで).",
      },
    ],
  },
  {
    id: "ja-b1-plain-form-modifiers",
    languageCode: "ja-JP",
    level: "B1",
    category: "word-order",
    title: "Plain Form & Noun-Modifying Clauses",
    summary: "In Japanese, relative clauses come directly before the noun they modify using the plain form—no relative pronoun like 'who/which' is needed.",
    pattern: "[Plain-Form Clause] + [Noun] | [Plain Form] + と思います / と言いました",
    rules: [
      "Never use polite ます/です inside a noun-modifying clause (きのう買った本, not 買いました本).",
      "Use plain form before と思います (I think that...) and んです (explanatory tone).",
      "Within a noun-modifying clause, が (or の) marks the subject instead of は.",
    ],
    examples: [
      { sentence: "これは昨日買った本です。", translation: "This is the book I bought yesterday." },
      { sentence: "明日は雨が降ると思います。", translation: "I think it will rain tomorrow." },
    ],
    commonMistakes: [
      { wrong: "昨日買いました本です。", right: "昨日買った本です。", why: "Modifying clauses before a noun must use the plain form ('買った')." },
    ],
    quickChecks: [
      {
        prompt: "Choose the natural sentence for 'The café my friend recommended':",
        options: [
          "友達がおすすめしましたカフェ",
          "友達がおすすめしたカフェ",
          "カフェ友達がおすすめした",
          "友達はおすすめしますカフェ",
        ],
        correct: 1,
        explanation: "Use plain past ('おすすめした') directly before the noun 'カフェ'.",
      },
    ],
  },
  {
    id: "ja-b2-conditionals-to-ba-tara-nara",
    languageCode: "ja-JP",
    level: "B2",
    category: "connectors-style",
    title: "Conditionals: と・ば・たら・なら",
    summary: "Japanese has four main 'if/when' conditionals, each with a distinct nuance of natural consequence, general condition, sequential event, or contextual topic.",
    rules: [
      "と expresses inevitable natural/mechanical results; never follow と with a request or volition.",
      "たら is the most versatile spoken conditional and works freely with requests, commands, and specific future events.",
      "なら responds to someone else's statement or topic ('If it's X you're talking about...').",
    ],
    examples: [
      { sentence: "駅に着いたら、電話してください。", translation: "When you arrive at the station, please call me." },
      { sentence: "春になると、桜が咲きます。", translation: "When spring comes, cherry blossoms bloom." },
    ],
    commonMistakes: [
      { wrong: "着くと、電話してください。", right: "着いたら、電話してください。", why: "と cannot be followed by a request ('ください'); use たら instead." },
    ],
    quickChecks: [
      {
        prompt: "Which conditional pairs naturally with a polite request ('〜てください')?",
        options: ["と", "たら", "しか", "のに"],
        correct: 1,
        explanation: "たら works smoothly with requests and invitations.",
      },
    ],
  },
  {
    id: "ja-c1-keigo-register",
    languageCode: "ja-JP",
    level: "C1",
    category: "connectors-style",
    title: "Keigo: Sonkeigo (Respectful) vs. Kenjougo (Humble)",
    summary: "Business and formal Japanese elevates the other person's actions with Sonkeigo and lowers one's own (or one's in-group's) actions with Kenjougo.",
    tables: [
      {
        title: "Core Keigo Pairs",
        headers: ["Plain", "Sonkeigo (Other)", "Kenjougo (Self)"],
        rows: [
          ["行く / 来る", "いらっしゃる", "参る (まいる)"],
          ["言う", "おっしゃる", "申す (もうす)"],
          ["見る", "ご覧になる", "拝見する"],
          ["する", "なさる", "いたす"],
        ],
      },
    ],
    rules: [
      "Never use Sonkeigo for your own actions or your company's actions when speaking to an outside client.",
      "Productive patterns: お + stem + になる (respectful) vs. お + stem + する (humble).",
      "Teineigo (です/ます/ございます) sets the baseline polite tone for the listener.",
    ],
    examples: [
      { sentence: "資料はすでに拝見いたしました。", translation: "I have already looked over the documents (humble)." },
      { sentence: "先生はもうお帰りになりました。", translation: "The professor has already gone home (respectful)." },
    ],
    commonMistakes: [
      { wrong: "私がご覧になります。", right: "私が拝見いたします。", why: "ご覧になる elevates another person; for yourself use humble 拝見する." },
    ],
    quickChecks: [
      {
        prompt: "Which verb humbly says 'I will go/come' to a client?",
        options: ["いらっしゃいます", "おっしゃいます", "参ります", "なさいます"],
        correct: 2,
        explanation: "参ります (mairimasu) is the humble form of 行く/来る.",
      },
    ],
  },
  {
    id: "ja-c2-nuanced-formal-expressions",
    languageCode: "ja-JP",
    level: "C2",
    category: "connectors-style",
    title: "Written Formal Connectors (〜ざるを得ない・〜にかかわらず)",
    summary: "Advanced Japanese discourse relies on literary/formal grammar patterns to express unavoidable necessity, concession, and scope.",
    rules: [
      "〜ざるを得ない expresses unavoidable obligation ('cannot help but / have no choice but to').",
      "〜にかかわらず means 'regardless of' (年齢にかかわらず = regardless of age).",
      "〜を踏まえて ('taking X into account / based on X') anchors formal conclusions in evidence.",
    ],
    examples: [
      { sentence: "最新の調査結果を踏まえて、計画を見直さざるを得ない。", translation: "Based on the latest survey results, we have no choice but to revise the plan." },
      { sentence: "天候にかかわらず、予定通り開催いたします。", translation: "Regardless of the weather, we will hold the event as scheduled." },
    ],
    commonMistakes: [
      { wrong: "するざるを得ない", right: "せざるを得ない", why: "The classical negative stem of する before ざるを得ない is せ (せざるを得ない)." },
    ],
    quickChecks: [
      {
        prompt: "What is the correct form of する + ざるを得ない?",
        options: ["しざるを得ない", "するざるを得ない", "せざるを得ない", "さざるを得ない"],
        correct: 2,
        explanation: "する becomes せざるを得ない ('have no choice but to do').",
      },
    ],
  },
];
