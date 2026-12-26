import type { LessonContent, LessonExplanation, LessonQuestion } from "@/features/learning/types/lesson-content";
import type {
  VocabularyCategory,
  VocabularyItem,
} from "@/features/vocabulary/types/vocabulary";

function vocab(
  lessonId: string,
  id: string,
  german: string,
  english: string,
  pronunciation: string,
  example: string,
  exampleTranslation: string,
  category: string,
): VocabularyItem {
  let vocabularyCategory: VocabularyCategory;
  if (category === "family") {
    vocabularyCategory = "family";
  } else if (category === "food" || category === "cafe") {
    vocabularyCategory = "food";
  } else if (category === "places" || category === "directions") {
    vocabularyCategory = "travel";
  } else if (
    category === "time" ||
    category === "routine" ||
    category === "verbs" ||
    category === "daily-life"
  ) {
    vocabularyCategory = "daily-life";
  } else if (category === "conversation") {
    vocabularyCategory = "greetings";
  } else {
    vocabularyCategory = "introductions";
  }

  return {
    id: `german-a1-${id}`,
    courseId: "german-a1",
    lessonId,
    german,
    english,
    pronunciation,
    example,
    exampleTranslation,
    category: vocabularyCategory,
  };
}

function lesson(
  id: string,
  title: string,
  unitTitle: string,
  introduction: string,
  vocabulary: VocabularyItem[],
  explanations: LessonExplanation[],
  questions: LessonQuestion[],
  reminder: string,
  completionMessage: string,
): LessonContent {
  return {
    id,
    courseId: "german-a1",
    title,
    unitTitle,
    introduction,
    vocabulary,
    explanations,
    questions,
    reminder,
    completionMessage,
  };
}

export const germanA1Lesson1 = lesson(
  "lesson-1", "Hallo! Greetings and introductions", "First steps",
  "Learn how to greet people in German and understand when to use formal and informal expressions.",
  [
    vocab("lesson-1", "hallo", "Hallo", "Hello", "HAH-loh", "Hallo! Wie geht es dir?", "Hello! How are you?", "greetings"),
    vocab("lesson-1", "guten-morgen", "Guten Morgen", "Good morning", "GOO-ten MOR-gen", "Guten Morgen, Anna!", "Good morning, Anna!", "greetings"),
    vocab("lesson-1", "guten-tag", "Guten Tag", "Good day / Hello", "GOO-ten TAHK", "Guten Tag! Wie geht es Ihnen?", "Hello! How are you? (formal)", "greetings"),
    vocab("lesson-1", "guten-abend", "Guten Abend", "Good evening", "GOO-ten AH-bent", "Guten Abend!", "Good evening!", "greetings"),
    vocab("lesson-1", "tschuss", "Tschüss", "Bye", "CHUESS", "Tschüss! Bis morgen!", "Bye! See you tomorrow!", "greetings"),
    vocab("lesson-1", "auf-wiedersehen", "Auf Wiedersehen", "Goodbye (formal)", "owf VEE-der-zay-en", "Auf Wiedersehen, Herr Müller.", "Goodbye, Mr. Müller.", "greetings"),
  ],
  [
    { title: "Hallo", subtitle: "Informal · Any time", description: "A friendly and common greeting for friends, family and people you know.", example: "Hallo, Anna!" },
    { title: "Guten Morgen", subtitle: "Morning", description: "Use this greeting in the morning, generally until around midday.", example: "Guten Morgen, Herr Müller." },
    { title: "Guten Tag", subtitle: "Formal · During the day", description: "A polite daytime greeting for people you do not know well.", example: "Guten Tag!" },
    { title: "Guten Abend", subtitle: "Evening", description: "Use this to greet someone in the evening.", example: "Guten Abend, Frau Schmidt." },
    { title: "Goodbyes", subtitle: "Tschüss / Auf Wiedersehen", description: "Tschüss is informal; Auf Wiedersehen is formal.", example: "Tschüss! Auf Wiedersehen!" },
  ],
  [
    { prompt: 'What does "Guten Morgen" mean?', options: ["Good evening", "Good morning", "Goodbye", "Good night"], correct: 1, explanation: '"Guten Morgen" is used in the morning.' },
    { prompt: 'Which expression is formal goodbye?', options: ["Hallo", "Tschüss", "Auf Wiedersehen", "Guten Tag"], correct: 2, explanation: '"Auf Wiedersehen" is the formal way to say goodbye.' },
    { prompt: "You meet a friend. What greeting is natural?", options: ["Auf Wiedersehen", "Hallo", "Guten Abend", "Danke"], correct: 1, explanation: '"Hallo" is friendly and natural with friends.' },
    { prompt: 'Complete: "Guten ____" means good evening.', options: ["Morgen", "Tag", "Abend", "Nacht"], correct: 2, explanation: '"Guten Abend" means good evening.' },
  ],
  "In German, formal greetings often use titles and surnames. With friends, Hallo is natural.",
  "You now know several everyday German greetings and when to use them.",
);

export const germanA1Lesson2 = lesson(
  "lesson-2", "Wie heißt du? Asking for names", "First steps",
  "Learn how to ask someone's name and introduce yourself in German.",
  [
    vocab("lesson-2", "wie-heisst-du", "Wie heißt du?", "What's your name? (informal)", "vee HYST doo", "Hallo! Wie heißt du?", "Hello! What's your name?", "introductions"),
    vocab("lesson-2", "ich-heisse", "Ich heiße ...", "My name is ...", "ikh HIGH-suh", "Ich heiße Anna.", "My name is Anna.", "introductions"),
    vocab("lesson-2", "wie-heissen-sie", "Wie heißen Sie?", "What's your name? (formal)", "vee HIGH-sen zee", "Guten Tag! Wie heißen Sie?", "Good day! What's your name?", "introductions"),
    vocab("lesson-2", "mein-name-ist", "Mein Name ist ...", "My name is ...", "mine NAH-muh ist", "Mein Name ist Thomas.", "My name is Thomas.", "introductions"),
    vocab("lesson-2", "freut-mich", "Freut mich!", "Nice to meet you!", "froyt mikh", "Hallo, ich bin Anna. Freut mich!", "Hello, I'm Anna. Nice to meet you!", "introductions"),
  ],
  [
    { title: "Wie heißt du?", subtitle: "Informal", description: "Use this with friends or people you know.", example: "Hallo! Wie heißt du?" },
    { title: "Ich heiße ...", subtitle: "Introducing yourself", description: "Use this expression to give your name.", example: "Ich heiße Anna." },
    { title: "Wie heißen Sie?", subtitle: "Formal", description: "Use Sie in formal situations or with strangers.", example: "Guten Tag! Wie heißen Sie?" },
    { title: "Mein Name ist ...", subtitle: "Another introduction", description: "This is a slightly more formal way to introduce yourself.", example: "Mein Name ist Thomas." },
  ],
  [
    { prompt: 'What does "Wie heißt du?" mean?', options: ["How are you?", "What's your name?", "Where are you from?", "Goodbye"], correct: 1, explanation: '"Wie heißt du?" is informal for asking someone\'s name.' },
    { prompt: 'How do you say "My name is Anna"?', options: ["Wie heißt Anna?", "Ich bin heißen Anna.", "Ich heiße Anna.", "Mein du Anna."], correct: 2, explanation: '"Ich heiße Anna" means "My name is Anna."' },
    { prompt: "Which question is formal?", options: ["Wie heißt du?", "Wie heißen Sie?", "Tschüss!", "Ich bin gut."], correct: 1, explanation: '"Wie heißen Sie?" is formal and polite.' },
    { prompt: 'What does "Freut mich!" mean?', options: ["Good morning!", "What's your name?", "Nice to meet you!", "See you tomorrow!"], correct: 2, explanation: '"Freut mich!" means Nice to meet you!' },
    { prompt: 'Complete: "Mein Name ____ Anna."', options: ["bin", "heiße", "ist", "du"], correct: 2, explanation: '"Mein Name ist Anna" uses ist.' },
  ],
  "Du is informal; Sie is formal.",
  "You can now ask someone's name and introduce yourself.",
);

