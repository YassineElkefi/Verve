import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface RussianVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  impfInf: string;
  present: [string, string, string, string, string, string];
  imperative: [string, string, string, string];
  pastImpf: [string, string, string, string];
  pastPerf: [string, string, string, string];
  futureSimple: [string, string, string, string, string, string];
  activePart: [string, string, string, string];
  passivePart: [string, string, string, string];
  verbalAdv: [string, string, string, string];
  reflPassive: [string, string, string, string];
  shortPassive: [string, string, string, string];
  example: { sentence: string; translation: string };
}

const RU_P = ["я", "ты", "он/она", "мы", "вы", "они"] as const;
const RU_PAST = ["он (м.)", "она (ж.)", "оно (ср.)", "мы/вы/они"] as const;
const BUDU = ["буду", "будешь", "будет", "будем", "будете", "будут"] as const;

function buildRussianVerb(s: RussianVerbSpec): VerbEntry {
  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "ru-RU",
    regular: s.regular,
    example: s.example,
    conjugations: {
      present: rows(RU_P.map((p, i) => [p, s.present[i]])),
      imperative: rows([
        ["ты", s.imperative[0]],
        ["вы", s.imperative[1]],
        ["давай (мы)", s.imperative[2]],
        ["пусть (он/она)", s.imperative[3]],
      ]),
      past_impf: rows(RU_PAST.map((p, i) => [p, s.pastImpf[i]])),
      past_perf: rows(RU_PAST.map((p, i) => [p, s.pastPerf[i]])),
      future_comp: rows(RU_P.map((p, i) => [p, `${BUDU[i]} ${s.impfInf}`])),
      future_simple: rows(RU_P.map((p, i) => [p, s.futureSimple[i]])),
      conditional: rows(RU_PAST.map((p, i) => [p, `${s.pastPerf[i]} бы`])),
      active_participle: rows([
        ["наст. (м.)", s.activePart[0]],
        ["наст. (ж.)", s.activePart[1]],
        ["прош. (м.)", s.activePart[2]],
        ["прош. (мн.)", s.activePart[3]],
      ]),
      passive_participle: rows([
        ["наст. (м.)", s.passivePart[0]],
        ["наст. (мн.)", s.passivePart[1]],
        ["прош. (м.)", s.passivePart[2]],
        ["прош. (ж.)", s.passivePart[3]],
      ]),
      verbal_adverb: rows([
        ["НСВ (simultaneous)", s.verbalAdv[0]],
        ["СВ (prior)", s.verbalAdv[1]],
        ["отриц. (НСВ)", s.verbalAdv[2]],
        ["отриц. (СВ)", s.verbalAdv[3]],
      ]),
      reflexive_passive: rows([
        ["он/она (наст.)", s.reflPassive[0]],
        ["они (наст.)", s.reflPassive[1]],
        ["оно (прош.)", s.reflPassive[2]],
        ["они (прош.)", s.reflPassive[3]],
      ]),
      short_passive: rows([
        ["он (м.)", s.shortPassive[0]],
        ["она (ж.)", s.shortPassive[1]],
        ["оно (ср.)", s.shortPassive[2]],
        ["они (мн.)", s.shortPassive[3]],
      ]),
    },
  };
}

