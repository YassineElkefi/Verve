import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface SpanishVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  pp: string;
  presente: [string, string, string, string, string, string];
  indefinido: [string, string, string, string, string, string];
  imperfecto: [string, string, string, string, string, string];
  futuro: [string, string, string, string, string, string];
  condicional: [string, string, string, string, string, string];
  subjPres: [string, string, string, string, string, string];
  subjImp: [string, string, string, string, string, string];
  example: { sentence: string; translation: string };
}

const ES_P = ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"] as const;
const IR_A = ["voy a", "vas a", "va a", "vamos a", "vais a", "van a"] as const;
const HABIA = ["había", "habías", "había", "habíamos", "habíais", "habían"] as const;
const HABRE = ["habré", "habrás", "habrá", "habremos", "habréis", "habrán"] as const;
const HABRIA = ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"] as const;
const HUBIERA = ["hubiera", "hubieras", "hubiera", "hubiéramos", "hubierais", "hubieran"] as const;

function buildSpanishVerb(s: SpanishVerbSpec): VerbEntry {
  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "es-ES",
    regular: s.regular,
    example: s.example,
    conjugations: {
      presente: rows(ES_P.map((p, i) => [p, s.presente[i]])),
      futuro_proximo: rows(ES_P.map((p, i) => [p, `${IR_A[i]} ${s.infinitive}`])),
      indefinido: rows(ES_P.map((p, i) => [p, s.indefinido[i]])),
      imperfecto: rows(ES_P.map((p, i) => [p, s.imperfecto[i]])),
      futuro_simple: rows(ES_P.map((p, i) => [p, s.futuro[i]])),
      condicional: rows(ES_P.map((p, i) => [p, s.condicional[i]])),
      subjuntivo_presente: rows(ES_P.map((p, i) => [p, s.subjPres[i]])),
      pluscuamperfecto: rows(ES_P.map((p, i) => [p, `${HABIA[i]} ${s.pp}`])),
      subjuntivo_imperfecto: rows(ES_P.map((p, i) => [p, s.subjImp[i]])),
      futuro_perfecto: rows(ES_P.map((p, i) => [p, `${HABRE[i]} ${s.pp}`])),
      condicional_compuesto: rows(ES_P.map((p, i) => [p, `${HABRIA[i]} ${s.pp}`])),
      subjuntivo_pluscuam: rows(ES_P.map((p, i) => [p, `${HUBIERA[i]} ${s.pp}`])),
      pasiva_formal: rows([
        ["él/ella (pres.)", `es ${s.pp}`],
        ["ellos (pres.)", `son ${s.pp}s`],
        ["él/ella (pas.)", `fue ${s.pp}`],
        ["ellos (pas.)", `fueron ${s.pp}s`],
      ]),
    },
  };
}