export const germanA1Lesson3 = lesson(
  "lesson-3", "The German alphabet", "First steps",
  "Discover German letter names, pronunciation and special characters.",
  [
    vocab("lesson-3", "letter-j", "J", "Letter J", "yot", "J wie Junge.", "J as in boy.", "alphabet"),
    vocab("lesson-3", "letter-w", "W", "Letter W", "veh", "W wie Wasser.", "W as in water.", "alphabet"),
    vocab("lesson-3", "umlaut-a", "Ä", "A umlaut", "eh umlaut", "Ä wie Äpfel.", "Ä as in apples.", "alphabet"),
    vocab("lesson-3", "umlaut-o", "Ö", "O umlaut", "oe umlaut", "Ö wie Österreich.", "Ö as in Austria.", "alphabet"),
    vocab("lesson-3", "umlaut-u", "Ü", "U umlaut", "ue umlaut", "Ü wie über.", "Ü as in over.", "alphabet"),
    vocab("lesson-3", "eszett", "ß", "Sharp S", "es-TSET", "Straße", "street", "alphabet"),
  ],
  [
    { title: "German alphabet", subtitle: "26 basic letters", description: "German uses the same 26 letters as English, but several letter names sound different.", example: "J, V, W and Z need special attention." },
    { title: "Umlauts", subtitle: "Ä, Ö and Ü", description: "German has three additional vowel characters called umlauts.", example: "Ä wie Äpfel. Ö wie Österreich. Ü wie über." },
    { title: "Eszett", subtitle: "ß", description: "ß represents an ss sound.", example: "Straße means street." },
  ],
  [
    { prompt: "How is W pronounced?", options: ["weh", "veh", "fau", "yot"], correct: 1, explanation: "W is called Veh and sounds like English V." },
    { prompt: "Which letter sounds like English Y?", options: ["J", "V", "Z", "X"], correct: 0, explanation: "German J sounds like English Y." },
    { prompt: "Which characters are umlauts?", options: ["Ä, Ö and Ü", "A, O and U", "Ä, ß and Ü", "Ö, W and Ü"], correct: 0, explanation: "The umlauts are Ä, Ö and Ü." },
    { prompt: 'What does "ß" represent?', options: ["Hard K", "Double S", "Z", "Soft G"], correct: 1, explanation: "Eszett represents an ss sound." },
    { prompt: 'How do you spell "Anna"?', options: ["A – M – M – A", "A – N – N – A", "E – N – N – E", "A – H – H – A"], correct: 1, explanation: "Anna is spelled A – N – N – A." },
  ],
  "J sounds like Y, W like V, Ä/Ö/Ü are umlauts, and ß represents ss.",
  "You now know the German alphabet and special characters.",
);

export const germanA1Lesson4 = lesson(
  "lesson-4", "Numbers from 0 to 20", "First steps",
  "Learn to count from zero to twenty and recognize number patterns.",
  [
    vocab("lesson-4", "eins", "eins", "one", "ines", "eins", "one", "numbers"),
    vocab("lesson-4", "fuenf", "fünf", "five", "fuenf", "Ich habe fünf Bücher.", "I have five books.", "numbers"),
    vocab("lesson-4", "zehn", "zehn", "ten", "tsayn", "Es ist zehn Uhr.", "It is ten o'clock.", "numbers"),
    vocab("lesson-4", "zwolf", "zwölf", "twelve", "tsvolf", "Zwölf", "twelve", "numbers"),
    vocab("lesson-4", "sechzehn", "sechzehn", "sixteen", "zekht-tsayn", "sechzehn", "sixteen", "numbers"),
    vocab("lesson-4", "siebzehn", "siebzehn", "seventeen", "zeeb-tsayn", "siebzehn", "seventeen", "numbers"),
    vocab("lesson-4", "zwanzig", "zwanzig", "twenty", "tsvan-tsikh", "Ich bin zwanzig.", "I am twenty.", "numbers"),
  ],
  [
    { title: "Numbers 0–12", subtitle: "Foundations", description: "Learn these unique number words first.", example: "null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf" },
    { title: "Numbers 13–19", subtitle: "Pattern", description: "Most use a unit plus zehn.", example: "dreizehn, vierzehn, fünfzehn" },
    { title: "Special spellings", subtitle: "16 and 17", description: "Sechzehn and siebzehn are irregular shortened forms.", example: "sechs → sechzehn; sieben → siebzehn" },
  ],
  [
    { prompt: 'What is "eight" in German?', options: ["Neun", "Acht", "Elf", "Sieben"], correct: 1, explanation: "Acht means eight." },
    { prompt: 'How do you say "twelve"?', options: ["Zehn", "Zwölf", "Zwanzig", "Elf"], correct: 1, explanation: "Zwölf means twelve." },
    { prompt: 'What is sixteen?', options: ["Sechszehn", "Sechzehn", "Sechszig", "Sechsieben"], correct: 1, explanation: "Sechzehn is correct." },
    { prompt: 'How do you say "seventeen"?', options: ["Siebzehn", "Siebenzehn", "Siebzig", "Sieben"], correct: 0, explanation: "Siebzehn means seventeen." },
    { prompt: 'What does "zwanzig" mean?', options: ["Twelve", "Two", "Twenty", "Ten"], correct: 2, explanation: "Zwanzig means twenty." },
  ],
  "Remember sechzehn, siebzehn and zwanzig.",
  "You can now count from zero to twenty.",
);

export const germanA1Lesson5 = lesson(
  "lesson-5", "First steps review", "First steps",
  "Review greetings, introductions, the German alphabet and numbers.",
  [
    vocab("lesson-5", "review-hallo", "Hallo", "Hello", "HAH-loh", "Hallo!", "Hello!", "greetings"),
    vocab("lesson-5", "review-wie-heisst", "Wie heißt du?", "What's your name?", "vee HYST doo", "Wie heißt du?", "What's your name?", "introductions"),
    vocab("lesson-5", "review-ich-heisse", "Ich heiße ...", "My name is ...", "ikh HIGH-suh", "Ich heiße Anna.", "My name is Anna.", "introductions"),
    vocab("lesson-5", "review-auml", "Ä", "A umlaut", "eh umlaut", "Ä wie Äpfel.", "Ä as in apples.", "alphabet"),
    vocab("lesson-5", "review-ouml", "Ö", "O umlaut", "oe umlaut", "Ö wie Österreich.", "Ö as in Austria.", "alphabet"),
    vocab("lesson-5", "review-uuml", "Ü", "U umlaut", "ue umlaut", "Ü wie über.", "Ü as in over.", "alphabet"),
    vocab("lesson-5", "review-ss", "ß", "Sharp S", "es-TSET", "Straße", "street", "alphabet"),
    vocab("lesson-5", "review-sechszehn", "sechzehn", "sixteen", "zekht-tsayn", "sechzehn", "sixteen", "numbers"),
    vocab("lesson-5", "review-siebzehn", "siebzehn", "seventeen", "zeeb-tsayn", "siebzehn", "seventeen", "numbers"),
    vocab("lesson-5", "review-zwanzig", "zwanzig", "twenty", "tsvan-tsikh", "Zwanzig", "twenty", "numbers"),
  ],
  [
    { title: "Greetings and introductions", subtitle: "Du or Sie?", description: "Use du informally and Sie formally.", example: "Wie heißt du? / Wie heißen Sie?" },
    { title: "German alphabet", subtitle: "Special characters", description: "Remember J, W, Ä, Ö, Ü and ß.", example: "J = Y sound, W = V sound" },
    { title: "Numbers", subtitle: "0 to 20", description: "Review the patterns and special spellings.", example: "16 = sechzehn · 17 = siebzehn · 20 = zwanzig" },
  ],
  [
    { prompt: 'Which greeting means "Good morning"?', options: ["Guten Abend", "Guten Morgen", "Auf Wiedersehen", "Tschüss"], correct: 1, explanation: "Guten Morgen means Good morning." },
    { prompt: 'How do you ask a friend "What is your name?"', options: ["Wie heißen Sie?", "Wie heißt du?", "Ich heiße ...", "Mein Name ist ..."], correct: 1, explanation: "Wie heißt du is informal." },
    { prompt: 'What does "Freut mich" mean?', options: ["Good morning", "See you later", "Nice to meet you", "What's your name?"], correct: 2, explanation: "Freut mich means Nice to meet you." },
    { prompt: "Which letter sounds like English Y?", options: ["V", "W", "J", "Z"], correct: 2, explanation: "J sounds like English Y." },
    { prompt: "Which set contains all umlauts?", options: ["Ä, Ö and Ü", "A, E and I", "Ä, ß and Ü", "Ö, W and Z"], correct: 0, explanation: "The umlauts are Ä, Ö and Ü." },
    { prompt: 'What does "ß" represent?', options: ["Hard K", "An ss sound", "Z", "W"], correct: 1, explanation: "ß represents ss." },
    { prompt: 'How do you say "eleven"?', options: ["Elf", "Eins", "Zwölf", "Zehn"], correct: 0, explanation: "Elf means eleven." },
    { prompt: 'Which spelling is sixteen?', options: ["Sechszehn", "Sechzehn", "Sechszig", "Sechsieben"], correct: 1, explanation: "Sechzehn is correct." },
    { prompt: 'What is "twenty"?', options: ["Zwölf", "Zehn", "Zwanzig", "Zwei"], correct: 2, explanation: "Zwanzig means twenty." },
    { prompt: 'What does "Ich bin zwanzig Jahre alt" mean?', options: ["My name is twenty", "I have twenty books", "I am twenty years old", "It is twenty o'clock"], correct: 2, explanation: "It means I am twenty years old." },
  ],
  "Remember du/Sie, J/W pronunciation, the umlauts, ß and the special number forms.",
  "Excellent! You completed Unit 1 and are ready for Unit 2.",
);

