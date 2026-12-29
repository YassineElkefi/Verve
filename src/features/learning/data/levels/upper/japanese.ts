import type { LanguageUpperSupplements } from "./types.ts";

export const japaneseUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "経済レビュー · 東京",
          title: "物流費高騰と品質維持の狭間で",
          body: "輸送費およびエネルギー価格の上昇に伴い、多くの中堅企業は短期間で供給網の再編を迫られた。しかしながら、大半の企業は品質基準の維持に成功した一方で、収益性は依然として厳しい圧力にさらされている。",
          translation:
            "Accompanying rising transport and energy prices, many mid-sized enterprises were forced to restructure supply chains in a short period. Nevertheless, while most companies succeeded in maintaining quality standards, profitability remains exposed to severe pressure.",
          registerNote:
            "Combines formal written 「に伴い」 ('accompanying') with contrastive 「一方で」 ('whereas') typical of Japanese economic press.",
        },
      ],
      bespokeQuestions: [
        [
          "What contrast does 「一方で」 highlight in the second sentence?",
          [
            "Both quality standards and profitability rose together.",
            "Quality standards were maintained while profitability stayed under pressure.",
            "Companies abandoned supply-chain restructuring.",
            "Energy prices fell sharply.",
          ],
          1,
          "「一方で」 ('while / whereas') contrasts preserved quality against pressured profitability.",
          "comprehension",
        ],
        [
          "What grammatical form is 「迫られた」 in 「再編を迫られた」?",
          [
            "Passive past ('were forced / compelled')",
            "Volitional form",
            "Polite imperative",
            "Potential negative",
          ],
          0,
          "Passive 「迫られる」 expresses being pressed or forced by circumstances.",
          "syntax",
        ],
        [
          "Which phrase means “still exposed to severe pressure”?",
          [
            "依然として厳しい圧力にさらされている",
            "短期間で再編された",
            "品質基準を維持した",
            "価格の上昇に伴い",
          ],
          0,
          "「依然として〜にさらされている」 is a classic formal press collocation.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "都市政策研究所 · モビリティ",
          title: "大都市圏における公共交通の拡充",
          body: "通勤時間帯の排出量削減を目指し、自治体は郊外路線を結ぶ列車の運行間隔を短縮している。もっとも、都市計画の専門家によれば、都心部の駐車政策を見直さない限り、その効果は限定的なものに留まるという。",
          translation:
            "Aiming to cut rush-hour emissions, the municipality is shortening intervals for trains connecting suburban lines. However, according to urban planning experts, unless downtown parking policy is reviewed, the effect will remain limited.",
          registerNote:
            "Features journalistic 「もっとも」 ('however'), conditional limit 「ない限り」 ('unless'), and hearsay 「という」.",
        },
      ],
      bespokeQuestions: [
        [
          "According to the experts cited, what could keep the policy's effect limited?",
          [
            "Shortening suburban train intervals",
            "Failing to review downtown parking policy",
            "Cutting rush-hour emissions",
            "Connecting suburban lines",
          ],
          1,
          "「駐車政策を見直さない限り」 ('unless parking policy is reviewed') names the essential condition.",
          "comprehension",
        ],
        [
          "What nuance does 「もっとも」 carry at the start of the second sentence?",
          [
            "A measured caveat ('however / that said')",
            "Total agreement",
            "Chronological sequence",
            "Casual surprise",
          ],
          0,
          "In formal Japanese, 「もっとも」 introduces a qualified caveat.",
          "register-shift",
        ],
        [
          "What does 「限定的なものに留まる」 mean?",
          [
            "Remains limited in scope",
            "Expands nationwide immediately",
            "Eliminates all traffic",
            "Doubles ticket prices",
          ],
          0,
          "「に留まる」 ('stops at / remains limited to') is a staple of analytical prose.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "業務連絡 · プロジェクト管理",
          title: "第二段階スケジュール承認のお願い",
          body: "いつも大変お世話になっております。契約書案を迅速にお送りいただき、誠にありがとうございます。第二段階の主要マイルストーンを書面で確定することを条件に、工程表を承認する用意がございます。木曜日のご都合をご確認いただけますと幸いです。",
          translation:
            "Thank you always for your continued support. We sincerely thank you for promptly sending the draft contract. We are prepared to approve the schedule on condition that the key milestones of phase two are confirmed in writing. We would be grateful if you could confirm your availability on Thursday.",
          registerNote:
            "Exemplifies executive Japanese keigo: 「お世話になっております」, 「用意がございます」, and 「いただけますと幸いです」.",
        },
      ],
      bespokeQuestions: [
        [
          "Which closing phrase is the most natural high-register business request in Japanese?",
          [
            "木曜日のご都合をご確認いただけますと幸いです。",
            "木曜日ひまですか、早く教えて。",
            "木曜日に決定したよ。",
            "確認しなくてもいいです。",
          ],
          0,
          "「〜いただけますと幸いです」 ('We would be grateful if you could...') is standard polite business Japanese.",
          "register-shift",
        ],
        [
          "Under what condition is the sender ready to approve the schedule?",
          [
            "Provided key phase-two milestones are confirmed in writing",
            "Only if the contract is delayed a month",
            "Without reviewing the draft",
            "After cancelling Thursday's meeting",
          ],
          0,
          "「主要マイルストーンを書面で確定することを条件に」 states the condition explicitly.",
          "comprehension",
        ],
        [
          "What register does 「用意がございます」 represent?",
          [
            "Polite formal business register (丁重語)",
            "Casual slang",
            "Regional dialect",
            "Command form",
          ],
          0,
          "「ございます」 elevates 「あります」 for formal client/partner correspondence.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "デジタル社会論 · 社説",
          title: "通知の時代と集中力の防衛",
          body: "仮に各種プラットフォームが瞬間的な注意を引く通知設計をやめたとすれば、日々の閲覧の多くが真の必要性ではなく習慣化された反射であることに気づくだろう。それでもなお、集中力を守る第一の防波堤は個人の情報リテラシーである。",
          translation:
            "Supposing platforms stopped designing notifications to capture momentary attention, users would realise that much daily browsing is not genuine need but a habitual reflex. Even so, the first bulwark protecting focus remains individual information literacy.",
          registerNote:
            "Uses formal hypothetical 「仮に〜たとすれば」 and editorial metaphor 「第一の防波堤」 ('first bulwark').",
        },
      ],
      bespokeQuestions: [
        [
          "What does the editorial identify as the first line of defence for focus?",
          [
            "Individual information literacy",
            "Increasing notification alerts",
            "Banning smartphones entirely",
            "Longer daily browsing",
          ],
          0,
          "「第一の防波堤は個人の情報リテラシーである」 states this directly.",
          "comprehension",
        ],
        [
          "What grammatical frame does 「仮に〜たとすれば」 introduce?",
          [
            "A formal hypothetical premise ('supposing that...')",
            "A confirmed past fact",
            "A direct order",
            "A polite apology",
          ],
          0,
          "「仮に〜たとすれば」 sets up an analytical thought experiment.",
          "syntax",
        ],
        [
          "What does 「習慣化された反射」 mean?",
          [
            "A habitualised reflex",
            "A genuine necessity",
            "A software update",
            "A printed newspaper",
          ],
          0,
          "Contrasts automated habit against genuine need.",
          "collocation",
        ],
      ],
    },
  ],
  C1: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "言語教育学会誌 · 研究要旨",
          title: "多読が慣用表現の習得に及ぼす影響",
          body: "本稿では、上級日本語学習者における多読と慣用表現の定着との関連を検証する。分析結果は語彙精度の顕著な向上を示唆しているものの、標本規模の制約から、直ちに一般化することには慎重を期すべきであり、今後の縦断研究が待たれる。",
          translation:
            "This paper examines the relationship between extensive reading and the retention of idiomatic expressions among advanced Japanese learners. Although the analysis suggests a notable gain in lexical accuracy, due to sample-size constraints one should exercise caution against immediate generalisation, and future longitudinal studies are awaited.",
          registerNote:
            "Classic Japanese academic abstract style: 「本稿では」, 「示唆しているものの」, and 「慎重を期すべき」.",
        },
      ],
      bespokeQuestions: [
        [
          "Why does the abstract urge caution against immediate generalisation?",
          [
            "Because of sample-size constraints, calling for future longitudinal studies",
            "Because extensive reading showed zero improvement",
            "Because learners refused to read",
            "Because idioms were excluded",
          ],
          0,
          "「標本規模の制約から」 explicitly identifies sample size as the methodological limit.",
          "comprehension",
        ],
        [
          "What does 「慎重を期すべき」 mean in academic Japanese?",
          [
            "One ought to exercise due caution",
            "One should publish immediately without review",
            "One should ignore the findings",
            "One should shorten the bibliography",
          ],
          0,
          "「慎重を期す」 is an idiomatic formal collocation meaning to ensure carefulness.",
          "collocation",
        ],
        [
          "Which phrase opens a Japanese scholarly abstract naturally?",
          [
            "本稿では〜を検証する。",
            "今日は〜をしゃべります。",
            "とりあえず〜を見てみよう。",
            "たぶん〜だと思いますよ。",
          ],
          0,
          "「本稿では〜を検証する」 is the canonical academic opening.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "技術倫理センター · 提言書",
          title: "公共サービスにおける自動判断と説明責任",
          body: "いかに自動処理が事務効率を高めようとも、市民の権利に関わる判断への導入は、独立した第三者監査と人による異議申し立て手続きを伴わない限り正当化できない。制度への信頼は処理速度のみならず説明可能性に支えられている。",
          translation:
            "No matter how much automated processing raises administrative efficiency, deploying it in decisions affecting citizens' rights cannot be justified unless accompanied by independent third-party audits and human appeal procedures. Institutional trust rests not merely on speed, but on explainability.",
          registerNote:
            "Combines concessive 「いかに〜ようとも」 with 「のみならず」 ('not merely ... but also').",
        },
      ],
      bespokeQuestions: [
        [
          "What is the central principle of the final sentence?",
          [
            "Institutional trust depends on explainability, not just processing speed.",
            "Processing speed alone guarantees citizen trust.",
            "Audits should be eliminated to save time.",
            "Citizens do not need appeal procedures.",
          ],
          0,
          "「処理速度のみならず説明可能性に支えられている」 highlights explainability as foundational.",
          "comprehension",
        ],
        [
          "What nuance does 「いかに〜ようとも」 convey?",
          [
            "Strong concession ('no matter how much...')",
            "Simple cause",
            "Future schedule",
            "Casual preference",
          ],
          0,
          "High-register concessive construction pairing 「いかに」 with volitional + 「とも」.",
          "syntax",
        ],
        [
          "What does 「異議申し立て手続き」 mean?",
          [
            "Formal appeal / objection procedure",
            "Automatic login flow",
            "Office supply order",
            "Public holiday schedule",
          ],
          0,
          "Standard legal/administrative term for a formal appeal mechanism.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "文化評論 · 随筆",
          title: "生きた記憶としての都市",
          body: "都市の豊かさは高層ビルの高さではなく、記憶の層を凍りついた博物館にすることなく現代の暮らしへと織り込む力によって測られる。生きた伝統とは、新しい世代の眼差しを受け入れながら意味を更新し続ける営みにほかならない。",
          translation:
            "A city's richness is measured not by the height of its skyscrapers, but by its capacity to weave layers of memory into contemporary life without turning them into a frozen museum. Living tradition is nothing other than an endeavour that continually renews its meaning while welcoming the gaze of new generations.",
          registerNote:
            "Elevated essay style featuring 「にほかならない」 ('is nothing other than') and vivid metaphor 「凍りついた博物館」.",
        },
      ],
      bespokeQuestions: [
        [
          "How does the essay define living tradition?",
          [
            "An endeavour that renews its meaning while engaging new generations",
            "Preserving buildings as a frozen museum untouched by daily life",
            "Measuring civic value by skyscraper height",
            "Erasing older neighbourhoods completely",
          ],
          0,
          "The essay contrasts a 'frozen museum' against living tradition renewed through contemporary life.",
          "comprehension",
        ],
        [
          "What emphasis does 「にほかならない」 add at the end?",
          [
            "Assertive definition ('is nothing other than / precisely')",
            "Mild hesitation",
            "Casual humour",
            "Questioning doubt",
          ],
          0,
          "「にほかならない」 delivers a decisive, literary conclusion.",
          "nuance",
        ],
        [
          "What does the metaphor 「凍りついた博物館」 criticise?",
          [
            "Treating heritage as lifeless and sealed off from modern living",
            "Visiting an art gallery in winter",
            "Building public libraries",
            "Restoring wooden bridges",
          ],
          0,
          "Warns against static nostalgia that disconnects heritage from living culture.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "経営メッセージ · 組織改革",
          title: "変革期における透明な対話について",
          body: "優先順位の再編に伴い、各現場で正当な疑問が生じていることは十分に認識しております。だからこそ初日から全データを共有し、六十日後の効果検証を踏まえて必要に応じて柔軟に軌道修正を行うことをお約束いたします。",
          translation:
            "We fully recognise that legitimate questions have arisen across teams following the reallocation of priorities. That is precisely why we shared all data from day one and commit to flexible course correction as needed based on a sixty-day impact review.",
          registerNote:
            "Executive Japanese balancing humble commitment (「お約束いたします」) with empathetic acknowledgement (「正当な疑問」).",
        },
      ],
      bespokeQuestions: [
        [
          "How does the message build trust during reorganisation?",
          [
            "By acknowledging legitimate questions, sharing full data, and committing to a 60-day review",
            "By dismissing staff concerns",
            "By refusing any course correction",
            "By withholding data until next year",
          ],
          0,
          "Combines validation, transparency, and a concrete review milestone.",
          "comprehension",
        ],
        [
          "What does 「柔軟に軌道修正を行う」 mean?",
          [
            "Make flexible course corrections",
            "Cancel the organisation",
            "Ignore all feedback",
            "Freeze every budget permanently",
          ],
          0,
          "Signals adaptive, accountable leadership.",
          "collocation",
        ],
        [
          "Why does calling concerns 「正当な疑問」 soften resistance?",
          [
            "It validates staff questions as reasonable rather than obstructive",
            "It forbids further questions",
            "It changes the subject",
            "It delays the review",
          ],
          0,
          "「正当な」 (legitimate) conveys respect and openness.",
          "nuance",
        ],
      ],
    },
  ],
  C2: [
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "文体評論 · 修辞論",
          title: "簡潔さの美学と推敲の力",
          body: "優れた文章とは難解な語彙を誇示するものではなく、過不足ない一語を選び抜き、静かなリズムで核心を射抜くものである。削ぎ落とされた言葉の余白にこそ、読み手の思考を誘う深い余韻が息づく。",
          translation:
            "Fine prose does not parade abstruse vocabulary; rather, it selects the exact word with neither excess nor lack, piercing the core with quiet rhythm. It is in the margin left by pared-down words that a deep resonance inviting the reader's thought comes alive.",
          registerNote:
            "Elevated literary criticism using 「過不足ない」 ('neither too much nor too little') and 「余白にこそ」.",
        },
      ],
      bespokeQuestions: [
        [
          "What does the passage value most in fine writing?",
          [
            "Selecting the exact word with restraint, quiet rhythm, and evocative space",
            "Using as many rare kanji compounds as possible",
            "Filling every page with lengthy explanations",
            "Avoiding rhythm altogether",
          ],
          0,
          "Praises precision, economy, and suggestive space (余白).",
          "comprehension",
        ],
        [
          "What does 「過不足ない一語」 mean?",
          [
            "A single word with neither excess nor deficiency",
            "An overly long footnote",
            "A casual abbreviation",
            "A foreign loanword",
          ],
          0,
          "「過不足ない」 describes exact balance and precision.",
          "nuance",
        ],
        [
          "What role does 「余白」 play metaphorically here?",
          [
            "Intentional space that invites the reader's own reflection",
            "A printing mistake",
            "An unfinished sentence",
            "A blank cover page",
          ],
          0,
          "In Japanese aesthetics, 「余白」 (white space) is active, expressive restraint.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "思想季刊 · 認識論",
          title: "方法的懐疑と知的謙虚さ",
          body: "方法的懐疑は真理からの逃避ではなく、自明視された前提と根拠ある知を峻別するための試金石である。単純な二項対立を離れて問いを再構築するとき、厳密な推論と知的謙虚さが初めて両立する。",
          translation:
            "Methodical doubt is not an escape from truth, but a touchstone for sharply distinguishing taken-for-granted premises from grounded knowledge. Only when we step away from simple binary oppositions and reconstruct the question do rigorous inference and epistemic humility coexist.",
          registerNote:
            "Philosophical register featuring 「峻別する」 ('sharply distinguish') and 「試金石」 ('touchstone').",
        },
      ],
      bespokeQuestions: [
        [
          "How does the passage define methodical doubt?",
          [
            "As a touchstone separating unexamined assumptions from grounded knowledge",
            "As a refusal to seek truth",
            "As a simple binary opposition",
            "As an obstacle to rigorous inference",
          ],
          0,
          "Frames methodical doubt constructively as an epistemic filter.",
          "comprehension",
        ],
        [
          "What does 「峻別する」 mean?",
          [
            "To distinguish sharply / strictly",
            "To blend casually",
            "To postpone indefinitely",
            "To summarise briefly",
          ],
          0,
          "High-register verb meaning to draw a strict distinction.",
          "collocation",
        ],
        [
          "What is 「試金石」?",
          [
            "A touchstone / decisive test",
            "A mineral mine",
            "A financial fine",
            "A historical monument",
          ],
          0,
          "Classic metaphor for a criterion that tests true value.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "国際対話フォーラム · 共同声明",
          title: "持続可能な共通基盤に向けて",
          body: "永続的な合意は一方的な条件の押し付けによってではなく、双方の面目を保ちつつ将来の安定を共通の利益とする相互確約によって築かれる。それゆえ、対立を煽る言説よりも段階的な信頼醸成こそが実り多い道であり続ける。",
          translation:
            "A lasting agreement is built not by imposing unilateral terms, but through mutual commitments that preserve both sides' dignity while making future stability a shared interest. Hence, gradual confidence-building rather than divisive rhetoric remains the more fruitful path.",
          registerNote:
            "Diplomatic Japanese using 「信頼醸成」 ('confidence-building') and 「実り多い」 ('fruitful').",
        },
      ],
      bespokeQuestions: [
        [
          "What approach to lasting agreement does the statement advocate?",
          [
            "Mutual commitments preserving dignity and gradual confidence-building",
            "Imposing unilateral terms immediately",
            "Using divisive rhetoric for leverage",
            "Ending dialogue permanently",
          ],
          0,
          "Endorses mutual commitment and incremental trust.",
          "comprehension",
        ],
        [
          "What does 「信頼醸成」 mean in diplomacy?",
          [
            "Confidence-building / fostering trust",
            "Economic sanctions",
            "Border closure",
            "Press briefing",
          ],
          0,
          "Standard diplomatic collocation (literally 'brewing/fostering trust').",
          "collocation",
        ],
        [
          "What contrast is drawn between 「対立を煽る言説」 and 「段階的な信頼醸成」?",
          [
            "Inflammatory rhetoric versus patient, step-by-step trust-building",
            "Written memos versus phone calls",
            "Short speeches versus long reports",
            "Domestic law versus trade tariffs",
          ],
          0,
          "Contrasts escalatory rhetoric with constructive diplomacy.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "翻訳論集 · 終章",
          title: "逐語訳を超えて響きを移す",
          body: "語句の表面的な対応にとどまる翻訳は骨格だけを伝えて魂を欠く。熟達した翻訳者は原文の語用論的意図と息遣いに耳を澄ませ、目標言語の読者が自らの言葉として自然に受け止められる響きへと移し替える。",
          translation:
            "A translation that stops at surface word correspondence conveys only a skeleton without a soul. A skilled translator listens closely to the source text's pragmatic intent and breathing cadence, transposing it into a resonance that target-language readers can naturally receive as their own words.",
          registerNote:
            "Mastery-level prose featuring 「耳を澄ませ」 ('listen intently') and 「息遣い」 ('breathing cadence / rhythm').",
        },
      ],
      bespokeQuestions: [
        [
          "What distinguishes a skilled translator according to the excerpt?",
          [
            "Capturing pragmatic intent and cadence so it reads naturally to target readers",
            "Matching every word literally regardless of tone",
            "Adding long footnotes to every line",
            "Ignoring the rhythm of the original",
          ],
          0,
          "Highlights pragmatic intent, cadence, and natural target-language resonance.",
          "comprehension",
        ],
        [
          "What does 「骨格だけを伝えて魂を欠く」 criticise?",
          [
            "Mechanically accurate literal translation that loses life and voice",
            "A short summary",
            "A medical diagram",
            "An oral debate",
          ],
          0,
          "Critiques lifeless literalism.",
          "nuance",
        ],
        [
          "What does 「息遣い」 metaphorically refer to in prose?",
          [
            "The living rhythm, pacing, and subtle voice of the text",
            "Background room noise",
            "Font size",
            "Chapter length",
          ],
          0,
          "「息遣い」 (breathing) evokes the living cadence of writing.",
          "nuance",
        ],
      ],
    },
  ],
};
