import type { CefrLevel } from "@/features/learning/types/course";
import { cefrLevels } from "./countries.ts";
import { generatedConversationScenarios } from "./conversations/index.ts";

export interface ConversationTurn {
  prompt: string;
  hint: string;
  acceptedAnswers: string[];
  examples: string[];
  note?: string;
}

export interface ConversationScenario {
  id: string;
  title: string;
  description: string;
  level: CefrLevel;
  language: string;
  languageCode: string;
  flag: string;
  category: string;
  duration: number;
  turns: ConversationTurn[];
}

const NAME_PLACEHOLDER = "{name}";
const NAME_TOKEN = "vervenameplaceholder";

export function formatConversationExample(
  example: string,
  displayName?: string,
): string {
  const safeName = displayName?.trim() || "Alex";
  return example.replaceAll(NAME_PLACEHOLDER, safeName);
}

export function isAcceptedConversationAnswer(
  response: string,
  acceptedAnswers: string[],
  languageCode = "de-DE",
): boolean {
  const normalize = (text: string) => {
    const lowerCase = text.toLocaleLowerCase(languageCode);
    return (languageCode.startsWith("de")
      ? lowerCase.replaceAll("ß", "ss")
      : lowerCase)
      .normalize("NFD")
      .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
  };
  const escapeRegExp = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const normalizedResponse = normalize(response);
  if (!normalizedResponse) return false;

  return acceptedAnswers.some((answer) => {
    if (!answer.includes(NAME_PLACEHOLDER)) {
      return normalize(answer) === normalizedResponse;
    }
    const normalizedTemplate = normalize(
      answer.replaceAll(NAME_PLACEHOLDER, ` ${NAME_TOKEN} `),
    );
    const pattern = new RegExp(
      `^${escapeRegExp(normalizedTemplate).replaceAll(
        NAME_TOKEN,
        "[\\p{L}]+(?:\\s+[\\p{L}]+){0,2}",
      )}$`,
      "u",
    );
    return pattern.test(normalizedResponse);
  });
}

