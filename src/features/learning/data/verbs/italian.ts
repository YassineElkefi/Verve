import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface ItalianVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  aux: "avere" | "essere";
  pp: string;
  ppPlural?: string;
  presente: [string, string, string, string, string, string];
  imperativo: [string, string, string, string];
  imperfetto: [string, string, string, string, string, string];
  futuro: [string, string, string, string, string, string];
  cond: [string, string, string, string, string, string];
  congPres: [string, string, string, string, string, string];
  congImp: [string, string, string, string, string, string];
  passRem: [string, string, string, string, string, string];
  example: { sentence: string; translation: string };
}

const IT_P = ["io", "tu", "lui/lei", "noi", "voi", "loro"] as const;
const IT_IMP = ["tu", "Lei", "noi", "voi"] as const;
const IT_CONG = ["che io", "che tu", "che lui/lei", "che noi", "che voi", "che loro"] as const;

function buildItalianVerb(s: ItalianVerbSpec): VerbEntry {
  const pp = (i: number) => (s.aux === "essere" && i >= 3 ? s.ppPlural ?? `${s.pp.slice(0, -1)}i` : s.pp);
  const ppAux = s.aux === "essere" ? ["sono", "sei", "è", "siamo", "siete", "sono"] : ["ho", "hai", "ha", "abbiamo", "avete", "hanno"];
  const trapAux = s.aux === "essere" ? ["ero", "eri", "era", "eravamo", "eravate", "erano"] : ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"];
  const condPAux = s.aux === "essere" ? ["sarei", "saresti", "sarebbe", "saremmo", "sareste", "sarebbero"] : ["avrei", "avresti", "avrebbe", "avremmo", "avreste", "avrebbero"];
  const futAAux = s.aux === "essere" ? ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"] : ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"];
  const congTrapAux = s.aux === "essere" ? ["fossi", "fossi", "fosse", "fossimo", "foste", "fossero"] : ["avessi", "avessi", "avesse", "avessimo", "aveste", "avessero"];

  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "it-IT",
    regular: s.regular,
    example: s.example,
    conjugations: {
      presente: rows(IT_P.map((p, i) => [p, s.presente[i]])),
      imperativo: rows(IT_IMP.map((p, i) => [p, s.imperativo[i]])),
      passato_prossimo: rows(IT_P.map((p, i) => [p, `${ppAux[i]} ${pp(i)}`])),
      imperfetto: rows(IT_P.map((p, i) => [p, s.imperfetto[i]])),
      futuro_semplice: rows(IT_P.map((p, i) => [p, s.futuro[i]])),
      condizionale: rows(IT_P.map((p, i) => [p, s.cond[i]])),
      congiuntivo_pres: rows(IT_CONG.map((p, i) => [p, s.congPres[i]])),
      trapassato_prossimo: rows(IT_P.map((p, i) => [p, `${trapAux[i]} ${pp(i)}`])),
      congiuntivo_imp: rows(IT_CONG.map((p, i) => [p, s.congImp[i]])),
      passato_remoto: rows(IT_P.map((p, i) => [p, s.passRem[i]])),
      condizionale_pass: rows(IT_P.map((p, i) => [p, `${condPAux[i]} ${pp(i)}`])),
      futuro_anteriore: rows(IT_P.map((p, i) => [p, `${futAAux[i]} ${pp(i)}`])),
      congiuntivo_trap: rows(IT_CONG.map((p, i) => [p, `${congTrapAux[i]} ${pp(i)}`])),
    },
  };
}