export const germanA1Lesson6 = lesson(
  "lesson-6", "Ich bin ... Introducing yourself", "About yourself",
  "Learn to describe who you are using names, occupations and ages.",
  [
    vocab("lesson-6", "ich-bin", "Ich bin ...", "I am ...", "ikh bin", "Ich bin Anna.", "I am Anna.", "identity"),
    vocab("lesson-6", "ich-wohne", "Ich wohne in ...", "I live in ...", "ikh VOH-nuh in", "Ich wohne in Berlin.", "I live in Berlin.", "identity"),
    vocab("lesson-6", "ich-arbeite", "Ich arbeite als ...", "I work as ...", "ikh AHR-bai-tuh als", "Ich arbeite als Lehrerin.", "I work as a teacher.", "identity"),
    vocab("lesson-6", "jahre-alt", "Ich bin ... Jahre alt", "I am ... years old", "ikh bin ... YAH-ruh alt", "Ich bin 25 Jahre alt.", "I am 25 years old.", "identity"),
  ],
  [
    { title: "Ich bin", subtitle: "Identity", description: "Use Ich bin followed by a name, nationality or profession.", example: "Ich bin Daniel. Ich bin Lehrer." },
    { title: "Wo wohnst du?", subtitle: "Location", description: "Ich wohne in ... introduces the place where you live.", example: "Ich wohne in Wien." },
    { title: "Age", subtitle: "Jahre alt", description: "Add a number before Jahre alt to give your age.", example: "Ich bin achtzehn Jahre alt." },
  ],
  [
    { prompt: 'What does "Ich wohne in Berlin" mean?', options: ["I work in Berlin", "I live in Berlin", "I visit Berlin", "I am from Berlin"], correct: 1, explanation: "Wohnen means to live or reside." },
    { prompt: 'How do you say "I am a teacher"?', options: ["Ich wohne als Lehrer", "Ich heiße Lehrer", "Ich arbeite als Lehrer", "Ich bin Lehrer"], correct: 3, explanation: "Ich bin Lehrer literally means I am a teacher." },
    { prompt: 'Complete: "Ich bin 30 ___ alt."', options: ["Jahre", "Tage", "Wochen", "Monate"], correct: 0, explanation: "Use Jahre for years." },
    { prompt: 'Which sentence means "I live in Vienna"?', options: ["Ich wohne in Wien", "Ich komme aus Wien", "Ich arbeite Wien", "Ich heiße Wien"], correct: 0, explanation: "Ich wohne in means I live in." },
  ],
  "Ich bin gives identity; Ich wohne in gives a place; Ich arbeite als gives a profession.",
  "Great! You can now introduce yourself with a name, place and occupation.",
);

export const germanA1Lesson7 = lesson(
  "lesson-7", "Countries and nationalities", "About yourself",
  "Learn country names and the adjectives used to talk about nationality.",
  [
    vocab("lesson-7", "aus", "Ich komme aus ...", "I come from ...", "ikh KOM-uh aus", "Ich komme aus Marokko.", "I come from Morocco.", "nationality"),
    vocab("lesson-7", "deutsch", "deutsch", "German", "DOYTCH", "Ich bin deutsch.", "I am German.", "nationality"),
    vocab("lesson-7", "franzoesisch", "französisch", "French", "fran-ZOE-zish", "Sie ist französisch.", "She is French.", "nationality"),
    vocab("lesson-7", "spanisch", "spanisch", "Spanish", "SHPAHN-ish", "Er ist spanisch.", "He is Spanish.", "nationality"),
  ],
  [
    { title: "Ich komme aus", subtitle: "Origin", description: "Use Ich komme aus plus a country to say where you come from.", example: "Ich komme aus Deutschland." },
    { title: "Nationalities", subtitle: "Adjectives", description: "Nationality words are commonly used after Ich bin or Er/Sie ist.", example: "Ich bin deutsch." },
    { title: "A country", subtitle: "Country names", description: "Country names can be presented as vocabulary; many use capital letters as nouns.", example: "Deutschland, Österreich, die Schweiz" },
  ],
  [
    { prompt: 'What does "Ich komme aus Frankreich" mean?', options: ["I live in France", "I come from France", "I speak French", "I work in France"], correct: 1, explanation: "Ich komme aus means I come from." },
    { prompt: 'How do you say "I am German"?', options: ["Ich komme Deutsch", "Ich bin deutsch", "Ich lebe Deutsch", "Ich spreche Deutsch"], correct: 1, explanation: "Ich bin deutsch means I am German." },
    { prompt: 'Which word means "Spanish"?', options: ["französisch", "spanisch", "englisch", "deutsch"], correct: 1, explanation: "Spanisch means Spanish." },
    { prompt: 'What is the country of origin in "Ich komme aus Deutschland"?', options: ["Austria", "Switzerland", "Germany", "France"], correct: 2, explanation: "Deutschland means Germany." },
    { prompt: 'Which sentence says "She is French"?', options: ["Sie spricht französisch", "Sie ist französisch", "Sie kommt Französisch", "Sie wohnt Französisch"], correct: 1, explanation: "Sie ist plus an adjective gives nationality." },
  ],
  "Ich komme aus asks or gives origin; Ich bin plus an adjective gives nationality.",
  "Excellent! You can now say where you are from and describe your nationality.",
);

