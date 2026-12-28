import { lesson, selectVocabulary, vocab } from "./lesson-helpers.ts";

export const germanA1Lesson11 = lesson(
  "lesson-11", "Family and friends", "Everyday life",
  "Learn essential words for family members and friends.",
  [
    vocab("lesson-11", "die-familie", "die Familie", "the family", "dee fah-MEE-lee-uh", "Das ist meine Familie.", "This is my family.", "family"),
    vocab("lesson-11", "die-mutter", "die Mutter", "the mother", "dee MUT-ter", "Meine Mutter heißt Eva.", "My mother's name is Eva.", "family"),
    vocab("lesson-11", "der-vater", "der Vater", "the father", "dehr FAH-ter", "Das ist mein Vater.", "This is my father.", "family"),
    vocab("lesson-11", "der-bruder", "der Bruder", "the brother", "dehr BROO-der", "Das ist mein Bruder.", "This is my brother.", "family"),
    vocab("lesson-11", "die-schwester", "die Schwester", "the sister", "dee SHVES-ter", "Das ist meine Schwester.", "This is my sister.", "family"),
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
    { prompt: "Listen to the sentence. Who is being introduced?", audioText: "Das ist meine Mutter.", options: ["A sister", "A mother", "A friend", "A father"], correct: 1, explanation: "Meine Mutter means my mother." },
  ],
  "Mein is masculine/neuter; meine is feminine/plural.",
  "You can now introduce close family members and friends.",
  {
    prompt: "Wie stellst du deine Mutter vor?",
    instruction: "Say “This is my mother” or give your mother's name as Eva.",
    expectedAnswers: [
      "Das ist meine Mutter.",
      "Meine Mutter heißt Eva.",
    ],
  },
);
export const germanA1Lesson12 = lesson(
  "lesson-12", "Days and time", "Everyday life",
  "Learn weekdays and simple ways to say the time.",
  [
    vocab("lesson-12", "montag", "Montag", "Monday", "MON-tahk", "Am Montag habe ich Deutsch.", "On Monday I have German.", "time"),
    vocab("lesson-12", "dienstag", "Dienstag", "Tuesday", "DEENS-tahk", "Am Dienstag lerne ich Deutsch.", "On Tuesday I study German.", "time"),
    vocab("lesson-12", "mittwoch", "Mittwoch", "Wednesday", "MIT-vokh", "Am Mittwoch arbeite ich.", "On Wednesday I work.", "time"),
    vocab("lesson-12", "donnerstag", "Donnerstag", "Thursday", "DON-ers-tahk", "Am Donnerstag bin ich zu Hause.", "On Thursday I am at home.", "time"),
    vocab("lesson-12", "freitag", "Freitag", "Friday", "FRY-tahk", "Am Freitag beginnt das Wochenende.", "On Friday the weekend begins.", "time"),
    vocab("lesson-12", "samstag", "Samstag", "Saturday", "ZAHMS-tahk", "Am Samstag schlafe ich länger.", "On Saturday I sleep longer.", "time"),
    vocab("lesson-12", "sonntag", "Sonntag", "Sunday", "ZON-tahk", "Am Sonntag habe ich frei.", "I have the day off on Sunday.", "time"),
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
    { prompt: "Listen to the sentence. Which day is it?", audioText: "Heute ist Mittwoch.", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], correct: 2, explanation: "Mittwoch means Wednesday." },
  ],
  "Weekdays are capitalized. Use am Montag and Es ist ... Uhr.",
  "You can now name weekdays and tell simple times.",
  {
    prompt: "Was machst du am Mittwoch?",
    instruction: "Say that you have German on Wednesday.",
    expectedAnswers: [
      "Am Mittwoch habe ich Deutsch.",
      "Ich habe am Mittwoch Deutsch.",
    ],
  },
);
export const germanA1Lesson13 = lesson(
  "lesson-13", "Daily routines", "Everyday life",
  "Describe common parts of your day using simple verbs.",
  [
    vocab("lesson-13", "aufstehen", "aufstehen", "to get up", "OWF-shtay-uhn", "Ich stehe um sieben Uhr auf.", "I get up at seven o'clock.", "routine"),
    vocab("lesson-13", "fruehstuecken", "frühstücken", "to have breakfast", "FROO-shtoock-uhn", "Ich frühstücke um acht Uhr.", "I have breakfast at eight.", "routine"),
    vocab("lesson-13", "arbeiten", "arbeiten", "to work", "AHR-bai-tuhn", "Ich arbeite jeden Tag.", "I work every day.", "routine"),
    vocab("lesson-13", "schlafen", "schlafen", "to sleep", "SHLAH-fuhn", "Ich schlafe um elf Uhr.", "I sleep at eleven.", "routine"),
    vocab("lesson-13", "jeden-tag", "jeden Tag", "every day", "YAY-duhn tahk", "Ich arbeite jeden Tag.", "I work every day.", "routine"),
  ],
  [
    { title: "A daily schedule", subtitle: "Routine", description: "Describe your routine with verbs and time expressions.", example: "Ich stehe um sieben Uhr auf." },
    { title: "Separable verbs", subtitle: "aufstehen", description: "Aufstehen is separable in the present tense: the prefix auf moves to the end of a main clause, while the verb stem is conjugated.", example: "aufstehen → Ich stehe um sieben Uhr auf." },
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
    { prompt: "Listen to the sentence. When does the speaker get up?", audioText: "Ich stehe um sieben Uhr auf.", options: ["At six", "At seven", "At eight", "At nine"], correct: 1, explanation: "Um sieben Uhr means at seven o'clock." },
  ],
  "Use um before clock times and jeden Tag for daily routines.",
  "You can now describe a simple daily routine.",
  {
    prompt: "Wann stehst du auf?",
    instruction: "Say that you get up at seven o'clock.",
    expectedAnswers: [
      "Ich stehe um sieben Uhr auf.",
      "Um sieben Uhr stehe ich auf.",
    ],
  },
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
    { title: "Irregular stem changes", subtitle: "essen / lesen", description: "Some verbs change in the du and er/sie/es forms.", example: "ich esse · du isst · er isst; ich lese · du liest · er liest" },
    { title: "Where to go", subtitle: "nach", description: "Nach is often used with places or countries to mean to.", example: "Ich gehe nach Berlin." },
  ],
  [
    { prompt: 'What does "lernen" mean?', options: ["to teach", "to learn", "to listen", "to work"], correct: 1, explanation: "Lernen means to learn." },
    { prompt: 'Which sentence means "We go home"?', options: ["Wir gehen nach Hause", "Wir essen nach Hause", "Wir lesen zu Hause", "Wir schlafen nach Hause"], correct: 0, explanation: "Gehen means to go and nach Hause means home." },
    { prompt: 'Complete: "Er ___ ein Buch."', options: ["liest", "lest", "lesen", "liestet"], correct: 0, explanation: "Lesen is irregular: er liest." },
    { prompt: 'What does "essen" mean?', options: ["to eat", "to read", "to go", "to sleep"], correct: 0, explanation: "Essen means to eat." },
    { prompt: 'Complete: "Ich ___ Deutsch."', options: ["lerne", "lernst", "lernt", "lernen"], correct: 0, explanation: "Lernen uses lerne in the ich form." },
    { prompt: "Listen to the sentence. What is the person doing?", audioText: "Er liest ein Buch.", options: ["Reading a book", "Eating bread", "Going home", "Learning German"], correct: 0, explanation: "Er liest ein Buch means He is reading a book." },
  ],
  "Regular present forms follow ich/du/er patterns; irregular verbs such as essen and lesen need practice.",
  "Great! You know several useful everyday verbs.",
  {
    prompt: "Was lernst du?",
    instruction: "Say that you learn German.",
    expectedAnswers: ["Ich lerne Deutsch.", "Ich lerne die deutsche Sprache."],
  },
);
export const germanA1Lesson15 = lesson(
  "lesson-15", "Everyday life review", "Everyday life",
  "Review family, time, routines and everyday verbs.",
  selectVocabulary(
    [germanA1Lesson11, germanA1Lesson12, germanA1Lesson13, germanA1Lesson14],
    [
      "german-a1-die-familie",
      "german-a1-am",
      "german-a1-aufstehen",
      "german-a1-essen",
      "german-a1-der-vater",
      "german-a1-uhr",
      "german-a1-schlafen",
      "german-a1-lernen",
      "german-a1-die-mutter",
      "german-a1-jeden-tag",
      "german-a1-mittwoch",
    ],
  ),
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
    { prompt: 'Which sentence means "This is my father"?', options: ["Das ist mein Vater", "Das ist meine Vater", "Das ist meine Mutter", "Das ist mein Freunde"], correct: 0, explanation: "Vater is masculine, so use mein Vater." },
    { prompt: "Listen to the phrase. Which day do you hear?", audioText: "Am Mittwoch.", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], correct: 2, explanation: "Mittwoch means Wednesday." },
    { prompt: 'How do you say "I sleep late"?', options: ["Ich schlafe spät", "Ich esse spät", "Ich lerne spät", "Ich gehe spät"], correct: 0, explanation: "Schlafen means to sleep." },
  ],
  "Review mein/meine, am weekdays and subject-verb agreement in routine sentences.",
  "Well done! Unit 3 is complete.",
  {
    prompt: "Was machst du jeden Tag?",
    instruction: "Say that you get up at seven every day.",
    expectedAnswers: [
      "Ich stehe jeden Tag um sieben Uhr auf.",
      "Jeden Tag stehe ich um sieben Uhr auf.",
    ],
  },
);

export const germanA1Unit3 = [germanA1Lesson11, germanA1Lesson12, germanA1Lesson13, germanA1Lesson14, germanA1Lesson15] as const;
