
import {
  buildLanguageCourse,
  type LanguageCourseSeed,
} from "./language-course-builder.ts";

export const italianA1Seed: LanguageCourseSeed = {
  id: "italian-a1",
  language: "Italian",
  languageCode: "it-IT",
  flag: "🇮🇹",
  title: "Italian for beginners",
  description:
    "Build a practical Italian foundation through introductions, daily life and first conversations.",
  units: [
    {
      title: "First steps",
      description: "Greetings, names, spelling and first numbers.",
      lessons: [
        {
          title: "Ciao! Greetings",
          description: "Choose a greeting for the time of day and say goodbye.",
          focus:
            "Ciao is informal and can mean hello or goodbye. Buongiorno is polite and commonly used during the day; buonasera is used in the evening.",
          terms: [
            ["Ciao", "Hello / goodbye (informal)", "greetings"],
            ["Buongiorno", "Good morning / good day", "greetings"],
            ["Arrivederci", "Goodbye (formal)", "greetings"],
          ],
          example: "Buongiorno, come sta?",
          exampleTranslation: "Good morning, how are you? (formal)",
          speakingPrompt: "Greet someone politely and ask how they are.",
        },
        {
          title: "Come ti chiami? Names",
          description: "Ask someone’s name and introduce yourself.",
          focus:
            "Use Mi chiamo... to say your name. Come si chiama? is the formal way to ask someone's name.",
          terms: [
            ["Come si chiama?", "What is your name? (formal)", "introductions"],
            ["Mi chiamo Maria", "My name is Maria", "introductions"],
            ["Piacere", "Nice to meet you", "introductions"],
          ],
          example: "Ciao, mi chiamo Maria. Piacere!",
          exampleTranslation: "Hello, my name is Maria. Nice to meet you!",
          speakingPrompt: "Introduce yourself and say it is nice to meet someone.",
        },
        {
          title: "The Italian alphabet",
          description: "Spell a name and ask how a word is written.",
          focus:
            "Italian traditionally uses 21 letters. The letters J, K, W, X and Y mainly appear in foreign words.",
          terms: [
            ["Come si scrive?", "How is it spelled?", "alphabet"],
            ["la lettera", "the letter", "alphabet"],
            ["il cognome", "the surname", "introductions"],
          ],
          example: "Come si scrive il suo cognome?",
          exampleTranslation: "How do you spell your surname? (formal)",
          speakingPrompt: "Ask someone how to spell their surname.",
        },
        {
          title: "Numbers and age",
          description: "Use numbers to share your age and understand basic details.",
          focus:
            "Italian speakers use avere (to have) when giving their age: Ho vent'anni means I am twenty years old.",
          terms: [
            ["venti", "twenty", "numbers"],
            ["trenta", "thirty", "numbers"],
            ["Ho vent'anni", "I am twenty years old", "introductions"],
          ],
          example: "Ho vent'anni.",
          exampleTranslation: "I am twenty years old.",
          speakingPrompt: "Say that you are twenty years old.",
        },
        {
          title: "First steps review",
          description: "Bring greetings, introductions and spelling together.",
          focus:
            "Start a short exchange with a greeting, your name and a polite question.",
          terms: [
            ["Come sta?", "How are you? (formal)", "greetings"],
            ["Molto lieto / lieta", "Very pleased to meet you", "introductions"],
            ["A presto", "See you soon", "greetings"],
          ],
          example: "Buongiorno, mi chiamo Paolo. Molto lieto!",
          exampleTranslation: "Good morning, my name is Paolo. Very pleased to meet you!",
          speakingPrompt: "Greet someone and introduce yourself politely.",
        },
      ],
    },
    {
      title: "About yourself",
      description:
        "Talk about personal details, where you are from and what you speak.",
      lessons: [
        {
          title: "Personal information",
          description: "Share your name, home and a simple personal detail.",
          focus:
            "Use essere for identity and abitare a for where you live.",
          terms: [
            ["Sono studente / studentessa", "I am a student", "introductions"],
            ["Abito a Roma", "I live in Rome", "nationality"],
            ["Dove abita?", "Where do you live? (formal)", "introductions"],
          ],
          example: "Sono uno studente e abito a Roma.",
          exampleTranslation: "I am a student and I live in Rome.",
          speakingPrompt: "Say that you are a student and live in Rome.",
        },
        {
          title: "Countries and nationalities",
          description: "Say where you come from and name a nationality.",
          focus:
            "Use Vengo da... to say where you come from. Nationality adjectives usually agree with gender and number.",
          terms: [
            ["Vengo dall'Italia", "I come from Italy", "nationality"],
            ["italiano / italiana", "Italian (masculine / feminine)", "nationality"],
            ["il paese", "the country", "nationality"],
          ],
          example: "Vengo dall'Italia. E Lei?",
          exampleTranslation: "I come from Italy. And you? (formal)",
          speakingPrompt: "Say that you are from Italy and ask where someone is from.",
        },
        {
          title: "Languages you speak",
          description: "Name a language and describe your ability.",
          focus:
            "Use parlare to talk about languages and un po' di to express a little.",
          terms: [
            ["Parlo italiano", "I speak Italian", "languages"],
            ["un po'", "a little", "languages"],
            ["Quali lingue parla?", "What languages do you speak? (formal)", "languages"],
          ],
          example: "Parlo italiano e un po' di inglese.",
          exampleTranslation: "I speak Italian and a little English.",
          speakingPrompt: "Say that you speak Italian and a little English.",
        },
        {
          title: "Pronouns and essere",
          description: "Use personal pronouns and the present tense of essere.",
          focus:
            "Essere changes with the subject: io sono, tu sei, lui/lei è, noi siamo.",
          terms: [
            ["io", "I", "pronouns"],
            ["lei", "she / you (formal)", "pronouns"],
            ["Noi siamo amici", "We are friends", "introductions"],
          ],
          example: "Lei è insegnante e io sono studente.",
          exampleTranslation: "She is a teacher and I am a student.",
          speakingPrompt: "Say that you are a student and someone is a teacher.",
        },
        {
          title: "About yourself review",
          description: "Combine personal details, nationality and languages.",
          focus:
            "Use vengo da, abito a and parlo to introduce yourself.",
          terms: [
            ["la città", "the city", "nationality"],
            ["Di dove sei?", "Where are you from? (informal)", "nationality"],
            ["Parlo due lingue", "I speak two languages", "languages"],
          ],
          example:
            "Vengo dal Canada, abito a Roma e parlo due lingue.",
          exampleTranslation:
            "I come from Canada, I live in Rome and I speak two languages.",
          speakingPrompt:
            "Say where you are from, where you live and what languages you speak.",
        },
      ],
    },
    {
      title: "Everyday life",
      description:
        "Talk about family, time, routines and common actions.",
      lessons: [
        {
          title: "Family and friends",
          description: "Name close family members and introduce a friend.",
          focus:
            "Mio and mia both mean my. The possessive adjective generally agrees with the noun's gender and number.",
          terms: [
            ["la madre", "the mother", "family"],
            ["il fratello", "the brother", "family"],
            ["la mia amica", "my female friend", "family"],
          ],
          example: "Mia madre e mio fratello abitano qui.",
          exampleTranslation: "My mother and my brother live here.",
          speakingPrompt: "Say that your mother and brother live here.",
        },
        {
          title: "Days and time",
          description: "Name weekdays and say when an activity happens.",
          focus:
            "Use il before a weekday to describe a repeated weekly activity.",
          terms: [
            ["lunedì", "Monday", "daily-life"],
            ["oggi", "today", "daily-life"],
            ["Che ore sono?", "What time is it?", "daily-life"],
          ],
          example: "Il lunedì studio italiano.",
          exampleTranslation: "On Mondays, I study Italian.",
          speakingPrompt: "Say that you study Italian on Monday.",
        },
        {
          title: "Daily routines",
          description: "Describe a simple morning routine.",
          focus:
            "Use the present tense for regular habits. Many daily routine verbs are reflexive, such as alzarsi (to get up).",
          terms: [
            ["mi alzo", "I get up", "daily-life"],
            ["faccio colazione", "I have breakfast", "food"],
            ["la mattina", "in the morning", "daily-life"],
          ],
          example: "La mattina mi alzo e faccio colazione.",
          exampleTranslation: "In the morning, I get up and have breakfast.",
          speakingPrompt:
            "Describe getting up and having breakfast in the morning.",
        },
        {
          title: "Common verbs",
          description: "Use common present-tense verbs in short sentences.",
          focus:
            "For regular -are verbs with io, the ending is usually -o: io lavoro, io studio.",
          terms: [
            ["lavoro", "I work", "daily-life"],
            ["studio", "I study", "daily-life"],
            ["Dove lavora?", "Where do you work? (formal)", "daily-life"],
          ],
          example: "Lavoro la mattina e studio italiano.",
          exampleTranslation: "I work in the morning and study Italian.",
          speakingPrompt:
            "Say that you work in the morning and study Italian.",
        },
        {
          title: "Everyday life review",
          description: "Talk about family, a weekday and a daily habit.",
          focus:
            "Join short present-tense sentences with e (and).",
          terms: [
            ["la famiglia", "the family", "family"],
            ["tutti i giorni", "every day", "daily-life"],
            ["mi riposo", "I rest", "daily-life"],
          ],
          example:
            "Tutti i giorni lavoro, studio e mi riposo.",
          exampleTranslation:
            "Every day, I work, study and rest.",
          speakingPrompt: "Say three things you do every day.",
        },
      ],
    },
    {
      title: "Around town",
      description:
        "Find places, ask for directions and order food politely.",
      lessons: [
        {
          title: "Places in town",
          description: "Identify familiar places and ask where they are.",
          focus:
            "Use Dove si trova...? or Dov'è...? to ask where a place is.",
          terms: [
            ["la stazione", "the station", "travel"],
            ["la farmacia", "the pharmacy", "travel"],
            ["Dov'è la banca?", "Where is the bank?", "travel"],
          ],
          example: "Dove si trova la stazione?",
          exampleTranslation: "Where is the station?",
          speakingPrompt: "Ask where the station is.",
        },
        {
          title: "Asking for directions",
          description: "Understand and give basic directions.",
          focus:
            "Vada sempre dritto means go straight ahead (formal).",
          terms: [
            ["sempre dritto", "straight ahead", "travel"],
            ["a destra", "to the right", "travel"],
            ["a sinistra", "to the left", "travel"],
          ],
          example:
            "Vada sempre dritto, poi giri a destra.",
          exampleTranslation:
            "Go straight ahead, then turn right. (formal)",
          speakingPrompt:
            "Tell someone to continue straight and turn right.",
        },
        {
          title: "Food and drinks",
          description: "Name everyday foods and ask for something to drink.",
          focus:
            "Use Vorrei... to make a polite request. Use del, della and dell' for some uncountable quantities.",
          terms: [
            ["l'acqua", "the water", "food"],
            ["il caffè", "the coffee", "food"],
            ["il pane", "the bread", "food"],
          ],
          example:
            "Vorrei dell'acqua e del pane, per favore.",
          exampleTranslation:
            "I would like some water and bread, please.",
          speakingPrompt: "Ask for water and bread, please.",
        },
        {
          title: "At a café",
          description: "Order a drink and ask for the bill.",
          focus:
            "Vorrei... and Il conto, per favore are useful polite café phrases.",
          terms: [
            ["Vorrei un caffè", "I would like a coffee", "food"],
            ["il conto", "the bill", "food"],
            ["per favore", "please", "greetings"],
          ],
          example:
            "Vorrei un caffè, per favore.",
          exampleTranslation:
            "I would like a coffee, please.",
          speakingPrompt: "Order a coffee politely.",
        },
        {
          title: "Prime conversazioni A1",
          description:
            "Bring greetings, directions and a café order together.",
          focus:
            "Use scusi, a polite request and grazie to complete a short everyday exchange.",
          terms: [
            ["Scusi", "Excuse me (formal)", "greetings"],
            ["Può aiutarmi?", "Can you help me? (formal)", "travel"],
            ["Grazie mille", "Thank you very much", "greetings"],
          ],
          example:
            "Scusi, può aiutarmi? Grazie mille.",
          exampleTranslation:
            "Excuse me, can you help me? Thank you very much.",
          speakingPrompt:
            "Ask politely for help and thank the person.",
        },
      ],
    },
  ],
};

export const italianA1Course = buildLanguageCourse(italianA1Seed);