export const germanA1Lesson8 = lesson(
  "lesson-8", "Welche Sprachen sprichst du?", "About yourself",
  "Learn to ask about languages and say which languages you speak.",
  [
    vocab("lesson-8", "sprichst", "Du sprichst ...", "You speak ...", "doo SPRIKHST", "Du sprichst Deutsch.", "You speak German.", "languages"),
    vocab("lesson-8", "ich-spreche", "Ich spreche ...", "I speak ...", "ikh SHREK-uh", "Ich spreche Englisch.", "I speak English.", "languages"),
    vocab("lesson-8", "welche-sprachen", "Welche Sprachen?", "Which languages?", "VEL-khuh SHPRAH-khun", "Welche Sprachen sprichst du?", "Which languages do you speak?", "languages"),
    vocab("lesson-8", "ein-bisschen", "ein bisschen", "a little", "ine BIS-chuhn", "Ich spreche ein bisschen Deutsch.", "I speak a little German.", "languages"),
  ],
  [
    { title: "Ich spreche", subtitle: "Speaking", description: "Use Ich spreche followed by a language.", example: "Ich spreche Arabisch und Englisch." },
    { title: "Welche Sprachen?", subtitle: "Questions", description: "Ask Welche Sprachen sprichst du? to ask about languages informally.", example: "Welche Sprachen sprichst du?" },
    { title: "A little", subtitle: "Level", description: "Ein bisschen means a little, useful for a beginner level.", example: "Ich spreche ein bisschen Deutsch." },
  ],
  [
    { prompt: 'Which sentence means "I speak German"?', options: ["Ich lerne Deutsch", "Ich spreche Deutsch", "Ich wohne Deutsch", "Ich bin Deutsch"], correct: 1, explanation: "Ich spreche means I speak." },
    { prompt: 'What does "ein bisschen" mean?', options: ["very well", "not at all", "a little", "always"], correct: 2, explanation: "Ein bisschen means a little." },
    { prompt: 'How do you ask an informal friend which languages they speak?', options: ["Welche Sprache sprechen Sie?", "Welche Sprachen sprichst du?", "Wie heißt du?", "Wo wohnst du?"], correct: 1, explanation: "Use du and sprichst in informal questions." },
    { prompt: 'Which sentence means "I speak English"?', options: ["Ich spreche Englisch", "Ich heiße Englisch", "Ich wohne Englisch", "Ich bin Englisch"], correct: 0, explanation: "Ich spreche Englisch means I speak English." },
  ],
  "Use Ich spreche ... for languages and ein bisschen for a basic level.",
  "Good work! You can now talk about the languages you speak.",
);

export const germanA1Lesson9 = lesson(
  "lesson-9", "Personal pronouns", "About yourself",
  "Meet the basic German personal pronouns and learn how they change verb endings.",
  [
    vocab("lesson-9", "ich", "ich", "I", "ikh", "Ich heiße Sam.", "My name is Sam.", "pronouns"),
    vocab("lesson-9", "du", "du", "you (informal)", "doo", "Du wohnst hier.", "You live here.", "pronouns"),
    vocab("lesson-9", "er", "er", "he", "ehr", "Er spricht Deutsch.", "He speaks German.", "pronouns"),
    vocab("lesson-9", "wir", "wir", "we", "veer", "Wir lernen Deutsch.", "We learn German.", "pronouns"),
  ],
  [
    { title: "Singular pronouns", subtitle: "ich, du, er, sie, es", description: "Ich = I, du = informal you, er = he, sie = she, es = it.", example: "Ich bin hier. Sie ist Lehrerin." },
    { title: "Plural pronouns", subtitle: "wir, ihr, sie", description: "Wir = we, ihr = you plural, sie/Sie = they/you formal.", example: "Wir sprechen Deutsch." },
    { title: "Verb agreement", subtitle: "Matching endings", description: "Many verbs change form according to the pronoun.", example: "Ich wohne · du wohnst · er wohnt" },
  ],
  [
    { prompt: 'What does "er" mean?', options: ["she", "he", "they", "we"], correct: 1, explanation: "Er means he." },
    { prompt: 'Which pronoun means "we"?', options: ["ihr", "wir", "sie", "du"], correct: 1, explanation: "Wir means we." },
    { prompt: 'Which subject goes with "sie spricht"?', options: ["he", "she", "we", "you formal"], correct: 1, explanation: "The lower-case sie can mean she." },
    { prompt: 'Which pronoun means "you" when speaking to a group informally?', options: ["du", "ihr", "wir", "Sie"], correct: 1, explanation: "Ihr means you when addressing multiple people informally." },
    { prompt: 'Complete: "___ lerne Deutsch."', options: ["Ich", "Er", "Ihr", "Wir"], correct: 0, explanation: "Ich is used with I learn." },
    { prompt: 'How do you say "They speak German"?', options: ["Sie spricht Deutsch", "Sie sprechen Deutsch", "Wir spricht Deutsch", "Ihr sprechen Deutsch"], correct: 1, explanation: "Sie sprechen means they speak." },
  ],
  "Remember: ich, du, er, sie, es, wir, ihr and sie/Sie.",
  "Excellent! You can now recognize the main personal pronouns and match them to sentences.",
);

export const germanA1Lesson10 = lesson(
  "lesson-10", "About yourself review", "About yourself",
  "Review identity, origin, languages and personal pronouns.",
  [
    vocab("lesson-10", "review-ich-bin", "Ich bin ...", "I am ...", "ikh bin", "Ich bin Max.", "I am Max.", "review"),
    vocab("lesson-10", "review-komme", "Ich komme aus ...", "I come from ...", "ikh KOM-uh aus", "Ich komme aus Wien.", "I come from Vienna.", "review"),
    vocab("lesson-10", "review-spreche", "Ich spreche ...", "I speak ...", "ikh SHREK-uh", "Ich spreche Deutsch.", "I speak German.", "review"),
    vocab("lesson-10", "review-wir", "wir", "we", "veer", "Wir sind Freunde.", "We are friends.", "review"),
    vocab("lesson-10", "review-jahre-alt", "Jahre alt", "years old", "YAH-ruh alt", "Ich bin 22 Jahre alt.", "I am 22 years old.", "review"),
    vocab("lesson-10", "review-deutsch", "deutsch", "German", "DOYTCH", "Ich bin deutsch.", "I am German.", "review"),
    vocab("lesson-10", "review-bisschen", "ein bisschen", "a little", "ine BIS-chuhn", "Ich spreche ein bisschen Deutsch.", "I speak a little German.", "review"),
    vocab("lesson-10", "review-arbeite", "Ich arbeite als ...", "I work as ...", "ikh AHR-bai-tuh als", "Ich arbeite als Ärztin.", "I work as a doctor.", "review"),
  ],
  [
    { title: "Introduce yourself", subtitle: "Identity", description: "Combine a name, age, place and profession.", example: "Ich bin Mia. Ich bin 20 Jahre alt." },
    { title: "Say your origin", subtitle: "Country", description: "Use Ich komme aus for origin and Ich bin for nationality.", example: "Ich komme aus Spanien. Ich bin spanisch." },
    { title: "Talk about languages", subtitle: "Speak", description: "Use Ich spreche and add ein bisschen for a little proficiency.", example: "Ich spreche ein bisschen Deutsch." },
  ],
  [
    { prompt: 'Which sentence says "I am 22 years old"?', options: ["Ich komme aus 22", "Ich spreche 22", "Ich bin 22 Jahre alt", "Ich bin Jahre 22"], correct: 2, explanation: "Age is expressed with Ich bin ... Jahre alt." },
    { prompt: 'What does "Ich komme aus Österreich" mean?', options: ["I live in Austria", "I come from Austria", "I speak Austrian", "I am Austrian"], correct: 1, explanation: "Ich komme aus gives your country of origin." },
    { prompt: 'Which phrase means "I speak a little German"?', options: ["Ich spreche kein Deutsch", "Ich spreche ein bisschen Deutsch", "Ich lerne Deutsch nicht", "Ich bin Deutsch"], correct: 1, explanation: "Ein bisschen means a little." },
    { prompt: 'What is the correct sentence for "I am 22 years old"?', options: ["Ich bin 22 Jahre alt", "Ich habe 22 Jahre", "Ich spreche 22 Jahre", "Ich wohne 22 Jahre"], correct: 0, explanation: "Use Ich bin ... Jahre alt." },
    { prompt: 'Which word means "we"?', options: ["du", "wir", "ihr", "er"], correct: 1, explanation: "Wir means we." },
    { prompt: 'How do you say "I work as a doctor"?', options: ["Ich arbeite als Ärztin", "Ich wohne als Ärztin", "Ich komme aus Ärztin", "Ich spreche als Ärztin"], correct: 0, explanation: "Ich arbeite als gives a profession." },
    { prompt: 'What does "Ich bin deutsch" mean?', options: ["I speak German", "I am German", "I come from German", "I learn German"], correct: 1, explanation: "Ich bin plus deutsch gives nationality." },
    { prompt: 'Which sentence says "We are friends"?', options: ["Wir sind Freunde", "Ihr seid Freunde", "Ich bin Freunde", "Sie ist Freund"], correct: 0, explanation: "Wir sind means we are." },
    { prompt: 'How do you ask which languages someone speaks informally?', options: ["Welche Sprachen sprichst du?", "Welche Sprachen spreche ich?", "Wo sprechen Sprachen?", "Wie heißen Sie?"], correct: 0, explanation: "Sprichst du is the informal du form of sprechen." },
    { prompt: 'Which phrase means "I speak a little German"?', options: ["Ich spreche ein bisschen Deutsch", "Ich bin ein bisschen Deutsch", "Ich wohne ein bisschen Deutsch", "Ich komme aus Deutsch"], correct: 0, explanation: "Ein bisschen Deutsch means a little German." },
  ],
  "Combine Ich bin, Ich komme aus and Ich spreche to describe yourself clearly.",
  "Brilliant! Unit 2 is complete. You can now introduce and describe yourself.",
);

