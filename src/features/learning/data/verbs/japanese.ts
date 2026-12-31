import { rows, type LanguageVerbBank, type VerbEntry } from "./types.ts";

interface JapaneseVerbSpec {
  id: string;
  infinitive: string;
  meaning: string;
  regular: boolean;
  masuStem: string;
  te: string;
  plainPast: string;
  plainNeg: string;
  potential: string;
  volitional: string;
  conditionalBa: string;
  passive: string;
  causative: string;
  causativePassive: string;
  honorific: string;
  humble: string;
  example: { sentence: string; translation: string };
}

function buildJapaneseVerb(s: JapaneseVerbSpec): VerbEntry {
  return {
    id: s.id,
    infinitive: s.infinitive,
    meaning: s.meaning,
    languageCode: "ja-JP",
    regular: s.regular,
    example: s.example,
    conjugations: {
      masu: rows([
        ["Polite present", `${s.masuStem}ます`],
        ["Polite question", `${s.masuStem}ますか`],
        ["Polite let's", `${s.masuStem}ましょう`],
        ["Dictionary (plain)", s.infinitive],
      ]),
      masen: rows([
        ["Polite negative", `${s.masuStem}ません`],
        ["Polite past neg.", `${s.masuStem}ませんでした`],
        ["Plain negative", s.plainNeg],
        ["Please don't", `${s.plainNeg}でください`],
      ]),
      mashita: rows([
        ["Polite past", `${s.masuStem}ました`],
        ["Polite past neg.", `${s.masuStem}ませんでした`],
        ["Plain past", s.plainPast],
        ["Experience", `${s.plainPast}ことがあります`],
      ]),
      te_form: rows([
        ["Te-form", s.te],
        ["Please do", `${s.te}ください`],
        ["Ongoing (ている)", `${s.te}います`],
        ["May I...?", `${s.te}もいいですか`],
      ]),
      plain_ta: rows([
        ["Plain past (た)", s.plainPast],
        ["Should do", `${s.plainPast}ほうがいい`],
        ["If / when (たら)", `${s.plainPast}ら`],
        ["After doing", `${s.plainPast}あとで`],
      ]),
      potential: rows([
        ["Plain potential", s.potential],
        ["Polite potential", `${s.potential.slice(0, -1)}ます`],
        ["Polite neg. potential", `${s.potential.slice(0, -1)}ません`],
        ["Plain neg. potential", `${s.potential.slice(0, -1)}ない`],
      ]),
      volitional: rows([
        ["Plain volitional", s.volitional],
        ["Polite volitional", `${s.masuStem}ましょう`],
        ["Intend to", `${s.volitional}と思う`],
        ["Try to", `${s.volitional}とする`],
      ]),
      conditional_ba: rows([
        ["Conditional (ば)", s.conditionalBa],
        ["If ... (たら)", `${s.plainPast}ら`],
        ["Even if (ても)", `${s.te}も`],
        ["Unless (なければ)", `${s.plainNeg.slice(0, -1)}ければ`],
      ]),
      passive: rows([
        ["Plain passive", s.passive],
        ["Polite passive", `${s.passive.slice(0, -1)}ます`],
        ["Past passive", `${s.passive.slice(0, -1)}た`],
        ["Neg. passive", `${s.passive.slice(0, -1)}ない`],
      ]),
      causative: rows([
        ["Plain causative", s.causative],
        ["Polite causative", `${s.causative.slice(0, -1)}ます`],
        ["Please let me", `${s.causative.slice(0, -1)}てください`],
        ["Past causative", `${s.causative.slice(0, -1)}た`],
      ]),
      causative_passive: rows([
        ["Plain caus.-pass.", s.causativePassive],
        ["Polite caus.-pass.", `${s.causativePassive.slice(0, -1)}ます`],
        ["Past caus.-pass.", `${s.causativePassive.slice(0, -1)}た`],
        ["Polite past", `${s.causativePassive.slice(0, -1)}ました`],
      ]),
      keigo: rows([
        ["Honorific (尊敬語)", s.honorific],
        ["Humble (謙譲語)", s.humble],
        ["Polite request", `${s.te}いただけますか`],
        ["Formal apology/ask", `${s.causative.slice(0, -1)}ていただきます`],
      ]),
    },
  };
}

