import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface EnglishVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  base: string;
  third: string;
  ing: string;
  past: string;
  pp: string;
  presentSimple?: [string, string, string, string, string];
  pastSimple?: [string, string, string, string, string];
  example: { sentence: string; translation: string };
}

const EN_P = ["I", "you", "he/she/it", "we", "they"] as const;
const BE_PRES = ["am", "are", "is", "are", "are"] as const;
const BE_PAST = ["was", "were", "was", "were", "were"] as const;
const HAVE_PRES = ["have", "have", "has", "have", "have"] as const;

function buildEnglishVerb(s: EnglishVerbSpec): VerbEntry {
  const pres = s.presentSimple ?? [s.base, s.base, s.third, s.base, s.base];
  const past = s.pastSimple ?? [s.past, s.past, s.past, s.past, s.past];

  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "en-GB",
    regular: s.regular,
    example: s.example,
    conjugations: {
      present_simple: rows(EN_P.map((p, i) => [p, pres[i]])),
      present_continuous: rows(EN_P.map((p, i) => [p, `${BE_PRES[i]} ${s.ing}`])),
      past_simple: rows(EN_P.map((p, i) => [p, past[i]])),
      past_continuous: rows(EN_P.map((p, i) => [p, `${BE_PAST[i]} ${s.ing}`])),
      future_will: rows(EN_P.map((p) => [p, `will ${s.base}`])),
      present_perfect: rows(EN_P.map((p, i) => [p, `${HAVE_PRES[i]} ${s.pp}`])),
      second_conditional: rows(EN_P.map((p) => [p, `would ${s.base}`])),
      past_perfect: rows(EN_P.map((p) => [p, `had ${s.pp}`])),
      present_perfect_cont: rows(EN_P.map((p, i) => [p, `${HAVE_PRES[i]} been ${s.ing}`])),
      passive_present: rows([
        ["it", `is ${s.pp}`],
        ["they", `are ${s.pp}`],
        ["we", `are ${s.pp}`],
        ["you", `are ${s.pp}`],
      ]),
      future_perfect: rows(EN_P.map((p) => [p, `will have ${s.pp}`])),
      third_conditional: rows(EN_P.map((p) => [p, `would have ${s.pp}`])),
      future_perfect_cont: rows(EN_P.map((p) => [p, `will have been ${s.ing}`])),
      mandative_subjunctive: rows([
        ["that I", s.base],
        ["that he/she", s.base],
        ["that we", s.base],
        ["that they", s.base],
      ]),
    },
  };
}