export const germanA1Lesson11 = lesson(
  "lesson-11", "Family and friends", "Everyday life",
  "Learn essential words for family members and friends.",
  [
    vocab("lesson-11", "die-familie", "die Familie", "the family", "dee fah-MEE-lee-uh", "Das ist meine Familie.", "This is my family.", "family"),
    vocab("lesson-11", "die-mutter", "die Mutter", "the mother", "dee MUT-ter", "Meine Mutter heißt Eva.", "My mother's name is Eva.", "family"),
    vocab("lesson-11", "der-vater", "der Vater", "the father", "dehr FAH-ter", "Das ist mein Vater.", "This is my father.", "family"),
    vocab("lesson-11", "der-freund", "der Freund / die Freundin", "friend", "freynt / froyn-din", "Das ist mein Freund.", "This is my friend.", "people"),
  ],
  [
    { title: "Family", subtitle: "die Familie", description: "Die Familie is the family. der Vater is father and die Mutter is mother.", example: "Meine Familie wohnt in München." },
    { title: "My", subtitle: "mein / meine", description: "Mein is used with masculine and neuter nouns; meine with feminine and plural nouns.", example: "mein Vater · meine Mutter · meine Freunde" },
    { title: "Friends", subtitle: "People", description: "Freund means a male friend or boyfriend; Freundin means a female friend or girlfriend.", example: "Ich habe viele Freunde." },
  ],
  [
    { prompt: 'What does "die Mutter" mean?', options: ["father", "mother", "sister", "friend"], correct: 1, explanation: "Die Mutter means mother." },
    { prompt: 'Which phrase means "my father"?', options: ["mein Vater", "meine Vater", "mein Mutter", "meine Freunde"], correct: 0, explanation: "Vater is masculine, so use mein Vater." },
    { prompt: 'What is "die Freundin"?', options: ["a female friend", "a brother", "a family", "a mother"], correct: 0, explanation: "Die Freundin means a female friend." },
    { prompt: 'How do you say "my sister"?', options: ["mein Bruder", "meine Schwester", "mein Schwester", "meine Bruder"], correct: 1, explanation: "Schwester is feminine, so use meine Schwester." },
    { prompt: 'What is "der Bruder"?', options: ["brother", "mother", "friend", "father"], correct: 0, explanation: "Der Bruder means brother." },
  ],
  "Mein is masculine/neuter; meine is feminine/plural.",
  "You can now introduce close family members and friends.",
);

export const germanA1Lesson12 = lesson(
  "lesson-12", "Days and time", "Everyday life",
  "Learn weekdays and simple ways to say the time.",
  [
    vocab("lesson-12", "montag", "Montag", "Monday", "MON-tahk", "Am Montag habe ich Deutsch.", "On Monday I have German.", "time"),
    vocab("lesson-12", "mittwoch", "Mittwoch", "Wednesday", "MIT-vokh", "Am Mittwoch arbeite ich.", "On Wednesday I work.", "time"),
    vocab("lesson-12", "uhr", "die Uhr", "o'clock / clock", "dee oor", "Es ist drei Uhr.", "It is three o'clock.", "time"),
    vocab("lesson-12", "am", "am Montag", "on Monday", "am MON-tahk", "Am Montag beginnt der Kurs.", "The course begins on Monday.", "time"),
  ],
  [
    { title: "The week", subtitle: "Days", description: "German weekdays use capital letters. Use am before a weekday.", example: "am Montag, am Dienstag, am Mittwoch" },
    { title: "Telling time", subtitle: "Uhr", description: "Es ist ... Uhr is a simple way to state a full hour.", example: "Es ist acht Uhr." },
    { title: "Today", subtitle: "Heute", description: "Heute means today and morgen can mean tomorrow or morning in context.", example: "Heute ist Mittwoch." },
  ],
  [
    { prompt: 'What does "am Montag" mean?', options: ["on Monday", "at night", "every Monday", "Monday morning"], correct: 0, explanation: "Am means on in expressions like am Montag." },
    { prompt: "How do you say \"It is three o'clock\"?", options: ["Es ist drei Uhr", "Es hat drei Uhr", "Ich bin drei Uhr", "Es gibt drei Uhr"], correct: 0, explanation: "Es ist drei Uhr is the standard full-hour form." },
    { prompt: 'Which day is Mittwoch?', options: ["Tuesday", "Wednesday", "Thursday", "Friday"], correct: 1, explanation: "Mittwoch is Wednesday." },
    { prompt: 'How do you say "today"?', options: ["morgen", "heute", "gestern", "jetzt"], correct: 1, explanation: "Heute means today." },
  ],
  "Weekdays are capitalized. Use am Montag and Es ist ... Uhr.",
  "You can now name weekdays and tell simple times.",
);

export const germanA1Lesson13 = lesson(
  "lesson-13", "Daily routines", "Everyday life",
  "Describe common parts of your day using simple verbs.",
  [
    vocab("lesson-13", "aufstehen", "aufstehen", "to get up", "OWF-shtay-uhn", "Ich stehe um sieben Uhr auf.", "I get up at seven o'clock.", "routine"),
    vocab("lesson-13", "fruehstuecken", "frühstücken", "to have breakfast", "FROO-shtoock-uhn", "Ich frühstücke um acht Uhr.", "I have breakfast at eight.", "routine"),
    vocab("lesson-13", "arbeiten", "arbeiten", "to work", "AHR-bai-tuhn", "Ich arbeite jeden Tag.", "I work every day.", "routine"),
    vocab("lesson-13", "schlafen", "schlafen", "to sleep", "SHLAH-fuhn", "Ich schlafe um elf Uhr.", "I sleep at eleven.", "routine"),
  ],
  [
    { title: "A daily schedule", subtitle: "Routine", description: "Describe your routine with verbs and time expressions.", example: "Ich stehe um sieben Uhr auf." },
    { title: "Um", subtitle: "At a time", description: "Use um before a clock time.", example: "Um acht Uhr frühstücke ich." },
    { title: "Jeden Tag", subtitle: "Every day", description: "Jeden Tag means every day and describes a regular activity.", example: "Ich arbeite jeden Tag." },
  ],
  [
    { prompt: 'What does "aufstehen" mean?', options: ["to sit down", "to get up", "to eat", "to sleep"], correct: 1, explanation: "Aufstehen means to get up." },
    { prompt: 'Which phrase means "I have breakfast at eight"?', options: ["Ich frühstücke um acht Uhr", "Ich schlafe um acht Uhr", "Ich arbeite um acht Uhr", "Ich stehe um acht Uhr"], correct: 0, explanation: "Frühstücken means to have breakfast." },
    { prompt: 'What does "jeden Tag" mean?', options: ["every hour", "every day", "today", "tomorrow"], correct: 1, explanation: "Jeden Tag means every day." },
    { prompt: 'What does "schlafen" mean?', options: ["to eat", "to sleep", "to work", "to read"], correct: 1, explanation: "Schlafen means to sleep." },
    { prompt: 'Which sentence means "I get up at seven"?', options: ["Ich stehe um sieben Uhr auf", "Ich schlafe um sieben Uhr", "Ich arbeite sieben Uhr", "Ich esse um sieben Uhr"], correct: 0, explanation: "Um marks the time and aufstehen means get up." },
    { prompt: 'Which word means "at" for a clock time?', options: ["am", "um", "im", "in"], correct: 1, explanation: "Um is used before clock times." },
  ],
  "Use um before clock times and jeden Tag for daily routines.",
  "You can now describe a simple daily routine.",
);

