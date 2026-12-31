import type { GrammarTopic } from "./types.ts";

export const spanishGrammarTopics: GrammarTopic[] = [
  {
    id: "es-a1-ser-vs-estar",
    languageCode: "es-ES",
    level: "A1",
    category: "verbs-tenses",
    title: "Ser vs. Estar",
    summary: "Spanish uses two different verbs for 'to be': ser for identity, origin, time, and inherent traits; estar for location, states, and ongoing actions.",
    pattern: "Ser = DOCTOR (Description, Occupation, Characteristic, Time, Origin, Relation) | Estar = PLACE (Position, Location, Action, Condition, Emotion)",
    rules: [
      "Always use 'estar' for physical location of people, objects, and buildings (even permanent ones like cities).",
      "Use 'ser' for where an event takes place (La fiesta es en mi casa).",
      "Some adjectives shift meaning: ser listo (be clever) vs. estar listo (be ready).",
    ],
    tables: [
      {
        title: "Present Tense Comparison",
        headers: ["Pronoun", "Ser", "Estar"],
        rows: [
          ["yo", "soy", "estoy"],
          ["tú", "eres", "estás"],
          ["él / ella / usted", "es", "está"],
          ["nosotros/as", "somos", "estamos"],
          ["ellos / ustedes", "son", "están"],
        ],
      },
    ],
    examples: [
      { sentence: "Madrid está en el centro de España.", translation: "Madrid is in the center of Spain.", note: "Geographic location uses estar." },
      { sentence: "Mi hermana es arquitecta y es muy creativa.", translation: "My sister is an architect and very creative." },
    ],
    commonMistakes: [
      { wrong: "El museo es cerca de la plaza.", right: "El museo está cerca de la plaza.", why: "Physical location always uses 'estar'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: La farmacia ___ enfrente del parque.",
        options: ["es", "está", "son", "están"],
        correct: 1,
        explanation: "Use 'está' for the physical location of a singular place.",
      },
    ],
  },
  {
    id: "es-a2-preterito-imperfecto",
    languageCode: "es-ES",
    level: "A2",
    category: "verbs-tenses",
    title: "Preterite vs. Imperfect",
    summary: "Choose Pretérito Indefinido for completed events and Imperfecto for background descriptions, habits, and ongoing past actions.",
    pattern: "Background / habit (Imperfecto) + interrupting event (Indefinido)",
    rules: [
      "Use Indefinido with specific finished time markers: ayer, anoche, el año pasado.",
      "Use Imperfecto for age, time, weather, and repeated habits (siempre, todos los veranos).",
      "Combine both in storytelling: Mientras llovía, llegó el tren.",
    ],
    examples: [
      { sentence: "Cuando era niño, vivía cerca del mar.", translation: "When I was a child, I used to live near the sea." },
      { sentence: "Ayer cenamos en un restaurante pequeño.", translation: "Yesterday we had dinner in a small restaurant." },
    ],
    commonMistakes: [
      { wrong: "Ayer llovió cuando salía y comía tarde.", right: "Ayer llovía cuando salí.", why: "Weather background uses Imperfecto ('llovía'); the single action ('salí') uses Indefinido." },
    ],
    quickChecks: [
      {
        prompt: "Complete: De niño, siempre ___ en bicicleta.",
        options: ["monté", "montaba", "monto", "montaré"],
        correct: 1,
        explanation: "Repeated past habits ('siempre', 'de niño') take the Imperfecto.",
      },
    ],
  },
  {
    id: "es-b1-por-vs-para",
    languageCode: "es-ES",
    level: "B1",
    category: "connectors-style",
    title: "Por vs. Para",
    summary: "Both often translate as 'for', but por expresses cause, exchange, duration, and route, while para expresses purpose, destination, recipient, and deadlines.",
    rules: [
      "Use 'para' before an infinitive to express purpose ('in order to'): Estudio para aprender.",
      "Use 'por' for cause/reason, prices/exchange, duration, and movement through a place.",
      "Use 'para' for deadlines (para el lunes) and recipients (un regalo para ti).",
    ],
    examples: [
      { sentence: "Gracias por tu ayuda; este libro es para ti.", translation: "Thanks for your help; this book is for you." },
      { sentence: "Necesito el informe para mañana por la tarde.", translation: "I need the report by tomorrow afternoon.", note: "'para' = deadline; 'por' = part of day." },
    ],
    commonMistakes: [
      { wrong: "Trabajo aquí para tres años.", right: "Trabajo aquí por tres años.", why: "Duration of time uses 'por' (or 'durante'), not 'para'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Pagué veinte euros ___ esta camisa.",
        options: ["para", "por", "hacia", "desde"],
        correct: 1,
        explanation: "Monetary exchange always uses 'por'.",
      },
    ],
  },
  {
    id: "es-b2-present-subjunctive",
    languageCode: "es-ES",
    level: "B2",
    category: "verbs-tenses",
    title: "Present Subjunctive Triggers (WEIRDO)",
    summary: "Spanish uses the subjunctive in dependent 'que' clauses after wishes, emotions, impersonal judgments, recommendations, doubt, and ojalá.",
    pattern: "Trigger Verb (Subject A) + que + Subjunctive (Subject B)",
    rules: [
      "Only use the subjunctive when there is a subject change; with the same subject use an infinitive (Quiero ir).",
      "Form regular present subjunctive by swapping vowel endings: -ar verbs take -e endings; -er/-ir verbs take -a endings.",
      "Negated belief triggers subjunctive: Creo que viene (Ind.) vs. No creo que venga (Subj.).",
    ],
    examples: [
      { sentence: "Espero que tengas un buen viaje.", translation: "I hope you have a good trip." },
      { sentence: "Es importante que practiquemos cada día.", translation: "It is important that we practice every day." },
    ],
    commonMistakes: [
      { wrong: "Espero que tienes tiempo mañana.", right: "Espero que tengas tiempo mañana.", why: "Wishes ('esperar que') require the subjunctive." },
    ],
    quickChecks: [
      {
        prompt: "Complete: No creo que ellos ___ la respuesta.",
        options: ["saben", "sepan", "sabían", "sabrán"],
        correct: 1,
        explanation: "'No creer que' expresses doubt and triggers the subjunctive ('sepan').",
      },
    ],
  },
  {
    id: "es-c1-conditional-si-clauses",
    languageCode: "es-ES",
    level: "C1",
    category: "connectors-style",
    title: "Hypothetical 'Si' Clauses",
    summary: "Spanish pairs Imperfect or Pluperfect Subjunctive in the 'si' clause with Conditional in the result clause for counterfactuals.",
    pattern: "Si + Imperfect Subjunctive (-ra/-se), + Conditional | Si + Pluperfect Subjunctive, + Conditional Perfect",
    rules: [
      "Never use the Present Subjunctive directly after 'si'.",
      "Contrary-to-present facts: Si tuviera tiempo, viajaría más.",
      "Contrary-to-past facts: Si hubiera salido antes, habría llegado a tiempo.",
    ],
    examples: [
      { sentence: "Si viviera en Sevilla, caminaría por el río cada tarde.", translation: "If I lived in Seville, I would walk along the river every evening." },
      { sentence: "Si hubiéramos reservado antes, habríamos pagado menos.", translation: "If we had booked earlier, we would have paid less." },
    ],
    commonMistakes: [
      { wrong: "Si tendría dinero, compraría esa casa.", right: "Si tuviera dinero, compraría esa casa.", why: "The conditional never follows 'si' in standard Spanish; use Imperfect Subjunctive." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Si ___ más cerca, nos veríamos a menudo.",
        options: ["vives", "vivirías", "vivieras", "vivas"],
        correct: 2,
        explanation: "Hypothetical present conditions require Imperfect Subjunctive ('vivieras') after 'si'.",
      },
    ],
  },
  {
    id: "es-c2-se-constructions",
    languageCode: "es-ES",
    level: "C2",
    category: "pronouns-cases",
    title: "Impersonal, Passive & Accidental 'Se'",
    summary: "Master the subtle distinctions between pasiva refleja, impersonal 'se', and accidental 'se' with indirect object pronouns.",
    pattern: "Se + 3rd-person verb (agrees with plural noun in passive) | Se + Indirect Object + Verb + Subject (accidental)",
    rules: [
      "Passive 'se' agrees in number with the noun: Se venden libros / Se busca profesor.",
      "Impersonal 'se' with 'a + person' stays strictly singular: Se respeta a los mayores.",
      "Accidental 'se' shifts responsibility away from the speaker: Se me olvidaron las llaves.",
    ],
    examples: [
      { sentence: "Se publicaron los resultados ayer por la mañana.", translation: "The results were published yesterday morning." },
      { sentence: "Se me rompió la taza sin querer.", translation: "I accidentally broke the mug." },
    ],
    commonMistakes: [
      { wrong: "Se me olvidó las llaves.", right: "Se me olvidaron las llaves.", why: "'las llaves' is the grammatical plural subject, so the verb must be plural ('olvidaron')." },
    ],
    quickChecks: [
      {
        prompt: "Choose the correct accidental 'se' sentence for 'I dropped my glasses (las gafas)':",
        options: [
          "Se me cayó las gafas.",
          "Se me cayeron las gafas.",
          "Me caí las gafas.",
          "Se cayeron me las gafas.",
        ],
        correct: 1,
        explanation: "The verb agrees with plural 'las gafas' → 'Se me cayeron las gafas.'",
      },
    ],
  },
];