export const japaneseVerbBank: LanguageVerbBank = {
  languageCode: "ja-JP",
  tensesByLevel: {
    A1: [
      { id: "masu", label: "Polite Present", nativeLabel: "ます形", usage: "Standard polite non-past for daily conversation and future plans.", level: "A1" },
      { id: "masen", label: "Polite Negative", nativeLabel: "ません形", usage: "Polite negation for present habits and future refusals.", level: "A1" },
    ],
    A2: [
      { id: "mashita", label: "Polite Past", nativeLabel: "ました形", usage: "Polite completed past events and experiences.", level: "A2" },
      { id: "te_form", label: "Te-form", nativeLabel: "て形", usage: "Chaining actions, making requests (てください), and progressive (ています).", level: "A2" },
    ],
    B1: [
      { id: "plain_ta", label: "Plain Past & Clauses", nativeLabel: "た形・普通形", usage: "Advice (たほうがいい), conditionals (たら), and embedded clauses.", level: "B1" },
      { id: "potential", label: "Potential Form", nativeLabel: "可能形", usage: "Expressing ability or possibility ('can do').", level: "B1" },
    ],
    B2: [
      { id: "volitional", label: "Volitional Form", nativeLabel: "意向形", usage: "Intentions (〜ようと思う) and casual invitations.", level: "B2" },
      { id: "conditional_ba", label: "Conditional (ば)", nativeLabel: "ば形・条件形", usage: "General conditions, hypotheses, and logical consequences.", level: "B2" },
    ],
    C1: [
      { id: "passive", label: "Passive Form", nativeLabel: "受身形", usage: "Objective news reporting and indirect/adversative passives.", level: "C1" },
      { id: "causative", label: "Causative Form", nativeLabel: "使役形", usage: "Making or letting someone do something, and polite permission.", level: "C1" },
    ],
    C2: [
      { id: "causative_passive", label: "Causative-Passive", nativeLabel: "使役受身形", usage: "Being compelled or made to do something.", level: "C2" },
      { id: "keigo", label: "Honorific & Humble", nativeLabel: "敬語（尊敬語・謙譲語）", usage: "Executive, diplomatic, and high-register Japanese deference.", level: "C2" },
    ],
  },
  verbs: [
    buildJapaneseVerb({
      id: "ja-suru", infinitive: "する", meaning: "to do", regular: false,
      masuStem: "し", te: "して", plainPast: "した", plainNeg: "しない",
      potential: "できる", volitional: "しよう", conditionalBa: "すれば",
      passive: "される", causative: "させる", causativePassive: "させられる",
      honorific: "なさる", humble: "いたす",
      example: { sentence: "明日までに確認いたします。", translation: "I will humbly confirm it by tomorrow." },
    }),
    buildJapaneseVerb({
      id: "ja-iku", infinitive: "行く", meaning: "to go", regular: false,
      masuStem: "行き", te: "行って", plainPast: "行った", plainNeg: "行かない",
      potential: "行ける", volitional: "行こう", conditionalBa: "行けば",
      passive: "行かれる", causative: "行かせる", causativePassive: "行かせられる",
      honorific: "いらっしゃる", humble: "まいる",
      example: { sentence: "来週、京都へ参ります。", translation: "Next week I will go to Kyoto (humble)." },
    }),
    buildJapaneseVerb({
      id: "ja-kuru", infinitive: "来る", meaning: "to come", regular: false,
      masuStem: "来", te: "来て", plainPast: "来た", plainNeg: "来ない",
      potential: "来られる", volitional: "来よう", conditionalBa: "来れば",
      passive: "来られる", causative: "来させる", causativePassive: "来させられる",
      honorific: "いらっしゃる", humble: "まいる",
      example: { sentence: "先生はまもなくいらっしゃいます。", translation: "The teacher will arrive shortly (honorific)." },
    }),
    buildJapaneseVerb({
      id: "ja-taberu", infinitive: "食べる", meaning: "to eat", regular: true,
      masuStem: "食べ", te: "食べて", plainPast: "食べた", plainNeg: "食べない",
      potential: "食べられる", volitional: "食べよう", conditionalBa: "食べれば",
      passive: "食べられる", causative: "食べさせる", causativePassive: "食べさせられる",
      honorific: "召し上がる", humble: "いただく",
      example: { sentence: "どうぞ温かいお茶を召し上がってください。", translation: "Please enjoy the warm tea (honorific)." },
    }),
    buildJapaneseVerb({
      id: "ja-hanasu", infinitive: "話す", meaning: "to speak", regular: true,
      masuStem: "話し", te: "話して", plainPast: "話した", plainNeg: "話さない",
      potential: "話せる", volitional: "話そう", conditionalBa: "話せば",
      passive: "話される", causative: "話させる", causativePassive: "話させられる",
      honorific: "お話しになる", humble: "申し上げる",
      example: { sentence: "日本語が少しずつ話せるようになりました。", translation: "I have gradually become able to speak Japanese." },
    }),
    buildJapaneseVerb({
      id: "ja-kaku", infinitive: "書く", meaning: "to write", regular: true,
      masuStem: "書き", te: "書いて", plainPast: "書いた", plainNeg: "書かない",
      potential: "書ける", volitional: "書こう", conditionalBa: "書けば",
      passive: "書かれる", causative: "書かせる", causativePassive: "書かせられる",
      honorific: "お書きになる", humble: "お書きする",
      example: { sentence: "この本は百年前に書かれました。", translation: "This book was written a hundred years ago." },
    }),
    buildJapaneseVerb({
      id: "ja-yomu", infinitive: "読む", meaning: "to read", regular: true,
      masuStem: "読み", te: "読んで", plainPast: "読んだ", plainNeg: "読まない",
      potential: "読める", volitional: "読もう", conditionalBa: "読めば",
      passive: "読まれる", causative: "読ませる", causativePassive: "読ませられる",
      honorific: "お読みになる", humble: "拝読する",
      example: { sentence: "ご提案書を拝読いたしました。", translation: "I have humbly read your proposal." },
    }),
    buildJapaneseVerb({
      id: "ja-miru", infinitive: "見る", meaning: "to see / look", regular: true,
      masuStem: "見", te: "見て", plainPast: "見た", plainNeg: "見ない",
      potential: "見られる", volitional: "見よう", conditionalBa: "見れば",
      passive: "見られる", causative: "見させる", causativePassive: "見させられる",
      honorific: "ご覧になる", humble: "拝見する",
      example: { sentence: "添付の資料をご覧いただけますでしょうか。", translation: "Could you kindly look at the attached document?" },
    }),
    buildJapaneseVerb({
      id: "ja-nomu", infinitive: "飲む", meaning: "to drink", regular: false,
      masuStem: "飲み", te: "飲んで", plainPast: "飲んだ", plainNeg: "飲まない",
      potential: "飲める", volitional: "飲もう", conditionalBa: "飲めば",
      passive: "飲まれる", causative: "飲ませる", causativePassive: "飲ませられる",
      honorific: "召し上がる", humble: "いただく",
      example: { sentence: "毎朝あたたかいお茶を飲みます。", translation: "Every morning I drink warm tea." },
    }),
    buildJapaneseVerb({
      id: "ja-kiku", infinitive: "聞く", meaning: "to listen / ask", regular: false,
      masuStem: "聞き", te: "聞いて", plainPast: "聞いた", plainNeg: "聞かない",
      potential: "聞ける", volitional: "聞こう", conditionalBa: "聞けば",
      passive: "聞かれる", causative: "聞かせる", causativePassive: "聞かせられる",
      honorific: "お聞きになる", humble: "伺う",
      example: { sentence: "詳しいお話を伺いたいと存じます。", translation: "I would like to humbly hear the details." },
    }),
    buildJapaneseVerb({
      id: "ja-kau", infinitive: "買う", meaning: "to buy", regular: false,
      masuStem: "買い", te: "買って", plainPast: "買った", plainNeg: "買わない",
      potential: "買える", volitional: "買おう", conditionalBa: "買えば",
      passive: "買われる", causative: "買わせる", causativePassive: "買わせられる",
      honorific: "お買いになる", humble: "購入いたす",
      example: { sentence: "駅で切符を買ってから乗ります。", translation: "I buy a ticket at the station and then board." },
    }),
    buildJapaneseVerb({
      id: "ja-matsu", infinitive: "待つ", meaning: "to wait", regular: false,
      masuStem: "待ち", te: "待って", plainPast: "待った", plainNeg: "待たない",
      potential: "待てる", volitional: "待とう", conditionalBa: "待てば",
      passive: "待たれる", causative: "待たせる", causativePassive: "待たせられる",
      honorific: "お待ちになる", humble: "お待ちいたす",
      example: { sentence: "少しお待ちいただけますか。", translation: "Could you wait a moment, please?" },
    }),
    buildJapaneseVerb({
      id: "ja-tsukuru", infinitive: "作る", meaning: "to make / create", regular: false,
      masuStem: "作り", te: "作って", plainPast: "作った", plainNeg: "作らない",
      potential: "作れる", volitional: "作ろう", conditionalBa: "作れば",
      passive: "作られる", causative: "作らせる", causativePassive: "作らせられる",
      honorific: "お作りになる", humble: "作成いたす",
      example: { sentence: "新しい資料を作成いたしました。", translation: "I have prepared the new materials." },
    }),
    buildJapaneseVerb({
      id: "ja-oshieru", infinitive: "教える", meaning: "to teach / tell", regular: true,
      masuStem: "教え", te: "教えて", plainPast: "教えた", plainNeg: "教えない",
      potential: "教えられる", volitional: "教えよう", conditionalBa: "教えれば",
      passive: "教えられる", causative: "教えさせる", causativePassive: "教えさせられる",
      honorific: "お教えになる", humble: "お伝えいたす",
      example: { sentence: "おすすめの店を教えてくれますか。", translation: "Could you tell me a shop you recommend?" },
    }),
    buildJapaneseVerb({
      id: "ja-wakaru", infinitive: "分かる", meaning: "to understand", regular: false,
      masuStem: "分かり", te: "分かって", plainPast: "分かった", plainNeg: "分からない",
      potential: "分かり得る", volitional: "分かろう", conditionalBa: "分かれば",
      passive: "分かられる", causative: "分からせる", causativePassive: "分からせられる",
      honorific: "ご理解になる", humble: "承知いたす",
      example: { sentence: "ご説明がよく分かりました。", translation: "I understood your explanation clearly." },
    }),
    buildJapaneseVerb({
      id: "ja-au", infinitive: "会う", meaning: "to meet", regular: false,
      masuStem: "会い", te: "会って", plainPast: "会った", plainNeg: "会わない",
      potential: "会える", volitional: "会おう", conditionalBa: "会えば",
      passive: "会われる", causative: "会わせる", causativePassive: "会わせられる",
      honorific: "お会いになる", humble: "お目にかかる",
      example: { sentence: "来週お目にかかれるのを楽しみにしております。", translation: "I look forward to meeting you next week." },
    }),
  ],
};