export const germanA1Lesson14 = lesson(
  "lesson-14", "Common verbs", "Everyday life",
  "Practice everyday verbs and their present-tense forms.",
  [
    vocab("lesson-14", "lernen", "lernen", "to learn", "LEHR-nuhn", "Ich lerne Deutsch.", "I learn German.", "verbs"),
    vocab("lesson-14", "essen", "essen", "to eat", "ESS-uhn", "Ich esse Brot.", "I eat bread.", "verbs"),
    vocab("lesson-14", "lesen", "lesen", "to read", "LAY-zuhn", "Er liest ein Buch.", "He reads a book.", "verbs"),
    vocab("lesson-14", "gehen", "gehen", "to go", "GAY-uhn", "Wir gehen nach Hause.", "We go home.", "verbs"),
  ],
  [
    { title: "Regular verbs", subtitle: "-n / -en", description: "Many infinitives end in -en; present forms change with the subject.", example: "ich lerne · du lernst · er lernt" },
    { title: "Irregular stem changes", subtitle: "essen / lesen", description: "Some verbs change in the du and er/sie/es forms.", example: "du isst · er liest" },
    { title: "Where to go", subtitle: "nach", description: "Nach is often used with places or countries to mean to.", example: "Ich gehe nach Berlin." },
  ],
  [
    { prompt: 'What does "lernen" mean?', options: ["to teach", "to learn", "to listen", "to work"], correct: 1, explanation: "Lernen means to learn." },
    { prompt: 'Which sentence means "We go home"?', options: ["Wir gehen nach Hause", "Wir essen nach Hause", "Wir lesen zu Hause", "Wir schlafen nach Hause"], correct: 0, explanation: "Gehen means to go and nach Hause means home." },
    { prompt: 'Complete: "Er ___ ein Buch."', options: ["liest", "lest", "lesen", "liestet"], correct: 0, explanation: "Lesen is irregular: er liest." },
    { prompt: 'What does "essen" mean?', options: ["to eat", "to read", "to go", "to sleep"], correct: 0, explanation: "Essen means to eat." },
    { prompt: 'Complete: "Ich ___ Deutsch."', options: ["lerne", "lernst", "lernt", "lernen"], correct: 0, explanation: "Lernen uses lerne in the ich form." },
  ],
  "Regular present forms follow ich/du/er patterns; irregular verbs such as essen and lesen need practice.",
  "Great! You know several useful everyday verbs.",
);

export const germanA1Lesson15 = lesson(
  "lesson-15", "Everyday life review", "Everyday life",
  "Review family, time, routines and everyday verbs.",
  [
    vocab("lesson-15", "review-familie", "die Familie", "the family", "dee fah-MEE-lee-uh", "Meine Familie ist groß.", "My family is large.", "review"),
    vocab("lesson-15", "review-am", "am Montag", "on Monday", "am MON-tahk", "Am Montag arbeite ich.", "On Monday I work.", "review"),
    vocab("lesson-15", "review-aufstehen", "aufstehen", "to get up", "OWF-shtay-uhn", "Ich stehe früh auf.", "I get up early.", "review"),
    vocab("lesson-15", "review-essen", "essen", "to eat", "ESS-uhn", "Wir essen zusammen.", "We eat together.", "review"),
    vocab("lesson-15", "review-vater", "der Vater", "the father", "dehr FAH-ter", "Das ist mein Vater.", "This is my father.", "review"),
    vocab("lesson-15", "review-uhr", "die Uhr", "o'clock", "dee oor", "Es ist acht Uhr.", "It is eight o'clock.", "review"),
    vocab("lesson-15", "review-schlafen", "schlafen", "to sleep", "SHLAH-fuhn", "Ich schlafe spät.", "I sleep late.", "review"),
    vocab("lesson-15", "review-lernen", "lernen", "to learn", "LEHR-nuhn", "Ich lerne Deutsch.", "I learn German.", "review"),
    vocab("lesson-15", "review-mutter", "die Mutter", "the mother", "dee MUT-ter", "Das ist meine Mutter.", "This is my mother.", "review"),
    vocab("lesson-15", "review-jeden-tag", "jeden Tag", "every day", "YAY-duhn tahk", "Ich arbeite jeden Tag.", "I work every day.", "review"),
    vocab("lesson-15", "review-mittwoch", "Mittwoch", "Wednesday", "MIT-vokh", "Am Mittwoch lerne ich Deutsch.", "On Wednesday I learn German.", "review"),
  ],
  [
    { title: "People", subtitle: "Family", description: "Use mein and meine correctly with family nouns.", example: "mein Vater · meine Mutter" },
    { title: "Time", subtitle: "Days", description: "Use am with weekdays and Uhr for full hours.", example: "Am Mittwoch ist es drei Uhr." },
    { title: "Routines", subtitle: "Verbs", description: "Combine a subject, verb and time.", example: "Ich stehe um sieben Uhr auf." },
  ],
  [
    { prompt: 'Which phrase means "my mother"?', options: ["mein Mutter", "meine Mutter", "mein Vater", "mein Freunde"], correct: 1, explanation: "Mutter is feminine, so use meine Mutter." },
    { prompt: 'How do you say "on Monday"?', options: ["der Montag", "am Montag", "von Montag", "Montag Uhr"], correct: 1, explanation: "Use am Montag." },
    { prompt: 'Complete: "Ich ___ um sechs Uhr auf."', options: ["stehe", "steht", "stehen", "stehst"], correct: 0, explanation: "With ich, aufstehen uses the first-person form stehe auf." },
    { prompt: 'What does "jeden Tag" mean?', options: ["today", "every day", "at night", "tomorrow"], correct: 1, explanation: "Jeden Tag means every day." },
    { prompt: 'Which sentence means "I eat bread"?', options: ["Ich lese Brot", "Ich esse Brot", "Ich gehe Brot", "Ich schlafe Brot"], correct: 1, explanation: "Essen means to eat." },
    { prompt: 'How do you say "I learn German"?', options: ["Ich lerne Deutsch", "Ich lese Deutsch", "Ich esse Deutsch", "Ich gehe Deutsch"], correct: 0, explanation: "Ich lerne Deutsch means I learn German." },
    { prompt: 'What does "die Uhr" express?', options: ["a weekday", "a clock time", "a profession", "a family member"], correct: 1, explanation: "Die Uhr is used with clock times." },
    { prompt: 'Which phrase means "my mother"?', options: ["mein Mutter", "meine Mutter", "mein Vater", "meine Vater"], correct: 1, explanation: "Mutter is feminine, so use meine Mutter." },
    { prompt: 'What does "Mittwoch" mean?', options: ["Monday", "Tuesday", "Wednesday", "Thursday"], correct: 2, explanation: "Mittwoch is Wednesday." },
    { prompt: 'How do you say "I sleep late"?', options: ["Ich schlafe spät", "Ich esse spät", "Ich lerne spät", "Ich gehe spät"], correct: 0, explanation: "Schlafen means to sleep." },
  ],
  "Review mein/meine, am weekdays and subject-verb agreement in routine sentences.",
  "Well done! Unit 3 is complete.",
);

