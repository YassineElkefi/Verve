import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface GermanVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  aux: "haben" | "sein";
  pp: string;
  praesens: [string, string, string, string, string, string];
  imperativ: [string, string, string, string];
  praeteritum: [string, string, string, string, string, string];
  konj2: [string, string, string, string, string, string];
  konj1: [string, string, string, string, string, string];
  example: { sentence: string; translation: string };
}

const DE_P = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"] as const;
const DE_IMP = ["du", "ihr", "wir", "Sie"] as const;

function buildGermanVerb(s: GermanVerbSpec): VerbEntry {
  const auxPres = s.aux === "sein" ? ["bin", "bist", "ist", "sind", "seid", "sind"] : ["habe", "hast", "hat", "haben", "habt", "haben"];
  const auxPast = s.aux === "sein" ? ["war", "warst", "war", "waren", "wart", "waren"] : ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"];
  const auxKonj2 = s.aux === "sein" ? ["wäre", "wärest", "wäre", "wären", "wäret", "wären"] : ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"];
  const werden = ["werde", "wirst", "wird", "werden", "werdet", "werden"];

  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "de-DE",
    regular: s.regular,
    example: s.example,
    conjugations: {
      praesens: rows(DE_P.map((p, i) => [p, s.praesens[i]])),
      imperativ: rows(DE_IMP.map((p, i) => [p, s.imperativ[i]])),
      perfekt: rows(DE_P.map((p, i) => [p, `${auxPres[i]} ${s.pp}`])),
      praeteritum: rows(DE_P.map((p, i) => [p, s.praeteritum[i]])),
      futur1: rows(DE_P.map((p, i) => [p, `${werden[i]} ${s.infinitive}`])),
      konjunktiv2: rows(DE_P.map((p, i) => [p, s.konj2[i]])),
      plusquamperfekt: rows(DE_P.map((p, i) => [p, `${auxPast[i]} ${s.pp}`])),
      passiv_praesens: rows([
        ["ich", `werde ${s.pp}`],
        ["du", `wirst ${s.pp}`],
        ["er/sie/es", `wird ${s.pp}`],
        ["wir", `werden ${s.pp}`],
        ["ihr", `werdet ${s.pp}`],
        ["sie/Sie", `werden ${s.pp}`],
      ]),
      konjunktiv1: rows(DE_P.map((p, i) => [p, s.konj1[i]])),
      futur2: rows(DE_P.map((p, i) => [p, `${werden[i]} ${s.pp} ${s.aux}`])),
      konjunktiv2_past: rows(DE_P.map((p, i) => [p, `${auxKonj2[i]} ${s.pp}`])),
      passiv_perfekt: rows([
        ["ich", `bin ${s.pp} worden`],
        ["du", `bist ${s.pp} worden`],
        ["er/sie/es", `ist ${s.pp} worden`],
        ["wir", `sind ${s.pp} worden`],
        ["ihr", `seid ${s.pp} worden`],
        ["sie/Sie", `sind ${s.pp} worden`],
      ]),
    },
  };
}