export const italianVerbBank: LanguageVerbBank = {
  languageCode: "it-IT",
  tensesByLevel: {
    A1: [
      { id: "presente", label: "Present", nativeLabel: "Presente indicativo", usage: "Current facts, daily routines, and immediate plans.", level: "A1" },
      { id: "imperativo", label: "Imperative", nativeLabel: "Imperativo", usage: "Directions, invitations, and polite requests.", level: "A1" },
    ],
    A2: [
      { id: "passato_prossimo", label: "Present Perfect", nativeLabel: "Passato prossimo", usage: "Completed past events in everyday spoken Italian.", level: "A2" },
      { id: "imperfetto", label: "Imperfect", nativeLabel: "Imperfetto", usage: "Past habits, descriptions, and ongoing background.", level: "A2" },
    ],
    B1: [
      { id: "futuro_semplice", label: "Simple Future", nativeLabel: "Futuro semplice", usage: "Future plans, predictions, and probability.", level: "B1" },
      { id: "condizionale", label: "Present Conditional", nativeLabel: "Condizionale presente", usage: "Polite requests (vorrei), advice, and hypotheticals.", level: "B1" },
      { id: "congiuntivo_pres", label: "Present Subjunctive", nativeLabel: "Congiuntivo presente", usage: "Opinions (penso che), wishes, and uncertainty.", level: "B1" },
    ],
    B2: [
      { id: "trapassato_prossimo", label: "Pluperfect", nativeLabel: "Trapassato prossimo", usage: "Past actions completed before another past event.", level: "B2" },
      { id: "congiuntivo_imp", label: "Imperfect Subjunctive", nativeLabel: "Congiuntivo imperfetto", usage: "Hypothetical periods (se avessi...) and past-frame opinions.", level: "B2" },
    ],
    C1: [
      { id: "passato_remoto", label: "Historical Past", nativeLabel: "Passato remoto", usage: "Literature, history, and distant completed events.", level: "C1" },
      { id: "condizionale_pass", label: "Past Conditional", nativeLabel: "Condizionale passato", usage: "Unfulfilled past actions and future-in-the-past reporting.", level: "C1" },
    ],
    C2: [
      { id: "futuro_anteriore", label: "Future Perfect", nativeLabel: "Futuro anteriore", usage: "Completed future milestones and deductive past assumptions.", level: "C2" },
      { id: "congiuntivo_trap", label: "Pluperfect Subjunctive", nativeLabel: "Congiuntivo trapassato", usage: "Third-type counterfactuals (se avessimo saputo...).", level: "C2" },
    ],
  },
  verbs: [
    buildItalianVerb({
      id: "it-essere", infinitive: "essere", meaning: "to be", regular: false, aux: "essere", pp: "stato", ppPlural: "stati",
      presente: ["sono", "sei", "è", "siamo", "siete", "sono"],
      imperativo: ["sii!", "sia!", "siamo!", "siate!"],
      imperfetto: ["ero", "eri", "era", "eravamo", "eravate", "erano"],
      futuro: ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"],
      cond: ["sarei", "saresti", "sarebbe", "saremmo", "sareste", "sarebbero"],
      congPres: ["sia", "sia", "sia", "siamo", "siate", "siano"],
      congImp: ["fossi", "fossi", "fosse", "fossimo", "foste", "fossero"],
      passRem: ["fui", "fosti", "fu", "fummo", "foste", "furono"],
      example: { sentence: "Penso che sia una soluzione molto equilibrata.", translation: "I think it is a very balanced solution." },
    }),
    buildItalianVerb({
      id: "it-avere", infinitive: "avere", meaning: "to have", regular: false, aux: "avere", pp: "avuto",
      presente: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
      imperativo: ["abbi!", "abbia!", "abbiamo!", "abbiate!"],
      imperfetto: ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"],
      futuro: ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"],
      cond: ["avrei", "avresti", "avrebbe", "avremmo", "avreste", "avrebbero"],
      congPres: ["abbia", "abbia", "abbia", "abbiamo", "abbiate", "abbiano"],
      congImp: ["avessi", "avessi", "avesse", "avessimo", "aveste", "avessero"],
      passRem: ["ebbi", "avesti", "ebbe", "avemmo", "aveste", "ebbero"],
      example: { sentence: "Se avessimo avuto più tempo, avremmo visitato anche Siena.", translation: "Had we had more time, we would have visited Siena too." },
    }),
    buildItalianVerb({
      id: "it-andare", infinitive: "andare", meaning: "to go", regular: false, aux: "essere", pp: "andato", ppPlural: "andati",
      presente: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
      imperativo: ["va'!", "vada!", "andiamo!", "andate!"],
      imperfetto: ["andavo", "andavi", "andava", "andavamo", "andavate", "andavano"],
      futuro: ["andrò", "andrai", "andrà", "andremo", "andrete", "andranno"],
      cond: ["andrei", "andresti", "andrebbe", "andremmo", "andreste", "andrebbero"],
      congPres: ["vada", "vada", "vada", "andiamo", "andiate", "vadano"],
      congImp: ["andassi", "andassi", "andasse", "andassimo", "andaste", "andassero"],
      passRem: ["andai", "andasti", "andò", "andammo", "andaste", "andarono"],
      example: { sentence: "Domani andremo a Firenze con il treno delle otto.", translation: "Tomorrow we will go to Florence on the eight o'clock train." },
    }),
    buildItalianVerb({
      id: "it-fare", infinitive: "fare", meaning: "to do / make", regular: false, aux: "avere", pp: "fatto",
      presente: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
      imperativo: ["fa'!", "faccia!", "facciamo!", "fate!"],
      imperfetto: ["facevo", "facevi", "faceva", "facevamo", "facevate", "facevano"],
      futuro: ["farò", "farai", "farà", "faremo", "farete", "faranno"],
      cond: ["farei", "faresti", "farebbe", "faremmo", "fareste", "farebbero"],
      congPres: ["faccia", "faccia", "faccia", "facciamo", "facciate", "facciano"],
      congImp: ["facessi", "facessi", "facesse", "facessimo", "faceste", "facessero"],
      passRem: ["feci", "facesti", "fece", "facemmo", "faceste", "fecero"],
      example: { sentence: "Che cosa faresti al posto mio?", translation: "What would you do in my place?" },
    }),
    buildItalianVerb({
      id: "it-volere", infinitive: "volere", meaning: "to want", regular: false, aux: "avere", pp: "voluto",
      presente: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
      imperativo: ["vogli!", "voglia!", "vogliamo!", "vogliate!"],
      imperfetto: ["volevo", "volevi", "voleva", "volevamo", "volevate", "volevano"],
      futuro: ["vorrò", "vorrai", "vorrà", "vorremo", "vorrete", "vorranno"],
      cond: ["vorrei", "vorresti", "vorrebbe", "vorremmo", "vorreste", "vorrebbero"],
      congPres: ["voglia", "voglia", "voglia", "vogliamo", "vogliate", "vogliano"],
      congImp: ["volessi", "volessi", "volesse", "volessimo", "voleste", "volessero"],
      passRem: ["volli", "volesti", "volle", "volemmo", "voleste", "vollero"],
      example: { sentence: "Vorrei prenotare un tavolo per due persone.", translation: "I would like to book a table for two people." },
    }),
    buildItalianVerb({
      id: "it-sapere", infinitive: "sapere", meaning: "to know", regular: false, aux: "avere", pp: "saputo",
      presente: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
      imperativo: ["sappi!", "sappia!", "sappiamo!", "sappiate!"],
      imperfetto: ["sapevo", "sapevi", "sapeva", "sapevamo", "sapevate", "sapevano"],
      futuro: ["saprò", "saprai", "saprà", "sapremo", "saprete", "sapranno"],
      cond: ["saprei", "sapresti", "saprebbe", "sapremmo", "sapreste", "saprebbero"],
      congPres: ["sappia", "sappia", "sappia", "sappiamo", "sappiate", "sappiano"],
      congImp: ["sapessi", "sapessi", "sapesse", "sapessimo", "sapeste", "sapessero"],
      passRem: ["seppi", "sapesti", "seppe", "sapemmo", "sapeste", "seppero"],
      example: { sentence: "Se lo avessi saputo prima, ti avrei avvisato.", translation: "Had I known earlier, I would have let you know." },
    }),
    buildItalianVerb({
      id: "it-parlare", infinitive: "parlare", meaning: "to speak", regular: true, aux: "avere", pp: "parlato",
      presente: ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"],
      imperativo: ["parla!", "parli!", "parliamo!", "parlate!"],
      imperfetto: ["parlavo", "parlavi", "parlava", "parlavamo", "parlavate", "parlavano"],
      futuro: ["parlerò", "parlerai", "parlerà", "parleremo", "parlerete", "parleranno"],
      cond: ["parlerei", "parleresti", "parlerebbe", "parleremmo", "parlereste", "parlerebbero"],
      congPres: ["parli", "parli", "parli", "parliamo", "parliate", "parlino"],
      congImp: ["parlassi", "parlassi", "parlasse", "parlassimo", "parlaste", "parlassero"],
      passRem: ["parlai", "parlasti", "parlò", "parlammo", "parlaste", "parlarono"],
      example: { sentence: "Entro sera avremo parlato con tutti i colleghi.", translation: "By evening we will have spoken with all colleagues." },
    }),
    buildItalianVerb({
      id: "it-scrivere", infinitive: "scrivere", meaning: "to write", regular: false, aux: "avere", pp: "scritto",
      presente: ["scrivo", "scrivi", "scrive", "scriviamo", "scrivete", "scrivono"],
      imperativo: ["scrivi!", "scriva!", "scriviamo!", "scrivete!"],
      imperfetto: ["scrivevo", "scrivevi", "scriveva", "scrivevamo", "scrivevate", "scrivevano"],
      futuro: ["scriverò", "scriverai", "scriverà", "scriveremo", "scriverete", "scriveranno"],
      cond: ["scriverei", "scriveresti", "scriverebbe", "scriveremmo", "scrivereste", "scriverebbero"],
      congPres: ["scriva", "scriva", "scriva", "scriviamo", "scriviate", "scrivano"],
      congImp: ["scrivessi", "scrivessi", "scrivesse", "scrivessimo", "scriveste", "scrivessero"],
      passRem: ["scrissi", "scrivesti", "scrisse", "scrivemmo", "scriveste", "scrissero"],
      example: { sentence: "L'autore scrisse quel libro nel 1954.", translation: "The author wrote that book in 1954." },
    }),
    buildItalianVerb({
      id: "it-venire", infinitive: "venire", meaning: "to come", regular: false, aux: "essere", pp: "venuto", ppPlural: "venuti",
      presente: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
      imperativo: ["vieni!", "venga!", "veniamo!", "venite!"],
      imperfetto: ["venivo", "venivi", "veniva", "venivamo", "venivate", "venivano"],
      futuro: ["verrò", "verrai", "verrà", "verremo", "verrete", "verranno"],
      cond: ["verrei", "verresti", "verrebbe", "verremmo", "verreste", "verrebbero"],
      congPres: ["venga", "venga", "venga", "veniamo", "veniate", "vengano"],
      congImp: ["venissi", "venissi", "venisse", "venissimo", "veniste", "venissero"],
      passRem: ["venni", "venisti", "venne", "venimmo", "veniste", "vennero"],
      example: { sentence: "Spero che veniate anche voi stasera.", translation: "I hope you all come tonight too." },
    }),
    buildItalianVerb({
      id: "it-potere", infinitive: "potere", meaning: "to be able / can", regular: false, aux: "avere", pp: "potuto",
      presente: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
      imperativo: ["possa!", "possa!", "possiamo!", "possiate!"],
      imperfetto: ["potevo", "potevi", "poteva", "potevamo", "potevate", "potevano"],
      futuro: ["potrò", "potrai", "potrà", "potremo", "potrete", "potranno"],
      cond: ["potrei", "potresti", "potrebbe", "potremmo", "potreste", "potrebbero"],
      congPres: ["possa", "possa", "possa", "possiamo", "possiate", "possano"],
      congImp: ["potessi", "potessi", "potesse", "potessimo", "poteste", "potessero"],
      passRem: ["potei", "potesti", "poté", "potemmo", "poteste", "poterono"],
      example: { sentence: "Se potessi, resterei un giorno in più.", translation: "If I could, I would stay an extra day." },
    }),
    buildItalianVerb({
      id: "it-dovere", infinitive: "dovere", meaning: "must / to have to", regular: false, aux: "avere", pp: "dovuto",
      presente: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
      imperativo: ["debba!", "debba!", "dobbiamo!", "dobbiate!"],
      imperfetto: ["dovevo", "dovevi", "doveva", "dovevamo", "dovevate", "dovevano"],
      futuro: ["dovrò", "dovrai", "dovrà", "dovremo", "dovrete", "dovranno"],
      cond: ["dovrei", "dovresti", "dovrebbe", "dovremmo", "dovreste", "dovrebbero"],
      congPres: ["debba", "debba", "debba", "dobbiamo", "dobbiate", "debbano"],
      congImp: ["dovessi", "dovessi", "dovesse", "dovessimo", "doveste", "dovessero"],
      passRem: ["dovei", "dovesti", "dové", "dovemmo", "doveste", "doverono"],
      example: { sentence: "Dovremmo partire prima delle nove.", translation: "We should leave before nine." },
    }),
    buildItalianVerb({
      id: "it-dire", infinitive: "dire", meaning: "to say / tell", regular: false, aux: "avere", pp: "detto",
      presente: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
      imperativo: ["di'!", "dica!", "diciamo!", "dite!"],
      imperfetto: ["dicevo", "dicevi", "diceva", "dicevamo", "dicevate", "dicevano"],
      futuro: ["dirò", "dirai", "dirà", "diremo", "direte", "diranno"],
      cond: ["direi", "diresti", "direbbe", "diremmo", "direste", "direbbero"],
      congPres: ["dica", "dica", "dica", "diciamo", "diciate", "dicano"],
      congImp: ["dicessi", "dicessi", "dicesse", "dicessimo", "diceste", "dicessero"],
      passRem: ["dissi", "dicesti", "disse", "dicemmo", "diceste", "dissero"],
      example: { sentence: "Che cosa ha detto il direttore?", translation: "What did the director say?" },
    }),
    buildItalianVerb({
      id: "it-vedere", infinitive: "vedere", meaning: "to see", regular: false, aux: "avere", pp: "visto",
      presente: ["vedo", "vedi", "vede", "vediamo", "vedete", "vedono"],
      imperativo: ["vedi!", "veda!", "vediamo!", "vedete!"],
      imperfetto: ["vedevo", "vedevi", "vedeva", "vedevamo", "vedevate", "vedevano"],
      futuro: ["vedrò", "vedrai", "vedrà", "vedremo", "vedrete", "vedranno"],
      cond: ["vedrei", "vedresti", "vedrebbe", "vedremmo", "vedreste", "vedrebbero"],
      congPres: ["veda", "veda", "veda", "vediamo", "vediate", "vedano"],
      congImp: ["vedessi", "vedessi", "vedesse", "vedessimo", "vedeste", "vedessero"],
      passRem: ["vidi", "vedesti", "vide", "vedemmo", "vedeste", "videro"],
      example: { sentence: "Ci vediamo domani alle dieci.", translation: "See you tomorrow at ten." },
    }),
    buildItalianVerb({
      id: "it-prendere", infinitive: "prendere", meaning: "to take / have", regular: false, aux: "avere", pp: "preso",
      presente: ["prendo", "prendi", "prende", "prendiamo", "prendete", "prendono"],
      imperativo: ["prendi!", "prenda!", "prendiamo!", "prendete!"],
      imperfetto: ["prendevo", "prendevi", "prendeva", "prendevamo", "prendevate", "prendevano"],
      futuro: ["prenderò", "prenderai", "prenderà", "prenderemo", "prenderete", "prenderanno"],
      cond: ["prenderei", "prenderesti", "prenderebbe", "prenderemmo", "prendereste", "prenderebbero"],
      congPres: ["prenda", "prenda", "prenda", "prendiamo", "prendiate", "prendano"],
      congImp: ["prendessi", "prendessi", "prendesse", "prendessimo", "prendeste", "prendessero"],
      passRem: ["presi", "prendesti", "prese", "prendemmo", "prendeste", "presero"],
      example: { sentence: "Prendiamo un caffè al bar.", translation: "Let's have a coffee at the bar." },
    }),
    buildItalianVerb({
      id: "it-leggere", infinitive: "leggere", meaning: "to read", regular: false, aux: "avere", pp: "letto",
      presente: ["leggo", "leggi", "legge", "leggiamo", "leggete", "leggono"],
      imperativo: ["leggi!", "legga!", "leggiamo!", "leggete!"],
      imperfetto: ["leggevo", "leggevi", "leggeva", "leggevamo", "leggevate", "leggevano"],
      futuro: ["leggerò", "leggerai", "leggerà", "leggeremo", "leggerete", "leggeranno"],
      cond: ["leggerei", "leggeresti", "leggerebbe", "leggeremmo", "leggereste", "leggerebbero"],
      congPres: ["legga", "legga", "legga", "leggiamo", "leggiate", "leggano"],
      congImp: ["leggessi", "leggessi", "leggesse", "leggessimo", "leggeste", "leggessero"],
      passRem: ["lessi", "leggesti", "lesse", "leggemmo", "leggeste", "lessero"],
      example: { sentence: "Ho letto un romanzo bellissimo.", translation: "I read a wonderful novel." },
    }),
    buildItalianVerb({
      id: "it-dare", infinitive: "dare", meaning: "to give", regular: false, aux: "avere", pp: "dato",
      presente: ["do", "dai", "dà", "diamo", "date", "danno"],
      imperativo: ["da'!", "dia!", "diamo!", "date!"],
      imperfetto: ["davo", "davi", "dava", "davamo", "davate", "davano"],
      futuro: ["darò", "darai", "darà", "daremo", "darete", "daranno"],
      cond: ["darei", "daresti", "darebbe", "daremmo", "dareste", "darebbero"],
      congPres: ["dia", "dia", "dia", "diamo", "diate", "diano"],
      congImp: ["dessi", "dessi", "desse", "dessimo", "deste", "dessero"],
      passRem: ["diedi", "desti", "diede", "demmo", "deste", "diedero"],
      example: { sentence: "Mi può dare una mano, per favore?", translation: "Could you give me a hand, please?" },
    }),
  ],
};