export const spanishVerbBank: LanguageVerbBank = {
  languageCode: "es-ES",
  tensesByLevel: {
    A1: [
      { id: "presente", label: "Present", nativeLabel: "Presente de indicativo", usage: "Habits, current facts, and general truths.", level: "A1" },
      { id: "futuro_proximo", label: "Near Future", nativeLabel: "Futuro próximo (ir a)", usage: "Immediate plans and intentions (voy a + infinitive).", level: "A1" },
    ],
    A2: [
      { id: "indefinido", label: "Preterite", nativeLabel: "Pretérito indefinido", usage: "Completed past events at a specific point in time.", level: "A2" },
      { id: "imperfecto", label: "Imperfect", nativeLabel: "Pretérito imperfecto", usage: "Ongoing past background, habits, and descriptions.", level: "A2" },
    ],
    B1: [
      { id: "futuro_simple", label: "Simple Future", nativeLabel: "Futuro simple", usage: "Predictions, promises, and future plans.", level: "B1" },
      { id: "condicional", label: "Conditional", nativeLabel: "Condicional simple", usage: "Polite requests, advice, and hypothetical outcomes.", level: "B1" },
      { id: "subjuntivo_presente", label: "Present Subjunctive", nativeLabel: "Presente de subjuntivo", usage: "Wishes, doubts, recommendations, and emotions (espero que...).", level: "B1" },
    ],
    B2: [
      { id: "pluscuamperfecto", label: "Past Perfect", nativeLabel: "Pretérito pluscuamperfecto", usage: "Events prior to another past action (había + participio).", level: "B2" },
      { id: "subjuntivo_imperfecto", label: "Imperfect Subjunctive", nativeLabel: "Imperfecto de subjuntivo", usage: "Unreal hypotheses (si tuviera...) and polite formal requests.", level: "B2" },
    ],
    C1: [
      { id: "futuro_perfecto", label: "Future Perfect", nativeLabel: "Futuro perfecto", usage: "Actions completed before a future deadline or conjectures about the past.", level: "C1" },
      { id: "condicional_compuesto", label: "Past Conditional", nativeLabel: "Condicional compuesto", usage: "What would have happened under different circumstances.", level: "C1" },
    ],
    C2: [
      { id: "subjuntivo_pluscuam", label: "Pluperfect Subjunctive", nativeLabel: "Pluscuamperfecto de subjuntivo", usage: "Counterfactual past conditions (si hubiéramos sabido...).", level: "C2" },
      { id: "pasiva_formal", label: "Formal Passive", nativeLabel: "Voz pasiva con ser", usage: "Institutional, legal, and journalistic passive statements.", level: "C2" },
    ],
  },
  verbs: [
    buildSpanishVerb({
      id: "es-ser", infinitive: "ser", meaning: "to be (essence)", regular: false, pp: "sido",
      presente: ["soy", "eres", "es", "somos", "sois", "son"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["era", "eras", "era", "éramos", "erais", "eran"],
      futuro: ["seré", "serás", "será", "seremos", "seréis", "serán"],
      condicional: ["sería", "serías", "sería", "seríamos", "seríais", "serían"],
      subjPres: ["sea", "seas", "sea", "seamos", "seáis", "sean"],
      subjImp: ["fuera", "fueras", "fuera", "fuéramos", "fuerais", "fueran"],
      example: { sentence: "Si fuera necesario, seríamos los primeros en ayudar.", translation: "If it were necessary, we would be the first to help." },
    }),
    buildSpanishVerb({
      id: "es-estar", infinitive: "estar", meaning: "to be (state/location)", regular: false, pp: "estado",
      presente: ["estoy", "estás", "está", "estamos", "estáis", "están"],
      indefinido: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"],
      imperfecto: ["estaba", "estabas", "estaba", "estábamos", "estabais", "estaban"],
      futuro: ["estaré", "estarás", "estará", "estaremos", "estaréis", "estarán"],
      condicional: ["estaría", "estarías", "estaría", "estaríamos", "estaríais", "estarían"],
      subjPres: ["esté", "estés", "esté", "estemos", "estéis", "estén"],
      subjImp: ["estuviera", "estuvieras", "estuviera", "estuviéramos", "estuvierais", "estuvieran"],
      example: { sentence: "Espero que estés bien y que todo esté listo.", translation: "I hope you are well and that everything is ready." },
    }),
    buildSpanishVerb({
      id: "es-tener", infinitive: "tener", meaning: "to have", regular: false, pp: "tenido",
      presente: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
      indefinido: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
      imperfecto: ["tenía", "tenías", "tenía", "teníamos", "teníais", "tenían"],
      futuro: ["tendré", "tendrás", "tendrá", "tendremos", "tendréis", "tendrán"],
      condicional: ["tendría", "tendrías", "tendría", "tendríamos", "tendríais", "tendrían"],
      subjPres: ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"],
      subjImp: ["tuviera", "tuvieras", "tuviera", "tuviéramos", "tuvierais", "tuvieran"],
      example: { sentence: "Si tuviéramos más datos, tendríamos mayor certeza.", translation: "If we had more data, we would have greater certainty." },
    }),
    buildSpanishVerb({
      id: "es-ir", infinitive: "ir", meaning: "to go", regular: false, pp: "ido",
      presente: ["voy", "vas", "va", "vamos", "vais", "van"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
      futuro: ["iré", "irás", "irá", "iremos", "iréis", "irán"],
      condicional: ["iría", "irías", "iría", "iríamos", "iríais", "irían"],
      subjPres: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
      subjImp: ["fuera", "fueras", "fuera", "fuéramos", "fuerais", "fueran"],
      example: { sentence: "Antes iba cada verano; mañana iré en tren.", translation: "Before I used to go every summer; tomorrow I will go by train." },
    }),
    buildSpanishVerb({
      id: "es-hacer", infinitive: "hacer", meaning: "to do / make", regular: false, pp: "hecho",
      presente: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
      indefinido: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"],
      imperfecto: ["hacía", "hacías", "hacía", "hacíamos", "hacíais", "hacían"],
      futuro: ["haré", "harás", "hará", "haremos", "haréis", "harán"],
      condicional: ["haría", "harías", "haría", "haríamos", "haríais", "harían"],
      subjPres: ["haga", "hagas", "haga", "hagamos", "hagáis", "hagan"],
      subjImp: ["hiciera", "hicieras", "hiciera", "hiciéramos", "hicierais", "hicieran"],
      example: { sentence: "Si lo hubiéramos hecho antes, habríamos ahorrado tiempo.", translation: "Had we done it earlier, we would have saved time." },
    }),
    buildSpanishVerb({
      id: "es-poder", infinitive: "poder", meaning: "to be able to", regular: false, pp: "podido",
      presente: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
      indefinido: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"],
      imperfecto: ["podía", "podías", "podía", "podíamos", "podíais", "podían"],
      futuro: ["podré", "podrás", "podrá", "podremos", "podréis", "podrán"],
      condicional: ["podría", "podrías", "podría", "podríamos", "podríais", "podrían"],
      subjPres: ["pueda", "puedas", "pueda", "podamos", "podáis", "puedan"],
      subjImp: ["pudiera", "pudieras", "pudiera", "pudiéramos", "pudierais", "pudieran"],
      example: { sentence: "¿Podrías confirmar si podrás asistir?", translation: "Could you confirm whether you will be able to attend?" },
    }),
    buildSpanishVerb({
      id: "es-hablar", infinitive: "hablar", meaning: "to speak", regular: true, pp: "hablado",
      presente: ["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"],
      indefinido: ["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"],
      imperfecto: ["hablaba", "hablabas", "hablaba", "hablábamos", "hablabais", "hablaban"],
      futuro: ["hablaré", "hablarás", "hablará", "hablaremos", "hablaréis", "hablarán"],
      condicional: ["hablaría", "hablarías", "hablaría", "hablaríamos", "hablaríais", "hablarían"],
      subjPres: ["hable", "hables", "hable", "hablemos", "habléis", "hablen"],
      subjImp: ["hablara", "hablaras", "hablara", "habláramos", "hablarais", "hablaran"],
      example: { sentence: "Para mañana habremos hablado con todo el equipo.", translation: "By tomorrow we will have spoken with the whole team." },
    }),
    buildSpanishVerb({
      id: "es-escribir", infinitive: "escribir", meaning: "to write", regular: false, pp: "escrito",
      presente: ["escribo", "escribes", "escribe", "escribimos", "escribís", "escriben"],
      indefinido: ["escribí", "escribiste", "escribió", "escribimos", "escribisteis", "escribieron"],
      imperfecto: ["escribía", "escribías", "escribía", "escribíamos", "escribíais", "escribían"],
      futuro: ["escribiré", "escribirás", "escribirá", "escribiremos", "escribiréis", "escribirán"],
      condicional: ["escribiría", "escribirías", "escribiría", "escribiríamos", "escribiríais", "escribirían"],
      subjPres: ["escriba", "escribas", "escriba", "escribamos", "escribáis", "escriban"],
      subjImp: ["escribiera", "escribieras", "escribiera", "escribiéramos", "escribierais", "escribieran"],
      example: { sentence: "La carta fue escrita antes de la cumbre.", translation: "The letter was written before the summit." },
    }),
    buildSpanishVerb({
      id: "es-querer", infinitive: "querer", meaning: "to want / love", regular: false, pp: "querido",
      presente: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
      indefinido: ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"],
      imperfecto: ["quería", "querías", "quería", "queríamos", "queríais", "querían"],
      futuro: ["querré", "querrás", "querrá", "querremos", "querréis", "querrán"],
      condicional: ["querría", "querrías", "querría", "querríamos", "querríais", "querrían"],
      subjPres: ["quiera", "quieras", "quiera", "queramos", "queráis", "quieran"],
      subjImp: ["quisiera", "quisieras", "quisiera", "quisiéramos", "quisierais", "quisieran"],
      example: { sentence: "Quisiera reservar una mesa para dos.", translation: "I would like to reserve a table for two." },
    }),
    buildSpanishVerb({
      id: "es-saber", infinitive: "saber", meaning: "to know (facts)", regular: false, pp: "sabido",
      presente: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"],
      indefinido: ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"],
      imperfecto: ["sabía", "sabías", "sabía", "sabíamos", "sabíais", "sabían"],
      futuro: ["sabré", "sabrás", "sabrá", "sabremos", "sabréis", "sabrán"],
      condicional: ["sabría", "sabrías", "sabría", "sabríamos", "sabríais", "sabrían"],
      subjPres: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"],
      subjImp: ["supiera", "supieras", "supiera", "supiéramos", "supierais", "supieran"],
      example: { sentence: "No creo que sepan la hora exacta.", translation: "I don't think they know the exact time." },
    }),
    buildSpanishVerb({
      id: "es-venir", infinitive: "venir", meaning: "to come", regular: false, pp: "venido",
      presente: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
      indefinido: ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"],
      imperfecto: ["venía", "venías", "venía", "veníamos", "veníais", "venían"],
      futuro: ["vendré", "vendrás", "vendrá", "vendremos", "vendréis", "vendrán"],
      condicional: ["vendría", "vendrías", "vendría", "vendríamos", "vendríais", "vendrían"],
      subjPres: ["venga", "vengas", "venga", "vengamos", "vengáis", "vengan"],
      subjImp: ["viniera", "vinieras", "viniera", "viniéramos", "vinierais", "vinieran"],
      example: { sentence: "Espero que vengas a la cena.", translation: "I hope you come to dinner." },
    }),
    buildSpanishVerb({
      id: "es-decir", infinitive: "decir", meaning: "to say / tell", regular: false, pp: "dicho",
      presente: ["digo", "dices", "dice", "decimos", "decís", "dicen"],
      indefinido: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"],
      imperfecto: ["decía", "decías", "decía", "decíamos", "decíais", "decían"],
      futuro: ["diré", "dirás", "dirá", "diremos", "diréis", "dirán"],
      condicional: ["diría", "dirías", "diría", "diríamos", "diríais", "dirían"],
      subjPres: ["diga", "digas", "diga", "digamos", "digáis", "digan"],
      subjImp: ["dijera", "dijeras", "dijera", "dijéramos", "dijerais", "dijeran"],
      example: { sentence: "¿Qué te dijo la profesora?", translation: "What did the teacher tell you?" },
    }),
    buildSpanishVerb({
      id: "es-ver", infinitive: "ver", meaning: "to see / watch", regular: false, pp: "visto",
      presente: ["veo", "ves", "ve", "vemos", "veis", "ven"],
      indefinido: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
      imperfecto: ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
      futuro: ["veré", "verás", "verá", "veremos", "veréis", "verán"],
      condicional: ["vería", "verías", "vería", "veríamos", "veríais", "verían"],
      subjPres: ["vea", "veas", "vea", "veamos", "veáis", "vean"],
      subjImp: ["viera", "vieras", "viera", "viéramos", "vierais", "vieran"],
      example: { sentence: "Ayer vimos una película estupenda.", translation: "Yesterday we watched a great movie." },
    }),
    buildSpanishVerb({
      id: "es-comer", infinitive: "comer", meaning: "to eat", regular: true, pp: "comido",
      presente: ["como", "comes", "come", "comemos", "coméis", "comen"],
      indefinido: ["comí", "comiste", "comió", "comimos", "comisteis", "comieron"],
      imperfecto: ["comía", "comías", "comía", "comíamos", "comíais", "comían"],
      futuro: ["comeré", "comerás", "comerá", "comeremos", "comeréis", "comerán"],
      condicional: ["comería", "comerías", "comería", "comeríamos", "comeríais", "comerían"],
      subjPres: ["coma", "comas", "coma", "comamos", "comáis", "coman"],
      subjImp: ["comiera", "comieras", "comiera", "comiéramos", "comierais", "comieran"],
      example: { sentence: "Comemos juntos los domingos.", translation: "We eat together on Sundays." },
    }),
    buildSpanishVerb({
      id: "es-vivir", infinitive: "vivir", meaning: "to live", regular: true, pp: "vivido",
      presente: ["vivo", "vives", "vive", "vivimos", "vivís", "viven"],
      indefinido: ["viví", "viviste", "vivió", "vivimos", "vivisteis", "vivieron"],
      imperfecto: ["vivía", "vivías", "vivía", "vivíamos", "vivíais", "vivían"],
      futuro: ["viviré", "vivirás", "vivirá", "viviremos", "viviréis", "vivirán"],
      condicional: ["viviría", "vivirías", "viviría", "viviríamos", "viviríais", "vivirían"],
      subjPres: ["viva", "vivas", "viva", "vivamos", "viváis", "vivan"],
      subjImp: ["viviera", "vivieras", "viviera", "viviéramos", "vivierais", "vivieran"],
      example: { sentence: "Si viviera cerca del mar, nadaría cada día.", translation: "If I lived near the sea, I would swim every day." },
    }),
    buildSpanishVerb({
      id: "es-dar", infinitive: "dar", meaning: "to give", regular: false, pp: "dado",
      presente: ["doy", "das", "da", "damos", "dais", "dan"],
      indefinido: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
      imperfecto: ["daba", "dabas", "daba", "dábamos", "dabais", "daban"],
      futuro: ["daré", "darás", "dará", "daremos", "daréis", "darán"],
      condicional: ["daría", "darías", "daría", "daríamos", "daríais", "darían"],
      subjPres: ["dé", "des", "dé", "demos", "deis", "den"],
      subjImp: ["diera", "dieras", "diera", "diéramos", "dierais", "dieran"],
      example: { sentence: "Nos dieron recomendaciones muy útiles.", translation: "They gave us very useful recommendations." },
    }),
  ],
};