export const germanA1Lesson16 = lesson(
  "lesson-16", "Places in town", "Around town",
  "Learn the names of common places around a town.",
  [
    vocab("lesson-16", "platz", "der Platz", "the square", "dehr plats", "Der Platz ist groß.", "The square is large.", "places"),
    vocab("lesson-16", "bahnhof", "der Bahnhof", "the train station", "dehr BAHN-hohf", "Der Bahnhof ist hier.", "The train station is here.", "places"),
    vocab("lesson-16", "apotheke", "die Apotheke", "the pharmacy", "dee ap-oh-TAY-kuh", "Die Apotheke ist links.", "The pharmacy is on the left.", "places"),
    vocab("lesson-16", "markt", "der Markt", "the market", "dehr markt", "Wir gehen zum Markt.", "We go to the market.", "places"),
  ],
  [
    { title: "Locations", subtitle: "Places", description: "Many place names have an article: der Bahnhof, die Apotheke, das Museum.", example: "Der Bahnhof · die Post · das Museum" },
    { title: "Ich suche", subtitle: "I'm looking for", description: "Use Ich suche to say you are looking for a place.", example: "Ich suche die Apotheke." },
    { title: "Wo ist?", subtitle: "Where is?", description: "Wo ist ...? asks where a place is.", example: "Wo ist der Bahnhof?" },
  ],
  [
    { prompt: 'What does "der Bahnhof" mean?', options: ["bus stop", "train station", "airport", "city hall"], correct: 1, explanation: "Der Bahnhof is the train station." },
    { prompt: 'How do you ask "Where is the pharmacy"?', options: ["Ich suche Apotheke", "Wo ist die Apotheke?", "Was ist Apotheke?", "Die Apotheke ist wo"], correct: 1, explanation: "Use Wo ist die Apotheke?" },
    { prompt: 'Which article belongs to "Markt"?', options: ["die", "das", "der", "ein"], correct: 2, explanation: "Markt is masculine: der Markt." },
    { prompt: 'How do you say "I am looking for the market"?', options: ["Ich suche den Markt", "Ich bin Markt", "Ich wohne Markt", "Ich heiße Markt"], correct: 0, explanation: "Ich suche den Markt means I am looking for the market." },
  ],
  "Use Wo ist for location and Ich suche for looking for a place.",
  "You can now recognize important places around town.",
);

export const germanA1Lesson17 = lesson(
  "lesson-17", "Asking for directions", "Around town",
  "Learn basic directions and short phrases for finding your way.",
  [
    vocab("lesson-17", "links", "links", "left", "links", "Links an der Ecke.", "Left at the corner.", "directions"),
    vocab("lesson-17", "rechts", "rechts", "right", "rekhts", "Gehen Sie rechts.", "Go right.", "directions"),
    vocab("lesson-17", "geradeaus", "geradeaus", "straight ahead", "guh-RAH-duh-ows", "Gehen Sie geradeaus.", "Go straight ahead.", "directions"),
    vocab("lesson-17", "bitte", "Bitte?", "Please?", "BIT-tuh", "Könnten Sie bitte helfen?", "Could you help me, please?", "directions"),
  ],
  [
    { title: "Basic directions", subtitle: "links, rechts, geradeaus", description: "Links means left, rechts means right and geradeaus means straight ahead.", example: "Gehen Sie geradeaus, dann links." },
    { title: "Formal question", subtitle: "Sie", description: "Use Könnten Sie ... bitte? for a polite formal request.", example: "Könnten Sie mir helfen?" },
    { title: "An der Ecke", subtitle: "At the corner", description: "Use an der Ecke to describe a corner or junction.", example: "Gehen Sie bis zur Ecke." },
  ],
  [
    { prompt: 'What does "links" mean?', options: ["right", "left", "straight", "behind"], correct: 1, explanation: "Links means left." },
    { prompt: 'Which word means "straight ahead"?', options: ["rechts", "links", "geradeaus", "zurück"], correct: 2, explanation: "Geradeaus means straight ahead." },
    { prompt: 'How would you politely ask for help formally?', options: ["Hilfst du!", "Könnten Sie mir helfen?", "Wo ich?", "Gehen Sie ich"], correct: 1, explanation: "Könnten Sie mir helfen? is polite and formal." },
    { prompt: 'Which phrase means "turn right"?', options: ["Gehen Sie rechts", "Gehen Sie links", "Gehen Sie geradeaus", "Gehen Sie zurück"], correct: 0, explanation: "Gehen Sie rechts means go right." },
    { prompt: 'What does "Entschuldigung" mean?', options: ["Good morning", "Excuse me", "Goodbye", "Thank you"], correct: 1, explanation: "Entschuldigung is used to get attention politely." },
  ],
  "For directions use gehen Sie geradeaus, links or rechts.",
  "You can now ask for and understand basic directions.",
);

export const germanA1Lesson18 = lesson(
  "lesson-18", "Food and drinks", "Around town",
  "Learn essential food and drink words for everyday situations.",
  [
    vocab("lesson-18", "wasser", "das Wasser", "water", "das VAH-ser", "Ich möchte Wasser.", "I would like water.", "food"),
    vocab("lesson-18", "brot", "das Brot", "bread", "das broht", "Das Brot ist frisch.", "The bread is fresh.", "food"),
    vocab("lesson-18", "kaffee", "der Kaffee", "coffee", "dehr kah-FAY", "Ich trinke Kaffee.", "I drink coffee.", "food"),
    vocab("lesson-18", "apfel", "der Apfel", "the apple", "dehr AP-fuhl", "Ich esse einen Apfel.", "I eat an apple.", "food"),
  ],
  [
    { title: "Food", subtitle: "Essen", description: "Das Brot, der Apfel and similar words name basic foods.", example: "Ich esse Brot und einen Apfel." },
    { title: "Drinks", subtitle: "Trinken", description: "Use ich trinke plus a drink.", example: "Ich trinke Wasser." },
    { title: "Ich möchte", subtitle: "Would like", description: "Ich möchte is a polite way to say I would like.", example: "Ich möchte einen Kaffee." },
  ],
  [
    { prompt: 'What does "das Wasser" mean?', options: ["coffee", "water", "juice", "tea"], correct: 1, explanation: "Das Wasser means water." },
    { prompt: 'Which sentence means "I would like bread"?', options: ["Ich sehe Brot", "Ich möchte Brot", "Ich heiße Brot", "Ich wohne Brot"], correct: 1, explanation: "Ich möchte means I would like." },
    { prompt: 'What is der Kaffee?', options: ["tea", "coffee", "milk", "beer"], correct: 1, explanation: "Der Kaffee means coffee." },
    { prompt: 'How do you say "I drink coffee"?', options: ["Ich esse Kaffee", "Ich trinke Kaffee", "Ich sehe Kaffee", "Ich kaufe Kaffee"], correct: 1, explanation: "Ich trinke means I drink." },
    { prompt: 'Which word means "the apple"?', options: ["der Apfel", "die Apfel", "das Apfel", "ein Apfel"], correct: 0, explanation: "Apfel is masculine: der Apfel." },
  ],
  "Use ich möchte for polite requests and ich trinke for drinks.",
  "You can now name common foods and drinks.",
);