export const germanVerbBank: LanguageVerbBank = {
  languageCode: "de-DE",
  tensesByLevel: {
    A1: [
      { id: "praesens", label: "Present", nativeLabel: "Präsens", usage: "Current facts, daily habits, and scheduled near-future actions.", level: "A1" },
      { id: "imperativ", label: "Imperative", nativeLabel: "Imperativ", usage: "Direct requests, instructions, and polite commands (du / ihr / Sie).", level: "A1" },
    ],
    A2: [
      { id: "perfekt", label: "Conversational Past", nativeLabel: "Perfekt", usage: "Primary spoken past tense in German using haben/sein + Partizip II.", level: "A2" },
      { id: "praeteritum", label: "Simple Past", nativeLabel: "Präteritum", usage: "Narrative past and standard spoken past for sein, haben, and modals.", level: "A2" },
    ],
    B1: [
      { id: "futur1", label: "Future I", nativeLabel: "Futur I", usage: "Plans, predictions, and assumptions using werden + infinitive.", level: "B1" },
      { id: "konjunktiv2", label: "Subjunctive II", nativeLabel: "Konjunktiv II", usage: "Polite requests, wishes, and hypothetical situations.", level: "B1" },
    ],
    B2: [
      { id: "plusquamperfekt", label: "Past Perfect", nativeLabel: "Plusquamperfekt", usage: "Actions completed before another past event (hatte/war + Partizip II).", level: "B2" },
      { id: "passiv_praesens", label: "Present Passive", nativeLabel: "Vorgangspassiv Präsens", usage: "Process-focused statements common in reports and journalism.", level: "B2" },
    ],
    C1: [
      { id: "konjunktiv1", label: "Subjunctive I", nativeLabel: "Konjunktiv I", usage: "Neutral reported speech in German press and academic prose.", level: "C1" },
      { id: "futur2", label: "Future Perfect", nativeLabel: "Futur II", usage: "Actions assumed completed by a future point or probable past events.", level: "C1" },
    ],
    C2: [
      { id: "konjunktiv2_past", label: "Past Subjunctive II", nativeLabel: "Konjunktiv II Vergangenheit", usage: "Counterfactual past regrets and nuanced analytical hypotheses.", level: "C2" },
      { id: "passiv_perfekt", label: "Perfect Passive", nativeLabel: "Vorgangspassiv Perfekt", usage: "Formal completed passive actions (sein + Partizip II + worden).", level: "C2" },
    ],
  },
  verbs: [
    buildGermanVerb({
      id: "de-sein", infinitive: "sein", meaning: "to be", regular: false, aux: "sein", pp: "gewesen",
      praesens: ["bin", "bist", "ist", "sind", "seid", "sind"],
      imperativ: ["sei!", "seid!", "seien wir!", "seien Sie!"],
      praeteritum: ["war", "warst", "war", "waren", "wart", "waren"],
      konj2: ["wäre", "wärest", "wäre", "wären", "wäret", "wären"],
      konj1: ["sei", "seiest", "sei", "seien", "seiet", "seien"],
      example: { sentence: "Wir sind heute in Berlin und waren gestern in Hamburg.", translation: "We are in Berlin today and were in Hamburg yesterday." },
    }),
    buildGermanVerb({
      id: "de-haben", infinitive: "haben", meaning: "to have", regular: false, aux: "haben", pp: "gehabt",
      praesens: ["habe", "hast", "hat", "haben", "habt", "haben"],
      imperativ: ["hab!", "habt!", "haben wir!", "haben Sie!"],
      praeteritum: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"],
      konj2: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"],
      konj1: ["habe", "habest", "habe", "haben", "habet", "haben"],
      example: { sentence: "Ich hätte gern noch einen Moment Zeit.", translation: "I would like one more moment of time." },
    }),
    buildGermanVerb({
      id: "de-gehen", infinitive: "gehen", meaning: "to go", regular: false, aux: "sein", pp: "gegangen",
      praesens: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"],
      imperativ: ["geh!", "geht!", "gehen wir!", "gehen Sie!"],
      praeteritum: ["ging", "gingst", "ging", "gingen", "gingt", "gingen"],
      konj2: ["ginge", "gingest", "ginge", "gingen", "ginget", "gingen"],
      konj1: ["gehe", "gehest", "gehe", "gehen", "gehet", "gehen"],
      example: { sentence: "Er ist heute früh ins Büro gegangen.", translation: "He went to the office early today." },
    }),
    buildGermanVerb({
      id: "de-sprechen", infinitive: "sprechen", meaning: "to speak", regular: false, aux: "haben", pp: "gesprochen",
      praesens: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"],
      imperativ: ["sprich!", "sprecht!", "sprechen wir!", "sprechen Sie!"],
      praeteritum: ["sprach", "sprachst", "sprach", "sprachen", "spracht", "sprachen"],
      konj2: ["spräche", "sprächest", "spräche", "sprächen", "sprächet", "sprächen"],
      konj1: ["spreche", "sprechest", "spreche", "sprechen", "sprechet", "sprechen"],
      example: { sentence: "Sie spricht Deutsch und hat gestern mit dem Team gesprochen.", translation: "She speaks German and spoke with the team yesterday." },
    }),
    buildGermanVerb({
      id: "de-machen", infinitive: "machen", meaning: "to do / make", regular: true, aux: "haben", pp: "gemacht",
      praesens: ["mache", "machst", "macht", "machen", "macht", "machen"],
      imperativ: ["mach!", "macht!", "machen wir!", "machen Sie!"],
      praeteritum: ["machte", "machtest", "machte", "machten", "machtet", "machten"],
      konj2: ["würde machen", "würdest machen", "würde machen", "würden machen", "würdet machen", "würden machen"],
      konj1: ["mache", "machest", "mache", "machen", "machet", "machen"],
      example: { sentence: "Das Projekt wird rechtzeitig fertig gemacht.", translation: "The project is being finished on time." },
    }),
    buildGermanVerb({
      id: "de-schreiben", infinitive: "schreiben", meaning: "to write", regular: false, aux: "haben", pp: "geschrieben",
      praesens: ["schreibe", "schreibst", "schreibt", "schreiben", "schreibt", "schreiben"],
      imperativ: ["schreib!", "schreibt!", "schreiben wir!", "schreiben Sie!"],
      praeteritum: ["schrieb", "schriebst", "schrieb", "schrieben", "schriebt", "schrieben"],
      konj2: ["schriebe", "schriebest", "schriebe", "schrieben", "schriebet", "schrieben"],
      konj1: ["schreibe", "schreibest", "schreibe", "schreiben", "schreibet", "schreiben"],
      example: { sentence: "Der Bericht ist gestern geschrieben worden.", translation: "The report was written yesterday." },
    }),
    buildGermanVerb({
      id: "de-koennen", infinitive: "können", meaning: "to be able to / can", regular: false, aux: "haben", pp: "gekonnt",
      praesens: ["kann", "kannst", "kann", "können", "könnt", "können"],
      imperativ: ["kann!", "könnt!", "können wir!", "können Sie!"],
      praeteritum: ["konnte", "konntest", "konnte", "konnten", "konntet", "konnten"],
      konj2: ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"],
      konj1: ["könne", "könnest", "könne", "können", "könnet", "können"],
      example: { sentence: "Könnten Sie mir bitte kurz helfen?", translation: "Could you please help me briefly?" },
    }),
    buildGermanVerb({
      id: "de-entscheiden", infinitive: "entscheiden", meaning: "to decide", regular: false, aux: "haben", pp: "entschieden",
      praesens: ["entscheide", "entscheidest", "entscheidet", "entscheiden", "entscheidet", "entscheiden"],
      imperativ: ["entscheide!", "entscheidet!", "entscheiden wir!", "entscheiden Sie!"],
      praeteritum: ["entschied", "entschiedst", "entschied", "entschieden", "entschiedt", "entschieden"],
      konj2: ["entschiede", "entschiedest", "entschiede", "entschieden", "entschiedet", "entschieden"],
      konj1: ["entscheide", "entscheidest", "entscheide", "entscheiden", "entscheidet", "entscheiden"],
      example: { sentence: "Hätten wir früher entschieden, wäre alles einfacher gewesen.", translation: "Had we decided earlier, everything would have been simpler." },
    }),
    buildGermanVerb({
      id: "de-kommen", infinitive: "kommen", meaning: "to come", regular: false, aux: "sein", pp: "gekommen",
      praesens: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"],
      imperativ: ["komm!", "kommt!", "kommen wir!", "kommen Sie!"],
      praeteritum: ["kam", "kamst", "kam", "kamen", "kamt", "kamen"],
      konj2: ["käme", "kämest", "käme", "kämen", "kämet", "kämen"],
      konj1: ["komme", "kommest", "komme", "kommen", "kommet", "kommen"],
      example: { sentence: "Wann kommst du morgen in Berlin an?", translation: "When do you arrive in Berlin tomorrow?" },
    }),
    buildGermanVerb({
      id: "de-sehen", infinitive: "sehen", meaning: "to see", regular: false, aux: "haben", pp: "gesehen",
      praesens: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"],
      imperativ: ["sieh!", "seht!", "sehen wir!", "sehen Sie!"],
      praeteritum: ["sah", "sahst", "sah", "sahen", "saht", "sahen"],
      konj2: ["sähe", "sähest", "sähe", "sähen", "sähet", "sähen"],
      konj1: ["sehe", "sehest", "sehe", "sehen", "sehet", "sehen"],
      example: { sentence: "Ich habe den Film gestern gesehen.", translation: "I saw the film yesterday." },
    }),
    buildGermanVerb({
      id: "de-geben", infinitive: "geben", meaning: "to give", regular: false, aux: "haben", pp: "gegeben",
      praesens: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"],
      imperativ: ["gib!", "gebt!", "geben wir!", "geben Sie!"],
      praeteritum: ["gab", "gabst", "gab", "gaben", "gabt", "gaben"],
      konj2: ["gäbe", "gäbest", "gäbe", "gäben", "gäbet", "gäben"],
      konj1: ["gebe", "gebest", "gebe", "geben", "gebet", "geben"],
      example: { sentence: "Es gibt heute frischen Kuchen.", translation: "There is fresh cake today." },
    }),
    buildGermanVerb({
      id: "de-nehmen", infinitive: "nehmen", meaning: "to take", regular: false, aux: "haben", pp: "genommen",
      praesens: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"],
      imperativ: ["nimm!", "nehmt!", "nehmen wir!", "nehmen Sie!"],
      praeteritum: ["nahm", "nahmst", "nahm", "nahmen", "nahmt", "nahmen"],
      konj2: ["nähme", "nähmest", "nähme", "nähmen", "nähmet", "nähmen"],
      konj1: ["nehme", "nehmest", "nehme", "nehmen", "nehmet", "nehmen"],
      example: { sentence: "Ich nehme den Zug um neun Uhr.", translation: "I am taking the nine o'clock train." },
    }),
    buildGermanVerb({
      id: "de-fahren", infinitive: "fahren", meaning: "to drive / travel", regular: false, aux: "sein", pp: "gefahren",
      praesens: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"],
      imperativ: ["fahr!", "fahrt!", "fahren wir!", "fahren Sie!"],
      praeteritum: ["fuhr", "fuhrst", "fuhr", "fuhren", "fuhrt", "fuhren"],
      konj2: ["führe", "führest", "führe", "führen", "führet", "führen"],
      konj1: ["fahre", "fahrest", "fahre", "fahren", "fahret", "fahren"],
      example: { sentence: "Wir sind mit dem Zug nach Wien gefahren.", translation: "We travelled to Vienna by train." },
    }),
    buildGermanVerb({
      id: "de-lesen", infinitive: "lesen", meaning: "to read", regular: false, aux: "haben", pp: "gelesen",
      praesens: ["lese", "liest", "liest", "lesen", "lest", "lesen"],
      imperativ: ["lies!", "lest!", "lesen wir!", "lesen Sie!"],
      praeteritum: ["las", "last", "las", "lasen", "last", "lasen"],
      konj2: ["läse", "läsest", "läse", "läsen", "läset", "läsen"],
      konj1: ["lese", "lesest", "lese", "lesen", "leset", "lesen"],
      example: { sentence: "Liest du morgens die Zeitung?", translation: "Do you read the newspaper in the morning?" },
    }),
    buildGermanVerb({
      id: "de-arbeiten", infinitive: "arbeiten", meaning: "to work", regular: true, aux: "haben", pp: "gearbeitet",
      praesens: ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"],
      imperativ: ["arbeite!", "arbeitet!", "arbeiten wir!", "arbeiten Sie!"],
      praeteritum: ["arbeitete", "arbeitetest", "arbeitete", "arbeiteten", "arbeitetet", "arbeiteten"],
      konj2: ["arbeitete", "arbeitetest", "arbeitete", "arbeiteten", "arbeitetet", "arbeiteten"],
      konj1: ["arbeite", "arbeitest", "arbeite", "arbeiten", "arbeitet", "arbeiten"],
      example: { sentence: "Sie arbeitet seit drei Jahren in München.", translation: "She has been working in Munich for three years." },
    }),
    buildGermanVerb({
      id: "de-verstehen", infinitive: "verstehen", meaning: "to understand", regular: false, aux: "haben", pp: "verstanden",
      praesens: ["verstehe", "verstehst", "versteht", "verstehen", "versteht", "verstehen"],
      imperativ: ["versteh!", "versteht!", "verstehen wir!", "verstehen Sie!"],
      praeteritum: ["verstand", "verstandst", "verstand", "verstanden", "verstandet", "verstanden"],
      konj2: ["verstände", "verständest", "verstände", "ständen", "ständet", "verständen"],
      konj1: ["verstehe", "verstehest", "verstehe", "verstehen", "verstehet", "verstehen"],
      example: { sentence: "Ich habe Ihre Frage sehr gut verstanden.", translation: "I understood your question very well." },
    }),
  ],
};
