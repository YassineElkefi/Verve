import { lesson, selectVocabulary, vocab } from "./lesson-helpers.ts";

export const germanA1Lesson6 = lesson(
  "lesson-6", "Ich bin ... Introducing yourself", "About yourself",
  "Learn to describe who you are using names, occupations and ages.",
  [
    vocab("lesson-6", "identity-ich-bin", "Ich bin ...", "I am ...", "ikh bin", "Ich bin Anna.", "I am Anna.", "identity"),
    vocab("lesson-6", "wie-geht", "Wie geht es dir?", "How are you? (informal)", "vee gayt es deer", "Hallo! Wie geht es dir?", "Hello! How are you?", "greetings"),
    vocab("lesson-6", "mir-geht", "Mir geht es gut.", "I am doing well.", "meer gayt es goot", "Mir geht es gut, danke.", "I am doing well, thanks.", "greetings"),
    vocab("lesson-6", "ich-wohne", "Ich wohne in ...", "I live in ...", "ikh VOH-nuh in", "Ich wohne in Berlin.", "I live in Berlin.", "identity"),
    vocab("lesson-6", "ich-arbeite", "Ich arbeite als ...", "I work as ...", "ikh AHR-bai-tuh als", "Ich arbeite als Lehrerin.", "I work as a teacher.", "identity"),
    vocab("lesson-6", "jahre-alt", "Ich bin ... Jahre alt", "I am ... years old", "ikh bin ... YAH-ruh alt", "Ich bin 25 Jahre alt.", "I am 25 years old.", "identity"),
  ],
  [
    { title: "Ich bin", subtitle: "Identity", description: "Use Ich bin followed by a name, nationality or profession.", example: "Ich bin Daniel. Ich bin Lehrer." },
    { title: "Ask how someone is", subtitle: "Informal conversation", description: "Use Wie geht es dir? with someone you address as du. A common reply is Mir geht es gut.", example: "Wie geht es dir? — Mir geht es gut, danke." },
    { title: "Wo wohnst du?", subtitle: "Location", description: "Ich wohne in ... introduces the place where you live.", example: "Ich wohne in Wien." },
    { title: "Age", subtitle: "Jahre alt", description: "Add a number before Jahre alt to give your age.", example: "Ich bin achtzehn Jahre alt." },
  ],
  [
    { prompt: "Listen to the sentence. Which city does the speaker live in?", audioText: "Ich wohne in Berlin.", options: ["Hamburg", "Berlin", "Vienna", "Munich"], correct: 1, explanation: "The speaker says Ich wohne in Berlin: I live in Berlin." },
    { prompt: 'How do you say "I am a teacher"?', options: ["Ich wohne als Lehrer", "Ich heiße Lehrer", "Ich arbeite als Lehrer", "Ich bin Lehrer"], correct: 3, explanation: "Ich bin Lehrer literally means I am a teacher." },
    { prompt: 'Complete: "Ich bin 20 ___ alt."', options: ["Jahre", "Tage", "Wochen", "Monate"], correct: 0, explanation: "Use Jahre for years." },
    { prompt: 'Which sentence means "I live in Vienna"?', options: ["Ich wohne in Wien", "Ich komme aus Wien", "Ich arbeite Wien", "Ich heiße Wien"], correct: 0, explanation: "Ich wohne in means I live in." },
    { prompt: "Listen to the sentence. How old is the speaker?", audioText: "Ich bin zwanzig Jahre alt.", options: ["15", "18", "20", "25"], correct: 2, explanation: "Zwanzig means twenty." },
  ],
  "Ich bin gives identity; Ich wohne in gives a place; Ich arbeite als gives a profession.",
  "Great! You can now introduce yourself with a name, place and occupation.",
  {
    prompt: "Was sagst du, wenn dich jemand nach deinem Wohnort fragt?",
    instruction: "Say that you live in Berlin.",
    expectedAnswers: ["Ich wohne in Berlin.", "Ich lebe in Berlin."],
  },
);
export const germanA1Lesson7 = lesson(
  "lesson-7", "Countries and nationalities", "About yourself",
  "Learn country names and the adjectives used to talk about nationality.",
  [
    vocab("lesson-7", "aus", "Ich komme aus ...", "I come from ...", "ikh KOM-uh aus", "Ich komme aus Marokko.", "I come from Morocco.", "nationality"),
    vocab("lesson-7", "deutschland", "Deutschland", "Germany", "DOYTCH-lant", "Ich komme aus Deutschland.", "I come from Germany.", "nationality"),
    vocab("lesson-7", "frankreich", "Frankreich", "France", "FRANK-rykh", "Ich komme aus Frankreich.", "I come from France.", "nationality"),
    vocab("lesson-7", "spanien", "Spanien", "Spain", "SHPAH-nee-uhn", "Ich komme aus Spanien.", "I come from Spain.", "nationality"),
    vocab("lesson-7", "oesterreich", "Österreich", "Austria", "OES-ter-rykh", "Ich komme aus Österreich.", "I come from Austria.", "nationality"),
    vocab("lesson-7", "schweiz", "die Schweiz", "Switzerland", "dee SHVYTS", "Ich komme aus der Schweiz.", "I come from Switzerland.", "nationality"),
    vocab("lesson-7", "deutsch", "deutsch", "German", "DOYTCH", "Ich bin deutsch.", "I am German.", "nationality"),
    vocab("lesson-7", "franzoesisch", "französisch", "French", "fran-ZOE-zish", "Sie ist französisch.", "She is French.", "nationality"),
    vocab("lesson-7", "spanisch", "spanisch", "Spanish", "SHPAHN-ish", "Er ist spanisch.", "He is Spanish.", "nationality"),
  ],
  [
    { title: "Ich komme aus", subtitle: "Origin", description: "Use Ich komme aus plus a country to say where you come from.", example: "Ich komme aus Deutschland." },
    { title: "Nationalities", subtitle: "Adjectives", description: "Nationality words are commonly used after Ich bin or Er/Sie ist.", example: "Ich bin deutsch." },
    { title: "A country", subtitle: "Country names", description: "Country names are capitalized. Some take an article, like die Schweiz; most are used without one.", example: "Deutschland, Österreich, die Schweiz" },
  ],
  [
    { prompt: 'What does "Ich komme aus Frankreich" mean?', options: ["I live in France", "I come from France", "I speak French", "I work in France"], correct: 1, explanation: "Ich komme aus means I come from." },
    { prompt: 'How do you say "I am German"?', options: ["Ich komme Deutsch", "Ich bin deutsch", "Ich lebe Deutsch", "Ich spreche Deutsch"], correct: 1, explanation: "Ich bin deutsch means I am German." },
    { prompt: 'Which word means "Spanish"?', options: ["französisch", "spanisch", "englisch", "deutsch"], correct: 1, explanation: "The nationality adjective spanisch means Spanish." },
    { prompt: 'What is the country of origin in "Ich komme aus Deutschland"?', options: ["Austria", "Switzerland", "Germany", "France"], correct: 2, explanation: "Deutschland means Germany." },
    { prompt: 'Which sentence says "She is French"?', options: ["Sie spricht Französisch", "Sie ist französisch", "Sie kommt Französisch", "Sie wohnt Französisch"], correct: 1, explanation: "Sie ist plus a lowercase adjective gives nationality." },
    { prompt: "Listen to the sentence. Where is the speaker from?", audioText: "Ich komme aus Spanien.", options: ["France", "Germany", "Spain", "Austria"], correct: 2, explanation: "Ich komme aus Spanien means I come from Spain." },
  ],
  "Ich komme aus asks or gives origin; Ich bin plus an adjective gives nationality.",
  "Excellent! You can now say where you are from and describe your nationality.",
  {
    prompt: "Woher kommst du?",
    instruction: "Say that you come from Morocco.",
    expectedAnswers: ["Ich komme aus Marokko.", "Ich stamme aus Marokko."],
  },
);
export const germanA1Lesson8 = lesson(
  "lesson-8", "Welche Sprachen sprichst du?", "About yourself",
  "Learn to ask about languages and say which languages you speak.",
  [
    vocab("lesson-8", "sprichst", "Du sprichst ...", "You speak ...", "doo SPRIKHST", "Du sprichst Deutsch.", "You speak German.", "languages"),
    vocab("lesson-8", "ich-spreche", "Ich spreche ...", "I speak ...", "ikh SHREK-uh", "Ich spreche Englisch.", "I speak English.", "languages"),
    vocab("lesson-8", "deutsch-language", "Deutsch", "German (the language)", "DOYTCH", "Ich spreche Deutsch.", "I speak German.", "languages"),
    vocab("lesson-8", "englisch-language", "Englisch", "English (the language)", "ENG-lish", "Ich spreche Englisch.", "I speak English.", "languages"),
    vocab("lesson-8", "welche-sprachen", "Welche Sprachen?", "Which languages?", "VEL-khuh SHPRAH-khun", "Welche Sprachen sprichst du?", "Which languages do you speak?", "languages"),
    vocab("lesson-8", "ein-bisschen", "ein bisschen", "a little", "ine BIS-chuhn", "Ich spreche ein bisschen Deutsch.", "I speak a little German.", "languages"),
  ],
  [
    { title: "Ich spreche", subtitle: "Speaking", description: "Use Ich spreche followed by a language.", example: "Ich spreche Deutsch und Englisch." },
    { title: "Welche Sprachen?", subtitle: "Questions", description: "Ask Welche Sprachen sprichst du? to ask about languages informally.", example: "Welche Sprachen sprichst du?" },
    { title: "A little", subtitle: "Level", description: "Ein bisschen means a little, useful for a beginner level.", example: "Ich spreche ein bisschen Deutsch." },
  ],
  [
    { prompt: 'Which sentence means "I speak German"?', options: ["Ich lerne Deutsch", "Ich spreche Deutsch", "Ich wohne Deutsch", "Ich bin Deutsch"], correct: 1, explanation: "Ich spreche means I speak." },
    { prompt: 'What does "ein bisschen" mean?', options: ["very well", "not at all", "a little", "always"], correct: 2, explanation: "Ein bisschen means a little." },
    { prompt: 'How do you ask an informal friend which languages they speak?', options: ["Welche Sprache sprechen Sie?", "Welche Sprachen sprichst du?", "Wie heißt du?", "Wo wohnst du?"], correct: 1, explanation: "Use du and sprichst in informal questions." },
    { prompt: "Listen to the sentence. Which language do you hear?", audioText: "Ich spreche Englisch.", options: ["German", "French", "English", "Spanish"], correct: 2, explanation: "The speaker says Englisch, meaning English." },
    { prompt: "Listen to the question. What does the speaker want to know?", audioText: "Welche Sprachen sprichst du?", options: ["Where you live", "Which languages you speak", "What your name is", "How old you are"], correct: 1, explanation: "Welche Sprachen sprichst du? asks which languages you speak." },
  ],
  "Use Ich spreche ... for languages and ein bisschen for a basic level.",
  "Good work! You can now talk about the languages you speak.",
  {
    prompt: "Welche Sprachen sprichst du?",
    instruction: "Say that you speak a little German.",
    expectedAnswers: [
      "Ich spreche ein bisschen Deutsch.",
      "Ich kann ein bisschen Deutsch sprechen.",
    ],
  },
);
export const germanA1Lesson9 = lesson(
  "lesson-9", "Personal pronouns", "About yourself",
  "Meet the basic German personal pronouns and learn how they change verb endings.",
  [
    vocab("lesson-9", "ich", "ich", "I", "ikh", "Ich heiße Sam.", "My name is Sam.", "pronouns"),
    vocab("lesson-9", "du", "du", "you (informal)", "doo", "Du wohnst hier.", "You live here.", "pronouns"),
    vocab("lesson-9", "er", "er", "he", "ehr", "Er spricht Deutsch.", "He speaks German.", "pronouns"),
    vocab("lesson-9", "sie", "sie", "she / they", "zee", "sie ist Lehrerin. / sie lernen Deutsch.", "She is a teacher. / They are learning German.", "pronouns"),
    vocab("lesson-9", "es", "es", "it", "ess", "Es ist spät.", "It is late.", "pronouns"),
    vocab("lesson-9", "wir", "wir", "we", "veer", "Wir lernen Deutsch.", "We learn German.", "pronouns"),
    vocab("lesson-9", "ihr", "ihr", "you (plural, informal)", "eer", "Ihr sprecht Deutsch.", "You speak German.", "pronouns"),
    vocab("lesson-9", "sie-formal", "Sie", "you (formal)", "zee", "Sprechen Sie Deutsch?", "Do you speak German? (formal)", "pronouns"),
  ],
  [
    { title: "Singular pronouns", subtitle: "ich, du, er, sie, es", description: "Ich = I, du = informal you, er = he, sie = she and es = it.", example: "ich bin hier. / sie ist Lehrerin." },
    { title: "Plural and formal pronouns", subtitle: "wir, ihr, sie/Sie", description: "Wir = we, ihr = informal you plural, sie = they and Sie = formal you. The formal Sie is capitalized, including in the middle of a sentence.", example: "sie lernen Deutsch. / Lernen Sie Deutsch?" },
    { title: "Verb agreement", subtitle: "Matching endings", description: "Many verbs change form according to the pronoun.", example: "Ich wohne · du wohnst · er wohnt" },
  ],
  [
    { prompt: 'What does "er" mean?', options: ["she", "he", "they", "we"], correct: 1, explanation: "Er means he." },
    { prompt: 'Which pronoun means "we"?', options: ["ihr", "wir", "sie", "du"], correct: 1, explanation: "Wir means we." },
    { prompt: 'Which subject goes with "sie spricht"?', options: ["he", "she", "we", "you formal"], correct: 1, explanation: "The lower-case sie can mean she." },
    { prompt: 'Which pronoun means "you" when speaking to a group informally?', options: ["du", "ihr", "wir", "Sie"], correct: 1, explanation: "Ihr means you when addressing multiple people informally." },
    { prompt: 'Complete: "___ lerne Deutsch."', options: ["Ich", "Er", "Ihr", "Wir"], correct: 0, explanation: "Ich is used with I learn." },
    { prompt: 'How do you say "They speak German"?', options: ["Sie spricht Deutsch", "Sie sprechen Deutsch", "Wir spricht Deutsch", "Ihr sprechen Deutsch"], correct: 1, explanation: "Sie sprechen means they speak." },
    { prompt: "Listen to the sentence. Which pronoun do you hear?", audioText: "Wir lernen Deutsch.", options: ["I", "You (informal)", "We", "They"], correct: 2, explanation: "Wir means we." },
  ],
  "Remember all eight forms: ich, du, er, sie, es, wir, ihr and Sie. Lowercase sie means she or they; capitalized Sie means formal you.",
  "Excellent! You can now recognize the main personal pronouns and match them to sentences.",
  {
    prompt: "Was sagt ihr über euch?",
    instruction: "Say that you learn German, using wir.",
    expectedAnswers: [
      "Wir lernen Deutsch.",
      "Wir lernen die deutsche Sprache.",
    ],
  },
);
export const germanA1Lesson10 = lesson(
  "lesson-10", "About yourself review", "About yourself",
  "Review identity, origin, languages and personal pronouns.",
  selectVocabulary(
    [germanA1Lesson6, germanA1Lesson7, germanA1Lesson8, germanA1Lesson9],
    [
      "german-a1-identity-ich-bin",
      "german-a1-aus",
      "german-a1-ich-spreche",
      "german-a1-deutsch-language",
      "german-a1-englisch-language",
      "german-a1-wir",
      "german-a1-jahre-alt",
      "german-a1-deutsch",
      "german-a1-ein-bisschen",
      "german-a1-ich-arbeite",
    ],
  ),
  [
    { title: "Introduce yourself", subtitle: "Identity", description: "Combine a name, age, place and profession.", example: "Ich bin Mia. Ich bin 20 Jahre alt." },
    { title: "Say your origin", subtitle: "Country", description: "Use Ich komme aus for origin and Ich bin for nationality.", example: "Ich komme aus Spanien. Ich bin spanisch." },
    { title: "Talk about languages", subtitle: "Speak", description: "Use Ich spreche and add ein bisschen for a little proficiency.", example: "Ich spreche ein bisschen Deutsch." },
  ],
  [
    { prompt: 'Which sentence says "I am 20 years old"?', options: ["Ich komme aus 20", "Ich spreche 20", "Ich bin 20 Jahre alt", "Ich bin Jahre 20"], correct: 2, explanation: "Age is expressed with Ich bin ... Jahre alt." },
    { prompt: 'What does "Ich komme aus Österreich" mean?', options: ["I live in Austria", "I come from Austria", "I speak Austrian", "I am Austrian"], correct: 1, explanation: "Ich komme aus gives your country of origin." },
    { prompt: 'Which phrase means "I speak a little German"?', options: ["Ich spreche kein Deutsch", "Ich spreche ein bisschen Deutsch", "Ich lerne Deutsch nicht", "Ich bin Deutsch"], correct: 1, explanation: "Ein bisschen means a little." },
    { prompt: 'Which sentence says "He is Spanish"?', options: ["Er ist spanisch", "Er bin spanisch", "Sie ist spanisch", "Er spricht Spanien"], correct: 0, explanation: "Use er ist plus the lowercase nationality adjective spanisch." },
    { prompt: 'Which word means "we"?', options: ["du", "wir", "ihr", "er"], correct: 1, explanation: "Wir means we." },
    { prompt: 'How do you say "I work as a teacher"?', options: ["Ich arbeite als Lehrerin", "Ich wohne als Lehrerin", "Ich komme aus Lehrerin", "Ich spreche als Lehrerin"], correct: 0, explanation: "Ich arbeite als gives a profession." },
    { prompt: "Listen to the conversation. Which language does the speaker know a little?", audioText: "Woher kommst du? Ich komme aus Spanien. Welche Sprachen sprichst du? Spanisch und ein bisschen Deutsch.", options: ["English", "German", "French", "Spanish"], correct: 1, explanation: "The speaker says ein bisschen Deutsch: a little German." },
    { prompt: 'Which sentence says "We are friends"?', options: ["Wir sind Freunde", "Ihr seid Freunde", "Ich bin Freunde", "Sie ist Freund"], correct: 0, explanation: "Wir sind means we are." },
    { prompt: 'How do you ask which languages someone speaks informally?', options: ["Welche Sprachen sprichst du?", "Welche Sprachen spreche ich?", "Wo sprechen Sprachen?", "Wie heißen Sie?"], correct: 0, explanation: "Sprichst du is the informal du form of sprechen." },
    { prompt: 'Which pronoun completes "___ sprecht Deutsch"?', options: ["Ihr", "Wir", "Ich", "Sie"], correct: 0, explanation: "Ihr is the informal plural pronoun used with sprecht." },
  ],
  "Combine Ich bin, Ich komme aus and Ich spreche to describe yourself clearly.",
  "Brilliant! Unit 2 is complete. You can now introduce and describe yourself.",
  {
    prompt: "Was kannst du auf Deutsch sagen?",
    instruction: "Say that you speak a little German.",
    expectedAnswers: [
      "Ich spreche ein bisschen Deutsch.",
      "Ich kann ein bisschen Deutsch sprechen.",
    ],
  },
);

export const germanA1Unit2 = [germanA1Lesson6, germanA1Lesson7, germanA1Lesson8, germanA1Lesson9, germanA1Lesson10] as const;