export const germanA1Lesson19 = lesson(
  "lesson-19", "At a café", "Around town",
  "Practice ordering and paying in a simple café conversation.",
  [
    vocab("lesson-19", "ich-moechte", "Ich möchte ...", "I would like ...", "ikh MOEK-tuh", "Ich möchte einen Kaffee.", "I would like a coffee.", "cafe"),
    vocab("lesson-19", "die-rechnung", "die Rechnung", "the bill", "dee REKH-nung", "Die Rechnung, bitte.", "The bill, please.", "cafe"),
    vocab("lesson-19", "bezahlen", "bezahlen", "to pay", "beh-TSAH-luhn", "Ich möchte bitte bezahlen.", "I would like to pay, please.", "cafe"),
    vocab("lesson-19", "ein", "einen", "a / an (accusative)", "INE-uhn", "Einen Kaffee, bitte.", "A coffee, please.", "cafe"),
  ],
  [
    { title: "Place an order", subtitle: "Ich möchte", description: "Ich möchte plus einen/eine is a simple and polite order.", example: "Ich möchte einen Kaffee." },
    { title: "Polite bitte", subtitle: "Please", description: "Add bitte to make a request courteous.", example: "Eine Tasse Tee, bitte." },
    { title: "Ask for the bill", subtitle: "Die Rechnung", description: "Die Rechnung, bitte is a common way to request the bill.", example: "Die Rechnung, bitte!" },
  ],
  [
    { prompt: 'How do you say "A coffee, please"?', options: ["Kaffee kein", "Einen Kaffee, bitte", "Der Kaffee, Tag", "Ich Kaffee"], correct: 1, explanation: "Einen Kaffee, bitte is a standard café request." },
    { prompt: 'What does "Die Rechnung, bitte" mean?', options: ["The menu, please", "The bill, please", "A coffee, please", "Thank you"], correct: 1, explanation: "Die Rechnung means the bill." },
    { prompt: 'Which phrase means "I would like to pay"?', options: ["Ich möchte bezahlen", "Ich möchte essen", "Ich möchte gehen", "Ich möchte trinken"], correct: 0, explanation: "Bezahlen means to pay." },
    { prompt: 'How do you say "A tea, please"?', options: ["Ein Tee, bitte", "Eine Tee, bitte", "Einen Tee, bitte", "Der Tee bitte"], correct: 2, explanation: "Tee is masculine, so use einen Tee." },
    { prompt: 'What does "bezahlen" mean?', options: ["to order", "to pay", "to drink", "to reserve"], correct: 1, explanation: "Bezahlen means to pay." },
    { prompt: 'Which phrase politely requests a table?', options: ["Ich möchte einen Tisch", "Ich bin Tisch", "Ich suche Tisch", "Ich habe Tisch"], correct: 0, explanation: "Ich möchte einen Tisch is a polite request." },
  ],
  "Use Ich möchte ... and bitte for polite café orders.",
  "You can now order a drink or food and ask for the bill.",
);

export const germanA1Lesson20 = lesson(
  "lesson-20", "A1 first conversations", "Around town",
  "Bring greetings, introductions, directions and café phrases together.",
  [
    vocab("lesson-20", "wie-geht", "Wie geht es dir?", "How are you?", "vee gayt es deer", "Hallo! Wie geht es dir?", "Hello! How are you?", "conversation"),
    vocab("lesson-20", "mir-geht", "Mir geht es gut.", "I am doing well.", "meer gayt es goot", "Mir geht es gut, danke.", "I am doing well, thanks.", "conversation"),
    vocab("lesson-20", "entschuldigung", "Entschuldigung", "Excuse me", "ent-SHUL-di-gung", "Entschuldigung, wo ist der Bahnhof?", "Excuse me, where is the train station?", "conversation"),
    vocab("lesson-20", "danke", "Danke schön", "Thank you very much", "DAHN-kuh shoen", "Danke schön für die Hilfe.", "Thank you very much for the help.", "conversation"),
    vocab("lesson-20", "review-hallo", "Hallo", "Hello", "HAH-loh", "Hallo! Wie geht es dir?", "Hello! How are you?", "conversation"),
    vocab("lesson-20", "review-ich-bin", "Ich bin ...", "I am ...", "ikh bin", "Ich bin Lea.", "I am Lea.", "conversation"),
    vocab("lesson-20", "review-komme", "Ich komme aus ...", "I come from ...", "ikh KOM-uh aus", "Ich komme aus Wien.", "I come from Vienna.", "conversation"),
    vocab("lesson-20", "review-suche", "Ich suche ...", "I am looking for ...", "ikh ZOO-kuh", "Ich suche den Bahnhof.", "I am looking for the train station.", "conversation"),
    vocab("lesson-20", "review-moechte", "Ich möchte ...", "I would like ...", "ikh MOEK-tuh", "Ich möchte einen Kaffee.", "I would like a coffee.", "conversation"),
    vocab("lesson-20", "review-rechnung", "Die Rechnung, bitte", "The bill, please", "dee REKH-nung", "Die Rechnung, bitte.", "The bill, please.", "conversation"),
  ],
  [
    { title: "Start a conversation", subtitle: "Greeting", description: "Combine Hallo or Guten Tag with Wie geht es dir/Ihnen?", example: "Guten Tag! Wie geht es Ihnen?" },
    { title: "Ask and answer", subtitle: "Well-being", description: "Mir geht es gut means I am well; dir is informal and Ihnen is formal.", example: "Mir geht es gut, danke." },
    { title: "Use polite phrases", subtitle: "Directions and café", description: "Use Entschuldigung, Bitte and Danke schön throughout an interaction.", example: "Entschuldigung, wo ist die Apotheke? Danke schön!" },
  ],
  [
    { prompt: 'How do you ask a friend "How are you"?', options: ["Wie heißt du?", "Wie geht es dir?", "Wo ist du?", "Was macht sie?"], correct: 1, explanation: "Wie geht es dir? is informal and common." },
    { prompt: 'What does "Mir geht es gut" mean?', options: ["I am at home", "I am doing well", "I am looking for you", "I am from here"], correct: 1, explanation: "Mir geht es gut means I am doing well." },
    { prompt: 'What should you say before asking for directions politely?', options: ["Entschuldigung", "Auf Wiedersehen", "Tschüss", "Guten Morgen"], correct: 0, explanation: "Entschuldigung, meaning excuse me, politely opens a request." },
    { prompt: 'How do you introduce yourself informally?', options: ["Ich heiße Lena", "Ich sucht Lena", "Ich wohnt Lena", "Ich seid Lena"], correct: 0, explanation: "Ich heiße Lena means my name is Lena." },
    { prompt: 'Which phrase asks for the bill?', options: ["Die Rechnung, bitte", "Wo ist die Rechnung?", "Ich heiße Rechnung", "Ich komme aus Rechnung"], correct: 0, explanation: "Die Rechnung, bitte is used to ask for the bill." },
    { prompt: 'How do you say "I would like a coffee"?', options: ["Ich möchte einen Kaffee", "Ich bin Kaffee", "Ich heiße Kaffee", "Ich suche Kaffee"], correct: 0, explanation: "Ich möchte einen Kaffee is a polite café request." },
    { prompt: 'What does "Ich komme aus Wien" mean?', options: ["I live in Vienna", "I come from Vienna", "I speak Viennese", "I work in Vienna"], correct: 1, explanation: "Ich komme aus gives origin." },
    { prompt: 'Which direction means "straight ahead"?', options: ["links", "rechts", "geradeaus", "zurück"], correct: 2, explanation: "Geradeaus means straight ahead." },
    { prompt: 'How do you say "thank you very much"?', options: ["Bitte schön", "Danke schön", "Entschuldigung", "Guten Abend"], correct: 1, explanation: "Danke schön means thank you very much." },
    { prompt: 'How do you ask "Where is the train station"?', options: ["Wo ist der Bahnhof?", "Wer ist der Bahnhof?", "Was ist Bahnhof?", "Wie ist der Bahnhof?"], correct: 0, explanation: "Wo ist ... asks where a place is." },
  ],
  "A first conversation can combine a greeting, a question, a polite request and thanks.",
  "Congratulations! You have completed the A1 German course’s first four units.",
);

export const germanA1Lessons: Record<string, LessonContent> = {
  "lesson-1": germanA1Lesson1,
  "lesson-2": germanA1Lesson2,
  "lesson-3": germanA1Lesson3,
  "lesson-4": germanA1Lesson4,
  "lesson-5": germanA1Lesson5,
  "lesson-6": germanA1Lesson6,
  "lesson-7": germanA1Lesson7,
  "lesson-8": germanA1Lesson8,
  "lesson-9": germanA1Lesson9,
  "lesson-10": germanA1Lesson10,
  "lesson-11": germanA1Lesson11,
  "lesson-12": germanA1Lesson12,
  "lesson-13": germanA1Lesson13,
  "lesson-14": germanA1Lesson14,
  "lesson-15": germanA1Lesson15,
  "lesson-16": germanA1Lesson16,
  "lesson-17": germanA1Lesson17,
  "lesson-18": germanA1Lesson18,
  "lesson-19": germanA1Lesson19,
  "lesson-20": germanA1Lesson20,
};
