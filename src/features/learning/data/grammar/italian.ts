import type { GrammarTopic } from "./types.ts";

export const italianGrammarTopics: GrammarTopic[] = [
  {
    id: "it-a1-articles-gender",
    languageCode: "it-IT",
    level: "A1",
    category: "nouns-articles",
    title: "Italian Articles (il, lo, l', la) & Plurals",
    summary: "Italian definite articles depend on both gender and the starting sound of the following word.",
    pattern: "Masc: il (consonant), lo (s+cons/z/gn/ps), l' (vowel) | Fem: la (consonant), l' (vowel)",
    rules: [
      "Most nouns ending in -o are masculine (plural -i); most ending in -a are feminine (plural -e).",
      "Use 'lo' (plural 'gli') before s + consonant (lo studente), z (lo zaino), gn, ps, x, y.",
      "Adjectives agree in gender and number with the noun they describe.",
    ],
    tables: [
      {
        title: "Definite Articles",
        headers: ["Context", "Masc. Sg.", "Masc. Pl.", "Fem. Sg.", "Fem. Pl."],
        rows: [
          ["Standard consonant", "il", "i", "la", "le"],
          ["Vowel", "l'", "gli", "l'", "le"],
          ["s+cons / z / gn / ps", "lo", "gli", "la", "le"],
        ],
      },
    ],
    examples: [
      { sentence: "Lo studente legge il giornale.", translation: "The student reads the newspaper." },
      { sentence: "Gli amici arrivano stasera.", translation: "The friends are arriving tonight." },
    ],
    commonMistakes: [
      { wrong: "Il studente è italiano.", right: "Lo studente è italiano.", why: "Words starting with s + consonant take 'lo' (plural 'gli')." },
    ],
    quickChecks: [
      {
        prompt: "Choose the correct article for 'zaino' (backpack):",
        options: ["il zaino", "lo zaino", "la zaino", "l'zaino"],
        correct: 1,
        explanation: "Masculine nouns starting with 'z' take 'lo'.",
      },
    ],
  },
  {
    id: "it-a2-passato-prossimo",
    languageCode: "it-IT",
    level: "A2",
    category: "verbs-tenses",
    title: "Passato Prossimo (avere vs. essere)",
    summary: "Form the everyday Italian past with avere or essere plus the past participle (-ato, -uto, -ito).",
    rules: [
      "Transitive verbs take 'avere' (Ho mangiato); motion, state-change, and reflexive verbs take 'essere' (Sono andato/a).",
      "With 'essere', the past participle agrees with the subject (-o, -a, -i, -e).",
      "Common irregular participles: fare → fatto, scrivere → scritto, leggere → letto, vedere → visto.",
    ],
    examples: [
      { sentence: "Ieri siamo andati al mercato.", translation: "Yesterday we went to the market." },
      { sentence: "Ho letto un libro molto interessante.", translation: "I read a very interesting book." },
    ],
    commonMistakes: [
      { wrong: "Giulia è andato a Roma.", right: "Giulia è andata a Roma.", why: "With 'essere', the participle agrees with feminine 'Giulia' → 'andata'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Le ragazze sono ___ presto.",
        options: ["arrivato", "arrivata", "arrivate", "arrivati"],
        correct: 2,
        explanation: "Feminine plural subject with 'essere' requires '-ate'.",
      },
    ],
  },
  {
    id: "it-b1-preposizioni-articolate",
    languageCode: "it-IT",
    level: "B1",
    category: "nouns-articles",
    title: "Articulated Prepositions (del, al, dal, nel, sul)",
    summary: "The prepositions di, a, da, in, and su fuse obligatorily with the definite article that follows them.",
    pattern: "a + il = al | in + la = nella | di + gli = degli | su + i = sui",
    rules: [
      "Always contract di, a, da, in, su + definite article into one word.",
      "Prepositions con, per, tra, fra stay separate in modern Italian (con il treno).",
      "Use 'in' without an article for countries and certain fixed places (in Italia, in banca), but contract when modified (nell'Italia del nord).",
    ],
    examples: [
      { sentence: "Il libro è sul tavolo della cucina.", translation: "The book is on the kitchen table." },
      { sentence: "Andiamo al cinema con gli amici.", translation: "We are going to the cinema with friends." },
    ],
    commonMistakes: [
      { wrong: "Metto le chiavi in la borsa.", right: "Metto le chiavi nella borsa.", why: "'in + la' always fuses into 'nella'." },
    ],
    quickChecks: [
      {
        prompt: "Combine 'da + lo' (e.g., ___ zio):",
        options: ["dal", "dallo", "dello", "dalla"],
        correct: 1,
        explanation: "'da + lo' contracts to 'dallo'.",
      },
    ],
  },
  {
    id: "it-b2-congiuntivo",
    languageCode: "it-IT",
    level: "B2",
    category: "verbs-tenses",
    title: "Il Congiuntivo (Opinion, Doubt & Emotion)",
    summary: "Italian uses the subjunctive after verbs of opinion (pensare, credere), doubt, hope, and conjunctions like benché and prima che.",
    pattern: "Penso che / Credo che / Benché + Congiuntivo",
    rules: [
      "Unlike Spanish, affirmative 'pensare che' and 'credere che' also take the subjunctive in standard Italian.",
      "Singular forms (io, tu, lui/lei) share the same ending (-i for -are verbs, -a for -ere/-ire verbs), so subject pronouns are often included for clarity.",
      "Use 'di + infinitive' when both clauses share the same subject (Penso di venire).",
    ],
    examples: [
      { sentence: "Penso che tu abbia ragione.", translation: "I think you are right." },
      { sentence: "Benché piova, usciamo lo stesso.", translation: "Although it is raining, we are going out anyway." },
    ],
    commonMistakes: [
      { wrong: "Credo che lui è già partito.", right: "Credo che lui sia già partito.", why: "'credere che' takes the subjunctive ('sia')." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Spero che voi ___ presto (venire).",
        options: ["venite", "veniate", "verrete", "venivate"],
        correct: 1,
        explanation: "The 2nd-person plural present subjunctive of 'venire' is 'veniate'.",
      },
    ],
  },
  {
    id: "it-c1-periodo-ipotetico",
    languageCode: "it-IT",
    level: "C1",
    category: "connectors-style",
    title: "Periodo Ipotetico (Possibility & Irreality)",
    summary: "Express hypothetical and counterfactual situations by pairing Congiuntivo Imperfetto/Trapassato with Condizionale.",
    pattern: "Se + Congiuntivo Imperfetto, + Condizionale Presente | Se + Congiuntivo Trapassato, + Condizionale Passato",
    rules: [
      "Never place the conditional inside the 'se' clause in standard Italian.",
      "Mixed conditionals link a past unreal condition to a present result: Se avessi studiato medicina, oggi sarei medico.",
      "In informal speech, the imperfect indicative sometimes replaces both halves, but formal Italian preserves the full pairing.",
    ],
    examples: [
      { sentence: "Se avessi più tempo, imparerei a suonare il violino.", translation: "If I had more time, I would learn to play the violin." },
      { sentence: "Se fossimo partiti prima, non avremmo perso il treno.", translation: "If we had left earlier, we would not have missed the train." },
    ],
    commonMistakes: [
      { wrong: "Se potrei, verrei subito.", right: "Se potessi, verrei subito.", why: "Use Congiuntivo Imperfetto ('potessi') after 'se'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Se ___ il suo numero, lo chiamerei.",
        options: ["so", "saprei", "sapessi", "sappia"],
        correct: 2,
        explanation: "Second-type conditional takes Congiuntivo Imperfetto ('sapessi') after 'se'.",
      },
    ],
  },
  {
    id: "it-c2-si-passivante-register",
    languageCode: "it-IT",
    level: "C2",
    category: "connectors-style",
    title: "Si Passivante, Gerundio & Formal Register",
    summary: "High-level Italian compresses clauses using si passivante, absolute participles, and gerund constructions.",
    rules: [
      "Si passivante agrees with its subject: Si vendono case / Si cerca personale.",
      "Past participle absolutes concisely express time/cause: Terminata la riunione, tutti uscirono.",
      "In formal writing, 'qualora' (+ subjunctive) replaces 'se' for hypothetical conditions.",
    ],
    examples: [
      { sentence: "Qualora emergessero dubbi, restiamo a disposizione.", translation: "Should any doubts arise, we remain at your disposal." },
      { sentence: "Concluso il progetto, presenteremo i risultati.", translation: "Once the project is concluded, we will present the results." },
    ],
    commonMistakes: [
      { wrong: "Qualora ci sono problemi, avvisateci.", right: "Qualora ci siano problemi, avvisateci.", why: "'qualora' always requires the subjunctive." },
    ],
    quickChecks: [
      {
        prompt: "Which conjunction is formal and requires the subjunctive?",
        options: ["perché", "qualora", "mentre", "quindi"],
        correct: 1,
        explanation: "'qualora' ('in the event that') is formal and governs the subjunctive.",
      },
    ],
  },
];
