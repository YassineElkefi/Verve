import type { LanguageUpperSupplements } from "./types.ts";

export const russianUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Деловой обзор · Москва",
          title: "Жёсткие сроки и устойчивое качество",
          body: "Вследствие роста затрат на логистику многие средние предприятия были вынуждены в короткий срок перестроить цепочки поставок. Тем не менее большинству компаний удалось сохранить стандарты качества, тогда как рентабельность остаётся под давлением.",
          translation:
            "As a result of rising logistics costs, many mid-sized enterprises were forced to restructure supply chains at short notice. Nevertheless, most companies managed to preserve quality standards, whereas profitability remains under pressure.",
          registerNote:
            "Pairs formal «Вследствие + родительный падеж» and «Тем не менее» with contrastive «тогда как».",
        },
      ],
      bespokeQuestions: [
        [
          "What case follows the formal causal preposition «Вследствие»?",
          ["Именительный (Nominative)", "Родительный (Genitive)", "Дательный (Dative)", "Предложный (Prepositional)"],
          1,
          "«Вследствие» governs the Genitive case: «вследствие роста затрат».",
          "syntax",
        ],
        [
          "What contrast does «тогда как» highlight in the excerpt?",
          [
            "Both quality standards and profitability rose together.",
            "Quality standards held steady while profitability stayed under pressure.",
            "Companies refused to adjust supply chains.",
            "Logistics costs dropped sharply.",
          ],
          1,
          "«тогда как» ('whereas') contrasts preserved quality against pressured profitability.",
          "comprehension",
        ],
        [
          "Which Russian phrase means “most companies managed to preserve...”?",
          [
            "большинству компаний удалось сохранить",
            "большинство компании удали сохранить",
            "большинством компаний удалось сохранять",
            "большинство компаний хотели терять",
          ],
          0,
          "Impersonal «удалось + perfective infinitive» takes a Dative experiencer («большинству компаний»).",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Городская аналитика · Транспорт",
          title: "Развитие общественного транспорта в мегаполисе",
          body: "Стремясь снизить выбросы в часы пик, город сокращает интервалы движения поездов, обслуживающих пригородные направления. Однако, по мнению урбанистов, предпринимаемые меры дадут ограниченный эффект без пересмотра парковочной политики.",
          translation:
            "Seeking to reduce rush-hour emissions, the city is shortening intervals for trains serving suburban routes. However, in the view of urban planners, the measures being taken will yield limited effect without a review of parking policy.",
          registerNote:
            "Showcases verbal adverb «Стремясь» (деепричастие) and active/passive participles «обслуживающих», «предпринимаемые».",
        },
      ],
      bespokeQuestions: [
        [
          "What grammatical form is «Стремясь» in «Стремясь снизить выбросы, город сокращает интервалы»?",
          [
            "Past passive participle",
            "Imperfective verbal adverb (деепричастие) sharing the subject «город»",
            "Imperative plural verb",
            "Short adjective",
          ],
          1,
          "Imperfective деепричастие «стремясь» expresses a simultaneous motive/action by the main subject («город»).",
          "syntax",
        ],
        [
          "According to the urban planners cited, what could limit the effect of shorter train intervals?",
          [
            "Operating trains on suburban lines",
            "Leaving current parking policy unchanged",
            "Cutting rush-hour emissions too fast",
            "Building extra station platforms",
          ],
          1,
          "«без пересмотра парковочной политики» identifies parking reform as essential.",
          "comprehension",
        ],
        [
          "What does the present passive participle «предпринимаемые меры» mean?",
          [
            "Measures that were abandoned long ago",
            "Measures currently being undertaken",
            "Measures that act on their own",
            "Measures proposed for next decade",
          ],
          1,
          "Participle suffix «-ем-» marks present passive ongoing action: «measures being taken».",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Деловая переписка · Руководство проекта",
          title: "Согласование графика — этап 2",
          body: "Уважаемая Елена Сергеевна! Благодарим Вас за оперативную отправку проекта договора. Мы готовы согласовать график при условии, что ключевые этапы второй фазы будут зафиксированы письменно. Буду признателен, если Вы подтвердите удобное время в четверг.",
          translation:
            "Dear Elena Sergeyevna, thank you for promptly sending the draft contract. We are ready to approve the schedule provided that the key milestones of phase two are recorded in writing. I would be grateful if you could confirm a convenient time on Thursday.",
          registerNote:
            "Russian business correspondence addresses recipients by first name + patronymic («Елена Сергеевна») and capitalised «Вы».",
        },
      ],
      bespokeQuestions: [
        [
          "Which opening fits a formal Russian business email to a colleague named Елена Сергеевна?",
          [
            "Уважаемая Елена Сергеевна!",
            "Привет, Лена!",
            "Здорово, коллега!",
            "Эй, Елена!",
          ],
          0,
          "«Уважаемый/Уважаемая + имя и отчество!» is the standard formal Russian salutation.",
          "register-shift",
        ],
        [
          "What condition does the sender attach to approving the timeline?",
          [
            "Thursday's call must be cancelled.",
            "Key phase-two milestones must be documented in writing.",
            "The contract must be translated into another language.",
            "Phase two must be postponed by a year.",
          ],
          1,
          "«при условии, что ключевые этапы ... будут зафиксированы письменно» sets the written condition.",
          "comprehension",
        ],
        [
          "What form is «зафиксированы» in «будут зафиксированы письменно»?",
          [
            "Active present participle",
            "Short passive past participle forming the future passive",
            "Verbal adverb (деепричастие)",
            "Instrumental plural noun",
          ],
          1,
          "«будут + краткое страдательное причастие» expresses a completed future passive state.",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Колонка · Рынок труда",
          title: "Гибкий график: плюсы и ограничения",
          body: "По-видимому, гибридный формат в определённой степени повышает самостоятельность сотрудников; с другой стороны, неформальный обмен опытом заметно ослабевает. Если бы пилотные проекты проанализировали раньше, многих сбоев удалось бы избежать.",
          translation:
            "Apparently, the hybrid format increases employee autonomy to a certain extent; on the other hand, informal knowledge sharing noticeably weakens. Had the pilot projects been analysed earlier, many disruptions could have been avoided.",
          registerNote:
            "Parenthetical «По-видимому» (вводное слово) hedges claims, while «Если бы ... бы» builds Russian counterfactuals.",
        },
      ],
      bespokeQuestions: [
        [
          "Why does Russian place «бы» in both clauses of «Если бы проанализировали..., удалось бы избежать»?",
          [
            "To mark future certainty",
            "Counterfactual conditionals require «бы» with past-tense forms in both condition and result",
            "To make the sentence informal",
            "Because «избежать» has no infinitive",
          ],
          1,
          "Unreal conditionals in Russian pair «если бы + past» with «past + бы» in the main clause.",
          "syntax",
        ],
        [
          "What role does parenthetical «По-видимому» (set off by a comma) play?",
          [
            "It proves the claim mathematically.",
            "It hedges the assertion ('apparently / presumably') as an epistemic parenthetical.",
            "It expresses strong indignation.",
            "It introduces a chronological date.",
          ],
          1,
          "Russian вводные слова like «по-видимому» and «вероятно» qualify certainty and are set off by commas.",
          "nuance",
        ],
        [
          "What drawback of hybrid work does the columnist point out?",
          [
            "Staff lose all independence.",
            "Informal knowledge sharing weakens noticeably.",
            "No pilot projects were ever launched.",
            "Commuting times increased.",
          ],
          1,
          "«неформальный обмен опытом заметно ослабевает» names the core trade-off.",
          "comprehension",
        ],
      ],
    },
  ],
  C1: [
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Официальное обращение · Обжалование",
          title: "Возражение на вынесенное решение",
          body: "Настоящим заявляю о несогласии с решением от 12 мая. Несмотря на представленные в срок документы, вынесенное постановление лишено надлежащего обоснования. В связи с изложенным прошу провести повторное рассмотрение дела.",
          translation:
            "I hereby declare my objection to the decision of 12 May. Notwithstanding the documents submitted on time, the ruling issued is devoid of proper justification. In view of the foregoing, I request a fresh review of the case.",
          registerNote:
            "«Настоящим», «лишено надлежащего обоснования» and «В связи с изложенным» define Russian официально-деловой стиль.",
        },
      ],
      bespokeQuestions: [
        [
          "Which phrase best shifts «Вы вообще не объяснили своё решение» into C1 официально-деловой style?",
          [
            "Вынесенное постановление лишено надлежащего обоснования.",
            "Вы как-то совсем забыли объяснить, почему так.",
            "Никто вообще не понял ваш ответ.",
            "Мне не нравится, что вы ничего не написали.",
          ],
          0,
          "«лишено надлежащего обоснования» is precise formal administrative Russian.",
          "register-shift",
        ],
        [
          "What does «представленные в срок документы» mean?",
          [
            "Documents submitted after the deadline",
            "Documents submitted within the required deadline",
            "Documents rejected for missing pages",
            "Documents drafted orally",
          ],
          1,
          "«в срок» means on time / within the statutory timeframe.",
          "collocation",
        ],
        [
          "What action does the writer request at the end of the letter?",
          [
            "Closing the case immediately",
            "Conducting a re-examination of the case",
            "Extending the filing deadline",
            "Publishing the documents online",
          ],
          1,
          "«прошу провести повторное рассмотрение дела» requests a formal review.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Аналитическая заметка · Наука и общество",
          title: "Регулярность против громких заголовков",
          body: "Хотя оба исследования сходятся в оценке роста цифровых практик, их выводы о долгосрочном эффекте расходятся. Ведь данные свидетельствуют лишь о том, что регулярность важнее длительности — критические замечания отнюдь не беспочвенны, но ослабляют тезис лишь отчасти.",
          translation:
            "Although both studies concur on the growth of digital practices, their conclusions on long-term impact diverge. After all, the data merely indicate that regularity matters more than duration — the critical remarks are by no means groundless, yet weaken the thesis only in part.",
          registerNote:
            "Discourse particle «Ведь» appeals to shared logic, while «отнюдь не» ('by no means') elevates formal negation.",
        },
      ],
      bespokeQuestions: [
        [
          "What pragmatic nuance does the particle «Ведь» add at the start of the second sentence?",
          [
            "It asks an incredulous question.",
            "It appeals to an evident logical point the reader should already recognise ('after all / you see').",
            "It expresses a wish.",
            "It marks a direct quotation.",
          ],
          1,
          "Unstressed discourse particle «ведь» invokes shared reasoning ('after all').",
          "nuance",
        ],
        [
          "What does «критические замечания отнюдь не беспочвенны, но ослабляют тезис лишь отчасти» mean?",
          [
            "The criticisms are completely baseless.",
            "The criticisms have real merit yet only partially weaken the main thesis.",
            "The criticisms totally demolish the thesis.",
            "No criticisms were offered.",
          ],
          1,
          "«отнюдь не беспочвенны» concedes validity while «лишь отчасти» limits the impact.",
          "comprehension",
        ],
        [
          "Which verb collocates naturally with «о том, что...» to hedge academic findings?",
          [
            "свидетельствуют о том, что",
            "кричат о том, что",
            "бегают о том, что",
            "покупают о том, что",
          ],
          0,
          "«данные свидетельствуют о том, что...» is a core Russian academic reporting collocation.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Нормативный бюллетень · Право",
          title: "Требования к электронным договорам",
          body: "В соответствии со статьёй 4 данная норма распространяется и на договоры, заключаемые онлайн. Заявки, поданные за неимением обоснования, подлежат отклонению; любые исключения допускаются лишь при условии письменного согласования.",
          translation:
            "In accordance with Article 4, this provision also extends to contracts concluded online. Applications submitted for lack of justification are subject to rejection; any exceptions are permitted solely subject to written approval.",
          registerNote:
            "«подлежат отклонению» («подлежать + дательный падеж») states binding regulatory obligation in Russian.",
        },
      ],
      bespokeQuestions: [
        [
          "What case does «подлежат» govern in «заявки подлежат отклонению»?",
          ["Именительный (Nominative)", "Винительный (Accusative)", "Дательный (Dative)", "Творительный (Instrumental)"],
          2,
          "«подлежать + дательный падеж» means 'to be subject to / must undergo': «подлежат отклонению».",
          "syntax",
        ],
        [
          "What does «за неимением обоснования» mean?",
          [
            "Because of a strong justification",
            "For lack of justification",
            "Despite the justification",
            "Pending future justification",
          ],
          1,
          "«за неимением + Genitive» is high-register Russian for 'for lack of'.",
          "collocation",
        ],
        [
          "Under what condition are exceptions allowed?",
          [
            "For all online contracts automatically",
            "Solely subject to written approval",
            "Whenever justification is omitted",
            "After an informal verbal request",
          ],
          1,
          "«лишь при условии письменного согласования» restricts exceptions to written approval.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "dialogue-transcript",
          sourceLabel: "Дискуссионная панель · Санкт-Петербург",
          title: "Поиск конструктивного компромисса",
          body: "«Признаю, что график действительно напряжённый. Иначе говоря, речь идёт не о спешке любой ценой, а о надёжной подготовке на местах. По сути, мы стремимся к одной цели — разумеется, с оговоркой о финансировании.»",
          translation:
            "“I acknowledge that the schedule is indeed tight. In other words, this is not about rushing at any price, but about solid preparation on the ground. In essence we are aiming for the same goal — naturally, with a caveat regarding funding.”",
          registerNote:
            "«Признаю, что... Иначе говоря... По сути...» models diplomatic concession and reformulation in Russian debate.",
        },
      ],
      bespokeQuestions: [
        [
          "Which discourse marker introduces a deliberate clarification or reformulation?",
          ["Иначе говоря", "Навряд ли", "Кое-как", "Вдруг"],
          0,
          "«Иначе говоря» ('in other words') signals precise reformulation of a delicate point.",
          "nuance",
        ],
        [
          "How does the speaker respond to concern about the tight schedule?",
          [
            "By conceding the schedule is tight, then clarifying the focus is reliable preparation",
            "By rejecting all criticism outright",
            "By promising unlimited funding immediately",
            "By ending the panel discussion early",
          ],
          0,
          "«Признаю, что... Иначе говоря...» concedes validity before reframing constructively.",
          "comprehension",
        ],
        [
          "What does «с оговоркой о финансировании» mean?",
          [
            "With a slip of the tongue about funding",
            "With a proviso / reservation regarding funding",
            "Without considering funding",
            "With extra bonus funding",
          ],
          1,
          "In formal Russian, «с оговоркой» means 'with a reservation / subject to a caveat'.",
          "collocation",
        ],
      ],
    },
  ],
  C2: [
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Обозрение · Общественная дискуссия",
          title: "Полумеры вместо системных решений",
          body: "Называть этот разовый пакет переломным моментом — явное преувеличение: на фоне многолетнего дефицита мера остаётся каплей в море. Эксперт попала точно в точку, а ироничный подтекст её реплики вряд ли от кого-либо ускользнул.",
          translation:
            "Calling this one-off package a turning point is a blatant exaggeration: against a multi-year deficit, the measure remains a drop in the ocean. The expert hit the bullseye, and the ironic subtext of her remark can hardly have escaped anyone.",
          registerNote:
            "Combines phraseology («капля в море», «попасть в точку») with understated litotes («вряд ли от кого-либо ускользнул»).",
        },
      ],
      bespokeQuestions: [
        [
          "What does the understated clause «вряд ли от кого-либо ускользнул» convey?",
          [
            "Nobody noticed the ironic subtext.",
            "Virtually everyone caught the unmistakable ironic subtext.",
            "The expert avoided irony entirely.",
            "The remark was edited out before publication.",
          ],
          1,
          "«вряд ли ускользнул» ('can hardly have escaped') is C2 litotes highlighting unmistakable irony.",
          "nuance",
        ],
        [
          "What does the idiom «попасть в точку» mean?",
          [
            "To miss the main point",
            "To hit the nail on the head / be spot on",
            "To stop speaking abruptly",
            "To delay a difficult vote",
          ],
          1,
          "«попасть в точку» means to identify the exact heart of a matter.",
          "idiom",
        ],
        [
          "Why does the editorial describe the package as «капля в море»?",
          [
            "Because it eliminates the multi-year deficit",
            "Because it is tiny compared with the scale of the multi-year deficit",
            "Because it funds maritime research",
            "Because it was approved unanimously",
          ],
          1,
          "«капля в море» ('a drop in the sea') flags an inadequate remedy.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "Литературная критика · Эссе",
          title: "Амбивалентность повествователя",
          body: "Лишь в контексте послевоенных споров вырисовывается подлинная масштабность романа. Повествователь сохраняет намеренную амбивалентность и уклоняется от однозначной морали, предоставляя читателю самому разгадывать подтекст.",
          translation:
            "Only within the context of post-war debates does the novel's genuine scale come into view. The narrator maintains deliberate ambivalence and shuns a single-track moral, leaving the reader to decipher the subtext alone.",
          registerNote:
            "«вырисовывается» ('emerges in outline') and «уклоняться от» ('to eschew') give crisp literary precision.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «уклоняется от однозначной морали» tell us about the narrator?",
          [
            "The narrator delivers repeated explicit moral lectures.",
            "The narrator deliberately avoids imposing a single tidy moral.",
            "The narrator ignores post-war debates.",
            "The narrator writes only factual journalism.",
          ],
          1,
          "«уклоняться от» means to sidestep or deliberately avoid.",
          "comprehension",
        ],
        [
          "What does the verb «вырисовываться» mean metaphorically in analytical prose?",
          [
            "To erase a drawing",
            "To emerge / come clearly into focus",
            "To contradict an author",
            "To repeat word for word",
          ],
          1,
          "«вырисовываться» literally means to take shape in outline — figuratively to become clearly apparent.",
          "collocation",
        ],
        [
          "Why does «самому» appear in the dative in «предоставляя читателю самому разгадывать подтекст»?",
          [
            "It agrees in case with the dative «читателю» ('leaving it to the reader himself/herself').",
            "It is an accusative direct object.",
            "It modifies «подтекст».",
            "It is an invariant adverb.",
          ],
          0,
          "«сам» agrees in case with «читателю» (dative): «читателю самому».",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Арбитражное заключение · Резюме",
          title: "Взаимные уступки как основа урегулирования",
          body: "Хотя исходные позиции казались непримиримыми, после трёх раундов сложилась рабочая переговорная база. Тем не менее прочное соглашение предполагает взаимные уступки: односторонние требования подрывают доверие к самой процедуре.",
          translation:
            "Although initial positions seemed irreconcilable, after three rounds a working negotiating basis emerged. Nevertheless, a lasting agreement presupposes mutual concessions: unilateral demands undermine trust in the procedure itself.",
          registerNote:
            "«подрывать доверие» ('to undermine trust') and «складывается база» anchor high-level Russian diplomacy.",
        },
      ],
      bespokeQuestions: [
        [
          "According to the brief, what undermines trust in the arbitration procedure?",
          [
            "Holding three rounds of negotiation",
            "Unilateral demands without reciprocal compromise",
            "Establishing a working negotiating basis",
            "Beginning from divergent positions",
          ],
          1,
          "«односторонние требования подрывают доверие» identifies one-sided demands as damaging.",
          "comprehension",
        ],
        [
          "Which verb collocates idiomatically with «доверие» to mean “to undermine trust”?",
          ["подрывать доверие", "переводить доверие", "рисовать доверие", "открывать доверие"],
          0,
          "«подрывать доверие» is the exact C2 Russian collocation.",
          "collocation",
        ],
        [
          "Which rewrite best shifts «Проект совсем провалился из-за кучи проблем» into C2 executive Russian?",
          [
            "Инициатива потерпела неудачу вследствие ряда структурных препятствий.",
            "Проект как-то не очень зашёл в итоге.",
            "Всё пошло наперекосяк по разным причинам.",
            "С проектом вышла полная ерунда.",
          ],
          0,
          "«потерпеть неудачу вследствие ряда структурных препятствий» fits high-register analytical Russian.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Редакционный стандарт · Стилистика",
          title: "Борьба с канцеляритом и скрытой двусмысленностью",
          body: "Двусмысленность иных заявлений редко бывает случайной: чаще она сознательно допускает противоречивые толкования. Редактировать текст ради ясности и ритма значит очищать его от тяжёлого канцелярита, не утрачивая смысловых оттенков.",
          translation:
            "The ambiguity of certain statements is rarely accidental: more often it deliberately allows conflicting interpretations. Editing a text for clarity and rhythm means clearing away heavy officialese without losing shades of meaning.",
          registerNote:
            "«канцелярит» (a classic Russian literary-editorial term coined by Kornei Chukovsky) denotes lifeless bureaucratic jargon.",
        },
      ],
      bespokeQuestions: [
        [
          "What does the Russian stylistic term «канцелярит» refer to?",
          [
            "Poetic archaic vocabulary",
            "Lifeless, bloated bureaucratic jargon that clogs prose",
            "Regional rural dialect",
            "Punctuation errors in dialogue",
          ],
          1,
          "«канцелярит» is the iconic Russian term for stiff, wordy bureaucratic prose.",
          "nuance",
        ],
        [
          "Why does the guide say ambiguous statements are seldom accidental?",
          [
            "Because editors rarely proofread official notes",
            "Because authors intentionally leave space for conflicting readings",
            "Because Russian grammar forbids precision",
            "Because short verbs create confusion",
          ],
          1,
          "«чаще она сознательно допускает противоречивые толкования» points to strategic intent.",
          "comprehension",
        ],
        [
          "Which edit cleanly removes «канцелярит» from «осуществлять проведение проверки»?",
          [
            "проверять / провести проверку",
            "производить осуществление проверочных мероприятий",
            "сделать быстренько чек",
            "добавить ещё два причастных оборота",
          ],
          0,
          "Replacing stacked verbal nouns («осуществлять проведение проверки») with «провести проверку» restores crisp style.",
          "register-shift",
        ],
      ],
    },
  ],
};
