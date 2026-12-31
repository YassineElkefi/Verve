import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface FrenchVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  aux: "avoir" | "etre";
  pp: string;
  ppPlural?: string;
  present: [string, string, string, string, string, string];
  imparfait: [string, string, string, string, string, string];
  futur: [string, string, string, string, string, string];
  cond: [string, string, string, string, string, string];
  subjPres: [string, string, string, string, string, string];
  passeSimple: [string, string, string, string, string, string];
  example: { sentence: string; translation: string };
}

const FR_P = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"] as const;
const FR_SUBJ = ["que je", "que tu", "qu'il/elle", "que nous", "que vous", "qu'ils/elles"] as const;
const ALLER = ["vais", "vas", "va", "allons", "allez", "vont"] as const;

function buildFrenchVerb(s: FrenchVerbSpec): VerbEntry {
  const pp = (i: number) => (s.aux === "etre" && i >= 3 ? s.ppPlural ?? `${s.pp}s` : s.pp);
  const pc = s.aux === "etre" ? ["suis", "es", "est", "sommes", "êtes", "sont"] : ["ai", "as", "a", "avons", "avez", "ont"];
  const pqp = s.aux === "etre" ? ["étais", "étais", "était", "étions", "étiez", "étaient"] : ["avais", "avais", "avait", "avions", "aviez", "avaient"];
  const condP = s.aux === "etre" ? ["serais", "serais", "serait", "serions", "seriez", "seraient"] : ["aurais", "aurais", "aurait", "aurions", "auriez", "auraient"];
  const subjP = s.aux === "etre" ? ["sois", "sois", "soit", "soyons", "soyez", "soient"] : ["aie", "aies", "ait", "ayons", "ayez", "aient"];
  const futA = s.aux === "etre" ? ["serai", "seras", "sera", "serons", "serez", "seront"] : ["aurai", "auras", "aura", "aurons", "aurez", "auront"];
  const subjPqp = s.aux === "etre" ? ["fusse", "fusses", "fût", "fussions", "fussiez", "fussent"] : ["eusse", "eusses", "eût", "eussions", "eussiez", "eussent"];

  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "fr-FR",
    regular: s.regular,
    example: s.example,
    conjugations: {
      present: rows(FR_P.map((p, i) => [p, s.present[i]])),
      futur_proche: rows(FR_P.map((p, i) => [p, `${ALLER[i]} ${s.infinitive}`])),
      passe_compose: rows(FR_P.map((p, i) => [p, `${pc[i]} ${pp(i)}`])),
      imparfait: rows(FR_P.map((p, i) => [p, s.imparfait[i]])),
      futur_simple: rows(FR_P.map((p, i) => [p, s.futur[i]])),
      conditionnel: rows(FR_P.map((p, i) => [p, s.cond[i]])),
      subjonctif_present: rows(FR_SUBJ.map((p, i) => [p, s.subjPres[i]])),
      plus_que_parfait: rows(FR_P.map((p, i) => [p, `${pqp[i]} ${pp(i)}`])),
      conditionnel_passe: rows(FR_P.map((p, i) => [p, `${condP[i]} ${pp(i)}`])),
      passe_simple: rows(FR_P.map((p, i) => [p, s.passeSimple[i]])),
      subjonctif_passe: rows(FR_SUBJ.map((p, i) => [p, `${subjP[i]} ${pp(i)}`])),
      futur_anterieur: rows(FR_P.map((p, i) => [p, `${futA[i]} ${pp(i)}`])),
      subjonctif_pqp: rows(FR_SUBJ.map((p, i) => [p, `${subjPqp[i]} ${pp(i)}`])),
    },
  };
}

