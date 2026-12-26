import type { CefrLevel } from "@/features/learning/types/course";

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
  language: "German";
  flag: string;
  category: string;
  duration: number;
  turns: ConversationTurn[];
}

export function isAcceptedConversationAnswer(
  response: string,
  acceptedAnswers: string[],
): boolean {
  const normalize = (text: string) =>
    text
      .toLocaleLowerCase("de-DE")
      .replaceAll("ß", "ss")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
  const normalizedResponse = normalize(response);

  return Boolean(
    normalizedResponse &&
      acceptedAnswers.some((answer) => normalize(answer) === normalizedResponse),
  );
}

export const conversationScenarios: ConversationScenario[] = [
  {
    id: "cafe",
    title: "At the café",
    description: "Greet the server, order a drink and ask for the bill.",
    level: "A1",
    language: "German",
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
];

