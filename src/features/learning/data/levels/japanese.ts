import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const japaneseLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["起きて", "wake up and...", "daily-life"],
        ["朝ごはん", "breakfast", "food"],
        ["毎日", "every day", "daily-life"],
        ["ときどき", "sometimes", "daily-life"],
        ["いつも", "always", "daily-life"],
        ["静かな", "quiet (na-adj)", "daily-life"],
        ["好きです", "like", "daily-life"],
        ["趣味", "hobby", "daily-life"],
      ],
      examples: [
        ["朝七時に起きて、コーヒーを飲みます。", "I wake up at seven and drink coffee."],
        ["この公園はとても静かです。", "This park is very quiet."],
        ["音楽を聞くのが好きです。", "I like listening to music."],
      ],
      grammarChecks: [
        ["How do you connect two actions (“wake up and drink coffee”)?", ["起きて、コーヒーを飲みます。", "起きます、コーヒーを飲みます。", "起きた、コーヒーを飲みます。", "起きない、コーヒーを飲みます。"], 0, "Use the verb て-form (起きて) to link sequential actions."],
        ["Which particle pairs with 好きです (like)?", ["が", "を", "へ", "から"], 0, "Preferences like 好きです take the particle 「が」: 音楽が好きです."],
      ],
    },
    {
      phrases: [
        ["新幹線", "bullet train (Shinkansen)", "travel"],
        ["切符", "ticket", "travel"],
        ["乗り換え", "transfer", "travel"],
        ["予約", "reservation", "travel"],
        ["出発します", "departs", "travel"],
        ["到着します", "arrives", "travel"],
        ["旅館", "traditional inn (ryokan)", "travel"],
        ["撮ってもいいですか", "May I take a photo?", "travel"],
      ],
      examples: [
        ["京都行きの新幹線は何時に出発しますか。", "What time does the Shinkansen to Kyoto depart?"],
        ["ここで写真を撮ってもいいですか。", "May I take a photo here?"],
        ["二泊の予約があります。", "I have a reservation for two nights."],
      ],
      grammarChecks: [
        ["How do you politely ask permission (“May I sit here?”)?", ["ここに座ってもいいですか。", "ここに座りません。", "ここに座りました。", "ここに座るです。"], 0, "「て-form + もいいですか」 politely asks for permission."],
        ["Complete: «京都___切符を一枚ください。»", ["までの", "を", "が", "と"], 0, "「京都までの切符」 means 'a ticket to Kyoto'."],
      ],
    },
    {
      phrases: [
        ["食べたいです", "want to eat", "food"],
        ["より", "than (comparison)", "grammar"],
        ["のほうが", "more (comparison)", "grammar"],
        ["サイズ", "size", "food"],
        ["試着", "trying on", "food"],
        ["ちょっと高い", "a bit expensive", "food"],
        ["おすすめ", "recommendation", "food"],
        ["アレルギー", "allergy", "food"],
      ],
      examples: [
        ["ラーメンよりうどんのほうが好きです。", "I like udon more than ramen."],
        ["もう少し大きいサイズはありますか。", "Do you have a slightly larger size?"],
        ["京都でおいしい抹茶を飲みたいです。", "I want to drink delicious matcha in Kyoto."],
      ],
      grammarChecks: [
        ["How do you say “I want to eat sushi”?", ["寿司を食べたいです。", "寿司を食べました。", "寿司を食べません。", "寿司を食べています。"], 0, "Attach 「たいです」 to the verb stem: 食べ + たいです."],
        ["Complete the comparison: «夏___冬のほうが好きです。»", ["より", "から", "まで", "へ"], 0, "「A より B のほうが」 means 'B more than A'."],
      ],
    },
    {
      phrases: [
        ["昨日", "yesterday", "daily-life"],
        ["週末", "weekend", "daily-life"],
        ["行ったことがあります", "have been to", "travel"],
        ["行きませんか", "won't you go / shall we go?", "daily-life"],
        ["行きましょう", "let's go", "daily-life"],
        ["天気予報", "weather forecast", "daily-life"],
        ["晴れるでしょう", "it will probably be sunny", "daily-life"],
        ["予定", "plan / schedule", "daily-life"],
      ],
      examples: [
        ["北海道に行ったことがあります。", "I have been to Hokkaido."],
        ["土曜日に映画を見に行きませんか。", "Would you like to go see a movie on Saturday?"],
        ["明日は晴れるでしょう。", "Tomorrow will probably be sunny."],
      ],
      grammarChecks: [
        ["Which pattern expresses a past life experience (“I have been to Japan”)?", ["日本に行ったことがあります。", "日本に行きます。", "日本に行きたいです。", "日本に行きませんか。"], 0, "Plain past 「た-form + ことがあります」 expresses life experience."],
        ["How do you warmly invite someone to lunch?", ["一緒にランチを食べませんか。", "一緒にランチを食べました。", "一緒にランチを食べません。", "一緒にランチを食べていました。"], 0, "Polite negative question 「〜ませんか」 is the standard invitation form."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["と思います", "I think that", "opinions"],
        ["ので", "because / so (polite)", "grammar"],
        ["話せます", "can speak", "introductions"],
        ["思い出", "memory", "culture"],
        ["景色", "scenery", "travel"],
        ["印象的", "impressive", "culture"],
        ["途中で", "on the way", "travel"],
        ["経験", "experience", "culture"],
      ],
      examples: [
        ["雨が降りそうなので、傘を持って行きます。", "Because it looks like rain, I will take an umbrella."],
        ["昨日撮った写真を友達に送りました。", "I sent the photos I took yesterday to my friend."],
        ["日本語で簡単な会話が話せます。", "I can hold simple conversations in Japanese."],
      ],
      grammarChecks: [
        ["Which form precedes 「と思います」 (I think that)?", ["Plain form (行くと思います)", "Polite ます form only", "Imperative form", "Te-form"], 0, "「と思います」 attaches to the plain form of verbs and adjectives."],
        ["What is the potential form of 話す (to speak)?", ["話せます", "話します", "話しました", "話さない"], 0, "Godan verbs shift the final vowel to the -e row + る/ます: 話す → 話せる / 話せます."],
      ],
    },
    {
      phrases: [
        ["意見", "opinion", "opinions"],
        ["賛成です", "I agree", "opinions"],
        ["反対です", "I disagree", "opinions"],
        ["たほうがいい", "it is better to / should", "opinions"],
        ["けれども", "however / although", "opinions"],
        ["一方で", "on the other hand", "opinions"],
        ["もし〜たら", "if...", "grammar"],
        ["理由", "reason", "opinions"],
      ],
      examples: [
        ["便利だけれども、少し値段が高いと思います。", "It is convenient, though I think the price is a bit high."],
        ["時間があったら、ぜひ美術館へ行ったほうがいいですよ。", "If you have time, you should definitely visit the museum."],
        ["在宅勤務には利点がある一方で、課題もあります。", "While remote work has advantages, it also has challenges."],
      ],
      grammarChecks: [
        ["How do you give polite advice (“You should rest”)?", ["休んだほうがいいです。", "休まないです。", "休みましたか。", "休むでしょう。"], 0, "「た-form + ほうがいいです」 gives clear, practical advice."],
        ["Which phrase introduces a balanced contrast (“on the other hand”)?", ["一方で", "それから", "たとえば", "なぜなら"], 0, "「一方で」 cleanly contrasts two sides of an argument."],
      ],
    },
    {
      phrases: [
        ["お疲れ様です", "Thank you for your hard work", "work"],
        ["会議", "meeting", "work"],
        ["締め切り", "deadline", "work"],
        ["確認していただけますか", "Could you confirm?", "work"],
        ["担当", "person in charge", "work"],
        ["資料", "documents / materials", "work"],
        ["日程", "schedule", "work"],
        ["連絡します", "I will contact you", "work"],
      ],
      examples: [
        ["お疲れ様です。明日の会議の資料を送ります。", "Thanks for your hard work. I'm sending the materials for tomorrow's meeting."],
        ["お忙しいところ恐縮ですが、日程をご確認いただけますか。", "Sorry to trouble you when busy, could you confirm the schedule?"],
        ["金曜日の締め切りまでに仕上げます。", "I will finish it by Friday's deadline."],
      ],
      grammarChecks: [
        ["Which phrase is a polite workplace request (“Could you check this?”)?", ["確認していただけますか。", "確認しろ。", "確認した。", "確認しない。"], 0, "「ていただけますか」 is a respectful business request form."],
        ["What does 「締め切り」 mean in a workplace context?", ["Deadline", "Lunch break", "Train pass", "Welcome party"], 0, "「締め切り」 means deadline."],
      ],
    },
    {
      phrases: [
        ["薬局", "pharmacy", "daily-life"],
        ["頭痛", "headache", "daily-life"],
        ["ようになる", "come to / become able to", "grammar"],
        ["てみる", "try doing", "grammar"],
        ["遅延", "delay", "travel"],
        ["解決策", "solution", "daily-life"],
        ["無理しないで", "don't overdo it", "daily-life"],
        ["相談します", "consult / discuss", "daily-life"],
      ],
      examples: [
        ["毎日練習して、少しずつ聞き取れるようになりました。", "By practising daily, I gradually became able to catch what I hear."],
        ["新しい勉強法を試してみます。", "I will try out a new study method."],
        ["電車の遅延で少し遅れそうです。", "I may be slightly late due to a train delay."],
      ],
      grammarChecks: [
        ["Which expression means “try doing something to see how it goes”?", ["てみる", "てしまう", "ておく", "てある"], 0, "「て-form + みる」 expresses trying an action out."],
        ["What does 「話せるようになりました」 express?", ["A gradual change in ability ('became able to speak')", "A refusal to speak", "An order to speak", "A past regret"], 0, "「potential + ようになる」 describes a newly acquired ability."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["供給網", "supply chain", "work"],
        ["に伴い", "accompanying / as a result of", "academic"],
        ["収益性", "profitability", "work"],
        ["品質基準", "quality standards", "work"],
        ["見直し", "review / overhaul", "work"],
        ["傾向がある", "there is a tendency to", "academic"],
        ["持続可能な", "sustainable", "society"],
        ["圧力", "pressure", "work"],
      ],
      examples: [
        ["物流費の上昇に伴い、多くの企業が供給網を見直している。", "With rising logistics costs, many companies are reviewing supply chains."],
        ["品質基準は維持されている一方で、収益性は厳しい状況にある。", "While quality standards are maintained, profitability remains tight."],
        ["短期的な対策には限界がある傾向がある。", "Short-term measures tend to have limits."],
      ],
      grammarChecks: [
        ["What formal relationship does 「に伴い」 express?", ["As / accompanying a change or trend", "Even though", "Instead of", "Before long"], 0, "「に伴い」 links a trend to its accompanying consequence in formal prose."],
        ["What does 「品質基準」 mean?", ["Quality standards", "Weather report", "Bus timetable", "Daily diary"], 0, "「品質基準」 means quality standards."],
      ],
    },
    {
      phrases: [
        ["公共交通", "public transport", "society"],
        ["排出量", "emissions", "society"],
        ["都市計画", "urban planning", "society"],
        ["再生可能エネルギー", "renewable energy", "society"],
        ["べきだ", "ought to / should", "academic"],
        ["基盤整備", "infrastructure development", "society"],
        ["実効性", "effectiveness", "work"],
        ["課題", "issue / challenge", "society"],
      ],
      examples: [
        ["混雑緩和のため、公共交通の運行本数を増やすべきだ。", "To ease congestion, public transport frequency ought to be increased."],
        ["都市計画の見直しなしには、十分な実効性は得られない。", "Without reviewing urban planning, sufficient effectiveness cannot be achieved."],
        ["再生可能エネルギーへの移行が加速している。", "The shift toward renewable energy is accelerating."],
      ],
      grammarChecks: [
        ["Which formal expression conveys a measured policy recommendation (“ought to”)?", ["べきだ", "たいだ", "そうだ", "らしいだ"], 0, "「verb dictionary form + べきだ」 expresses normative obligation."],
        ["What does 「実効性」 refer to in policy briefs?", ["Practical effectiveness", "Ticket price", "Population size", "Seasonal weather"], 0, "「実効性」 means real-world effectiveness."],
      ],
    },
    {
      phrases: [
        ["恐れ入りますが", "I am terribly sorry, but... (cushion)", "work"],
        ["致しかねます", "we are unable to (formal refusal)", "work"],
        ["を条件に", "on condition that", "academic"],
        ["合意", "agreement", "work"],
        ["工程表", "project schedule", "work"],
        ["書面", "in writing", "work"],
        ["優先順位", "priority", "work"],
        ["お世話になっております", "Thank you for your continued support", "work"],
      ],
      examples: [
        ["恐れ入りますが、今週中の全面改訂は致しかねます。", "I'm afraid we are unable to complete a full revision within this week."],
        ["主要マイルストーンを書面で確認することを条件に、工程表に同意します。", "We agree to the schedule on condition that key milestones are confirmed in writing."],
        ["いつも大変お世話になっております。", "Thank you always for your kind support."],
      ],
      grammarChecks: [
        ["Which polite phrase softens a formal refusal in business Japanese?", ["恐れ入りますが、致しかねます。", "できません、無理です。", "やりたくないです。", "知りません。"], 0, "「恐れ入りますが」 + 「致しかねます」 is the gold standard of diplomatic business refusal."],
        ["What does 「を条件に」 mean?", ["On condition that / provided that", "Without any reason", "Despite everything", "After the deadline"], 0, "「を条件に」 sets a formal condition."],
      ],
    },
    {
      phrases: [
        ["情報リテラシー", "information literacy", "society"],
        ["検証", "verification", "society"],
        ["偏り", "bias", "society"],
        ["プライバシー保護", "privacy protection", "society"],
        ["を踏まえて", "based on / taking into account", "academic"],
        ["信頼性", "reliability", "society"],
        ["通知", "notification", "society"],
        ["デジタル化", "digitalisation", "society"],
      ],
      examples: [
        ["一次情報の検証を踏まえて、慎重に判断する必要がある。", "Taking verification of primary sources into account, careful judgement is needed."],
        ["利便性とプライバシー保護の均衡が問われている。", "The balance between convenience and privacy protection is being tested."],
        ["アルゴリズムによる情報の偏りを意識すべきだ。", "We should be aware of algorithmic information bias."],
      ],
      grammarChecks: [
        ["What does 「を踏まえて」 mean in formal arguments?", ["Based on / taking into account", "Ignoring completely", "Opposing directly", "Replacing immediately"], 0, "「を踏まえて」 grounds a conclusion in prior evidence or context."],
        ["What does 「検証」 mean?", ["Verification / validation", "Decoration", "Reservation", "Celebration"], 0, "「検証」 means verification."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["仮説", "hypothesis", "academic"],
        ["方法論", "methodology", "academic"],
        ["とは限らない", "does not necessarily mean", "academic"],
        ["因果関係", "causation", "academic"],
        ["相関関係", "correlation", "academic"],
        ["示唆する", "suggest / indicate", "academic"],
        ["に留まる", "remains limited to", "academic"],
        ["縦断研究", "longitudinal study", "academic"],
      ],
      examples: [
        ["相関関係が認められても、因果関係があるとは限らない。", "Even if correlation is observed, it does not necessarily mean causation exists."],
        ["本調査の結果は一定の改善を示唆しているが、一般化には慎重を要する。", "The findings suggest some improvement, yet generalisation requires caution."],
        ["現行の分析は予備的な検証に留まっている。", "The current analysis remains limited to preliminary validation."],
      ],
      grammarChecks: [
        ["Which expression hedges a claim (“does not necessarily mean”)?", ["とは限らない", "に違いない", "ばかりだ", "はずだ"], 0, "「とは限らない」 qualifies universal claims in academic Japanese."],
        ["What does 「示唆する」 mean in scholarly abstracts?", ["To suggest / indicate", "To cancel", "To advertise", "To memorise"], 0, "「示唆する」 is the standard academic verb for 'suggest/indicate'."],
      ],
    },
    {
      phrases: [
        ["説明責任", "accountability", "society"],
        ["透明性", "transparency", "society"],
        ["第三者監査", "independent audit", "society"],
        ["異議申し立て", "formal appeal / objection", "society"],
        ["法的枠組み", "legal framework", "society"],
        ["公益", "public interest", "society"],
        ["いかに〜とも", "no matter how...", "academic"],
        ["合意形成", "consensus-building", "society"],
      ],
      examples: [
        ["いかに効率が高くとも、説明責任を欠く運用は信頼を損なう。", "No matter how high efficiency may be, operation lacking accountability erodes trust."],
        ["独立した第三者監査と異議申し立ての経路が不可欠である。", "Independent auditing and channels for appeal are indispensable."],
        ["公益と個人の権利を調和させる法的枠組みが求められている。", "A legal framework harmonising public interest and individual rights is required."],
      ],
      grammarChecks: [
        ["What does 「説明責任」 mean in governance?", ["Accountability", "Entertainment", "Commuting", "Hospitality"], 0, "「説明責任」 literally means 'responsibility to explain' — accountability."],
        ["What nuance does 「いかに〜とも」 express?", ["Strong concession ('no matter how...')", "Simple sequence", "Casual suggestion", "Past habit"], 0, "「いかに〜とも」 is a high-register concessive structure."],
      ],
    },
    {
      phrases: [
        ["随筆", "literary essay", "culture"],
        ["余韻", "lingering resonance", "culture"],
        ["比喩", "metaphor", "culture"],
        ["文体", "writing style", "culture"],
        ["伝統と革新", "tradition and renewal", "culture"],
        ["含意", "implication / connotation", "culture"],
        ["皮肉", "irony", "culture"],
        ["歴史的文脈", "historical context", "culture"],
      ],
      examples: [
        ["控えめな文体の奥に、静かな皮肉と深い余韻が残る。", "Beneath the restrained style remain quiet irony and deep resonance."],
        ["比喩の含意は歴史的文脈の中でこそ鮮やかに立ち上がる。", "The implication of a metaphor comes vividly alive within its historical context."],
        ["伝統と革新の対話が都市の文化を豊かにする。", "Dialogue between tradition and renewal enriches urban culture."],
      ],
      grammarChecks: [
        ["What aesthetic quality does 「余韻」 describe?", ["Lingering emotional/stylistic resonance", "Loud volume", "Literal footnote", "Grammar rule"], 0, "「余韻」 refers to the lingering aftertaste or resonance of prose or art."],
        ["What does 「含意」 mean?", ["Implication / underlying meaning", "Surface spelling", "Page margin", "Chapter number"], 0, "「含意」 means implication or connotation."],
      ],
    },
    {
      phrases: [
        ["危機管理", "crisis management", "work"],
        ["利害関係者", "stakeholders", "work"],
        ["情報開示", "disclosure", "work"],
        ["軌道修正", "course correction", "work"],
        ["信頼回復", "restoring trust", "work"],
        ["前提条件", "precondition", "work"],
        ["迅速な対応", "rapid response", "work"],
        ["透明な対話", "transparent dialogue", "work"],
      ],
      examples: [
        ["危機管理においては、初動の情報開示が信頼回復の鍵となる。", "In crisis management, initial disclosure is the key to restoring trust."],
        ["六十日後に影響を検証し、必要に応じて軌道修正を行う。", "We will review the impact after sixty days and make course corrections as needed."],
        ["多様な利害関係者との透明な対話を継続する。", "We will continue transparent dialogue with diverse stakeholders."],
      ],
      grammarChecks: [
        ["Who are 「利害関係者」 in executive communication?", ["Stakeholders", "Tourists", "Readers", "Athletes"], 0, "「利害関係者」 is the formal Japanese term for stakeholders."],
        ["What does 「軌道修正」 mean?", ["Course correction", "Office relocation", "Annual holiday", "Menu change"], 0, "「軌道修正」 literally means 'orbit adjustment' — course correction."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["簡潔さ", "conciseness", "culture"],
        ["修辞", "rhetoric", "culture"],
        ["行間を読む", "read between the lines", "culture"],
        ["ざるを得ない", "cannot help but / compelled to", "academic"],
        ["推敲", "polishing / refining a text", "culture"],
        ["語感", "feel for words / nuance", "culture"],
        ["抑制", "restraint", "culture"],
        ["明晰さ", "lucidity / clarity", "academic"],
      ],
      examples: [
        ["過剰な装飾を削ぎ落とした推敲の先に、揺るぎない明晰さが宿る。", "Beyond polishing away excess ornament resides unshakeable lucidity."],
        ["外交文書では、行間を読む繊細な語感が不可欠である。", "In diplomatic texts, a keen feel for nuance to read between the lines is indispensable."],
        ["この矛盾を前にしては、前提を見直さざるを得ない。", "Faced with this contradiction, we cannot but reconsider the premise."],
      ],
      grammarChecks: [
        ["What does the idiom 「行間を読む」 mean?", ["To read between the lines", "To skip every paragraph", "To count words aloud", "To translate word-for-word"], 0, "「行間を読む」 means grasping implicit meaning between the lines."],
        ["What does 「推敲」 refer to in writing?", ["Carefully polishing and refining prose", "Copying notes quickly", "Printing a draft", "Translating numbers"], 0, "「推敲」 is the classic term for refining word choice and cadence."],
      ],
    },
    {
      phrases: [
        ["認識論", "epistemology", "academic"],
        ["方法的懐疑", "methodical doubt", "academic"],
        ["二項対立", "binary opposition", "academic"],
        ["知的謙虚さ", "epistemic humility", "academic"],
        ["概念的整合性", "conceptual coherence", "academic"],
        ["問い直し", "re-interrogation / reframing", "academic"],
        ["倫理的境界", "ethical boundary", "society"],
        ["学際的", "interdisciplinary", "academic"],
      ],
      examples: [
        ["単純な二項対立を乗り越えるには、前提そのものの問い直しが必要である。", "Moving beyond simple binary opposition requires reframing the premise itself."],
        ["方法的懐疑は、確かな知を築くための知的謙虚さの表れである。", "Methodical doubt is an expression of epistemic humility for building grounded knowledge."],
        ["学際的な対話が新たな概念的整合性をもたらす。", "Interdisciplinary dialogue brings new conceptual coherence."],
      ],
      grammarChecks: [
        ["What does 「二項対立」 mean in philosophical essays?", ["Binary opposition / dichotomy", "Double reservation", "Two-day holiday", "Second edition"], 0, "「二項対立」 refers to a binary opposition."],
        ["What does 「認識論」 mean?", ["Epistemology", "Geography", "Economics", "Chemistry"], 0, "「認識論」 is the Japanese term for epistemology."],
      ],
    },
    {
      phrases: [
        ["調停", "mediation", "society"],
        ["共通基盤", "common ground", "society"],
        ["面目を保つ", "save face / preserve dignity", "culture"],
        ["沈静化", "de-escalation", "society"],
        ["相互確約", "mutual commitment", "society"],
        ["基調講演", "keynote speech", "work"],
        ["冷静沈着", "composed under pressure", "culture"],
        ["持続的合意", "durable settlement", "society"],
      ],
      examples: [
        ["持続的合意は一方的圧力ではなく、双方の面目を保つ相互確約から生まれる。", "A durable settlement arises not from unilateral pressure, but from mutual commitments preserving both sides' dignity."],
        ["対立の沈静化には、共通基盤を丁寧に可視化する調停が有効である。", "For de-escalation, mediation that carefully makes common ground visible is effective."],
        ["彼女は厳しい質疑にも冷静沈着に応じた。", "She responded to tough questioning with calm composure."],
      ],
      grammarChecks: [
        ["What does the four-character compound 「冷静沈着」 describe?", ["Calm composure under pressure", "Sudden excitement", "Rapid travel", "Informal humour"], 0, "「冷静沈着」 means cool-headed and composed."],
        ["What does 「面目を保つ」 mean in diplomacy?", ["To preserve dignity / save face", "To break off talks", "To raise tariffs", "To publish a memo"], 0, "「面目を保つ」 means preserving dignity/face."],
      ],
    },
    {
      phrases: [
        ["文化的等価", "cultural equivalence", "culture"],
        ["逐語訳", "literal translation", "culture"],
        ["語用論的意図", "pragmatic intent", "academic"],
        ["文化的暗示", "cultural allusion", "culture"],
        ["自然な響き", "natural cadence", "culture"],
        ["多声性", "polyphony / multiple voices", "culture"],
        ["原文への忠実さ", "fidelity to the source", "culture"],
        ["独自の文体", "personal voice", "culture"],
      ],
      examples: [
        ["逐語訳にとどまらず、語用論的意図と自然な響きを両立させてこそ名訳となる。", "Only by uniting pragmatic intent and natural cadence beyond literal translation does a translation excel."],
        ["文化的暗示には、読者に届く文化的等価表現の選択が求められる。", "Cultural allusions call for selecting culturally equivalent expressions that reach the reader."],
        ["熟達の域では、独自の文体の中に明晰さと品格が調和する。", "At mastery level, clarity and grace harmonise within a personal voice."],
      ],
      grammarChecks: [
        ["What does 「逐語訳」 mean?", ["Word-for-word / literal translation", "Oral summary", "Poetic adaptation", "Book review"], 0, "「逐語訳」 means literal word-for-word translation."],
        ["What is 「語用論的意図」?", ["Pragmatic intent in context", "Alphabetical order", "Font style", "Page count"], 0, "「語用論的意図」 refers to pragmatic communicative intent."],
      ],
    },
  ],
};
