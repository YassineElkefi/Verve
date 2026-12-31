import type { GrammarTopic } from "./types.ts";

export const germanGrammarTopics: GrammarTopic[] = [
  {
    id: "de-a1-v2-word-order",
    languageCode: "de-DE",
    level: "A1",
    category: "word-order",
    title: "V2 Word Order & Verb Bracket",
    summary: "In German statements, the conjugated verb always stands in position 2, even when a time or place phrase starts the sentence.",
    pattern: "[Element 1] + [Conjugated Verb] + [Subject / Middle Field] + [Final Verb/Prefix]",
    rules: [
      "The conjugated verb occupies slot 2 in every main statement clause.",
      "If you front a time or place expression (e.g., Heute, Morgens), the subject moves immediately after the verb.",
      "Separable prefixes (auf-, an-, ein-) and infinitives after modal verbs move to the very end of the clause.",
    ],
    tables: [
      {
        title: "Main Clause Positions",
        headers: ["Position 1", "Position 2 (Verb)", "Middle", "End"],
        rows: [
          ["Ich", "trinke", "morgens Kaffee", "—"],
          ["Morgens", "trinke", "ich Kaffee", "—"],
          ["Ich", "stehe", "um sieben Uhr", "auf."],
          ["Wir", "möchten", "einen Tisch", "reservieren."],
        ],
      },
    ],
    examples: [
      { sentence: "Heute gehe ich ins Kino.", translation: "Today I am going to the cinema.", note: "Time phrase in slot 1 → verb stays in slot 2." },
      { sentence: "Der Zug fährt um acht Uhr ab.", translation: "The train departs at eight o'clock.", note: "Separable prefix 'ab' closes the bracket." },
    ],
    commonMistakes: [
      { wrong: "Heute ich gehe ins Kino.", right: "Heute gehe ich ins Kino.", why: "Placing both 'Heute' and 'ich' before the verb pushes it into position 3." },
    ],
    quickChecks: [
      {
        prompt: "Choose the correct German word order:",
        options: ["Morgens ich trinke Tee.", "Morgens trinke ich Tee.", "Trinke morgens ich Tee.", "Ich morgens trinke Tee."],
        correct: 1,
        explanation: "After a fronted time phrase ('Morgens'), the conjugated verb 'trinke' stays in position 2.",
      },
      {
        prompt: "Complete with 'abfahren': Der Bus ___ um neun Uhr ___.",
        options: ["abfährt / —", "fährt / ab", "ab / fährt", "fährt ab / —"],
        correct: 1,
        explanation: "Separable prefixes go to the end of the main clause: 'fährt ... ab'.",
      },
    ],
  },
  {
    id: "de-a2-cases-articles",
    languageCode: "de-DE",
    level: "A2",
    category: "pronouns-cases",
    title: "Nominative, Accusative & Dative Cases",
    summary: "German articles change to show whether a noun is the subject (Nominative), direct object (Accusative), or indirect object / dative preposition object (Dative).",
    pattern: "Subject (Nom) → Direct Object (Akk) → Indirect Object / mit, zu, bei, von (Dat)",
    rules: [
      "Only masculine singular articles change between Nominative (der/ein) and Accusative (den/einen).",
      "Dative changes all genders: dem (m/n), der (f), den + -n on the noun (plural).",
      "Prepositions aus, außer, bei, mit, nach, seit, von, zu always govern the Dative.",
    ],
    tables: [
      {
        title: "Definite Articles by Case",
        headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
        rows: [
          ["Nominative", "der", "die", "das", "die"],
          ["Accusative", "den", "die", "das", "die"],
          ["Dative", "dem", "der", "dem", "den (+n)"],
        ],
      },
    ],
    examples: [
      { sentence: "Ich kaufe den Mantel.", translation: "I am buying the coat.", note: "Masculine direct object → Accusative 'den'." },
      { sentence: "Ich fahre mit dem Zug zur Arbeit.", translation: "I travel to work by train.", note: "'mit' and 'zu' both require Dative." },
    ],
    commonMistakes: [
      { wrong: "Ich fahre mit der Zug.", right: "Ich fahre mit dem Zug.", why: "'der Zug' is masculine, and 'mit' always triggers Dative ('dem')." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Ich helfe ___ Freund (der Freund).",
        options: ["der", "den", "dem", "das"],
        correct: 2,
        explanation: "'helfen' is a dative verb; masculine dative definite article is 'dem'.",
      },
    ],
  },
  {
    id: "de-b1-subordinate-clauses",
    languageCode: "de-DE",
    level: "B1",
    category: "word-order",
    title: "Subordinate Clauses (weil, dass, obwohl, wenn)",
    summary: "Subordinating conjunctions send the conjugated verb to the very end of the dependent clause.",
    pattern: "Main clause, + [weil / dass / obwohl] + [Subject ...] + [Conjugated Verb]",
    rules: [
      "Always place a comma before a subordinating conjunction.",
      "The conjugated verb moves to the final position; separable verbs reunite (weil ich früh aufstehe).",
      "When the subordinate clause comes first, the main clause immediately begins with its conjugated verb (Verb–Verb across the comma).",
    ],
    examples: [
      { sentence: "Ich bleibe zu Hause, weil es stark regnet.", translation: "I am staying home because it is raining heavily." },
      { sentence: "Obwohl ich müde bin, lerne ich noch eine Stunde.", translation: "Although I am tired, I am still studying for an hour.", note: "Verb–Verb: '...bin, lerne...'." },
    ],
    commonMistakes: [
      { wrong: "Ich lerne Deutsch, weil ich wohne in Berlin.", right: "Ich lerne Deutsch, weil ich in Berlin wohne.", why: "'weil' pushes the conjugated verb 'wohne' to the end." },
    ],
    quickChecks: [
      {
        prompt: "Choose the grammatical sentence:",
        options: [
          "Er sagt, dass er kommt morgen.",
          "Er sagt, dass er morgen kommt.",
          "Er sagt, dass kommt er morgen.",
          "Er sagt dass er morgen kommt.",
        ],
        correct: 1,
        explanation: "'dass' requires a preceding comma and sends 'kommt' to the end of the clause.",
      },
    ],
  },
  {
    id: "de-b2-passive-voice",
    languageCode: "de-DE",
    level: "B2",
    category: "verbs-tenses",
    title: "Process Passive (Vorgangspassiv)",
    summary: "Use werden + Partizip II to focus on an action or process rather than who performs it.",
    pattern: "werden (conjugated) + ... + Partizip II (+ von + Dative agent)",
    rules: [
      "Present passive: wird gebaut; Simple past passive: wurde gebaut; Perfect passive: ist gebaut worden.",
      "Use 'von' (+ Dative) for people/institutions and 'durch' (+ Accusative) for instruments or causes.",
      "In formal writing, 'man' constructions are often replaced by passive clauses.",
    ],
    examples: [
      { sentence: "Das Gebäude wurde 1995 renoviert.", translation: "The building was renovated in 1995." },
      { sentence: "Der Antrag wird derzeit geprüft.", translation: "The application is currently being reviewed." },
    ],
    commonMistakes: [
      { wrong: "Das Haus ist 2020 gebaut geworden.", right: "Das Haus ist 2020 gebaut worden.", why: "The passive perfect uses 'worden' (without 'ge-'), not 'geworden'." },
    ],
    quickChecks: [
      {
        prompt: "Which sentence is correct Perfect Passive?",
        options: [
          "Der Brief hat gestern geschickt worden.",
          "Der Brief ist gestern geschickt worden.",
          "Der Brief ist gestern geschickt geworden.",
          "Der Brief wurde gestern geschickt worden.",
        ],
        correct: 1,
        explanation: "Perfect passive uses 'sein' + Partizip II + 'worden'.",
      },
    ],
  },
  {
    id: "de-c1-nominalization",
    languageCode: "de-DE",
    level: "C1",
    category: "connectors-style",
    title: "Nominal Style & Prepositional Clauses",
    summary: "Academic and official German condenses subordinate clauses into noun phrases introduced by genitive or dative prepositions.",
    pattern: "wegen / trotz / aufgrund / während + Genitive Noun Phrase",
    rules: [
      "Replace 'weil' with 'aufgrund' or 'wegen' + Genitive; replace 'obwohl' with 'trotz' + Genitive.",
      "Verbs become capitalized nouns via -ung or infinitive nominalization (das Lesen, die Umsetzung).",
      "Nominal style increases information density in reports, journalism, and policy briefs.",
    ],
    examples: [
      { sentence: "Trotz des starken Regens fand das Konzert statt.", translation: "Despite the heavy rain, the concert took place." },
      { sentence: "Aufgrund der steigenden Kosten wurde das Projekt angepasst.", translation: "Due to rising costs, the project was adjusted." },
    ],
    commonMistakes: [
      { wrong: "Trotz der starke Regen gingen wir spazieren.", right: "Trotz des starken Regens gingen wir spazieren.", why: "'trotz' governs the Genitive case in formal written German." },
    ],
    quickChecks: [
      {
        prompt: "Complete formally: ___ des Zeitmangels verschoben wir die Sitzung.",
        options: ["Weil", "Obwohl", "Aufgrund", "Damit"],
        correct: 2,
        explanation: "'Aufgrund' is a genitive preposition introducing a noun phrase ('des Zeitmangels').",
      },
    ],
  },
  {
    id: "de-c2-konjunktiv1-reported",
    languageCode: "de-DE",
    level: "C2",
    category: "verbs-tenses",
    title: "Konjunktiv I in Indirect Speech",
    summary: "Journalistic and academic German uses Konjunktiv I to report claims neutrally without endorsing them.",
    pattern: "Verb stem + -e / -est / -e / -en / -et / -en (fallback to Konjunktiv II if identical to Indicative)",
    rules: [
      "Third-person singular is the most frequent form: er sei, sie habe, es gebe, man könne.",
      "Whenever Konjunktiv I matches Indicative (often wir/sie plural), switch to Konjunktiv II to keep indirect speech clear.",
      "Past indirect speech uses sei/habe + Partizip II (er habe gesagt, sie sei gefahren).",
    ],
    examples: [
      { sentence: "Die Sprecherin erklärte, die Maßnahme sei notwendig.", translation: "The spokesperson stated that the measure was necessary." },
      { sentence: "Laut Bericht hätten die Teilnehmenden zugestimmt.", translation: "According to the report, the participants had agreed.", note: "Konjunktiv II fallback ('hätten') because 'haben' matches Indicative." },
    ],
    commonMistakes: [
      { wrong: "Er betonte, er ist unschuldig.", right: "Er betonte, er sei unschuldig.", why: "Formal indirect speech requires Konjunktiv I ('sei') to mark reported distance." },
    ],
    quickChecks: [
      {
        prompt: "Choose the formal Konjunktiv I form of 'sein' for 'es':",
        options: ["ist", "war", "sei", "wäre"],
        correct: 2,
        explanation: "The 3rd-person singular Konjunktiv I of 'sein' is 'sei'.",
      },
    ],
  },
];
