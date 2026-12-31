import type { GrammarTopic } from "./types.ts";

export const russianGrammarTopics: GrammarTopic[] = [
  {
    id: "ru-a1-gender-zero-copula",
    languageCode: "ru-RU",
    level: "A1",
    category: "foundations",
    title: "Noun Gender & Present-Tense 'To Be'",
    summary: "Russian has no articles (a/the) and omits 'to be' in the present tense, while nouns belong to masculine, feminine, or neuter gender by their ending.",
    pattern: "Masc: consonant / -й | Fem: -а / -я | Neut: -о / -е",
    rules: [
      "Russian drops 'быть' (to be) in the present: Я студент (I am a student).",
      "Masculine nouns usually end in a consonant; feminine in -а/-я; neuter in -о/-е.",
      "Nouns ending in -ь (soft sign) can be masculine or feminine and must be learned with their gender.",
    ],
    tables: [
      {
        title: "Basic Nominative Endings",
        headers: ["Gender", "Typical Ending", "Example", "Possessive 'my'"],
        rows: [
          ["Masculine", "consonant / -й", "дом, музей", "мой"],
          ["Feminine", "-а / -я", "книга, неделя", "моя"],
          ["Neuter", "-о / -е", "окно, море", "моё"],
          ["Plural", "-ы / -и / -а / -я", "дома, книги", "мои"],
        ],
      },
    ],
    examples: [
      { sentence: "Это мой новый дом.", translation: "This is my new house." },
      { sentence: "Моя сестра — врач.", translation: "My sister is a doctor.", note: "Dash replaces present-tense 'is' between two nouns." },
    ],
    commonMistakes: [
      { wrong: "Я есть студент.", right: "Я студент.", why: "Present-tense 'быть' is omitted in normal Russian statements." },
    ],
    quickChecks: [
      {
        prompt: "Choose the correct possessive for 'окно' (window, neuter):",
        options: ["мой окно", "моя окно", "моё окно", "мои окно"],
        correct: 2,
        explanation: "Neuter singular nouns take 'моё'.",
      },
    ],
  },
  {
    id: "ru-a2-cases-prepositional-accusative",
    languageCode: "ru-RU",
    level: "A2",
    category: "pronouns-cases",
    title: "Prepositional & Accusative Cases",
    summary: "Use Prepositional (в/на + -е) for static location ('where?') and Accusative for direct objects and destination ('where to?').",
    pattern: "Где? (в/на + Prepositional) vs. Куда? (в/на + Accusative)",
    rules: [
      "Prepositional singular usually changes the noun ending to -е (в Москве, в парке); nouns in -ия/-ие/-ий take -и (в России).",
      "In Accusative, feminine -а → -у and -я → -ю (читаю книгу, иду в школу).",
      "Inanimate masculine and neuter nouns look identical in Nominative and Accusative.",
    ],
    examples: [
      { sentence: "Я живу в Москве, но завтра еду в Казань.", translation: "I live in Moscow, but tomorrow I am going to Kazan." },
      { sentence: "Она читает интересную книгу.", translation: "She is reading an interesting book." },
    ],
    commonMistakes: [
      { wrong: "Я работаю в школа.", right: "Я работаю в школе.", why: "Static location ('where?') requires Prepositional case ('школе')." },
    ],
    quickChecks: [
      {
        prompt: "Complete (location): Мы находимся в ___ (библиотека).",
        options: ["библиотека", "библиотеку", "библиотеке", "библиотекой"],
        correct: 2,
        explanation: "Static location with 'в' uses Prepositional ('библиотеке').",
      },
    ],
  },
  {
    id: "ru-b1-verbal-aspect",
    languageCode: "ru-RU",
    level: "B1",
    category: "verbs-tenses",
    title: "Imperfective vs. Perfective Aspect",
    summary: "Nearly every Russian verb comes in an aspect pair: Imperfective (process, habit, general fact) and Perfective (single completed result).",
    pattern: "Imperfective (читать / делать) = process & repetition | Perfective (прочитать / сделать) = completed result",
    rules: [
      "Imperfective verbs have Present, Past, and Compound Future (буду читать).",
      "Perfective verbs have Past and Simple Future (прочитаю), with no Present tense.",
      "Use Imperfective with 'долго', 'каждый день', 'обычно'; use Perfective with 'наконец', 'уже', 'вдруг'.",
    ],
    examples: [
      { sentence: "Вчера я долго читал статью и наконец прочитал её.", translation: "Yesterday I spent a long time reading the article and finally finished reading it." },
      { sentence: "Завтра я позвоню тебе вечером.", translation: "Tomorrow I will call you in the evening.", note: "Single planned result → Perfective future 'позвоню'." },
    ],
    commonMistakes: [
      { wrong: "Завтра я буду прочитать эту книгу.", right: "Завтра я прочитаю эту книгу.", why: "Never combine 'буду' with a Perfective infinitive." },
    ],
    quickChecks: [
      {
        prompt: "Which future form is grammatical?",
        options: ["буду написать", "напишу", "буду сделать", "буду купить"],
        correct: 1,
        explanation: "Perfective verbs form the future directly ('напишу'), never with 'буду'.",
      },
    ],
  },
  {
    id: "ru-b2-verbs-of-motion",
    languageCode: "ru-RU",
    level: "B2",
    category: "verbs-tenses",
    title: "Unidirectional vs. Multidirectional Motion Verbs",
    summary: "Russian distinguishes single-direction movement (идти / ехать) from round-trip, habitual, or aimless movement (ходить / ездить).",
    rules: [
      "Use идти (on foot) / ехать (by vehicle) for motion in one direction right now.",
      "Use ходить / ездить for habitual trips, round trips in the past, or moving around.",
      "Adding spatial prefixes (при-, у-, во-, вы-, пере-) creates aspect pairs (приходить / прийти).",
    ],
    examples: [
      { sentence: "Сейчас я иду в офис, а обычно я езжу на метро.", translation: "Right now I am walking to the office, though usually I ride the metro." },
      { sentence: "Вчера мы ходили в театр.", translation: "Yesterday we went to the theater (and came back)." },
    ],
    commonMistakes: [
      { wrong: "Каждый день я иду на работу пешком.", right: "Каждый день я хожу на работу пешком.", why: "Habitual daily trips take multidirectional 'хожу'." },
    ],
    quickChecks: [
      {
        prompt: "Complete (habitual by car): По выходным мы ___ за город.",
        options: ["едем", "ездим", "идём", "ходим"],
        correct: 1,
        explanation: "Repeated trips by vehicle use multidirectional 'ездить' → 'ездим'.",
      },
    ],
  },
  {
    id: "ru-c1-participles-gerunds",
    languageCode: "ru-RU",
    level: "C1",
    category: "connectors-style",
    title: "Participles & Verbal Adverbs (Деепричастия)",
    summary: "Written and academic Russian replaces 'который' clauses with active/passive participles and secondary actions with verbal adverbs.",
    pattern: "человек, читающий книгу | Прочитав письмо, он улыбнулся.",
    rules: [
      "Active participles agree with their noun like adjectives (-ущ-/-ющ-/-ащ-/-ящ- present; -вш-/-ш- past).",
      "Verbal adverbs (деепричастия) are invariable and must share the same grammatical subject as the main verb.",
      "Imperfective verbal adverbs (-а/-я) denote simultaneous actions; perfective (-в/-вши) denote prior completed actions.",
    ],
    examples: [
      { sentence: "Закончив работу, она выключила компьютер.", translation: "Having finished work, she turned off the computer." },
      { sentence: "Документ, подписанный директором, уже отправлен.", translation: "The document signed by the director has already been sent." },
    ],
    commonMistakes: [
      { wrong: "Подъезжая к станции, у меня слетела шляпа.", right: "Когда я подъезжал к станции, у меня слетела шляпа.", why: "The subject of a verbal adverb must match the main clause subject (the hat wasn't approaching the station)." },
    ],
    quickChecks: [
      {
        prompt: "Which form expresses a completed prior action ('Having read...')?",
        options: ["читая", "прочитав", "читающий", "читаемый"],
        correct: 1,
        explanation: "'прочитав' is the perfective verbal adverb meaning 'having finished reading'.",
      },
    ],
  },
  {
    id: "ru-c2-word-order-discourse",
    languageCode: "ru-RU",
    level: "C2",
    category: "word-order",
    title: "Theme–Rheme Word Order & Subtle Particles",
    summary: "Because cases mark grammatical roles, Russian word order encodes information structure (known theme first, new rheme last) alongside discourse particles (же, ведь, ли).",
    rules: [
      "Place given/known context at the start of the sentence and the key new information at the end.",
      "'же' adds emphatic contrast or reminder; 'ведь' appeals to shared knowledge ('after all').",
      "'ли' immediately follows the focused word in indirect yes/no questions (Не знаю, придёт ли он).",
    ],
    examples: [
      { sentence: "Книгу написал молодой историк.", translation: "It was a young historian who wrote the book.", note: "New focus ('молодой историк') sits at the end." },
      { sentence: "Мы не уверены, состоится ли встреча завтра.", translation: "We are not sure whether the meeting will take place tomorrow." },
    ],
    commonMistakes: [
      { wrong: "Я не знаю, если он придёт.", right: "Я не знаю, придёт ли он.", why: "Russian uses the particle 'ли' (not 'если') for indirect yes/no questions ('whether')." },
    ],
    quickChecks: [
      {
        prompt: "Translate 'I don't know whether she is here':",
        options: [
          "Я не знаю, если она здесь.",
          "Я не знаю, здесь ли она.",
          "Я не знаю, ли она здесь.",
          "Я не знаю, что она здесь.",
        ],
        correct: 1,
        explanation: "The focused word ('здесь') precedes 'ли' in indirect yes/no questions.",
      },
    ],
  },
];
