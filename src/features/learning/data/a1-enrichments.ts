import type {
  AuthenticMaterial,
  LessonExplanation,
} from "@/features/learning/types/lesson-content";
import type { GrammarQuestionSeed } from "./language-course-builder.ts";

export interface A1UnitEnrichment {
  authenticMaterial: AuthenticMaterial;
  cultureNote: LessonExplanation;
  bespokeQuestions: GrammarQuestionSeed[];
}

/**
 * Handcrafted authentic materials, cultural/grammar notes, and bespoke checks
 * for all 8 non-German A1 courses (4 units each = 32 curated unit enrichments).
 */
export const a1UnitEnrichments: Record<string, [A1UnitEnrichment, A1UnitEnrichment, A1UnitEnrichment, A1UnitEnrichment]> = {
  "spanish-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "WhatsApp · Madrid",
        title: "First Day at a Language Exchange",
        body: "— ¡Hola! Buenos días. ¿Cómo te llamas?\n— ¡Hola! Me llamo Sofía, tengo veinticuatro años. ¿Y tú?\n— Soy Mateo. ¡Encantado!",
        translation: "— Hi! Good morning. What is your name?\n— Hi! My name is Sofía, I am twenty-four years old. And you?\n— I'm Mateo. Pleased to meet you!",
        registerNote: "Peers in Spain default quickly to informal 'tú', while 'usted' is used with older strangers or in formal service.",
      },
      cultureNote: {
        title: "Tú vs. Usted & Age with Tener",
        subtitle: "Spanish A1 · Register & Idiom",
        description: "In Spain, 'tú' is warm and common among peers and café staff, while 'usted' marks formal respect. Always pair age with 'tener' (Tengo veinte años), never 'ser'.",
        example: "Buenos días, ¿cómo está usted? / Tengo veinticuatro años.",
      },
      bespokeQuestions: [
        ["Which greeting fits 5:00 p.m. in Spain?", ["Buenos días", "Buenas tardes", "Buenas noches", "Hasta mañana"], 1, "'Buenas tardes' covers afternoon and early evening in Spain.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Cafetería Sol · Menú",
        title: "Desayuno del Día",
        body: "Café con leche — 1,80 €\nTostada con tomate y aceite — 2,20 €\nZumo de naranja natural — 2,90 €\n¡Pida en la barra, por favor!",
        translation: "Coffee with milk — €1.80\nToast with tomato and olive oil — €2.20\nFresh orange juice — €2.90\nPlease order at the counter!",
        registerNote: "Notice formal imperative 'Pida' (from pedir) on public signs.",
      },
      cultureNote: {
        title: "Ordering Politely in Spain",
        subtitle: "Spanish A1 · Everyday Pragmatics",
        description: "In lively Spanish bars and cafés, 'Ponme un café, por favor' or 'Quería un café con leche' sounds natural and polite—'por favor' keeps short requests warm.",
        example: "Un café con leche y una tostada, por favor.",
      },
      bespokeQuestions: [
        ["How do you politely ask for the bill in Spain?", ["La cuenta, por favor.", "El menú, por favor.", "La mesa, por favor.", "El vaso, por favor."], 0, "'La cuenta, por favor' is the standard way to ask for the bill.", "collocation"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Metro de Madrid · Aviso",
        title: "Estación Atocha",
        body: "Línea 1 · Dirección Pinar de Chamartín · Próximo tren: 2 min.\nSalida hacia Museo del Prado a la derecha.",
        translation: "Line 1 · Direction Pinar de Chamartín · Next train: 2 min.\nExit toward Prado Museum on the right.",
      },
      cultureNote: {
        title: "Location Always Uses Estar",
        subtitle: "Spanish A1 · Core Contrast",
        description: "Whether asking for a metro stop or a landmark, physical location always takes 'estar' (¿Dónde está la estación?), never 'ser'.",
        example: "La estación está a cinco minutos a pie.",
      },
      bespokeQuestions: [
        ["Complete: ¿Dónde ___ la farmacia?", ["es", "está", "son", "tiene"], 1, "Physical locations always take 'estar'.", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Nota familiar · Valencia",
        title: "Planes de Domingo",
        body: "El domingo comemos en casa de la abuela a las dos y media. Por la tarde vamos al parque con los niños.",
        translation: "On Sunday we eat at grandma's house at 2:30 p.m. In the afternoon we go to the park with the kids.",
      },
      cultureNote: {
        title: "Days of the Week & Meal Times",
        subtitle: "Spanish A1 · Daily Rhythm",
        description: "Spanish uses 'el + day' for 'on [day]' (el domingo) without capitalization. Main lunch ('la comida') typically takes place around 2:00–3:00 p.m.",
        example: "El sábado estudio por la mañana y descanso por la tarde.",
      },
      bespokeQuestions: [
        ["How do you say 'On Saturdays' (habitually) in Spanish?", ["en sábados", "los sábados", "a sábados", "por sábados"], 1, "Use the plural definite article 'los' before days of the week for recurring habits.", "syntax"],
      ],
    },
  ],

  "french-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Rencontre · Lyon",
        title: "Faire connaissance",
        body: "— Bonjour ! Je m'appelle Claire, et vous ?\n— Bonjour, moi c'est Karim. Enchanté !\n— Vous habitez à Lyon ?",
        translation: "— Hello! My name is Claire, and you?\n— Hello, I'm Karim. Pleased to meet you!\n— Do you live in Lyon?",
        registerNote: "Always start with 'Bonjour' before asking a question in France—skipping it feels abrupt.",
      },
      cultureNote: {
        title: "The Golden Rule of 'Bonjour'",
        subtitle: "French A1 · Politeness & Register",
        description: "In France, saying 'Bonjour' (or 'Bonsoir' after ~6 p.m.) when entering a shop or starting a conversation is essential social etiquette. Use 'vous' with adults you do not know yet.",
        example: "Bonjour madame, excusez-moi...",
      },
      bespokeQuestions: [
        ["Which greeting should you use when entering a bakery at 10 a.m.?", ["Salut !", "Bonjour !", "Bonne nuit !", "À tout à l'heure !"], 1, "'Bonjour !' is the standard polite greeting in shops.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Boulangerie du Coin · Paris",
        title: "Tarifs du Matin",
        body: "Baguette tradition — 1,30 €\nCroissant au beurre — 1,40 €\nCafé crème — 3,20 €\nFormule petit-déjeuner — 6,50 €",
        translation: "Traditional baguette — €1.30\nButter croissant — €1.40\nCoffee with milk — €3.20\nBreakfast combo — €6.50",
      },
      cultureNote: {
        title: "Polite Ordering with 'Je voudrais'",
        subtitle: "French A1 · Café & Bakery",
        description: "Use 'Je voudrais...' (I would like) instead of blunt 'Je veux...'. Remember partitive articles (du pain, de l'eau) for unspecified quantities.",
        example: "Je voudrais une baguette et du fromage, s'il vous plaît.",
      },
      bespokeQuestions: [
        ["Which phrase is the most polite way to order?", ["Je veux un café.", "Je voudrais un café, s'il vous plaît.", "Donne un café.", "Un café maintenant."], 1, "'Je voudrais ... s'il vous plaît' is polite and idiomatic.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "SNCF · Affichage Gare",
        title: "Départ TGV",
        body: "Train 6612 · Destination Marseille Saint-Charles · Départ 14h25 · Voie G · À l'heure.",
        translation: "Train 6612 · Destination Marseille Saint-Charles · Departure 14:25 · Track G · On time.",
      },
      cultureNote: {
        title: "24-Hour Clock & Public Transit",
        subtitle: "French A1 · Time & Travel",
        description: "French schedules, cinemas, and train stations use the 24-hour clock written with 'h' (14h25 = quatorze heures vingt-cinq).",
        example: "Le train part à quatorze heures vingt-cinq.",
      },
      bespokeQuestions: [
        ["How is 2:30 p.m. written on a French train board?", ["2:30 PM", "14h30", "14.30h", "2h30"], 1, "French schedules use 24-hour notation with 'h': 14h30.", "comprehension"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Message · Bordeaux",
        title: "Ma Routine du Matin",
        body: "En semaine, je me lève à sept heures, je prends du café et je vais au travail en tramway. Le week-end, je lis au parc.",
        translation: "On weekdays I get up at seven, have coffee, and take the tram to work. On weekends I read in the park.",
      },
      cultureNote: {
        title: "Negation with 'ne ... pas'",
        subtitle: "French A1 · Sentence Structure",
        description: "Wrap the conjugated verb with 'ne ... pas' (or n' before a vowel): Je n'habite pas loin. After 'ne ... pas', 'un/une/des/du' become 'de'.",
        example: "Je ne prends pas de sucre dans mon thé.",
      },
      bespokeQuestions: [
        ["Complete negatively: Je ___ bois ___ de lait.", ["ne / pas", "pas / ne", "non / pas", "ne / non"], 0, "Standard French negation wraps the verb with 'ne ... pas'.", "syntax"],
      ],
    },
  ],

  "italian-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Piazza · Bologna",
        title: "Primo Incontro",
        body: "— Ciao! Come ti chiami?\n— Ciao, mi chiamo Elena! Di dove sei?\n— Sono di Milano. Piacere!",
        translation: "— Hi! What is your name?\n— Hi, my name is Elena! Where are you from?\n— I'm from Milan. Nice to meet you!",
      },
      cultureNote: {
        title: "Ciao vs. Buongiorno / Buonasera",
        subtitle: "Italian A1 · Greeting Register",
        description: "Use 'Ciao' with friends, family, and peers; switch to 'Buongiorno' (morning/early afternoon) or 'Buonasera' (late afternoon/evening) with shopkeepers and strangers.",
        example: "Buongiorno signora, come sta?",
      },
      bespokeQuestions: [
        ["Which greeting is best for a hotel receptionist at 7 p.m.?", ["Ciao!", "Buonasera!", "Buonanotte!", "A presto!"], 1, "'Buonasera' is the polite evening greeting; 'Buonanotte' is only for saying goodnight.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Bar Centrale · Firenze",
        title: "Listino Caffetteria",
        body: "Caffè espresso — 1,20 €\nCappuccino — 1,70 €\nCornetto alla crema — 1,50 €\nAcqua frizzante — 1,00 €",
        translation: "Espresso — €1.20\nCappuccino — €1.70\nCream cornetto — €1.50\nSparkling water — €1.00",
      },
      cultureNote: {
        title: "At the Italian Bar",
        subtitle: "Italian A1 · Café Culture",
        description: "In Italy, 'un caffè' always means an espresso, and cappuccinos are traditionally morning drinks. 'Vorrei...' (I would like) is warm and polite everywhere.",
        example: "Vorrei un caffè macchiato e un bicchiere d'acqua, per favore.",
      },
      bespokeQuestions: [
        ["What do you receive if you order 'un caffè' in Italy?", ["A large filter coffee", "An espresso", "A latte", "Iced coffee"], 1, "'Un caffè' in Italy refers to a single espresso.", "comprehension"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Trenitalia · Tabellone",
        title: "Partenze",
        body: "Frecciarossa 9532 · Destinazione Roma Termini · Binario 6 · Partenza 11:15 · In orario.",
        translation: "Frecciarossa 9532 · Destination Rome Termini · Platform 6 · Departure 11:15 · On time.",
      },
      cultureNote: {
        title: "Italian Definite Articles",
        subtitle: "Italian A1 · Grammar Core",
        description: "Remember 'lo' before s+consonant or z (lo studente, lo zaino) and 'l'' before vowels (l'amico, l'hotel).",
        example: "Il treno parte dal binario sei.",
      },
      bespokeQuestions: [
        ["Which word means 'platform' in an Italian train station?", ["il biglietto", "il binario", "la piazza", "la strada"], 1, "'il binario' is the train platform/track.", "collocation"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Messaggio · Napoli",
        title: "La Domenica",
        body: "La domenica mattina facciamo colazione insieme, poi passeggiamo vicino al mare. Alle due pranziamo dai nonni.",
        translation: "On Sunday morning we have breakfast together, then we stroll by the sea. At two we have lunch at our grandparents' place.",
      },
      cultureNote: {
        title: "Subject Pronouns Are Optional",
        subtitle: "Italian A1 · Natural Flow",
        description: "Because Italian verb endings already identify the subject (parlo, parli, parla), native speakers omit 'io/tu/noi' unless emphasizing contrast.",
        example: "Abito a Torino e studio architettura.",
      },
      bespokeQuestions: [
        ["Which sentence sounds most natural in everyday Italian?", ["Io abito a Roma e io lavoro qui.", "Abito a Roma e lavoro qui.", "Io abitare a Roma.", "Abitiamo a Roma io."], 1, "Omitting repeated subject pronouns makes Italian flow naturally.", "syntax"],
      ],
    },
  ],

  "english-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Welcome Desk · London",
        title: "First Day at College",
        body: "— Hello! Welcome to the course. What's your name?\n— Hi, I'm Priya. I'm from Leeds.\n— Lovely to meet you, Priya!",
        translation: "Natural British A1 greeting using contractions ('What's', 'I'm').",
      },
      cultureNote: {
        title: "Natural Contractions in Spoken English",
        subtitle: "English A1 · Spoken Rhythm",
        description: "Everyday English uses contractions constantly (I'm, you're, he's, don't). Full uncontracted forms are reserved for emphasis or formal writing.",
        example: "I'm from Bristol, and I'm learning German.",
      },
      bespokeQuestions: [
        ["Which polite response best follows 'Nice to meet you'?", ["Nice to meet you too!", "Good night!", "See you yesterday!", "You're welcome!"], 0, "'Nice to meet you too!' is the natural reply.", "collocation"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Corner Café · Edinburgh",
        title: "Morning Menu",
        body: "Builder's Tea — £2.40\nFlat White — £3.30\nWarm Scone with Jam — £3.50\nPlease pay at the till.",
        translation: "Everyday British café signage ('till' = cash register).",
      },
      cultureNote: {
        title: "Polite Requests with 'Could I have...'",
        subtitle: "English A1 · Everyday Politeness",
        description: "'Could I have... please?' and 'I'd like...' sound much warmer than 'Give me...' or 'I want...' in British cafés and shops.",
        example: "Could I have a cup of tea and a scone, please?",
      },
      bespokeQuestions: [
        ["Which request sounds most polite in a British café?", ["Give me a tea.", "I want tea.", "Could I have a cup of tea, please?", "Tea now."], 2, "'Could I have ... please?' is polite and idiomatic.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "TfL · Underground Notice",
        title: "Victoria Line",
        body: "Northbound · Next train: 2 mins · Destination: Walthamstow Central. Please mind the gap.",
        translation: "Classic London Underground platform display.",
      },
      cultureNote: {
        title: "Prepositions of Time: at / on / in",
        subtitle: "English A1 · Core Pattern",
        description: "Use 'at' for clock times (at 9:00), 'on' for days and dates (on Monday), and 'in' for months, seasons, and parts of the day (in the morning).",
        example: "The train leaves at nine on Saturday morning.",
      },
      bespokeQuestions: [
        ["Complete: The shop opens ___ nine o'clock ___ Monday.", ["in / at", "at / on", "on / in", "at / in"], 1, "Use 'at' for clock times and 'on' for days of the week.", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Text Message · Manchester",
        title: "Weekend Catch-Up",
        body: "I usually work from home on Fridays, so I'm free after five. Shall we grab dinner near the station?",
        translation: "Everyday British English using 'usually' (Present Simple) and 'Shall we...?' for suggestions.",
      },
      cultureNote: {
        title: "Using 'do/does' in Questions",
        subtitle: "English A1 · Question Formation",
        description: "Present Simple questions with action verbs need 'do' or 'does' + base verb (Does she work here?, not Works she here?).",
        example: "Do you live near the park? / Does he speak French?",
      },
      bespokeQuestions: [
        ["Choose the grammatical question:", ["Where you live?", "Where does you live?", "Where do you live?", "Where are you live?"], 2, "Use 'do' with 'you' + base verb 'live'.", "syntax"],
      ],
    },
  ],

  "russian-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Знакомство · Санкт-Петербург",
        title: "Приветствие",
        body: "— Здравствуйте! Меня зовут Ольга. А как вас зовут?\n— Очень приятно! Меня зовут Тимур.",
        translation: "— Hello! My name is Olga. And what is your name?\n— Very pleased to meet you! My name is Timur.",
      },
      cultureNote: {
        title: "Вы (Formal) vs. Ты (Informal)",
        subtitle: "Russian A1 · Politeness",
        description: "Use 'Здравствуйте' and 'Вы' with strangers, colleagues, and older speakers; switch to 'Привет' and 'ты' with friends and classmates.",
        example: "Здравствуйте! Как вас зовут?",
      },
      bespokeQuestions: [
        ["Which greeting is appropriate when meeting a professor?", ["Привет!", "Здравствуйте!", "Пока!", "Спокойной ночи!"], 1, "'Здравствуйте!' is the standard formal greeting.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Кафе «Утро» · Москва",
        title: "Меню завтраков",
        body: "Чёрный чай с лимоном — 180 ₽\nКофе с молоком — 240 ₽\nБлины с мёдом — 290 ₽",
        translation: "Black tea with lemon — 180 ₽\nCoffee with milk — 240 ₽\nBlini with honey — 290 ₽",
      },
      cultureNote: {
        title: "Ordering Politely with 'Можно...'",
        subtitle: "Russian A1 · Café Phrases",
        description: "'Можно, пожалуйста, ...?' (May I please have...?) is the friendliest everyday way to order food or drinks in Russian.",
        example: "Можно, пожалуйста, чёрный чай с лимоном?",
      },
      bespokeQuestions: [
        ["How do you politely ask 'May I have a coffee, please?'", ["Можно, пожалуйста, кофе?", "Кофе дай!", "Где кофе?", "Это кофе."], 0, "'Можно, пожалуйста, ...?' is polite and natural.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Московский метрополитен",
        title: "Указатель",
        body: "Выход в город → Красная площадь · Переход на линию 2 ←",
        translation: "Exit to the city → Red Square · Transfer to Line 2 ←",
      },
      cultureNote: {
        title: "No Articles & No Present 'To Be'",
        subtitle: "Russian A1 · Core Structure",
        description: "Russian has no 'a/the' and omits 'is/are' in the present tense: 'Станция рядом' literally says 'Station nearby' = 'The station is nearby.'",
        example: "Мой отель в центре города.",
      },
      bespokeQuestions: [
        ["How do you say 'I am a student' in natural Russian?", ["Я есть студент.", "Я студент.", "Меня студент.", "Я быть студент."], 1, "Omit 'быть' in the present tense: 'Я студент.'", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Сообщение · Казань",
        title: "Планы на субботу",
        body: "Утром я пью чай и читаю книгу. Днём мы с семьёй гуляем в парке, а вечером идём в театр.",
        translation: "In the morning I drink tea and read a book. In the afternoon my family and I walk in the park, and in the evening we go to the theater.",
      },
      cultureNote: {
        title: "Time-of-Day Adverbs",
        subtitle: "Russian A1 · Daily Schedule",
        description: "Russian uses compact instrumental adverbs for parts of the day: утром (in the morning), днём (in the afternoon), вечером (in the evening), ночью (at night).",
        example: "Утром я работаю, а вечером отдыхаю.",
      },
      bespokeQuestions: [
        ["Which word means 'in the evening'?", ["утром", "днём", "вечером", "вчера"], 2, "'вечером' means 'in the evening'.", "collocation"],
      ],
    },
  ],

  "arabic-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "تحية · الرياض",
        title: "التعارف",
        body: "— السلام عليكم! اسمي ليلى، ما اسمك؟\n— وعليكم السلام! اسمي طارق، أنا من تونس. تشرفت بمعرفتك!",
        translation: "— Peace be upon you! My name is Layla, what is your name?\n— And upon you be peace! My name is Tariq, I am from Tunisia. Pleased to meet you!",
      },
      cultureNote: {
        title: "Warm Paired Greetings",
        subtitle: "Arabic A1 · Cultural Etiquette",
        description: "Arabic greetings almost always have a matching reply: 'السلام عليكم' → 'وعليكم السلام'; 'صباح الخير' → 'صباح النور'.",
        example: "صباح الخير! — صباح النور!",
      },
      bespokeQuestions: [
        ["What is the traditional reply to 'صباح الخير' (Good morning)?", ["مع السلامة", "صباح النور", "عفواً", "تصبح على خير"], 1, "'صباح النور' (Morning of light) is the classic warm reply.", "collocation"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "مقهى الديوان · قائمة",
        title: "المشروبات الساخنة",
        body: "قهوة عربية بالهيل — ١٥ ريالاً\nشاي بالنعناع — ١٠ ريالات\nتمر سكري فاخر — ٢٠ ريالاً",
        translation: "Arabic coffee with cardamom — 15 riyals\nMint tea — 10 riyals\nPremium Sukkari dates — 20 riyals",
      },
      cultureNote: {
        title: "Polite Requests with 'من فضلك'",
        subtitle: "Arabic A1 · Hospitality & Ordering",
        description: "Adding 'من فضلك' (please) or 'لو سمحت' (excuse me / if you allow) makes every shop or café request warm and respectful.",
        example: "أريد شاي بالنعناع من فضلك.",
      },
      bespokeQuestions: [
        ["Which phrase means 'please' when ordering?", ["من فضلك", "أهلاً", "أين", "الآن"], 0, "'من فضلك' means 'please'.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "محطة القطار · لوحة إرشادية",
        title: "مواعيد المغادرة",
        body: "القطار المتجه إلى جدة — الرصيف ٣ — المغادرة الساعة ٠٩:٣٠ صباحاً.",
        translation: "Train bound for Jeddah — Platform 3 — Departure 09:30 a.m.",
      },
      cultureNote: {
        title: "Nominal Sentences Have No 'Is'",
        subtitle: "Arabic A1 · Sentence Structure",
        description: "Place a definite subject (with 'الـ') before an indefinite predicate to say 'X is Y': المحطة قريبة (The station is nearby).",
        example: "الفندق قريب من المحطة.",
      },
      bespokeQuestions: [
        ["Which phrase means 'The station is nearby'?", ["المحطة القريبة", "المحطة قريبة", "محطة قريبة", "قريبة المحطة"], 1, "Definite subject ('المحطة') + indefinite predicate ('قريبة') forms a full sentence.", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "رسالة · عمّان",
        title: "يومي",
        body: "في الصباح أذهب إلى العمل، وفي المساء أجلس مع عائلتي ونشرب الشاي معاً.",
        translation: "In the morning I go to work, and in the evening I sit with my family and we drink tea together.",
      },
      cultureNote: {
        title: "Attached Possessive Suffixes",
        subtitle: "Arabic A1 · Possessives",
        description: "Arabic attaches 'my / your / our' directly to the end of a noun: عائلتي (my family), بيتك (your house), مدينتنا (our city).",
        example: "أحب مدينتي وعائلتي.",
      },
      bespokeQuestions: [
        ["How do you say 'my book' from 'كتاب'?", ["كتابي", "الكتاب", "كتابنا", "كتب"], 0, "Attach the suffix 'ـي' for 'my': كتابي.", "syntax"],
      ],
    },
  ],

  "japanese-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "自己紹介 · 東京",
        title: "はじめまして",
        body: "— はじめまして。わたしはゆいです。\n— はじめまして。けんじです。よろしくお願いします！",
        translation: "— Nice to meet you. I am Yui.\n— Nice to meet you. I'm Kenji. Pleased to meet you!",
      },
      cultureNote: {
        title: "Polite です / ます Baseline",
        subtitle: "Japanese A1 · Speech Levels",
        description: "Learners start with polite です/ます forms—they work cleanly with teachers, coworkers, and new acquaintances everywhere in Japan.",
        example: "わたしは学生です。日本語を勉強します。",
      },
      bespokeQuestions: [
        ["Which closing phrase is standard after introducing yourself?", ["おやすみなさい", "よろしくお願いします", "ごちそうさまでした", "ただいま"], 1, "'よろしくお願いします' warmly closes any self-introduction.", "register-shift"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "喫茶店さくら · メニュー",
        title: "本日のおすすめ",
        body: "ブレンドコーヒー — 450円\n抹茶ラテ — 550円\nチーズケーキ — 500円",
        translation: "House blend coffee — ¥450\nMatcha latte — ¥550\nCheesecake — ¥500",
      },
      cultureNote: {
        title: "Ordering with 〜をお願いします",
        subtitle: "Japanese A1 · Café Etiquette",
        description: "Attach 'をお願いします' (or 'をください') after an item and counter (一つ = one, 二つ = two) to order smoothly and politely.",
        example: "抹茶ラテを一つお願いします。",
      },
      bespokeQuestions: [
        ["Which particle marks the item you are ordering before お願いします?", ["は", "を", "で", "へ"], 1, "Direct objects take the particle を (o).", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "JR駅 · 案内板",
        title: "のりば案内",
        body: "2番線 · 京都方面 · 快速 10:15発 · 出口（南口）→",
        translation: "Track 2 · Bound for Kyoto · Rapid dep. 10:15 · Exit (South Exit) →",
      },
      cultureNote: {
        title: "Destination に vs. Action Location で",
        subtitle: "Japanese A1 · Core Particles",
        description: "Use に with movement verbs (駅に行きます = go to the station) and で for transport or where an action takes place (電車で行きます = go by train).",
        example: "電車で京都に行きます。",
      },
      bespokeQuestions: [
        ["Complete: 電車___東京に行きます。(by train)", ["を", "に", "で", "が"], 2, "Means of transport uses the particle で.", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "メモ · 大阪",
        title: "毎日のスケジュール",
        body: "毎朝七時に起きます。八時に会社へ行って、夜六時に帰ります。日曜日は図書館で本を読みます。",
        translation: "Every morning I wake up at seven. At eight I go to the office, and at six p.m. I return home. On Sundays I read books at the library.",
      },
      cultureNote: {
        title: "Specific Time Takes に",
        subtitle: "Japanese A1 · Time Expressions",
        description: "Attach に to clock times and days of the week (七時に, 日曜日に), but omit に after relative time words like 今日 (today), 明日 (tomorrow), and 毎日 (every day).",
        example: "毎日七時に起きます。",
      },
      bespokeQuestions: [
        ["Which phrase does NOT take the particle に?", ["七時", "月曜日", "毎日", "三時"], 2, "Relative words like 毎日 (every day) do not take に.", "syntax"],
      ],
    },
  ],

  "turkish-a1": [
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Tanışma · İstanbul",
        title: "Merhaba!",
        body: "— Merhaba! Benim adım Emre. Sizin adınız ne?\n— Merhaba, benim adım Selin. Memnun oldum!\n— Ben de memnun oldum!",
        translation: "— Hello! My name is Emre. What is your name?\n— Hello, my name is Selin. Pleased to meet you!\n— Pleased to meet you too!",
      },
      cultureNote: {
        title: "Sen vs. Siz & Warm Hospitality",
        subtitle: "Turkish A1 · Politeness",
        description: "Use 'siz' with strangers and in shops, and 'sen' with friends. 'Hoş geldiniz' (Welcome) is always answered with 'Hoş bulduk' (Glad to be here).",
        example: "Hoş geldiniz! — Hoş bulduk!",
      },
      bespokeQuestions: [
        ["What is the traditional reply to 'Hoş geldiniz' (Welcome)?", ["Afiyet olsun", "Hoş bulduk", "Görüşürüz", "İyi geceler"], 1, "'Hoş bulduk' is the warm, fixed reply to 'Hoş geldiniz'.", "collocation"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Vapur Büfesi · Kadıköy",
        title: "Fiyat Listesi",
        body: "Demleme Çay — 20 TL\nTürk Kahvesi — 55 TL\nÇıtır Simit — 15 TL\nTaze Portakal Suyu — 60 TL",
        translation: "Brewed Tea — 20 TL\nTurkish Coffee — 55 TL\nCrispy Simit — 15 TL\nFresh Orange Juice — 60 TL",
      },
      cultureNote: {
        title: "Polite Requests with 'Alabilir miyim?'",
        subtitle: "Turkish A1 · Café & Bakery",
        description: "'... alabilir miyim, lütfen?' (May I have... please?) is universally polite. Notice the question particle 'mi' harmonizes with the preceding vowel.",
        example: "Bir çay ve bir simit alabilir miyim, lütfen?",
      },
      bespokeQuestions: [
        ["How do you say 'Enjoy your meal / drink' in Turkish?", ["Afiyet olsun", "Kolay gelsin", "Geçmiş olsun", "Hoşça kal"], 0, "'Afiyet olsun' is used for food and drinks.", "collocation"],
      ],
    },
    {
      authenticMaterial: {
        kind: "article-excerpt",
        sourceLabel: "Şehir Hatları · İskele",
        title: "Vapur Saatleri",
        body: "Beşiktaş → Kadıköy · Kalkış: 10:30 · İskele 2 · Yolculuk süresi: 20 dk.",
        translation: "Beşiktaş → Kadıköy · Departure: 10:30 · Pier 2 · Journey time: 20 min.",
      },
      cultureNote: {
        title: "Vowel Harmony in Location Suffixes",
        subtitle: "Turkish A1 · Agglutination",
        description: "The suffix for 'in/at' is -da/-de (or -ta/-te after voiceless f,s,t,k,ç,ş,h,p): evde (at home), okulda (at school), mutfakta (in the kitchen).",
        example: "Vapur ikinci iskelede bekliyor.",
      },
      bespokeQuestions: [
        ["Choose the correct form of 'at school' (okul + locative):", ["okuldə", "okulde", "okulda", "okulta"], 2, "Back vowel 'u' + voiced 'l' selects '-da' → 'okulda'.", "syntax"],
      ],
    },
    {
      authenticMaterial: {
        kind: "dialogue-transcript",
        sourceLabel: "Mesaj · İzmir",
        title: "Günlük Rutinim",
        body: "Her sabah yedide uyanıyorum, kahvaltı yapıyorum ve metroyla işe gidiyorum. Akşamları sahilde yürüyüş yapmayı seviyorum.",
        translation: "Every morning I wake up at seven, have breakfast, and go to work by metro. In the evenings I love taking a walk along the waterfront.",
      },
      cultureNote: {
        title: "Present Continuous (-Iyor) for Habits & Now",
        subtitle: "Turkish A1 · Everyday Tense",
        description: "Unlike English, Turkish uses the -(I)yor tense both for actions happening right now and for regular daily habits (Her gün Türkçe öğreniyorum).",
        example: "Sabahları kahve içiyorum ve gazete okuyorum.",
      },
      bespokeQuestions: [
        ["Which suffix marks the everyday present/progressive tense in Turkish?", ["-di", "-iyor", "-ecek", "-miş"], 1, "-(I)yor is used for both ongoing actions and daily routines.", "syntax"],
      ],
    },
  ],
};
