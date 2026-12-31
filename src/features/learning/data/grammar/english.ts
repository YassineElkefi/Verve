import type { GrammarTopic } from "./types.ts";

export const englishGrammarTopics: GrammarTopic[] = [
  {
    id: "en-a1-present-simple-continuous",
    languageCode: "en-GB",
    level: "A1",
    category: "verbs-tenses",
    title: "Present Simple vs. Present Continuous",
    summary: "Use Present Simple for routines and facts, and Present Continuous (am/is/are + -ing) for actions happening right now or temporarily.",
    pattern: "Simple: Subject + V(s) | Continuous: Subject + am/is/are + V-ing",
    rules: [
      "Add -s / -es in Present Simple for he, she, it (She works, He watches).",
      "Form Present Simple questions and negatives with do/does + base verb.",
      "Stative verbs (know, believe, want, prefer) normally stay in Present Simple.",
    ],
    tables: [
      {
        title: "Key Signal Words",
        headers: ["Tense", "Use", "Typical Signals"],
        rows: [
          ["Present Simple", "Habits & general truths", "always, usually, every day"],
          ["Present Continuous", "Happening now / temporary", "now, right now, this week"],
        ],
      },
    ],
    examples: [
      { sentence: "She usually takes the train, but today she is cycling.", translation: "Habit vs. temporary action today." },
      { sentence: "Does your brother live in Manchester?", translation: "Question with 'does' + base verb 'live'." },
    ],
    commonMistakes: [
      { wrong: "I am knowing the answer.", right: "I know the answer.", why: "'know' is a stative verb and is not used in the continuous form." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Look! It ___ outside.",
        options: ["rains", "is raining", "rain", "rained"],
        correct: 1,
        explanation: "'Look!' signals an action happening at the moment of speaking → Present Continuous.",
      },
    ],
  },
  {
    id: "en-a2-present-perfect-vs-past",
    languageCode: "en-GB",
    level: "A2",
    category: "verbs-tenses",
    title: "Present Perfect vs. Past Simple",
    summary: "Use Past Simple for finished past time (yesterday, in 2022), and Present Perfect (have/has + V3) for life experience and past actions linked to the present.",
    rules: [
      "Never use Present Perfect with a finished past timestamp like 'yesterday' or 'last week'.",
      "Use 'for' + duration (for three years) and 'since' + starting point (since 2021).",
      "Use 'yet' in questions/negatives and 'already/just' in affirmatives.",
    ],
    examples: [
      { sentence: "I have lived in Bristol for four years.", translation: "Started in the past and still true now." },
      { sentence: "We visited Edinburgh last summer.", translation: "Finished time ('last summer') → Past Simple." },
    ],
    commonMistakes: [
      { wrong: "I have seen her yesterday.", right: "I saw her yesterday.", why: "'yesterday' is a finished time expression requiring Past Simple." },
    ],
    quickChecks: [
      {
        prompt: "Complete: She has worked here ___ 2020.",
        options: ["for", "since", "from", "during"],
        correct: 1,
        explanation: "Use 'since' with a specific starting point in time ('2020').",
      },
    ],
  },
  {
    id: "en-b1-modals-obligation-deduction",
    languageCode: "en-GB",
    level: "B1",
    category: "verbs-tenses",
    title: "Modals of Obligation & Deduction",
    summary: "Distinguish mustn't (prohibition) from don't have to (no obligation), and use must/might/can't for logical deduction.",
    rules: [
      "'mustn't' means something is forbidden; 'don't have to' means it is optional.",
      "For present deduction: 'must be' (almost certain true), 'might/could be' (possible), 'can't be' (almost certain false).",
      "Modal verbs are followed directly by the bare infinitive (without 'to').",
    ],
    examples: [
      { sentence: "You don't have to bring a laptop, but you mustn't share the password.", translation: "Optional vs. forbidden." },
      { sentence: "The lights are off—they must have left already.", translation: "Logical deduction about the past." },
    ],
    commonMistakes: [
      { wrong: "It mustn't be true—he was with me.", right: "It can't be true—he was with me.", why: "Negative logical deduction uses 'can't', not 'mustn't'." },
    ],
    quickChecks: [
      {
        prompt: "Entrance is free, so you ___ pay.",
        options: ["mustn't", "don't have to", "can't", "shouldn't"],
        correct: 1,
        explanation: "Lack of obligation is expressed with 'don't have to'.",
      },
    ],
  },
  {
    id: "en-b2-conditionals-mixed",
    languageCode: "en-GB",
    level: "B2",
    category: "connectors-style",
    title: "Second, Third & Mixed Conditionals",
    summary: "Express unreal present, unreal past, and past causes with present consequences accurately.",
    pattern: "2nd: If + Past, would + V | 3rd: If + had V3, would have V3 | Mixed: If + had V3, would + V",
    rules: [
      "Avoid putting 'would' inside the 'if' clause.",
      "Use mixed conditionals when a past decision affects the present: If I had taken that job, I would live in London now.",
      "Formal style can omit 'if' via inversion: Had we known earlier, we would have acted.",
    ],
    examples: [
      { sentence: "If she had booked earlier, she would have saved a fortune.", translation: "Unreal past condition and result." },
      { sentence: "If I had studied harder at school, I would speak fluent French today.", translation: "Mixed conditional: past cause → present result." },
    ],
    commonMistakes: [
      { wrong: "If I would have known, I would have called.", right: "If I had known, I would have called.", why: "Third conditionals use Past Perfect ('had known') in the 'if' clause." },
    ],
    quickChecks: [
      {
        prompt: "Complete: If we ___ the earlier train, we wouldn't be late now.",
        options: ["caught", "had caught", "would catch", "catch"],
        correct: 1,
        explanation: "Past unreal condition with present result uses Past Perfect ('had caught').",
      },
    ],
  },
  {
    id: "en-c1-negative-inversion",
    languageCode: "en-GB",
    level: "C1",
    category: "word-order",
    title: "Negative & Restrictive Inversion",
    summary: "Fronting negative or restrictive adverbs (Never, Rarely, Not only, Little, Seldom) requires auxiliary-subject inversion for rhetorical emphasis.",
    pattern: "[Negative Adverbial] + [Auxiliary] + [Subject] + [Main Verb]",
    rules: [
      "Use 'Not only + aux + subject + verb ..., but also ...' to highlight two paired points.",
      "After 'No sooner ... than' and 'Hardly ... when', invert the first clause.",
      "Reserve inversion for emphasis in essays, speeches, and formal journalism.",
    ],
    examples: [
      { sentence: "Not only did the proposal cut costs, but it also improved quality.", translation: "Emphatic paired contrast." },
      { sentence: "Rarely have we seen such unanimous agreement.", translation: "Formal emphasis with fronted 'Rarely'." },
    ],
    commonMistakes: [
      { wrong: "Never I have seen such a view.", right: "Never have I seen such a view.", why: "Fronted 'Never' requires auxiliary-subject inversion ('have I')." },
    ],
    quickChecks: [
      {
        prompt: "Choose the correct inverted sentence:",
        options: [
          "Little did they realize the impact.",
          "Little they did realize the impact.",
          "Little realized they the impact.",
          "Little they realized the impact.",
        ],
        correct: 0,
        explanation: "Fronted 'Little' takes auxiliary 'did' before the subject ('did they realize').",
      },
    ],
  },
  {
    id: "en-c2-hedging-clefts",
    languageCode: "en-GB",
    level: "C2",
    category: "connectors-style",
    title: "Cleft Sentences & Academic Hedging",
    summary: "Control information focus with it-/wh-clefts and calibrate certainty precisely using hedging verbs and adverbs.",
    pattern: "It is [focus] that ... | What [clause] is ... | appear to / tend to / arguably",
    rules: [
      "Use it-clefts to spotlight a single element: It was the timing, not the budget, that derailed the launch.",
      "Use wh-clefts to frame key takeaways: What matters most is consistency.",
      "Hedging avoids overclaiming in academic and policy prose (suggests that, appears to indicate, is likely to).",
    ],
    examples: [
      { sentence: "What distinguishes the study is its longitudinal methodology.", translation: "Wh-cleft highlighting the key strength." },
      { sentence: "The findings would appear to suggest a gradual shift in habits.", translation: "Measured academic hedging." },
    ],
    commonMistakes: [
      { wrong: "What I need it is more data.", right: "What I need is more data.", why: "Do not insert a redundant 'it' after a wh-cleft subject clause." },
    ],
    quickChecks: [
      {
        prompt: "Complete the wh-cleft: What the team lacked ___ clear feedback.",
        options: ["it was", "was", "that was", "being"],
        correct: 1,
        explanation: "The wh-clause ('What the team lacked') serves directly as the subject of 'was'.",
      },
    ],
  },
];
