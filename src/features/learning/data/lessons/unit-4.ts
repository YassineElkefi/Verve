import { lesson, selectVocabulary, vocab } from "./lesson-helpers.ts";
import { germanA1Unit1 } from "./unit-1.ts";
import { germanA1Unit2 } from "./unit-2.ts";
import { germanA1Unit3 } from "./unit-3.ts";

export const germanA1Lesson16 = lesson(
  "lesson-16", "Places in town", "Around town",
  "Learn the names of common places around a town.",
  [
    vocab("lesson-16", "platz", "der Platz", "the square", "dehr plats", "Der Platz ist groß.", "The square is large.", "places"),
    vocab("lesson-16", "bahnhof", "der Bahnhof", "the train station", "dehr BAHN-hohf", "Der Bahnhof ist hier.", "The train station is here.", "places"),
    vocab("lesson-16", "apotheke", "die Apotheke", "the pharmacy", "dee ap-oh-TAY-kuh", "Das ist die Apotheke.", "This is the pharmacy.", "places"),
    vocab("lesson-16", "markt", "der Markt", "the market", "dehr markt", "Wir gehen zum Markt.", "We go to the market.", "places"),
    vocab("lesson-16", "ich-suche", "Ich suche ...", "I am looking for ...", "ikh ZOO-kuh", "Ich suche die Apotheke.", "I am looking for the pharmacy.", "places"),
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
    { prompt: 'How do you say "I am looking for the pharmacy"?', options: ["Ich suche die Apotheke", "Ich bin Apotheke", "Ich wohne Apotheke", "Ich heiße Apotheke"], correct: 0, explanation: "Ich suche die Apotheke means I am looking for the pharmacy." },
    { prompt: "Listen to the sentence. Which place is here?", audioText: "Der Bahnhof ist hier.", options: ["The station", "The pharmacy", "The market", "The square"], correct: 0, explanation: "Der Bahnhof ist hier means The train station is here." },
  ],
  "Use Wo ist for location and Ich suche for looking for a place.",
  "You can now recognize important places around town.",
  {
    prompt: "Wie fragst du nach der Apotheke?",
    instruction: "Ask where the pharmacy is.",
    expectedAnswers: [
      "Wo ist die Apotheke?",
      "Können Sie mir sagen, wo die Apotheke ist?",
    ],
  },
);
export const germanA1Lesson17 = lesson(
  "lesson-17", "Asking for directions", "Around town",
  "Learn basic directions and short phrases for finding your way.",
  [
    vocab("lesson-17", "links", "links", "left", "links", "Links an der Ecke.", "Left at the corner.", "directions"),
    vocab("lesson-17", "rechts", "rechts", "right", "rekhts", "Gehen Sie rechts.", "Go right.", "directions"),
    vocab("lesson-17", "geradeaus", "geradeaus", "straight ahead", "guh-RAH-duh-ows", "Gehen Sie geradeaus.", "Go straight ahead.", "directions"),
    vocab("lesson-17", "bitte", "bitte", "please", "BIT-tuh", "Könnten Sie bitte helfen?", "Could you help me, please?", "directions"),
    vocab("lesson-17", "entschuldigung", "Entschuldigung", "Excuse me", "ent-SHUL-di-gung", "Entschuldigung, wo ist der Bahnhof?", "Excuse me, where is the train station?", "directions"),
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
    { prompt: 'Which phrase tells someone to "go right"?', options: ["Gehen Sie rechts", "Gehen Sie links", "Gehen Sie geradeaus", "Gehen Sie zurück"], correct: 0, explanation: "Gehen Sie rechts means Go right." },
    { prompt: 'What does "Entschuldigung" mean?', options: ["Good morning", "Excuse me", "Goodbye", "Thank you"], correct: 1, explanation: "Entschuldigung is used to get attention politely." },
    { prompt: "Listen to the direction. Which way should you go?", audioText: "Gehen Sie rechts.", options: ["Left", "Right", "Straight ahead", "Back"], correct: 1, explanation: "Gehen Sie rechts means Go right." },
  ],
  "For directions use gehen Sie geradeaus, links or rechts.",
  "You can now ask for and understand basic directions.",
  {
    prompt: "Wie gibst du einem Besucher eine Richtung?",
    instruction: "Tell a visitor to go straight ahead.",
    expectedAnswers: [
      "Gehen Sie geradeaus.",
      "Gehen Sie bitte geradeaus.",
    ],
  },
);
export const germanA1Lesson18 = lesson(
  "lesson-18", "Food and drinks", "Around town",
  "Learn essential food and drink words for everyday situations.",
  [
    vocab("lesson-18", "wasser", "das Wasser", "water", "das VAH-ser", "Ich möchte Wasser.", "I would like water.", "food"),
    vocab("lesson-18", "brot", "das Brot", "bread", "das broht", "Das Brot ist frisch.", "The bread is fresh.", "food"),
    vocab("lesson-18", "kaffee", "der Kaffee", "coffee", "dehr kah-FAY", "Ich trinke Kaffee.", "I drink coffee.", "food"),
    vocab("lesson-18", "tee", "der Tee", "tea", "dehr tay", "Ich trinke Tee.", "I drink tea.", "food"),
    vocab("lesson-18", "apfel", "der Apfel", "the apple", "dehr AP-fuhl", "Der Apfel ist frisch.", "The apple is fresh.", "food"),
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
    { prompt: "Listen to the sentence. What does the speaker want?", audioText: "Ich möchte einen Kaffee.", options: ["A tea", "A coffee", "Water", "An apple"], correct: 1, explanation: "Ich möchte einen Kaffee means I would like a coffee." },
  ],
  "Use ich möchte for polite requests and ich trinke for drinks.",
  "You can now name common foods and drinks.",
  {
    prompt: "Was möchtest du trinken?",
    instruction: "Order a coffee politely.",
    expectedAnswers: [
      "Ich möchte einen Kaffee.",
      "Einen Kaffee, bitte.",
    ],
  },
);
export const germanA1Lesson19 = lesson(
  "lesson-19", "At a café", "Around town",
  "Practice ordering and paying in a simple café conversation.",
  [
    vocab("lesson-19", "ich-moechte", "Ich möchte ...", "I would like ...", "ikh MOEK-tuh", "Ich möchte einen Kaffee.", "I would like a coffee.", "cafe"),
    vocab("lesson-19", "die-rechnung", "die Rechnung", "the bill", "dee REKH-nung", "Die Rechnung, bitte.", "The bill, please.", "cafe"),
    vocab("lesson-19", "bezahlen", "bezahlen", "to pay", "beh-TSAH-luhn", "Ich möchte bitte bezahlen.", "I would like to pay, please.", "cafe"),
    vocab("lesson-19", "ein", "einen", "a / an (accusative)", "INE-uhn", "Einen Kaffee, bitte.", "A coffee, please.", "cafe"),
    vocab("lesson-19", "der-tisch", "der Tisch", "the table", "dehr tish", "Ich möchte einen Tisch.", "I would like a table.", "cafe"),
    vocab("lesson-19", "danke", "Danke schön", "Thank you very much", "DAHN-kuh shoen", "Danke schön für die Hilfe.", "Thank you very much for the help.", "greetings"),
  ],
  [
    { title: "Place an order", subtitle: "Ich möchte", description: "Ich möchte plus an accusative object is a simple, polite order. Masculine nouns change ein to einen; feminine and neuter forms do not change in this example.", example: "Ich möchte einen Kaffee. / Ich möchte eine Tasse Tee." },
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
    { prompt: "Listen to the exchange. What does the customer order?", audioText: "Guten Tag! Was möchten Sie? Einen Kaffee, bitte. Möchten Sie noch etwas? Nein, danke.", options: ["A tea", "A coffee", "Water", "An apple"], correct: 1, explanation: "The customer asks for einen Kaffee, a coffee." },
  ],
  "Use Ich möchte ... and bitte for polite café orders.",
  "You can now order a drink or food and ask for the bill.",
  {
    prompt: "Wie bittest du im Café um die Rechnung?",
    instruction: "Ask for the bill politely.",
    expectedAnswers: [
      "Die Rechnung, bitte.",
      "Ich möchte bitte die Rechnung.",
    ],
  },
);
export const germanA1Lesson20 = lesson(
  "lesson-20", "A1 first conversations", "Around town",
  "Bring greetings, introductions, directions and café phrases together.",
  selectVocabulary(
    [
      ...germanA1Unit1,
      ...germanA1Unit2,
      ...germanA1Unit3,
      germanA1Lesson16,
      germanA1Lesson17,
      germanA1Lesson18,
      germanA1Lesson19,
    ],
    [
      "german-a1-wie-geht",
      "german-a1-mir-geht",
      "german-a1-entschuldigung",
      "german-a1-danke",
      "german-a1-hallo",
      "german-a1-identity-ich-bin",
      "german-a1-aus",
      "german-a1-ich-suche",
      "german-a1-ich-moechte",
      "german-a1-die-rechnung",
    ],
  ),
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
    { prompt: "Listen to the conversation. Which direction should the person go?", audioText: "Entschuldigung, wo ist der Bahnhof? Gehen Sie geradeaus. Danke schön!", options: ["Go straight ahead", "Turn left", "Turn right", "Go back"], correct: 0, explanation: "Gehen Sie geradeaus means Go straight ahead." },
  ],
  "A first conversation can combine a greeting, a question, a polite request and thanks.",
  "Congratulations! You have completed the A1 German course’s first four units.",
  {
    prompt: "Wie fragst du höflich nach dem Bahnhof?",
    instruction: "Greet someone, ask where the train station is, then thank them.",
    expectedAnswers: [
      "Guten Tag! Entschuldigung, wo ist der Bahnhof? Danke schön.",
      "Hallo! Entschuldigung, wie komme ich zum Bahnhof? Danke schön.",
    ],
  },
);

export const germanA1Unit4 = [germanA1Lesson16, germanA1Lesson17, germanA1Lesson18, germanA1Lesson19, germanA1Lesson20] as const;