const handcraftedConversationScenarios: ConversationScenario[] = [
  {
    id: "cafe",
    title: "At the café",
    description: "Greet the server, order a drink and ask for the bill.",
    level: "A1",
    language: "German",
    languageCode: "de-DE",
    flag: "🇩🇪",
    category: "Everyday",
    duration: 5,
    turns: [
      {
        prompt: "Guten Tag! Was darf es sein?",
        hint: "Greet the server and order a coffee politely.",
        acceptedAnswers: [
          "Guten Tag! Einen Kaffee, bitte.",
          "Ich hätte gern einen Kaffee, bitte.",
          "Ich möchte einen Kaffee, bitte.",
          "Einen Kaffee, bitte.",
        ],
        examples: [
          "Guten Tag! Einen Kaffee, bitte.",
          "Ich hätte gern einen Kaffee, bitte.",
        ],
        note: "In a full sentence, Kaffee is masculine accusative: einen Kaffee. The shorter counter order “Ein Kaffee, bitte” is also commonly heard.",
      },
      {
        prompt: "Möchten Sie noch etwas?",
        hint: "Politely say no and ask for the bill.",
        acceptedAnswers: [
          "Nein, danke. Die Rechnung, bitte.",
          "Nein danke, könnten Sie mir bitte die Rechnung bringen?",
          "Nein, danke. Könnte ich bitte die Rechnung haben?",
        ],
        examples: [
          "Nein, danke. Die Rechnung, bitte.",
          "Nein danke, könnten Sie mir bitte die Rechnung bringen?",
        ],
      },
    ],
  },
  {
    id: "directions",
    title: "Finding the train station",
    description: "Ask for directions and confirm which way to go.",
    level: "A2",
    language: "German",
    languageCode: "de-DE",
    flag: "🇩🇪",
    category: "Travel",
    duration: 7,
    turns: [
      {
        prompt: "Entschuldigung, kann ich Ihnen helfen?",
        hint: "Ask politely where the main train station is.",
        acceptedAnswers: [
          "Entschuldigung, wo ist der Hauptbahnhof?",
          "Können Sie mir bitte sagen, wo der Hauptbahnhof ist?",
          "Wie komme ich bitte zum Hauptbahnhof?",
        ],
        examples: [
          "Entschuldigung, wo ist der Hauptbahnhof?",
          "Wie komme ich bitte zum Hauptbahnhof?",
        ],
      },
      {
        prompt: "Gehen Sie geradeaus und dann rechts.",
        hint: "Check whether the station is far from here.",
        acceptedAnswers: [
          "Ist es weit von hier?",
          "Ist der Bahnhof weit von hier entfernt?",
          "Wie lange dauert der Weg zu Fuß?",
        ],
        examples: [
          "Ist es weit von hier?",
          "Wie lange dauert der Weg zu Fuß?",
        ],
      },
    ],
  },
  {
    id: "job-interview",
    title: "Preparing for an interview",
    description: "Describe your experience and respond to a detailed question.",
    level: "B2",
    language: "German",
    languageCode: "de-DE",
    flag: "🇩🇪",
    category: "Work",
    duration: 12,
    turns: [
      {
        prompt: "Erzählen Sie bitte, warum Sie sich für diese Stelle interessieren.",
        hint: "Connect your experience to a reason for applying.",
        acceptedAnswers: [
          "Ich interessiere mich für die Stelle, weil ich meine Erfahrung im Projektmanagement einbringen und erweitern möchte.",
          "Die Stelle spricht mich an, da ich bereits mehrere Jahre in diesem Bereich gearbeitet habe.",
          "Ich möchte mich beruflich weiterentwickeln und kann zugleich meine bisherigen Kenntnisse einbringen.",
        ],
        examples: [
          "Die Stelle spricht mich an, da ich bereits mehrere Jahre in diesem Bereich gearbeitet habe.",
          "Ich möchte mich beruflich weiterentwickeln und kann zugleich meine bisherigen Kenntnisse einbringen.",
        ],
      },
      {
        prompt: "Wie gehen Sie mit unerwarteten Problemen im Team um?",
        hint: "Describe a calm, practical approach and explain why it helps.",
        acceptedAnswers: [
          "Zunächst analysiere ich die Situation und bespreche mit dem Team, welche Lösung am sinnvollsten ist.",
          "Ich bleibe ruhig, kläre die Ursachen und stimme die nächsten Schritte mit den Beteiligten ab.",
          "Ich priorisiere die Aufgaben neu und informiere alle Betroffenen transparent.",
        ],
        examples: [
          "Ich bleibe ruhig, kläre die Ursachen und stimme die nächsten Schritte mit den Beteiligten ab.",
          "Ich priorisiere die Aufgaben neu und informiere alle Betroffenen transparent.",
        ],
      },
    ],
  },
  {
    id: "spanish-cafe",
    title: "At the café",
    description: "Greet the server, order a drink and ask for the bill.",
    level: "A1",
    language: "Spanish",
    languageCode: "es-ES",
    flag: "🇪🇸",
    category: "Everyday",
    duration: 5,
    turns: [
      {
        prompt: "¡Buenos días! ¿Qué desea tomar?",
        hint: "Greet the server and order a coffee politely.",
        acceptedAnswers: [
          "¡Buenos días! Un café, por favor.",
          "Quisiera un café, por favor.",
          "Me gustaría un café, por favor.",
        ],
        examples: [
          "¡Buenos días! Un café, por favor.",
          "Quisiera un café, por favor.",
        ],
      },
      {
        prompt: "¿Algo más?",
        hint: "Politely say no and ask for the bill.",
        acceptedAnswers: [
          "No, gracias. La cuenta, por favor.",
          "No, gracias. ¿Me trae la cuenta, por favor?",
        ],
        examples: [
          "No, gracias. La cuenta, por favor.",
          "No, gracias. ¿Me trae la cuenta, por favor?",
        ],
      },
    ],
  },
  {
    id: "spanish-introductions",
    title: "Meeting someone",
    description: "Introduce yourself and say where you are from.",
    level: "A1",
    language: "Spanish",
    languageCode: "es-ES",
    flag: "🇪🇸",
    category: "Introductions",
    duration: 5,
    turns: [
      {
        prompt: "Hola, ¿cómo te llamas?",
        hint: "Say your name using a simple sentence.",
        acceptedAnswers: ["Me llamo {name}.", "Soy {name}.", "Mi nombre es {name}."],
        examples: ["Me llamo {name}.", "Soy {name}."],
      },
      {
        prompt: "¿De dónde eres?",
        hint: "Say that you are from Canada.",
        acceptedAnswers: ["Soy de Canadá.", "Vengo de Canadá."],
        examples: ["Soy de Canadá.", "Vengo de Canadá."],
      },
    ],
  },
  {
    id: "spanish-directions",
    title: "Finding the station",
    description: "Ask for the train station and check the distance.",
    level: "A1",
    language: "Spanish",
    languageCode: "es-ES",
    flag: "🇪🇸",
    category: "Travel",
    duration: 6,
    turns: [
      {
        prompt: "Disculpe, ¿puedo ayudarle?",
        hint: "Ask politely where the train station is.",
        acceptedAnswers: [
          "¿Dónde está la estación de tren, por favor?",
          "Disculpe, ¿dónde está la estación?",
        ],
        examples: [
          "¿Dónde está la estación de tren, por favor?",
          "Disculpe, ¿dónde está la estación?",
        ],
      },
      {
        prompt: "Siga todo recto y gire a la derecha.",
        hint: "Ask whether it is far from here.",
        acceptedAnswers: ["¿Está lejos de aquí?", "¿La estación está lejos?"],
        examples: ["¿Está lejos de aquí?", "¿La estación está lejos?"],
      },
    ],
  },
  {
    id: "french-cafe",
    title: "At the café",
    description: "Greet the server, order a drink and ask for the bill.",
    level: "A1",
    language: "French",
    languageCode: "fr-FR",
    flag: "🇫🇷",
    category: "Everyday",
    duration: 5,
    turns: [
      {
        prompt: "Bonjour ! Qu'est-ce que vous désirez ?",
        hint: "Greet the server and order a coffee politely.",
        acceptedAnswers: [
          "Bonjour, un café, s'il vous plaît.",
          "Je voudrais un café, s'il vous plaît.",
          "J'aimerais un café, s'il vous plaît.",
        ],
        examples: [
          "Bonjour, un café, s'il vous plaît.",
          "Je voudrais un café, s'il vous plaît.",
        ],
      },
      {
        prompt: "Vous désirez autre chose ?",
        hint: "Politely say no and ask for the bill.",
        acceptedAnswers: [
          "Non, merci. L'addition, s'il vous plaît.",
          "Non merci, je voudrais l'addition.",
        ],
        examples: [
          "Non, merci. L'addition, s'il vous plaît.",
          "Non merci, je voudrais l'addition.",
        ],
      },
    ],
  },
  {
    id: "french-introductions",
    title: "Meeting someone",
    description: "Introduce yourself and say where you are from.",
    level: "A1",
    language: "French",
    languageCode: "fr-FR",
    flag: "🇫🇷",
    category: "Introductions",
    duration: 5,
    turns: [
      {
        prompt: "Bonjour, comment vous appelez-vous ?",
        hint: "Say your name using a simple sentence.",
        acceptedAnswers: ["Je m'appelle {name}.", "Mon nom est {name}."],
        examples: ["Je m'appelle {name}.", "Mon nom est {name}."],
      },
      {
        prompt: "Vous venez d'où ?",
        hint: "Say that you are from Canada.",
        acceptedAnswers: ["Je viens du Canada.", "Je suis du Canada."],
        examples: ["Je viens du Canada.", "Je suis du Canada."],
      },
    ],
  },
  {
    id: "french-directions",
    title: "Finding the station",
    description: "Ask for the train station and check the distance.",
    level: "A1",
    language: "French",
    languageCode: "fr-FR",
    flag: "🇫🇷",
    category: "Travel",
    duration: 6,
    turns: [
      {
        prompt: "Excusez-moi, je peux vous aider ?",
        hint: "Ask politely where the train station is.",
        acceptedAnswers: [
          "Où est la gare, s'il vous plaît ?",
          "Excusez-moi, où se trouve la gare ?",
        ],
        examples: [
          "Où est la gare, s'il vous plaît ?",
          "Excusez-moi, où se trouve la gare ?",
        ],
      },
      {
        prompt: "Allez tout droit et tournez à droite.",
        hint: "Ask whether the station is far from here.",
        acceptedAnswers: ["C'est loin d'ici ?", "La gare est loin ?"],
        examples: ["C'est loin d'ici ?", "La gare est loin ?"],
      },
    ],
  },
  {
    id: "english-cafe",
    title: "At the café",
    description: "Greet the server, order a drink and ask for the bill.",
    level: "A1",
    language: "English",
    languageCode: "en-US",
    flag: "🇬🇧",
    category: "Everyday",
    duration: 5,
    turns: [
      {
        prompt: "Hello! What would you like?",
        hint: "Greet the server and order a coffee politely.",
        acceptedAnswers: [
          "Hello, a coffee, please.",
          "I would like a coffee, please.",
          "Can I have a coffee, please?",
        ],
        examples: [
          "Hello, a coffee, please.",
          "I would like a coffee, please.",
        ],
      },
      {
        prompt: "Would you like anything else?",
        hint: "Politely say no and ask for the bill.",
        acceptedAnswers: [
          "No, thank you. The bill, please.",
          "No, thanks. Could I have the bill, please?",
        ],
        examples: [
          "No, thank you. The bill, please.",
          "No, thanks. Could I have the bill, please?",
        ],
      },
    ],
  },
  {
    id: "english-introductions",
    title: "Meeting someone",
    description: "Introduce yourself and say where you are from.",
    level: "A1",
    language: "English",
    languageCode: "en-US",
    flag: "🇬🇧",
    category: "Introductions",
    duration: 5,
    turns: [
      {
        prompt: "Hi, what's your name?",
        hint: "Say your name using a simple sentence.",
        acceptedAnswers: ["My name is {name}.", "I'm {name}.", "I am {name}."],
        examples: ["My name is {name}.", "I'm {name}."],
      },
      {
        prompt: "Where are you from?",
        hint: "Say that you are from Canada.",
        acceptedAnswers: ["I'm from Canada.", "I am from Canada."],
        examples: ["I'm from Canada.", "I am from Canada."],
      },
    ],
  },
  {
    id: "english-directions",
    title: "Finding the station",
    description: "Ask for the train station and check the distance.",
    level: "A1",
    language: "English",
    languageCode: "en-US",
    flag: "🇬🇧",
    category: "Travel",
    duration: 6,
    turns: [
      {
        prompt: "Excuse me, can I help you?",
        hint: "Ask politely where the train station is.",
        acceptedAnswers: [
          "Where is the train station, please?",
          "Excuse me, where is the station?",
        ],
        examples: [
          "Where is the train station, please?",
          "Excuse me, where is the station?",
        ],
      },
      {
        prompt: "Go straight and then turn right.",
        hint: "Ask whether the station is far from here.",
        acceptedAnswers: ["Is it far from here?", "Is the station far?"],
        examples: ["Is it far from here?", "Is the station far?"],
      },
    ],
  },
  {
    id: "russian-cafe",
    title: "At the café",
    description: "Greet the server, order a drink and ask for the bill.",
    level: "A1",
    language: "Russian",
    languageCode: "ru-RU",
    flag: "🇷🇺",
    category: "Everyday",
    duration: 6,
    turns: [
      {
        prompt: "Здравствуйте! Что будете заказывать?",
        hint: "Greet the server and order a coffee politely.",
        acceptedAnswers: [
          "Здравствуйте! Кофе, пожалуйста.",
          "Я хотел бы кофе, пожалуйста.",
          "Можно кофе, пожалуйста?",
        ],
        examples: [
          "Здравствуйте! Кофе, пожалуйста.",
          "Можно кофе, пожалуйста?",
        ],
      },
      {
        prompt: "Что-нибудь ещё?",
        hint: "Politely say no and ask for the bill.",
        acceptedAnswers: [
          "Нет, спасибо. Счёт, пожалуйста.",
          "Нет, спасибо. Можно счёт?",
        ],
        examples: [
          "Нет, спасибо. Счёт, пожалуйста.",
          "Нет, спасибо. Можно счёт?",
        ],
      },
    ],
  },
  {
    id: "russian-introductions",
    title: "Meeting someone",
    description: "Introduce yourself and say where you are from.",
    level: "A1",
    language: "Russian",
    languageCode: "ru-RU",
    flag: "🇷🇺",
    category: "Introductions",
    duration: 6,
    turns: [
      {
        prompt: "Здравствуйте! Как вас зовут?",
        hint: "Say your name using a simple sentence.",
        acceptedAnswers: ["Меня зовут {name}.", "Я {name}."],
        examples: ["Меня зовут {name}.", "Я {name}."],
      },
      {
        prompt: "Откуда вы?",
        hint: "Say that you are from Canada.",
        acceptedAnswers: ["Я из Канады.", "Я приехал из Канады.", "Я приехала из Канады."],
        examples: ["Я из Канады.", "Я приехал из Канады."],
      },
    ],
  },
  {
    id: "russian-directions",
    title: "Finding the station",
    description: "Ask for the train station and check the distance.",
    level: "A1",
    language: "Russian",
    languageCode: "ru-RU",
    flag: "🇷🇺",
    category: "Travel",
    duration: 7,
    turns: [
      {
        prompt: "Извините, я могу вам помочь?",
        hint: "Ask politely where the train station is.",
        acceptedAnswers: [
          "Где находится вокзал, пожалуйста?",
          "Извините, где вокзал?",
        ],
        examples: [
          "Где находится вокзал, пожалуйста?",
          "Извините, где вокзал?",
        ],
      },
      {
        prompt: "Идите прямо, потом поверните направо.",
        hint: "Ask whether the station is far from here.",
        acceptedAnswers: ["Это далеко отсюда?", "Вокзал далеко отсюда?"],
        examples: ["Это далеко отсюда?", "Вокзал далеко отсюда?"],
      },
    ],
  },
];

export const conversationScenarios: ConversationScenario[] = [
  ...handcraftedConversationScenarios,
  ...generatedConversationScenarios,
];

/** Scenario library for a language and CEFR tier (exact level by default). */
export function getConversationScenarios(
  languageCode: string,
  level?: CefrLevel,
  allowedLevels?: readonly CefrLevel[],
): ConversationScenario[] {
  return conversationScenarios.filter(
    (scenario) =>
      scenario.languageCode === languageCode &&
      (!level || scenario.level === level) &&
      (!allowedLevels || allowedLevels.includes(scenario.level)),
  );
}

/** Levels with authored conversation practice for a language. */
export function getAvailableConversationLevels(
  languageCode: string,
  allowedLevels?: readonly CefrLevel[],
): CefrLevel[] {
  const levels = new Set(
    conversationScenarios
      .filter((scenario) => scenario.languageCode === languageCode)
      .map((scenario) => scenario.level),
  );
  return cefrLevels.filter(
    (level) => levels.has(level) && (!allowedLevels || allowedLevels.includes(level)),
  );
}

