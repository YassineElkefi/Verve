import type { CefrLevel } from "@/features/learning/types/course";
import type {
  MessageKey,
  TranslationParams,
} from "@/lib/i18n/dictionary";

export type PlacementBand = CefrLevel;
export type PlacementAnswers = Record<string, number>;

export interface PlacementQuestion {
  id: string;
  prompt: string;
  promptKey?: MessageKey;
  promptParams?: TranslationParams;
  context?: string;
  options: string[];
  correct: number;
  band: PlacementBand;
  skill: "grammar" | "vocabulary" | "reading" | "everyday-use";
}

export interface PlacementLevelScore {
  level: PlacementBand;
  correct: number;
  total: number;
}

export interface PlacementResult {
  level: PlacementBand;
  correct: number;
  total: number;
  scores: PlacementLevelScore[];
  recommendedCourseId: string;
}

export const placementQuestions: PlacementQuestion[] = [
  {
    id: "a1-greeting",
    prompt: "Choose the best response: “Wie heißt du?”",
    context: "Ich heiße ___.",
    options: ["Anna", "in Berlin", "20 Jahre", "gut"],
    correct: 0,
    band: "A1",
    skill: "everyday-use",
  },
  {
    id: "a1-numbers",
    prompt: "What does “vierundzwanzig” mean?",
    options: ["14", "24", "40", "204"],
    correct: 1,
    band: "A1",
    skill: "vocabulary",
  },
  {
    id: "a1-verb",
    prompt: "Complete the sentence: Ich ___ aus Kanada.",
    options: ["kommen", "kommt", "komme", "kommst"],
    correct: 2,
    band: "A1",
    skill: "grammar",
  },
  {
    id: "a1-reading",
    prompt: "Lena sagt: “Ich wohne in Bonn.” Wo wohnt Lena?",
    options: ["In Berlin", "In Bonn", "In Wien", "In Bern"],
    correct: 1,
    band: "A1",
    skill: "reading",
  },
  {
    id: "a2-routine",
    prompt: "Which sentence says “I get up at seven?”",
    options: ["Ich gehe um sieben.", "Ich stehe um sieben auf.", "Ich esse um sieben.", "Ich schlafe um sieben."],
    correct: 1,
    band: "A2",
    skill: "vocabulary",
  },
  {
    id: "a2-past",
    prompt: "Choose the correct sentence about yesterday.",
    options: [
      "Gestern besuchen ich meine Freundin.",
      "Gestern besucht ich meine Freundin.",
      "Gestern habe ich meine Freundin besucht.",
      "Gestern besuche ich meine Freundin.",
    ],
    correct: 2,
    band: "A2",
    skill: "grammar",
  },
  {
    id: "a2-reading",
    prompt: "“Der Zug nach Hamburg fährt um 14:30 Uhr von Gleis 5.” Wann fährt der Zug?",
    options: ["Um halb drei", "Um halb vier", "Um fünfzehn Uhr", "Um vierzehn Uhr"],
    correct: 0,
    band: "A2",
    skill: "reading",
  },
  {
    id: "a2-request",
    prompt: "You need a larger size in a shop. What would you say?",
    options: ["Haben Sie das eine Nummer größer?", "Wo ist der Bahnhof?", "Ich bin gestern angekommen.", "Das Wetter ist schön."],
    correct: 0,
    band: "A2",
    skill: "everyday-use",
  },
  {
    id: "b1-opinion",
    prompt: "Which phrase most appropriately introduces an opinion with a reason?",
    options: ["Ich finde, das ist wichtig, weil...", "Guten Morgen!", "Bis später!", "Wie viel kostet das?"],
    correct: 0,
    band: "B1",
    skill: "everyday-use",
  },
  {
    id: "b1-relative",
    prompt: "Complete: Das ist die Kollegin, ___ mir das Projekt erklärt hat.",
    options: ["der", "die", "den", "das"],
    correct: 1,
    band: "B1",
    skill: "grammar",
  },
  {
    id: "b1-reading",
    prompt: "“Obwohl es regnete, fand das Konzert im Freien statt.” Was geschah?",
    options: ["Das Konzert wurde abgesagt.", "Das Konzert fand draußen statt.", "Es regnete nach dem Konzert.", "Das Konzert wurde verschoben."],
    correct: 1,
    band: "B1",
    skill: "reading",
  },
  {
    id: "b1-vocabulary",
    prompt: "What does “sich bewerben um eine Stelle” mean?",
    options: ["To resign from a job", "To apply for a position", "To start a company", "To change a department"],
    correct: 1,
    band: "B1",
    skill: "vocabulary",
  },
  {
    id: "b2-subjunctive",
    prompt: "Complete the polite request: Ich hätte gern gewusst, ob Sie mir ___",
    options: ["helfen könnten", "helfen könnt", "geholfen haben", "helfen werden"],
    correct: 0,
    band: "B2",
    skill: "grammar",
  },
  {
    id: "b2-connector",
    prompt: "Choose the connector that means “nevertheless” and fits the sentence: Die Frist war knapp; ___ reichten wir alles pünktlich ein.",
    options: ["deshalb", "dennoch", "während", "sobald"],
    correct: 1,
    band: "B2",
    skill: "vocabulary",
  },
  {
    id: "b2-reading",
    prompt: "“Die Maßnahme wurde nicht abgeschafft, sondern angesichts der Kritik überarbeitet.” What happened?",
    options: ["The measure was abandoned.", "The measure was revised after criticism.", "The criticism was ignored.", "The measure was introduced without changes."],
    correct: 1,
    band: "B2",
    skill: "reading",
  },
  {
    id: "b2-argument",
    prompt: "Which response best supports a proposal while acknowledging a concern?",
    options: ["Das ist mir egal.", "Der Vorschlag ist sinnvoll, sofern die Kosten transparent bleiben.", "Ich habe keine Zeit.", "Vielleicht morgen."],
    correct: 1,
    band: "B2",
    skill: "everyday-use",
  },
  {
    id: "c1-nuance",
    prompt: "Which expression most precisely means “notwithstanding the objections”?",
    options: ["ungeachtet der Einwände", "wegen der Einwände", "im Gegensatz zu den Einwänden", "anstelle der Einwände"],
    correct: 0,
    band: "C1",
    skill: "vocabulary",
  },
  {
    id: "c1-conjunctive",
    prompt: "Complete the indirect statement: Die Sprecherin erklärte, die Ergebnisse ___ noch nicht endgültig.",
    options: ["sind", "seien", "wären gewesen", "werden"],
    correct: 1,
    band: "C1",
    skill: "grammar",
  },
  {
    id: "c1-reading",
    prompt: "“Die Studie legt nahe, dass der Effekt weniger auf die Dauer als auf die Regelmäßigkeit zurückzuführen ist.” What does the study suggest?",
    options: ["Duration matters more than regularity.", "The effect is linked more to regularity than duration.", "The study found no effect.", "The effect is unrelated to either factor."],
    correct: 1,
    band: "C1",
    skill: "reading",
  },
  {
    id: "c1-register",
    prompt: "Which opening is most appropriate for a formal written objection?",
    options: ["Hey, das geht gar nicht.", "Hiermit möchte ich gegen die Entscheidung Einwand erheben.", "Na ja, ich bin dagegen.", "Das finde ich irgendwie blöd."],
    correct: 1,
    band: "C1",
    skill: "everyday-use",
  },
  {
    id: "c2-idiom",
    prompt: "Which expression means that something is only a superficial remedy?",
    options: ["ein Tropfen auf den heißen Stein", "ins kalte Wasser springen", "den Nagel auf den Kopf treffen", "aus dem Schneider sein"],
    correct: 0,
    band: "C2",
    skill: "vocabulary",
  },
  {
    id: "c2-style",
    prompt: "Which sentence uses the most precise formal register?",
    options: ["Die Sache ist total schiefgelaufen.", "Das Vorhaben scheiterte an einer Reihe struktureller Hindernisse.", "Das Projekt war irgendwie schwierig.", "Das Projekt ging nicht so gut."],
    correct: 1,
    band: "C2",
    skill: "everyday-use",
  },
  {
    id: "c2-reading",
    prompt: "“Die Einwände sind keineswegs gegenstandslos, entkräften jedoch die zentrale These nur bedingt.” What is the author's position?",
    options: ["The objections are irrelevant and disprove the thesis.", "The objections have merit but only partly weaken the thesis.", "The objections completely validate the thesis.", "The author does not address the thesis."],
    correct: 1,
    band: "C2",
    skill: "reading",
  },
  {
    id: "c2-syntax",
    prompt: "Choose the sentence with correct word order and a concessive clause.",
    options: [
      "Obgleich die Daten lückenhaft waren, ließ sich ein klares Muster erkennen.",
      "Obgleich waren die Daten lückenhaft, ein klares Muster ließ sich erkennen.",
      "Obgleich die Daten waren lückenhaft, ließ sich ein klares Muster erkennen.",
      "Obgleich die Daten lückenhaft waren, ein klares Muster ließ erkennen sich.",
    ],
    correct: 0,
    band: "C2",
    skill: "grammar",
  },
];

export const cefrBands: PlacementBand[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const MINIMUM_CORRECT_PER_LEVEL = 3;

export function evaluatePlacement(
  answers: PlacementAnswers,
  bank: readonly PlacementQuestion[] = placementQuestions,
  languageSlug = "german",
): PlacementResult {
  const scores = cefrBands.map((level) => {
    const questions = bank.filter((question) => question.band === level);
    return {
      level,
      correct: questions.filter(
        (question) => answers[question.id] === question.correct,
      ).length,
      total: questions.length,
    };
  });

  let level: PlacementBand = "A1";
  for (const score of scores) {
    if (score.correct < MINIMUM_CORRECT_PER_LEVEL) break;
    level = score.level;
  }

  return {
    level,
    correct: scores.reduce((total, score) => total + score.correct, 0),
    total: scores.reduce((total, score) => total + score.total, 0),
    scores,
    recommendedCourseId: `${languageSlug}-${level.toLowerCase()}`,
  };
}