export const frenchVerbBank: LanguageVerbBank = {
  languageCode: "fr-FR",
  tensesByLevel: {
    A1: [
      { id: "present", label: "Present", nativeLabel: "Présent de l'indicatif", usage: "Current states, everyday actions, and general facts.", level: "A1" },
      { id: "futur_proche", label: "Near Future", nativeLabel: "Futur proche (aller + inf.)", usage: "Immediate upcoming plans in everyday spoken French.", level: "A1" },
    ],
    A2: [
      { id: "passe_compose", label: "Compound Past", nativeLabel: "Passé composé", usage: "Completed past actions using avoir/être + participe passé.", level: "A2" },
      { id: "imparfait", label: "Imperfect", nativeLabel: "Imparfait", usage: "Past habits, ongoing background, and descriptions.", level: "A2" },
    ],
    B1: [
      { id: "futur_simple", label: "Simple Future", nativeLabel: "Futur simple", usage: "Longer-term plans, forecasts, and promises.", level: "B1" },
      { id: "conditionnel", label: "Present Conditional", nativeLabel: "Conditionnel présent", usage: "Polite requests (je voudrais), advice, and hypotheticals.", level: "B1" },
      { id: "subjonctif_present", label: "Present Subjunctive", nativeLabel: "Subjonctif présent", usage: "Necessity (il faut que), wishes, and doubt.", level: "B1" },
    ],
    B2: [
      { id: "plus_que_parfait", label: "Pluperfect", nativeLabel: "Plus-que-parfait", usage: "Past actions completed before another past reference point.", level: "B2" },
      { id: "conditionnel_passe", label: "Past Conditional", nativeLabel: "Conditionnel passé", usage: "Unfulfilled past possibilities, regrets, and cautious reporting.", level: "B2" },
    ],
    C1: [
      { id: "passe_simple", label: "Literary Past", nativeLabel: "Passé simple", usage: "Historical narratives, literature, and formal journalism.", level: "C1" },
      { id: "subjonctif_passe", label: "Past Subjunctive", nativeLabel: "Subjonctif passé", usage: "Prior actions inside subjunctive clauses (bien qu'il ait dit...).", level: "C1" },
    ],
    C2: [
      { id: "futur_anterieur", label: "Future Perfect", nativeLabel: "Futur antérieur", usage: "Actions completed before a future milestone or probable past events.", level: "C2" },
      { id: "subjonctif_pqp", label: "Pluperfect Subjunctive", nativeLabel: "Subjonctif plus-que-parfait", usage: "Elevated literary counterfactuals (eût-il su...).", level: "C2" },
    ],
  },
  verbs: [
    buildFrenchVerb({
      id: "fr-etre", infinitive: "être", meaning: "to be", regular: false, aux: "avoir", pp: "été",
      present: ["suis", "es", "est", "sommes", "êtes", "sont"],
      imparfait: ["étais", "étais", "était", "étions", "étiez", "étaient"],
      futur: ["serai", "seras", "sera", "serons", "serez", "seront"],
      cond: ["serais", "serais", "serait", "serions", "seriez", "seraient"],
      subjPres: ["sois", "sois", "soit", "soyons", "soyez", "soient"],
      passeSimple: ["fus", "fus", "fut", "fûmes", "fûtes", "furent"],
      example: { sentence: "Il faut que nous soyons prêts avant demain.", translation: "We must be ready before tomorrow." },
    }),
    buildFrenchVerb({
      id: "fr-avoir", infinitive: "avoir", meaning: "to have", regular: false, aux: "avoir", pp: "eu",
      present: ["ai", "as", "a", "avons", "avez", "ont"],
      imparfait: ["avais", "avais", "avait", "avions", "aviez", "avaient"],
      futur: ["aurai", "auras", "aura", "aurons", "aurez", "auront"],
      cond: ["aurais", "aurais", "aurait", "aurions", "auriez", "auraient"],
      subjPres: ["aie", "aies", "ait", "ayons", "ayez", "aient"],
      passeSimple: ["eus", "eus", "eut", "eûmes", "eûtes", "eurent"],
      example: { sentence: "Nous aurions eu plus de temps avec un autre horaire.", translation: "We would have had more time with another schedule." },
    }),
    buildFrenchVerb({
      id: "fr-aller", infinitive: "aller", meaning: "to go", regular: false, aux: "etre", pp: "allé", ppPlural: "allés",
      present: ["vais", "vas", "va", "allons", "allez", "vont"],
      imparfait: ["allais", "allais", "allait", "allions", "alliez", "allaient"],
      futur: ["irai", "iras", "ira", "irons", "irez", "iront"],
      cond: ["irais", "irais", "irait", "irions", "iriez", "iraient"],
      subjPres: ["aille", "ailles", "aille", "allions", "alliez", "aillent"],
      passeSimple: ["allai", "allas", "alla", "allâmes", "allâtes", "allèrent"],
      example: { sentence: "Bien qu'il soit allé à Paris, il préfère Lyon.", translation: "Although he went to Paris, he prefers Lyon." },
    }),
    buildFrenchVerb({
      id: "fr-faire", infinitive: "faire", meaning: "to do / make", regular: false, aux: "avoir", pp: "fait",
      present: ["fais", "fais", "fait", "faisons", "faites", "font"],
      imparfait: ["faisais", "faisais", "faisait", "faisions", "faisiez", "faisaient"],
      futur: ["ferai", "feras", "fera", "ferons", "ferez", "feront"],
      cond: ["ferais", "ferais", "ferait", "ferions", "feriez", "feraient"],
      subjPres: ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"],
      passeSimple: ["fis", "fis", "fit", "fîmes", "fîtes", "firent"],
      example: { sentence: "Dès que nous aurons fait le bilan, nous déciderons.", translation: "As soon as we have reviewed the results, we will decide." },
    }),
    buildFrenchVerb({
      id: "fr-pouvoir", infinitive: "pouvoir", meaning: "to be able to", regular: false, aux: "avoir", pp: "pu",
      present: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
      imparfait: ["pouvais", "pouvais", "pouvait", "pouvions", "pouviez", "pouvaient"],
      futur: ["pourrai", "pourras", "pourra", "pourrons", "pourrez", "pourront"],
      cond: ["pourrais", "pourrais", "pourrait", "pourrions", "pourriez", "pourraient"],
      subjPres: ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"],
      passeSimple: ["pus", "pus", "put", "pûmes", "pûtes", "purent"],
      example: { sentence: "Pourriez-vous relire cette proposition ?", translation: "Could you proofread this proposal?" },
    }),
    buildFrenchVerb({
      id: "fr-savoir", infinitive: "savoir", meaning: "to know", regular: false, aux: "avoir", pp: "su",
      present: ["sais", "sais", "sait", "savons", "savez", "savent"],
      imparfait: ["savais", "savais", "savait", "savions", "saviez", "saved"].map((v, idx) => idx === 5 ? "savaient" : v) as [string, string, string, string, string, string],
      futur: ["saurai", "sauras", "saura", "saurons", "saurez", "sauront"],
      cond: ["saurais", "saurais", "saurait", "saurions", "sauriez", "sauraient"],
      subjPres: ["sache", "saches", "sache", "sachions", "sachiez", "sachent"],
      passeSimple: ["sus", "sus", "sut", "sûmes", "sûtes", "surent"],
      example: { sentence: "Je doute qu'ils sachent toute la vérité.", translation: "I doubt they know the whole truth." },
    }),
    buildFrenchVerb({
      id: "fr-parler", infinitive: "parler", meaning: "to speak", regular: true, aux: "avoir", pp: "parlé",
      present: ["parle", "parles", "parle", "parlons", "parlez", "parlent"],
      imparfait: ["parlais", "parlais", "parlait", "parlions", "parliez", "parlaient"],
      futur: ["parlerai", "parleras", "parlera", "parlerons", "parlerez", "parleront"],
      cond: ["parlerais", "parlerais", "parlerait", "parlerions", "parleriez", "parleraient"],
      subjPres: ["parle", "parles", "parle", "parlions", "parliez", "parlent"],
      passeSimple: ["parlai", "parlas", "parla", "parlâmes", "parlâtes", "parlèrent"],
      example: { sentence: "Ils avaient parlé de ce sujet avant la réunion.", translation: "They had spoken about this topic before the meeting." },
    }),
    buildFrenchVerb({
      id: "fr-ecrire", infinitive: "écrire", meaning: "to write", regular: false, aux: "avoir", pp: "écrit",
      present: ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"],
      imparfait: ["écrivais", "écrivais", "écrivait", "écrivions", "écriviez", "écrivaient"],
      futur: ["écrirai", "écriras", "écrira", "écrirons", "écrirez", "écriront"],
      cond: ["écrirais", "écrirais", "écrirait", "écririons", "écririez", "écriraient"],
      subjPres: ["écrive", "écrives", "écrive", "écrivions", "écriviez", "écrivent"],
      passeSimple: ["écrivis", "écrivis", "écrivit", "écrivîmes", "écrivîtes", "écrivirent"],
      example: { sentence: "L'autrice écrivit cet essai avec une grande clarté.", translation: "The author wrote this essay with great clarity." },
    }),
    buildFrenchVerb({
      id: "fr-venir", infinitive: "venir", meaning: "to come", regular: false, aux: "etre", pp: "venu", ppPlural: "venus",
      present: ["viens", "viens", "vient", "venons", "venez", "viennent"],
      imparfait: ["venais", "venais", "venait", "venions", "veniez", "venaient"],
      futur: ["viendrai", "viendras", "viendra", "viendrons", "viendrez", "viendront"],
      cond: ["viendrais", "viendrais", "viendrait", "viendrions", "viendriez", "viendraient"],
      subjPres: ["vienne", "viennes", "vienne", "venions", "veniez", "viennent"],
      passeSimple: ["vins", "vins", "vint", "vînmes", "vîntes", "vinrent"],
      example: { sentence: "Ils sont venus nous voir à Lyon.", translation: "They came to see us in Lyon." },
    }),
    buildFrenchVerb({
      id: "fr-voir", infinitive: "voir", meaning: "to see", regular: false, aux: "avoir", pp: "vu",
      present: ["vois", "vois", "voit", "voyons", "voyez", "voient"],
      imparfait: ["voyais", "voyais", "voyait", "voyions", "voyiez", "voyaient"],
      futur: ["verrai", "verras", "verra", "verrons", "verrez", "verront"],
      cond: ["verrais", "verrais", "verrait", "verrions", "verriez", "verraient"],
      subjPres: ["voie", "voies", "voie", "voyions", "voyiez", "voient"],
      passeSimple: ["vis", "vis", "vit", "vîmes", "vîtes", "virent"],
      example: { sentence: "Nous verrons le résultat demain.", translation: "We will see the result tomorrow." },
    }),
    buildFrenchVerb({
      id: "fr-prendre", infinitive: "prendre", meaning: "to take", regular: false, aux: "avoir", pp: "pris",
      present: ["prends", "prends", "prend", "prenons", "prenez", "prennent"],
      imparfait: ["prenais", "prenais", "prenait", "prenions", "preniez", "prenaient"],
      futur: ["prendrai", "prendras", "prendra", "prendrons", "prendrez", "prendront"],
      cond: ["prendrais", "prendrais", "prendrait", "prendrions", "prendriez", "prendraient"],
      subjPres: ["prenne", "prennes", "prenne", "prenions", "preniez", "prennent"],
      passeSimple: ["pris", "pris", "prit", "prîmes", "prîtes", "prirent"],
      example: { sentence: "Je prends le train de huit heures.", translation: "I am taking the eight o'clock train." },
    }),
    buildFrenchVerb({
      id: "fr-vouloir", infinitive: "vouloir", meaning: "to want", regular: false, aux: "avoir", pp: "voulu",
      present: ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
      imparfait: ["voulais", "voulais", "voulait", "voulions", "vouliez", "voulaient"],
      futur: ["voudrai", "voudras", "voudra", "voudrons", "voudrez", "voudront"],
      cond: ["voudrais", "voudrais", "voudrait", "voudrions", "voudriez", "voudraient"],
      subjPres: ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"],
      passeSimple: ["voulus", "voulus", "voulut", "voulûmes", "voulûtes", "voulurent"],
      example: { sentence: "Je voudrais un café allongé, s'il vous plaît.", translation: "I would like a long coffee, please." },
    }),
    buildFrenchVerb({
      id: "fr-devoir", infinitive: "devoir", meaning: "must / to have to", regular: false, aux: "avoir", pp: "dû",
      present: ["dois", "dois", "doit", "devons", "devez", "doivent"],
      imparfait: ["devais", "devais", "devait", "devions", "deviez", "devaient"],
      futur: ["devrai", "devras", "devra", "devrons", "devrez", "devront"],
      cond: ["devrais", "devrais", "devrait", "devrions", "devriez", "devraient"],
      subjPres: ["doive", "doives", "doive", "devions", "deviez", "doivent"],
      passeSimple: ["dus", "dus", "dut", "dûmes", "dûtes", "durent"],
      example: { sentence: "Nous devrions vérifier ce détail.", translation: "We should verify this detail." },
    }),
    buildFrenchVerb({
      id: "fr-dire", infinitive: "dire", meaning: "to say / tell", regular: false, aux: "avoir", pp: "dit",
      present: ["dis", "dis", "dit", "disons", "dites", "disent"],
      imparfait: ["disais", "disais", "disait", "disions", "disiez", "disaient"],
      futur: ["dirai", "diras", "dira", "dirons", "direz", "diront"],
      cond: ["dirais", "dirais", "dirait", "dirions", "diriez", "diraient"],
      subjPres: ["dise", "dises", "dise", "disions", "disiez", "disent"],
      passeSimple: ["dis", "dis", "dit", "dîmes", "dîtes", "dirent"],
      example: { sentence: "Qu'est-ce que vous dites de cette idée ?", translation: "What do you say about this idea?" },
    }),
    buildFrenchVerb({
      id: "fr-lire", infinitive: "lire", meaning: "to read", regular: false, aux: "avoir", pp: "lu",
      present: ["lis", "lis", "lit", "lisons", "lisez", "lisent"],
      imparfait: ["lisais", "lisais", "lisait", "lisions", "lisiez", "lisaient"],
      futur: ["lirai", "liras", "lira", "lirons", "lirez", "liront"],
      cond: ["lirais", "lirais", "lirait", "lirions", "liriez", "liraient"],
      subjPres: ["lise", "lises", "lise", "lisions", "lisiez", "lisent"],
      passeSimple: ["lus", "lus", "lut", "lûmes", "lûtes", "lurent"],
      example: { sentence: "J'ai lu un article passionnant ce matin.", translation: "I read a fascinating article this morning." },
    }),
    buildFrenchVerb({
      id: "fr-finir", infinitive: "finir", meaning: "to finish", regular: true, aux: "avoir", pp: "fini",
      present: ["finis", "finis", "finit", "finissons", "finissez", "finissent"],
      imparfait: ["finissais", "finissais", "finissait", "finissions", "finissiez", "finissaient"],
      futur: ["finirai", "finiras", "finira", "finirons", "finirez", "finiront"],
      cond: ["finirais", "finirais", "finirait", "finirions", "finiriez", "finiraient"],
      subjPres: ["finisse", "finisses", "finisse", "finissions", "finissiez", "finissent"],
      passeSimple: ["finis", "finis", "finit", "finîmes", "finîtes", "finirent"],
      example: { sentence: "Il faut que nous finissions avant midi.", translation: "We must finish before noon." },
    }),
  ],
};