export const englishVerbBank: LanguageVerbBank = {
  languageCode: "en-GB",
  tensesByLevel: {
    A1: [
      { id: "present_simple", label: "Present Simple", nativeLabel: "Present Simple", usage: "Habits, routines, and permanent facts.", level: "A1" },
      { id: "present_continuous", label: "Present Continuous", nativeLabel: "Present Continuous", usage: "Actions happening right now or temporary arrangements.", level: "A1" },
    ],
    A2: [
      { id: "past_simple", label: "Past Simple", nativeLabel: "Past Simple", usage: "Finished actions at a specific time in the past.", level: "A2" },
      { id: "past_continuous", label: "Past Continuous", nativeLabel: "Past Continuous", usage: "Ongoing past background interrupted by another event.", level: "A2" },
      { id: "future_will", label: "Future (will)", nativeLabel: "Future Simple", usage: "Spontaneous decisions, promises, and predictions.", level: "A2" },
    ],
    B1: [
      { id: "present_perfect", label: "Present Perfect", nativeLabel: "Present Perfect", usage: "Life experiences and past actions connected to the present.", level: "B1" },
      { id: "second_conditional", label: "Conditional (would)", nativeLabel: "Present Conditional", usage: "Hypothetical situations and polite suggestions.", level: "B1" },
    ],
    B2: [
      { id: "past_perfect", label: "Past Perfect", nativeLabel: "Past Perfect", usage: "Actions completed before another point in the past.", level: "B2" },
      { id: "present_perfect_cont", label: "Present Perfect Continuous", nativeLabel: "Present Perfect Continuous", usage: "Ongoing activities that started in the past and continue now.", level: "B2" },
      { id: "passive_present", label: "Present Passive", nativeLabel: "Passive Voice", usage: "Objective, process-oriented statements in formal writing.", level: "B2" },
    ],
    C1: [
      { id: "future_perfect", label: "Future Perfect", nativeLabel: "Future Perfect", usage: "Actions that will be finished before a future deadline.", level: "C1" },
      { id: "third_conditional", label: "Past Conditional", nativeLabel: "Would have + Past Participle", usage: "Counterfactual past outcomes and analytical hindsight.", level: "C1" },
    ],
    C2: [
      { id: "future_perfect_cont", label: "Future Perfect Continuous", nativeLabel: "Future Perfect Continuous", usage: "Duration of an ongoing activity measured up to a future point.", level: "C2" },
      { id: "mandative_subjunctive", label: "Mandative Subjunctive", nativeLabel: "Formal Subjunctive", usage: "Formal legal, policy, and executive proposals (recommend that he be...).", level: "C2" },
    ],
  },
  verbs: [
    buildEnglishVerb({
      id: "en-be", infinitive: "to be", meaning: "state of being", regular: false,
      base: "be", third: "is", ing: "being", past: "was", pp: "been",
      presentSimple: ["am", "are", "is", "are", "are"],
      pastSimple: ["was", "were", "was", "were", "were"],
      example: { sentence: "It is essential that every delegate be informed early.", translation: "Uses the mandative subjunctive 'be'." },
    }),
    buildEnglishVerb({
      id: "en-have", infinitive: "to have", meaning: "possession / experience", regular: false,
      base: "have", third: "has", ing: "having", past: "had", pp: "had",
      example: { sentence: "By Friday we will have had three full rehearsals.", translation: "Future Perfect of 'to have'." },
    }),
    buildEnglishVerb({
      id: "en-go", infinitive: "to go", meaning: "movement / travel", regular: false,
      base: "go", third: "goes", ing: "going", past: "went", pp: "gone",
      example: { sentence: "They had already gone before the announcement arrived.", translation: "Past Perfect with irregular 'gone'." },
    }),
    buildEnglishVerb({
      id: "en-do", infinitive: "to do", meaning: "action / performance", regular: false,
      base: "do", third: "does", ing: "doing", past: "did", pp: "done",
      example: { sentence: "Everything is done transparently and on schedule.", translation: "Present Passive with 'done'." },
    }),
    buildEnglishVerb({
      id: "en-speak", infinitive: "to speak", meaning: "spoken communication", regular: false,
      base: "speak", third: "speaks", ing: "speaking", past: "spoke", pp: "spoken",
      example: { sentence: "She has been speaking with regional partners all week.", translation: "Present Perfect Continuous." },
    }),
    buildEnglishVerb({
      id: "en-write", infinitive: "to write", meaning: "composing text", regular: false,
      base: "write", third: "writes", ing: "writing", past: "wrote", pp: "written",
      example: { sentence: "Had we known earlier, we would have written a joint brief.", translation: "Third Conditional with 'written'." },
    }),
    buildEnglishVerb({
      id: "en-take", infinitive: "to take", meaning: "carry / accept / require", regular: false,
      base: "take", third: "takes", ing: "taking", past: "took", pp: "taken",
      example: { sentence: "Every precaution is taken before launch.", translation: "Present Passive with 'taken'." },
    }),
    buildEnglishVerb({
      id: "en-work", infinitive: "to work", meaning: "employment / effort", regular: true,
      base: "work", third: "works", ing: "working", past: "worked", pp: "worked",
      example: { sentence: "By June I will have been working here for five years.", translation: "Future Perfect Continuous." },
    }),
    buildEnglishVerb({
      id: "en-make", infinitive: "to make", meaning: "create / produce / cause", regular: false,
      base: "make", third: "makes", ing: "making", past: "made", pp: "made",
      example: { sentence: "She made a clear case for the redesign.", translation: "Past Simple with irregular 'made'." },
    }),
    buildEnglishVerb({
      id: "en-know", infinitive: "to know", meaning: "be aware of / understand", regular: false,
      base: "know", third: "knows", ing: "knowing", past: "knew", pp: "known",
      example: { sentence: "If I had known earlier, I would have called.", translation: "Third Conditional with 'known'." },
    }),
    buildEnglishVerb({
      id: "en-see", infinitive: "to see", meaning: "perceive / meet / understand", regular: false,
      base: "see", third: "sees", ing: "seeing", past: "saw", pp: "seen",
      example: { sentence: "Rarely have we seen such steady progress.", translation: "Present Perfect with 'seen'." },
    }),
    buildEnglishVerb({
      id: "en-give", infinitive: "to give", meaning: "hand over / provide", regular: false,
      base: "give", third: "gives", ing: "giving", past: "gave", pp: "given",
      example: { sentence: "Citizens are given clear context alongside the data.", translation: "Present Passive with 'given'." },
    }),
    buildEnglishVerb({
      id: "en-come", infinitive: "to come", meaning: "arrive / approach", regular: false,
      base: "come", third: "comes", ing: "coming", past: "came", pp: "come",
      example: { sentence: "They have come from all across the region.", translation: "Present Perfect with 'come'." },
    }),
    buildEnglishVerb({
      id: "en-think", infinitive: "to think", meaning: "believe / consider", regular: false,
      base: "think", third: "thinks", ing: "thinking", past: "thought", pp: "thought",
      example: { sentence: "We thought the proposal deserved a second look.", translation: "Past Simple with 'thought'." },
    }),
    buildEnglishVerb({
      id: "en-find", infinitive: "to find", meaning: "discover / locate", regular: false,
      base: "find", third: "finds", ing: "finding", past: "found", pp: "found",
      example: { sentence: "Researchers have found a strong link with sleep.", translation: "Present Perfect with 'found'." },
    }),
    buildEnglishVerb({
      id: "en-build", infinitive: "to build", meaning: "construct / develop", regular: false,
      base: "build", third: "builds", ing: "building", past: "built", pp: "built",
      example: { sentence: "New cycle lanes are being built downtown.", translation: "Passive with 'built'." },
    }),
  ],
};