export const russianVerbBank: LanguageVerbBank = {
  languageCode: "ru-RU",
  tensesByLevel: {
    A1: [
      { id: "present", label: "Present", nativeLabel: "Настоящее время", usage: "Current actions and everyday habits (imperfective verbs).", level: "A1" },
      { id: "imperative", label: "Imperative", nativeLabel: "Повелительное наклонение", usage: "Direct requests and polite instructions (ты / вы).", level: "A1" },
    ],
    A2: [
      { id: "past_impf", label: "Past Imperfective", nativeLabel: "Прошедшее (НСВ)", usage: "Ongoing process, repeated past habits, or general experience.", level: "A2" },
      { id: "past_perf", label: "Past Perfective", nativeLabel: "Прошедшее (СВ)", usage: "Single completed past result (marked for gender/number).", level: "A2" },
    ],
    B1: [
      { id: "future_comp", label: "Compound Future", nativeLabel: "Будущее сложное (НСВ)", usage: "Ongoing or repeated future actions (буду + imperfective infinitive).", level: "B1" },
      { id: "future_simple", label: "Simple Future", nativeLabel: "Будущее простое (СВ)", usage: "Completed future results using perfective conjugation.", level: "B1" },
    ],
    B2: [
      { id: "conditional", label: "Conditional Mood", nativeLabel: "Сослагательное наклонение", usage: "Hypotheticals, wishes, and polite requests (past + бы).", level: "B2" },
      { id: "active_participle", label: "Active Participles", nativeLabel: "Действительные причастия", usage: "Formal relative clauses condensed into participial phrases.", level: "B2" },
    ],
    C1: [
      { id: "passive_participle", label: "Passive Participles", nativeLabel: "Страдательные причастия", usage: "Academic, official, and journalistic passive attributes.", level: "C1" },
      { id: "verbal_adverb", label: "Verbal Adverbs", nativeLabel: "Деепричастия", usage: "Simultaneous or prior secondary actions sharing the main subject.", level: "C1" },
    ],
    C2: [
      { id: "reflexive_passive", label: "Reflexive Passive", nativeLabel: "Возвратный пассив (-ся)", usage: "Impersonal institutional and scientific passive prose.", level: "C2" },
      { id: "short_passive", label: "Short Passive Participles", nativeLabel: "Краткие страдательные причастия", usage: "Crisp formal conclusions and legal/diplomatic statements.", level: "C2" },
    ],
  },
  verbs: [
    buildRussianVerb({
      id: "ru-delat", infinitive: "делать / сделать", meaning: "to do / make", regular: true, impfInf: "делать",
      present: ["делаю", "делаешь", "делает", "делаем", "делаете", "делают"],
      imperative: ["делай!", "делайте!", "давай делать", "пусть делает"],
      pastImpf: ["делал", "делала", "делало", "делали"],
      pastPerf: ["сделал", "сделала", "сделало", "сделали"],
      futureSimple: ["сделаю", "сделаешь", "сделает", "сделаем", "сделаете", "сделают"],
      activePart: ["делающий", "делающая", "сделавший", "сделавшие"],
      passivePart: ["делаемый", "делаемые", "сделанный", "сделанная"],
      verbalAdv: ["делая", "сделав", "не делая", "не сделав"],
      reflPassive: ["делается", "делаются", "делалось", "делались"],
      shortPassive: ["сделан", "сделана", "сделано", "сделаны"],
      example: { sentence: "Работа сделана качественно и в срок.", translation: "The work has been done with quality and on time." },
    }),
    buildRussianVerb({
      id: "ru-govorit", infinitive: "говорить / сказать", meaning: "to speak / say", regular: false, impfInf: "говорить",
      present: ["говорю", "говоришь", "говорит", "говорим", "говорите", "говорят"],
      imperative: ["говори!", "говорите!", "давай говорить", "пусть говорит"],
      pastImpf: ["говорил", "говорила", "говорило", "говорили"],
      pastPerf: ["сказал", "сказала", "сказало", "сказали"],
      futureSimple: ["скажу", "скажешь", "скажет", "скажем", "скажете", "скажут"],
      activePart: ["говорящий", "говорящая", "сказавший", "сказавшие"],
      passivePart: ["обсуждаемый", "обсуждаемые", "сказанный", "сказанная"],
      verbalAdv: ["говоря", "сказав", "не говоря", "не сказав"],
      reflPassive: ["говорится", "говорятся", "говорилось", "говорились"],
      shortPassive: ["сказан", "сказана", "сказано", "сказаны"],
      example: { sentence: "В отчёте говорится о новых приоритетах.", translation: "The report speaks of new priorities." },
    }),
    buildRussianVerb({
      id: "ru-pisat", infinitive: "писать / написать", meaning: "to write", regular: false, impfInf: "писать",
      present: ["пишу", "пишешь", "пишет", "пишем", "пишете", "пишут"],
      imperative: ["пиши!", "пишите!", "давай писать", "пусть пишет"],
      pastImpf: ["писал", "писала", "писало", "писали"],
      pastPerf: ["написал", "написала", "написало", "написали"],
      futureSimple: ["напишу", "напишешь", "напишет", "напишем", "напишете", "напишут"],
      activePart: ["пишущий", "пишущая", "написавший", "написавшие"],
      passivePart: ["пишущийся", "пишущиеся", "написанный", "написанная"],
      verbalAdv: ["пиша", "написав", "не пиша", "не написав"],
      reflPassive: ["пишется", "пишутся", "писалось", "писались"],
      shortPassive: ["написан", "написана", "написано", "написаны"],
      example: { sentence: "Статья написана ясно и убедительно.", translation: "The article is written clearly and persuasively." },
    }),
    buildRussianVerb({
      id: "ru-chitat", infinitive: "читать / прочитать", meaning: "to read", regular: true, impfInf: "читать",
      present: ["читаю", "читаешь", "читает", "читаем", "читаете", "читают"],
      imperative: ["читай!", "читайте!", "давай читать", "пусть читает"],
      pastImpf: ["читал", "читала", "читало", "читали"],
      pastPerf: ["прочитал", "прочитала", "прочитало", "прочитали"],
      futureSimple: ["прочитаю", "прочитаешь", "прочитает", "прочитаем", "прочитаете", "прочитают"],
      activePart: ["читающий", "читающая", "прочитавший", "прочитавшие"],
      passivePart: ["читаемый", "читаемые", "прочитанный", "прочитанная"],
      verbalAdv: ["читая", "прочитав", "не читая", "не прочитав"],
      reflPassive: ["читается", "читаются", "читалось", "читались"],
      shortPassive: ["прочитан", "прочитана", "прочитано", "прочитаны"],
      example: { sentence: "Прочитав документ, он сразу внёс поправки.", translation: "Having read the document, he immediately made edits." },
    }),
    buildRussianVerb({
      id: "ru-reshat", infinitive: "решать / решить", meaning: "to decide / solve", regular: true, impfInf: "решать",
      present: ["решаю", "решаешь", "решает", "решаем", "решаете", "решают"],
      imperative: ["решай!", "решайте!", "давай решать", "пусть решает"],
      pastImpf: ["решал", "решала", "решало", "решали"],
      pastPerf: ["решил", "решила", "решило", "решили"],
      futureSimple: ["решу", "решишь", "решит", "решим", "решите", "решат"],
      activePart: ["решающий", "решающая", "решивший", "решившие"],
      passivePart: ["решаемый", "решаемые", "решённый", "решённая"],
      verbalAdv: ["решая", "решив", "не решая", "не решив"],
      reflPassive: ["решается", "решаются", "решалось", "решались"],
      shortPassive: ["решён", "решена", "решено", "решены"],
      example: { sentence: "Задача решена благодаря слаженной работе.", translation: "The task has been solved thanks to coordinated work." },
    }),
    buildRussianVerb({
      id: "ru-prinimat", infinitive: "принимать / принять", meaning: "to adopt / accept", regular: false, impfInf: "принимать",
      present: ["принимаю", "принимаешь", "принимает", "принимаем", "принимаете", "принимают"],
      imperative: ["принимай!", "принимайте!", "давай принимать", "пусть принимает"],
      pastImpf: ["принимал", "принимала", "принимало", "принимали"],
      pastPerf: ["принял", "приняла", "приняло", "приняли"],
      futureSimple: ["приму", "примешь", "примет", "примем", "примете", "примут"],
      activePart: ["принимающий", "принимающая", "принявший", "принявшие"],
      passivePart: ["принимаемый", "принимаемые", "принятый", "принятая"],
      verbalAdv: ["принимая", "приняв", "не принимая", "не приняв"],
      reflPassive: ["принимается", "принимаются", "принималось", "принимались"],
      shortPassive: ["принят", "принята", "принято", "приняты"],
      example: { sentence: "Приняв во внимание все доводы, совет утвердил план.", translation: "Having considered all arguments, the council approved the plan." },
    }),
    buildRussianVerb({
      id: "ru-predlagat", infinitive: "предлагать / предложить", meaning: "to propose", regular: true, impfInf: "предлагать",
      present: ["предлагаю", "предлагаешь", "предлагает", "предлагаем", "предлагаете", "предлагают"],
      imperative: ["предлагай!", "предлагайте!", "давай предлагать", "пусть предлагает"],
      pastImpf: ["предлагал", "предлагала", "предлагало", "предлагали"],
      pastPerf: ["предложил", "предложила", "предложило", "предложили"],
      futureSimple: ["предложу", "предложишь", "предложит", "предложим", "предложите", "предложат"],
      activePart: ["предлагающий", "предлагающая", "предложивший", "предложившие"],
      passivePart: ["предлагаемый", "предлагаемые", "предложенный", "предложенная"],
      verbalAdv: ["предлагая", "предложив", "не предлагая", "не предложив"],
      reflPassive: ["предлагается", "предлагаются", "предлагалось", "предлагались"],
      shortPassive: ["предложен", "предложена", "предложено", "предложены"],
      example: { sentence: "Я предложил бы пересмотреть график поставок.", translation: "I would propose revising the delivery schedule." },
    }),
    buildRussianVerb({
      id: "ru-utverzhdat", infinitive: "утверждать / утвердить", meaning: "to approve / confirm", regular: true, impfInf: "утверждать",
      present: ["утверждаю", "утверждаешь", "утверждает", "утверждаем", "утверждаете", "утверждают"],
      imperative: ["утверждай!", "утверждайте!", "давай утверждать", "пусть утверждает"],
      pastImpf: ["утверждал", "утверждала", "утверждало", "утверждали"],
      pastPerf: ["утвердил", "утвердила", "утвердило", "утвердили"],
      futureSimple: ["утвержу", "утвердишь", "утвердит", "утвердим", "утвердите", "утвердят"],
      activePart: ["утверждающий", "утверждающая", "утвердивший", "утвердившие"],
      passivePart: ["утверждаемый", "утверждаемые", "утверждённый", "утверждённая"],
      verbalAdv: ["утверждая", "утвердив", "не утверждая", "не утвердив"],
      reflPassive: ["утверждается", "утверждаются", "утверждалось", "утверждались"],
      shortPassive: ["утверждён", "утверждена", "утверждено", "утверждены"],
      example: { sentence: "Бюджет утверждён на следующий год.", translation: "The budget has been approved for next year." },
    }),
  ],
};
