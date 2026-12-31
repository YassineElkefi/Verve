import type { GrammarTopic } from "./types.ts";

export const frenchGrammarTopics: GrammarTopic[] = [
  {
    id: "fr-a1-articles-partitive",
    languageCode: "fr-FR",
    level: "A1",
    category: "nouns-articles",
    title: "Definite, Indefinite & Partitive Articles",
    summary: "French nouns almost always require an article, including partitive articles (du, de la, de l') for unspecified quantities of food and uncountable nouns.",
    pattern: "le/la/l'/les (the) | un/une/des (a/some) | du/de la/de l' (some [uncountable])",
    rules: [
      "Use le/la/l'/les after verbs of preference (aimer, préférer, détester): J'aime le café.",
      "Use du/de la/de l' for unspecified quantities: Je bois du café.",
      "In negative sentences (ne ... pas), un/une/des and du/de la/de l' collapse to 'de' (or d'), except after 'être'.",
    ],
    tables: [
      {
        title: "French Article Summary",
        headers: ["Type", "Masc.", "Fem.", "Before Vowel", "Plural"],
        rows: [
          ["Definite", "le", "la", "l'", "les"],
          ["Indefinite", "un", "une", "un / une", "des"],
          ["Partitive", "du", "de la", "de l'", "des"],
        ],
      },
    ],
    examples: [
      { sentence: "Je prends du pain et de l'eau.", translation: "I am having some bread and water." },
      { sentence: "Je ne bois pas de lait.", translation: "I don't drink milk.", note: "Partitive 'du' becomes 'de' after negation." },
    ],
    commonMistakes: [
      { wrong: "Je ne mange pas du fromage.", right: "Je ne mange pas de fromage.", why: "After 'ne ... pas', partitive articles become 'de'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Elle ne prend pas ___ sucre.",
        options: ["du", "le", "de", "des"],
        correct: 2,
        explanation: "After negation ('ne ... pas'), 'du' reduces to 'de'.",
      },
    ],
  },
  {
    id: "fr-a2-passe-compose-imparfait",
    languageCode: "fr-FR",
    level: "A2",
    category: "verbs-tenses",
    title: "Passé Composé vs. Imparfait",
    summary: "Use Passé Composé for completed actions and Imparfait for ongoing states, descriptions, and past habits.",
    pattern: "Passé Composé: avoir/être + participe passé | Imparfait: nous-stem + -ais/-ais/-ait/-ions/-iez/-aient",
    rules: [
      "Most verbs form Passé Composé with 'avoir'; reflexive verbs and ~16 movement/state verbs (aller, venir, arriver, partir, naître, mourir...) use 'être'.",
      "Past participles with 'être' agree in gender and number with the subject (Elle est allée).",
      "Use Imparfait for background scenery, weather, age, and habitual actions.",
    ],
    examples: [
      { sentence: "Hier, elle est arrivée en retard parce qu'il pleuvait.", translation: "Yesterday she arrived late because it was raining." },
      { sentence: "Quand j'avais dix ans, nous allions souvent à la plage.", translation: "When I was ten, we often went to the beach." },
    ],
    commonMistakes: [
      { wrong: "Elle a allé à Lyon hier.", right: "Elle est allée à Lyon hier.", why: "'aller' takes 'être' and agrees with feminine subject 'elle'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Marie ___ partie tôt ce matin.",
        options: ["a", "est", "était", "avoir"],
        correct: 1,
        explanation: "'partir' is an 'être' verb in Passé Composé.",
      },
    ],
  },
  {
    id: "fr-b1-object-pronouns-y-en",
    languageCode: "fr-FR",
    level: "B1",
    category: "pronouns-cases",
    title: "Object Pronouns, 'y' and 'en'",
    summary: "French places object pronouns before the conjugated verb (or before an infinitive), using 'y' for à/place phrases and 'en' for de/quantity phrases.",
    pattern: "Subject + (ne) + [me/te/se/nous/vous] → [le/la/les] → [lui/leur] → [y] → [en] + Verb",
    rules: [
      "'y' replaces places (à Paris → j'y vais) and 'à + thing' (Je pense à ce projet → J'y pense).",
      "'en' replaces 'de + thing' and quantities (Je veux du café → J'en veux; J'ai deux frères → J'en ai deux).",
      "With 'à + person' for verbs like parler/téléphoner, use 'lui/leur' (Je lui parle), not 'y'.",
    ],
    examples: [
      { sentence: "Tu vas au marché ? Oui, j'y vais maintenant.", translation: "Are you going to the market? Yes, I am going there now." },
      { sentence: "Des pommes ? J'en ai acheté trois.", translation: "Apples? I bought three of them." },
    ],
    commonMistakes: [
      { wrong: "J'ai besoin de ce livre, je le besoin.", right: "J'ai besoin de ce livre, j'en ai besoin.", why: "'avoir besoin de' requires 'en' to replace 'de + noun'." },
    ],
    quickChecks: [
      {
        prompt: "Replace 'à ce film': Je pense souvent à ce film →",
        options: ["Je le pense souvent.", "J'en pense souvent.", "J'y pense souvent.", "Je lui pense souvent."],
        correct: 2,
        explanation: "'penser à + thing' is replaced by 'y'.",
      },
    ],
  },
  {
    id: "fr-b2-subjonctif",
    languageCode: "fr-FR",
    level: "B2",
    category: "verbs-tenses",
    title: "Le Subjonctif Présent",
    summary: "Use the subjunctive after expressions of necessity, wish, emotion, doubt, and conjunctions like bien que, avant que, and pour que.",
    pattern: "Il faut que / Bien que / Pour que + Subject + Subjunctive",
    rules: [
      "Regular stem comes from the 3rd-person plural present (ils parlent → parl-) + -e, -es, -e, -ions, -iez, -ent.",
      "Key irregular stems: être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache).",
      "Contrast: 'après que' traditionally takes indicative, whereas 'avant que' and 'bien que' require subjunctive.",
    ],
    examples: [
      { sentence: "Il faut que nous fassions attention aux détails.", translation: "We need to pay attention to the details." },
      { sentence: "Bien qu'il soit tard, il continue à travailler.", translation: "Although it is late, he keeps working." },
    ],
    commonMistakes: [
      { wrong: "Bien qu'il est fatigué, il vient.", right: "Bien qu'il soit fatigué, il vient.", why: "'bien que' always triggers the subjunctive." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Je veux que tu ___ la vérité (savoir).",
        options: ["sais", "saches", "sauras", "savais"],
        correct: 1,
        explanation: "'vouloir que' triggers the subjunctive; 'savoir' has irregular stem 'sach-'.",
      },
    ],
  },
  {
    id: "fr-c1-relative-pronouns",
    languageCode: "fr-FR",
    level: "C1",
    category: "connectors-style",
    title: "Complex Relative Pronouns (dont, auquel, lequel)",
    summary: "Link clauses smoothly with 'dont' for 'de' phrases and 'auquel/duquel/lequel' after prepositions.",
    pattern: "dont = de + antecedent | auquel/à laquelle/auxquels = à + antecedent",
    rules: [
      "Use 'dont' whenever the verb or noun requires 'de' (parler de, avoir besoin de, la raison de).",
      "After prepositions like avec, pour, sur, dans, use 'lequel/laquelle/lesquels/lesquelles' for things (and 'qui' for people).",
      "Contract à + lequel → auquel, de + lequel → duquel.",
    ],
    examples: [
      { sentence: "Voici l'article dont je t'ai parlé.", translation: "Here is the article I told you about." },
      { sentence: "C'est une question à laquelle il est difficile de répondre.", translation: "It is a question that is difficult to answer." },
    ],
    commonMistakes: [
      { wrong: "Le film que je t'ai parlé était superbe.", right: "Le film dont je t'ai parlé était superbe.", why: "'parler de' requires 'dont', not 'que'." },
    ],
    quickChecks: [
      {
        prompt: "Complete: Le projet ___ nous participons démarre en mai.",
        options: ["dont", "que", "auquel", "où"],
        correct: 2,
        explanation: "'participer à' + masculine singular 'projet' → 'auquel'.",
      },
    ],
  },
  {
    id: "fr-c2-concession-inversion",
    languageCode: "fr-FR",
    level: "C2",
    category: "connectors-style",
    title: "Formal Concession & Stylistic Inversion",
    summary: "Elevated French prose uses subject-verb inversion after adverbs like aussi, peut-être, à peine, and refined concessive structures.",
    pattern: "Aussi + Verb + Subject (Therefore...) | Quand bien même + Conditional",
    rules: [
      "Sentence-initial 'Aussi' + inversion means 'Therefore / Consequently', not 'Also'.",
      "After 'peut-être', 'sans doute', 'à peine', and 'encore', formal writing inverts subject and verb.",
      "Use 'quand bien même' + conditional for emphatic 'even if'.",
    ],
    examples: [
      { sentence: "Aussi convient-il de réexaminer ces hypothèses.", translation: "Consequently, it is appropriate to re-examine these hypotheses." },
      { sentence: "À peine fut-il arrivé que la réunion commença.", translation: "Scarcely had he arrived when the meeting began." },
    ],
    commonMistakes: [
      { wrong: "Aussi il convient de vérifier.", right: "Aussi convient-il de vérifier.", why: "Consecutive 'Aussi' at the start of a clause requires inversion." },
    ],
    quickChecks: [
      {
        prompt: "What does 'Aussi devons-nous agir vite' mean?",
        options: [
          "We also act quickly.",
          "Therefore, we must act quickly.",
          "Although we act quickly.",
          "Hardly had we acted quickly.",
        ],
        correct: 1,
        explanation: "Sentence-initial 'Aussi' with inversion expresses consequence ('Therefore').",
      },
    ],
  },
];
