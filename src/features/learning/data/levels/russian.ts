import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const russianLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["вставать", "to get up", "daily-life"],
        ["завтракать", "to have breakfast", "food"],
        ["ходить на работу", "to go to work", "work"],
        ["всегда", "always", "daily-life"],
        ["иногда", "sometimes", "daily-life"],
        ["никогда", "never", "daily-life"],
        ["в семь часов", "at seven o'clock", "daily-life"],
        ["распорядок дня", "daily routine", "daily-life"],
      ],
      examples: [
        ["Я встаю в семь часов утра.", "I get up at seven in the morning."],
        ["Иногда я завтракаю в кафе.", "Sometimes I have breakfast at the café."],
        ["Я никогда не работаю по воскресеньям.", "I never work on Sundays."],
      ],
      grammarChecks: [
        ["Choose the correct sentence: “I get up at seven.”", ["Я встаю в семь часов.", "Я вставать в семь часов.", "Я встаю на семь часов.", "Встаю я в семь часов иногда."], 0, "Present tense of вставать: я встаю; time uses в + clock time."],
        ["How do you say “I never work”?", ["Я никогда работаю.", "Я никогда не работаю.", "Я не никогда работаю.", "Я никогда работаю не."], 1, "Double negative is standard: никогда не + verb."],
      ],
    },
    {
      phrases: [
        ["вокзал", "the station", "travel"],
        ["билет", "the ticket", "travel"],
        ["поезд", "the train", "travel"],
        ["отправляться", "to depart", "travel"],
        ["прибывать", "to arrive", "travel"],
        ["платформа", "the platform", "travel"],
        ["гостиница", "the hotel", "travel"],
        ["бронь", "the reservation", "travel"],
      ],
      examples: [
        ["Поезд в Санкт-Петербург отправляется в четырнадцать тридцать.", "The train to Saint Petersburg departs at 2:30 p.m."],
        ["У меня бронь на две ночи.", "I have a reservation for two nights."],
        ["С какой платформы отправляется поезд?", "From which platform does the train leave?"],
      ],
      grammarChecks: [
        ["Complete: «Поезд ___ в восемь часов.»", ["отправляться", "отправляется", "отправляюсь", "отправляются"], 1, "Поезд is third-person singular: отправляется."],
        ["How do you ask for a ticket politely?", ["Дайте билет до Казани, пожалуйста.", "Где билет Казань?", "Билет есть Казань?", "Мне Казань дать."], 0, "«Билет до + city, пожалуйста» is polite and standard."],
        ["Choose the right verb of motion (on foot vs by transport): “Я сейчас ___ на вокзал на такси.”", ["иду", "еду", "хожу", "езжу"], 1, "Use unidirectional «ехать» (я еду) for going somewhere right now by vehicle."],
      ],
    },
    {
      phrases: [
        ["размер", "the size", "food"],
        ["примерить", "to try on", "food"],
        ["слишком дорого", "too expensive", "food"],
        ["счёт", "the bill", "food"],
        ["заказать", "to order", "food"],
        ["блюдо", "the dish", "food"],
        ["цена", "the price", "food"],
        ["немного", "a little / some", "food"],
      ],
      examples: [
        ["У вас есть эта рубашка большего размера?", "Do you have this shirt in a larger size?"],
        ["Я хотел бы заказать суп и немного хлеба.", "I would like to order the soup and some bread."],
        ["Счёт, пожалуйста.", "The bill, please."],
      ],
      grammarChecks: [
        ["Polite order: «___ чашку кофе, пожалуйста.»", ["Я хотел бы", "Я хочу быть", "Я хочу", "Дай быть"], 0, "«Я хотел бы ...» is the standard polite order."],
        ["Which phrase means “too expensive”?", ["слишком дорого", "очень рано", "немного дорого", "совсем дешёво"], 0, "«слишком» means too / excessively."],
        ["Complete with genitive after «нет» (there is no bread): “У нас нет ___.”", ["хлеб", "хлеба", "хлебу", "хлебом"], 1, "Absence with «нет» always requires the Genitive case: «нет хлеба»."],
      ],
    },
    {
      phrases: [
        ["вчера", "yesterday", "daily-life"],
        ["выходные", "the weekend", "daily-life"],
        ["посетить", "to visit", "daily-life"],
        ["ходил(а)", "went (past of go)", "travel"],
        ["сделал(а)", "did / made", "daily-life"],
        ["погода", "the weather", "daily-life"],
        ["завтра", "tomorrow", "daily-life"],
        ["встретиться", "to meet up", "daily-life"],
      ],
      examples: [
        ["Вчера я посетил друга в центре города.", "Yesterday I visited a friend in the city centre."],
        ["Завтра будет хорошая погода.", "Tomorrow the weather will be good."],
        ["Давай встретимся в субботу в пять?", "Shall we meet on Saturday at five?"],
      ],
      grammarChecks: [
        ["Choose the correct past sentence.", ["Вчера я посещаю друга.", "Вчера я посетил друга.", "Вчера я буду посещать друга.", "Вчера посетить я друга."], 1, "«вчера» signals completed past: посетил."],
        ["Which sentence proposes a meeting?", ["Давай встретимся в субботу?", "Мы встретились в субботу.", "Встречаться в субботу я.", "В субботу я встречал."], 0, "«Давай + verb» makes a suggestion: давай встретимся."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["уже", "already", "travel"],
        ["никогда не был(а)", "I have never been", "travel"],
        ["путешествие", "the journey", "travel"],
        ["рассказывать", "to tell / recount", "culture"],
        ["воспоминание", "the memory", "culture"],
        ["по дороге", "on the way", "travel"],
        ["проживание", "the accommodation", "travel"],
        ["впечатляющий", "impressive", "culture"],
      ],
      examples: [
        ["Я уже один раз был в Москве.", "I have already been to Moscow once."],
        ["Она рассказала мне о своём путешествии по Кавказу.", "She told me about her journey through the Caucasus."],
        ["Город произвёл на меня большее впечатление, чем я ожидал.", "The city impressed me more than I expected."],
      ],
      grammarChecks: [
        ["Choose the correct sentence about life experience.", ["Я уже был в Москве один раз.", "Я уже быть в Москве один раз.", "Я был в Москве вчера один раз.", "Я уже буду в Москве один раз."], 0, "Past imperfective был expresses life experience."],
        ["Complete: «Это было ___ , чем я ожидал.»", ["интереснее", "интересный", "самый интересный", "очень интересный"], 0, "Comparative with «чем»: интереснее, чем."],
      ],
    },
    {
      phrases: [
        ["по моему мнению", "in my opinion", "opinions"],
        ["считать", "to consider / think", "opinions"],
        ["соглашаться", "to agree", "opinions"],
        ["не соглашаться", "to disagree", "opinions"],
        ["поэтому", "therefore", "opinions"],
        ["хотя", "although", "grammar"],
        ["причина", "the reason", "opinions"],
        ["стоить того", "to be worthwhile", "opinions"],
      ],
      examples: [
        ["Я считаю, что это важно, потому что повышает безопасность.", "I think this matters because it improves safety."],
        ["Хотя шёл дождь, концерт состоялся на открытом воздухе.", "Although it was raining, the concert took place outdoors."],
        ["По моему мнению, эти усилия стоят того.", "In my opinion, the effort is worthwhile."],
      ],
      grammarChecks: [
        ["Complete: «Это коллега, ___ объяснил мне проект.»", ["которая", "который", "которого", "где"], 1, "«объяснил» is masculine past tense, so the nominative relative pronoun is «который»."],
        ["Which connector expresses contrast?", ["поэтому", "хотя", "кроме того", "следовательно"], 1, "«хотя» means although."],
      ],
    },
    {
      phrases: [
        ["подавать заявление", "to apply for", "work"],
        ["должность", "the position", "work"],
        ["резюме", "the CV", "work"],
        ["опыт работы", "work experience", "work"],
        ["собеседование", "the job interview", "work"],
        ["навык", "the skill", "work"],
        ["зарплата", "the salary", "work"],
        ["образование", "education / training", "work"],
      ],
      examples: [
        ["Я подал заявление на должность переводчика.", "I applied for a position as a translator."],
        ["В резюме указан мой предыдущий опыт работы.", "My CV lists my previous work experience."],
        ["Собеседование состоится в четверг.", "The job interview is on Thursday."],
      ],
      grammarChecks: [
        ["What does «подавать заявление на должность» mean?", ["To resign", "To apply for a position", "To change departments", "To found a company"], 1, "«подавать заявление» means to submit an application."],
        ["Complete: «Я ___ заявление на эту должность.»", ["подал", "подавать", "буду подавать", "подаю быть"], 0, "Completed application: подал заявление."],
        ["Complete with instrumental case for professions: “Она работает ___ в Москве.”", ["инженер", "инженером", "инженера", "инженеру"], 1, "Professions after «работать» take the Instrumental case: «работать инженером»."],
      ],
    },
    {
      phrases: [
        ["приглашать", "to invite", "greetings"],
        ["отменять", "to cancel", "greetings"],
        ["оставить сообщение", "to leave a message", "daily-life"],
        ["узнавать", "to enquire", "daily-life"],
        ["совет", "the advice", "opinions"],
        ["приём у врача", "the doctor's appointment", "daily-life"],
        ["чувствовать себя", "to feel", "daily-life"],
        ["передать сообщение", "to pass on a message", "daily-life"],
      ],
      examples: [
        ["Я бы с удовольствием пригласил тебя на ужин.", "I would gladly invite you to dinner."],
        ["Если бы я был на твоём месте, я бы пошёл к врачу.", "If I were you, I would see a doctor."],
        ["Не могли бы вы передать это сообщение?", "Could you pass on this message?"],
      ],
      grammarChecks: [
        ["Which sentence gives polite advice?", ["Ты должен сразу идти к врачу.", "Если бы я был на твоём месте, я бы пошёл к врачу.", "Иди к врачу!", "К врачу тебе идти."], 1, "«Если бы я был на твоём месте, я бы ...» is polite conditional advice."],
        ["Complete: «Я приглашаю тебя ___ ужин.»", ["на", "в", "с", "к"], 0, "«приглашать на + event»: пригласить на ужин."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["причина", "the cause", "academic"],
        ["следствие", "the consequence", "academic"],
        ["тем не менее", "nevertheless", "grammar"],
        ["в то время как", "whereas", "grammar"],
        ["ввиду", "in view of", "academic"],
        ["воздействие", "the impact", "academic"],
        ["следовательно", "consequently", "grammar"],
        ["предположение", "the assumption", "academic"],
      ],
      examples: [
        ["Срок был коротким; тем не менее мы сдали всё вовремя.", "The deadline was tight; nevertheless, we submitted everything on time."],
        ["Мера была пересмотрена ввиду критики.", "The measure was revised in view of the criticism."],
        ["В то время как некоторые соглашались, другие высказывали сомнения.", "While some agreed, others expressed doubts."],
      ],
      grammarChecks: [
        ["Which connector means “nevertheless”?", ["поэтому", "тем не менее", "как только", "в то время как"], 1, "«тем не менее» means nevertheless."],
        ["What happened? «Мера не была отменена, а пересмотрена.»", ["It was abolished.", "It was revised.", "It was ignored.", "It was left unchanged."], 1, "«не ... а ...» contrasts отменена with пересмотрена."],
      ],
    },
    {
      phrases: [
        ["устойчивость", "sustainability", "society"],
        ["защита окружающей среды", "environmental protection", "society"],
        ["выброс", "emission", "society"],
        ["возобновляемый", "renewable", "society"],
        ["мера", "the measure", "society"],
        ["население", "the population", "society"],
        ["инфраструктура", "infrastructure", "society"],
        ["влиять на", "to affect", "society"],
      ],
      examples: [
        ["Возобновляемая энергия влияет на выбросы в долгосрочной перспективе.", "Renewable energy affects emissions over the long term."],
        ["Город инвестирует в общественную инфраструктуру.", "The city is investing in public infrastructure."],
        ["Новые меры были критически оценены населением.", "The new measures were critically assessed by the public."],
      ],
      grammarChecks: [
        ["Complete: «Решение ___ комиссией.»", ["было принято", "приняло", "есть принять", "будет принято быть"], 0, "Past passive: было принято (neuter agreeing with решение)."],
        ["Which phrase means “to affect”?", ["подавать заявление", "влиять на", "вспоминать", "отказываться от"], 1, "«влиять на + accusative» means to influence or affect."],
      ],
    },
    {
      phrases: [
        ["предложение", "the proposal", "work"],
        ["совещание", "the meeting", "work"],
        ["договор", "the contract", "work"],
        ["ответственность", "responsibility", "work"],
        ["срок", "the deadline", "work"],
        ["прояснить", "to clarify", "work"],
        ["прогресс", "progress", "work"],
        ["соглашение", "the agreement", "work"],
      ],
      examples: [
        ["Я хотел бы кратко изложить предложение.", "I would like to briefly outline the proposal."],
        ["Срок сдачи отчёта — следующая пятница.", "The deadline for the report is next Friday."],
        ["Мы достигли соглашения об ответственности.", "We reached an agreement on responsibilities."],
      ],
      grammarChecks: [
        ["Which response supports a proposal while acknowledging a concern?", ["Мне всё равно.", "Предложение разумно, при условии что расходы останутся прозрачными.", "У меня нет времени.", "Может, завтра."], 1, "«при условии что» introduces a constructive condition."],
        ["Complete: «Отчёт ___ быть представлен до пятницы.»", ["должен", "имеет", "есть", "будет иметь"], 0, "«должен быть представлен» expresses obligation in the passive."],
      ],
    },
    {
      phrases: [
        ["сомнения", "concerns / doubts", "opinions"],
        ["предположительно", "presumably", "opinions"],
        ["в случае сомнения", "if in doubt", "opinions"],
        ["противоположная точка зрения", "the opposing view", "opinions"],
        ["насколько", "as far as", "grammar"],
        ["предполагать", "to presuppose", "academic"],
        ["ограничение", "the limitation", "academic"],
        ["перевешивать", "to outweigh", "opinions"],
      ],
      examples: [
        ["Преимущества перевешивают сомнения, при условии что риски остаются ограниченными.", "The benefits outweigh the concerns provided risks remain limited."],
        ["Насколько нам известно, задержек не было.", "As far as we know, there were no delays."],
        ["Если бы у нас было больше времени, мы могли бы рассмотреть оба варианта.", "If we had more time, we could examine both options."],
      ],
      grammarChecks: [
        ["Complete: «Я хотел бы узнать, ___ вы помочь мне.»", ["смогли бы", "можете", "смогли иметь", "помочь"], 0, "«смогли бы» is conditional and polite in indirect questions."],
        ["Which is an unreal conditional?", ["Если идёт дождь, мы остаёмся дома.", "Если бы у нас было больше времени, мы бы пришли.", "Когда я пришёл, уже была ночь.", "Потому что пошёл дождь, мы остались дома."], 1, "«если бы ... было ... бы пришли» is an unreal conditional."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["возражения", "the objections", "opinions"],
        ["несмотря на", "notwithstanding / despite", "academic"],
        ["формулировка", "the wording", "academic"],
        ["стиль речи", "the register", "academic"],
        ["высказываться о", "to comment on", "academic"],
        ["точность", "precision", "academic"],
        ["по существу", "in substance", "academic"],
        ["обязательная сила", "the binding nature", "academic"],
      ],
      examples: [
        ["Несмотря на возражения, комитет подтвердил решение.", "Notwithstanding the objections, the committee upheld the decision."],
        ["Настоящим я заявляю возражение против этого решения.", "I hereby lodge an objection to this decision."],
        ["Формулировка допускает большую точность.", "The wording allows for greater precision."],
      ],
      grammarChecks: [
        ["Which expression means “notwithstanding the objections”?", ["несмотря на возражения", "из-за возражений", "вместо возражений", "при отсутствии возражений"], 0, "«несмотря на» means despite / notwithstanding."],
        ["Which opening fits a formal written objection?", ["Эй, это не годится!", "Настоящим я заявляю возражение.", "Ну, я против.", "Это ужасно."], 1, "«Настоящим ...» is formal written register."],
      ],
    },
    {
      phrases: [
        ["тезис", "the thesis", "academic"],
        ["опровергнуть", "to refute", "academic"],
        ["вывод", "the conclusion", "academic"],
        ["состояние вопроса", "the state of the art", "academic"],
        ["свидетельствовать о", "to suggest / indicate", "academic"],
        ["позиция", "the stance", "academic"],
        ["предпосылка", "the implicit assumption", "academic"],
        ["безосновательный", "groundless", "academic"],
      ],
      examples: [
        ["Возражения не безосновательны, но лишь частично ослабляют тезис.", "The objections are not groundless, but only partly weaken the thesis."],
        ["Исследование свидетельствует о том, что регулярность важнее длительности.", "The study suggests that regularity matters more than duration."],
        ["Автор признаёт противоположную позицию, не принимая её.", "The author acknowledges the opposing position without adopting it."],
      ],
      grammarChecks: [
        ["«Исследование свидетельствует о том, что ...» means:", ["The study proves definitively.", "The study indicates / suggests.", "The study denies.", "The study commissions."], 1, "«свидетельствовать о» indicates evidence rather than absolute proof."],
        ["Choose the correct reported speech.", ["Представительница заявила, что результаты ещё предварительные.", "Представительница заявила, что результаты были бы ещё предварительные.", "Представительница заявила, что результаты будут ещё предварительные.", "Представительница заявила, что результаты быть ещё предварительные."], 0, "Reported assertion after a past verb keeps the indicative in Russian."],
      ],
    },
    {
      phrases: [
        ["положение", "the provision / rule", "academic"],
        ["заявление", "the application / motion", "academic"],
        ["требование", "the requirement", "academic"],
        ["процедура", "the procedure", "academic"],
        ["юрисдикция", "jurisdiction", "academic"],
        ["обоснование", "the reasoning", "academic"],
        ["принять", "to pass / adopt", "academic"],
        ["законность", "lawfulness", "academic"],
      ],
      examples: [
        ["Заявление отклонено за отсутствием обоснований.", "The application was rejected for lack of reasoning."],
        ["Согласно статье 4, положение применяется и к онлайн-договорам.", "Under article 4, the provision also applies to online contracts."],
        ["Законность процедуры была проверена.", "The lawfulness of the procedure was examined."],
      ],
      grammarChecks: [
        ["Which modal expresses a binding rule?", ["Мог бы", "Следовало бы", "Должен", "Хотел бы"], 2, "«должен» states a binding obligation."],
        ["«За отсутствием обоснований» means:", ["Because of the reasoning", "For lack of justification", "Despite the reasoning", "Regarding the reasoning"], 1, "«за отсутствием» means for want of."],
      ],
    },
    {
      phrases: [
        ["нюанс", "the nuance", "opinions"],
        ["прийти к взаимопониманию", "to reach an understanding", "culture"],
        ["признать", "to concede", "opinions"],
        ["подбирать слова", "to choose one's words", "academic"],
        ["по сути", "fundamentally", "opinions"],
        ["при условии", "subject to", "academic"],
        ["реакции", "the reactions", "culture"],
        ["отмежеваться от", "to distance oneself from", "opinions"],
      ],
      examples: [
        ["По сути мы согласны, хотя нюансы различаются.", "Fundamentally we agree, even though the nuances differ."],
        ["Я признаю, что возражение обоснованно.", "I concede that the objection is justified."],
        ["Решение действует при условии окончательной проверки.", "The decision applies subject to final review."],
      ],
      grammarChecks: [
        ["Which phrase politely concedes a point?", ["Это неверно.", "Я признаю, что ...", "Меня это не интересует.", "Я настаиваю на том, что ..."], 1, "«Я признаю, что ...» concedes a point in measured register."],
        ["«При условии окончательной проверки» means:", ["In addition to final review", "Subject to final review", "Instead of final review", "Regardless of final review"], 1, "«при условии» introduces a condition or reservation."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["капля в море", "a drop in the ocean", "culture"],
        ["попасть в яблочко", "to hit the nail on the head", "culture"],
        ["выкарабкаться", "to get out of a tight spot", "culture"],
        ["прыгнуть с головой", "to jump in at the deep end", "culture"],
        ["иронический оттенок", "the ironic nuance", "culture"],
        ["подтекст", "the subtext / undertone", "culture"],
        ["поставить в перспективу", "to put in perspective", "culture"],
        ["выбор слов", "word choice", "culture"],
      ],
      examples: [
        ["Эта мера была лишь каплей в море.", "The measure was merely a drop in the ocean."],
        ["Этим замечанием он попал в яблочко.", "With that remark he hit the nail on the head."],
        ["Подтекст её ответа было трудно не заметить.", "The subtext of her reply was hard to miss."],
      ],
      grammarChecks: [
        ["Which expression describes a grossly inadequate remedy?", ["капля в море", "прыгнуть с головой", "попасть в яблочко", "выкарабкаться"], 0, "«капля в море» means a tiny contribution to a huge problem."],
        ["What does «попасть в яблочко» mean?", ["To miss the point", "To hit the nail on the head", "To change the subject", "To postpone a decision"], 1, "It means to identify the essential point precisely."],
      ],
    },
    {
      phrases: [
        ["система отсчёта", "the frame of reference", "academic"],
        ["постановка проблемы", "the problem statement", "academic"],
        ["вывод", "the finding", "academic"],
        ["форма изложения", "the mode of representation", "academic"],
        ["рассказчик", "the narrator", "culture"],
        ["амбивалентность", "ambivalence", "academic"],
        ["проступать", "to emerge / become apparent", "academic"],
        ["дальнозначимость", "far-reaching significance", "academic"],
      ],
      examples: [
        ["Лишь в контексте последующих исследований становится видна дальнозначимость этой работы.", "Only within the frame of later research does the work's significance become apparent."],
        ["Рассказчик сохраняет намеренную амбивалентность.", "The narrator maintains a deliberate ambivalence."],
        ["Постановка проблемы проступает уже в первом абзаце.", "The problem statement already emerges in the first paragraph."],
      ],
      grammarChecks: [
        ["«Дальнозначимость решения» refers to:", ["Its immediate cost", "Its far-reaching significance", "Its exact wording", "Its popularity"], 1, "«дальнозначимость» denotes wide and lasting consequence."],
        ["Choose the correct sentence.", ["Результаты проступают лишь спустя годы.", "Результаты проступать лишь спустя годы.", "Результаты проступают быть лишь спустя годы.", "Результаты проступали быть лишь спустя годы."], 0, "Present imperfective проступают agrees with plural результаты."],
      ],
    },
    {
      phrases: [
        ["расстановка интересов", "the configuration of interests", "academic"],
        ["основа для переговоров", "the negotiating basis", "work"],
        ["уступка", "the concession", "work"],
        ["достоверность", "credibility", "opinions"],
        ["встречная услуга", "the counter-performance", "work"],
        ["невозмутимый", "unmoved / imperturbable", "opinions"],
        ["арбитраж", "arbitration", "academic"],
        ["соглашение", "the settlement / agreement", "work"],
      ],
      examples: [
        ["Соглашение предполагает взаимные уступки.", "An agreement presupposes mutual concessions."],
        ["Участники переговоров остались невозмутимы перед обвинениями.", "The negotiators remained unmoved by the accusations."],
        ["Лишь после нескольких раундов возникла основа для переговоров.", "Only after several rounds did a basis for negotiation emerge."],
      ],
      grammarChecks: [
        ["Which sentence uses the most precise formal register?", ["Всё пошло не так.", "Предприятие потерпело неудачу из-за ряда структурных препятствий.", "Было довольно сложно.", "Не очень получилось."], 1, "Nominal style and precise lexis suit high-register discourse."],
        ["«Соглашение предполагает взаимные уступки» means:", ["It rules out concessions", "It requires concessions on both sides", "It replaces concessions", "It delays concessions"], 1, "«предполагает» here means presupposes or requires."],
      ],
    },
    {
      phrases: [
        ["неоднозначность", "ambiguity", "academic"],
        ["дифференциация", "differentiation / nuancing", "academic"],
        ["ракурс", "the angle / consideration", "academic"],
        ["уместность", "appropriacy", "academic"],
        ["при определённых обстоятельствах", "under certain circumstances", "academic"],
        ["аллюзия", "the allusion", "culture"],
        ["уравновешенность", "balance / even-handedness", "academic"],
        ["фокус внимания", "the focus / attention", "academic"],
      ],
      examples: [
        ["Неоднозначность формулировки допускает несколько интерпретаций.", "The ambiguity of the wording permits several interpretations."],
        ["При определённых обстоятельствах другая формулировка уместнее.", "Under certain circumstances another wording is more appropriate."],
        ["Фокус внимания — уравновешенность изложения.", "The focus is on the balance of the presentation."],
      ],
      grammarChecks: [
        ["Which sentence contains a concessive clause with correct word order?", ["Хотя данные были неполными, чёткая закономерность проявилась.", "Хотя были данные неполными, чёткая закономерность проявилась.", "Хотя данные неполными были, проявилась закономерность чёткая.", "Хотя данные были неполными, проявилась ли закономерность чёткая."], 0, "«хотя» takes normal subject–verb order; the main clause follows."],
        ["«Уместность» means:", ["Ambiguity", "Relevance / appropriacy", "Delay", "Opposition"], 1, "«уместность» denotes suitability to context."],
      ],
    },
  ],
};
