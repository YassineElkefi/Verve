import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const arabicLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["أستيقظ مبكراً", "I wake up early", "daily-life"],
        ["أتناول الفطور", "I have breakfast", "food"],
        ["أذهب إلى العمل", "I go to work", "work"],
        ["دائماً", "always", "daily-life"],
        ["أحياناً", "sometimes", "daily-life"],
        ["أبداً", "never", "daily-life"],
        ["الساعة السابعة", "seven o'clock", "daily-life"],
        ["الروتين اليومي", "daily routine", "daily-life"],
      ],
      examples: [
        ["أستيقظ الساعة السابعة صباحاً كل يوم.", "I wake up at seven in the morning every day."],
        ["أحياناً أتناول الفطور في المقهى.", "Sometimes I have breakfast at the café."],
        ["لا أعمل يوم الأحد.", "I do not work on Sunday."],
      ],
      grammarChecks: [
        ["Choose the correct present-tense negation for “I do not work on Sunday.”", ["لا أعمل يوم الأحد.", "لم أعمل يوم الأحد غداً.", "ما أعمل يوم الأحد دائماً.", "أعمل لا يوم الأحد."], 0, "Present-tense verbs in Modern Standard Arabic are negated with «لا» before the verb."],
        ["How do you say “I wake up at seven”?", ["أستيقظ الساعة السابعة.", "يستيقظ أنا السابعة.", "استيقظت الساعة غداً.", "أستيقظ في سبع."], 0, "First-person singular present starts with «أَـ»: «أستيقظ»."],
      ],
    },
    {
      phrases: [
        ["محطة القطار", "the train station", "travel"],
        ["تذكرة ذهاب وعودة", "round-trip ticket", "travel"],
        ["القطار", "the train", "travel"],
        ["يغادر", "it departs", "travel"],
        ["يصل", "it arrives", "travel"],
        ["الرصيف", "the platform", "travel"],
        ["الفندق", "the hotel", "travel"],
        ["عندي حجز", "I have a reservation", "travel"],
      ],
      examples: [
        ["يغادر القطار إلى الرباط الساعة الثانية والنصف.", "The train to Rabat departs at 2:30."],
        ["عندي حجز لليلتين في هذا الفندق.", "I have a reservation for two nights at this hotel."],
        ["من أي رصيف يغادر القطار؟", "From which platform does the train depart?"],
      ],
      grammarChecks: [
        ["Complete: «القطار ___ الساعة الثامنة صباحاً.»", ["يغادر", "أغادر", "نغادر", "تغادرين"], 0, "«القطار» (the train) is masculine singular, so it takes «يغادر»."],
        ["How do you politely ask for a train ticket?", ["أريد تذكرة قطار من فضلك.", "تذكرة أين قطار؟", "لا تذكرة القطار.", "القطار تذكرة أنت."], 0, "«أريد ... من فضلك» is clear and polite."],
      ],
    },
    {
      phrases: [
        ["المقاس", "the size", "food"],
        ["أجرّب", "I try on", "food"],
        ["غالٍ جداً", "too expensive", "food"],
        ["الحساب", "the bill", "food"],
        ["أطلب", "I order", "food"],
        ["الطبق الرئيسي", "the main dish", "food"],
        ["السعر", "the price", "food"],
        ["طازج", "fresh", "food"],
      ],
      examples: [
        ["هل لديك هذا القميص بمقاس أكبر؟", "Do you have this shirt in a larger size?"],
        ["أود أن أطلب طبقاً تقليدياً وسلطة طازجة.", "I would like to order a traditional dish and a fresh salad."],
        ["السعر مناسب جداً، سآخذه.", "The price is very reasonable, I will take it."],
      ],
      grammarChecks: [
        ["Which phrase means “I would like to order...” politely?", ["أود أن أطلب", "أطلب أن ود", "لا أريد طلب", "طلبت غداً"], 0, "«أود أن + subjunctive present» is the polite way to order in MSA."],
        ["Match the feminine adjective to «سلطة» (salad): “سلطة ___”", ["طازج", "طازجة", "طازجون", "طازجان"], 1, "Feminine nouns like «سلطة» take the feminine adjective «طازجة»."],
      ],
    },
    {
      phrases: [
        ["أمس", "yesterday", "daily-life"],
        ["نهاية الأسبوع", "the weekend", "daily-life"],
        ["زرتُ", "I visited", "travel"],
        ["ذهبتُ", "I went", "travel"],
        ["قرأتُ", "I read (past)", "daily-life"],
        ["الطقس", "the weather", "daily-life"],
        ["غداً", "tomorrow", "daily-life"],
        ["سألتقي", "I will meet", "daily-life"],
      ],
      examples: [
        ["أمس زرتُ صديقي في وسط المدينة.", "Yesterday I visited my friend in the city centre."],
        ["غداً سيكون الطقس مشمساً ومعتدلاً.", "Tomorrow the weather will be sunny and mild."],
        ["هل تريد أن نلتقي يوم السبت؟", "Would you like us to meet on Saturday?"],
      ],
      grammarChecks: [
        ["Choose the correct past-tense sentence for “Yesterday I visited my friend.”", ["أمس أزور صديقي.", "أمس زرتُ صديقي.", "أمس سأزور صديقي.", "أمس يزور صديقي."], 1, "«أمس» (yesterday) pairs with the past tense «زرتُ»."],
        ["Which prefix marks the near future in Modern Standard Arabic?", ["لاـ", "سَـ", "ماـ", "لمـ"], 1, "Attaching «سَـ» to a present verb forms the future: «سأذهب» (I will go)."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["سبق أن", "already / previously", "travel"],
        ["الرحلة", "the journey", "travel"],
        ["الذكريات", "memories", "culture"],
        ["في الطريق", "on the way", "travel"],
        ["الإقامة", "the stay / accommodation", "travel"],
        ["رائع", "wonderful / impressive", "culture"],
        ["الذي / التي", "who / which (m. / f.)", "grammar"],
        ["أجمل من", "more beautiful than", "grammar"],
      ],
      examples: [
        ["سبق أن زرتُ مدينة فاس قبل عامين.", "I have previously visited the city of Fes two years ago."],
        ["المدينة التي زرناها كانت أجمل مما توقعت.", "The city that we visited was more beautiful than I expected."],
        ["بينما كنا نتجول في السوق، التقينا بصديق قديم.", "While we were strolling in the market, we met an old friend."],
      ],
      grammarChecks: [
        ["Choose the correct feminine relative pronoun: “المدينة ___ زرتها كانت رائعة.”", ["الذي", "التي", "الذين", "اللذان"], 1, "«المدينة» (the city) is feminine singular, so it requires «التي»."],
        ["Complete the comparative: “هذه الرحلة ___ من الرحلة السابقة.”", ["جميل", "أجمل", "جميلة", "الجميل"], 1, "Arabic comparatives follow the elative pattern «أفعل» + «من»: «أجمل من»."],
      ],
    },
    {
      phrases: [
        ["في رأيي", "in my opinion", "opinions"],
        ["أعتقد أن", "I believe that", "opinions"],
        ["أتفق معك", "I agree with you", "opinions"],
        ["أختلف معك", "I disagree with you", "opinions"],
        ["لأن", "because", "opinions"],
        ["بالرغم من", "despite / although", "opinions"],
        ["الميزة", "the advantage", "opinions"],
        ["التحدي", "the challenge", "opinions"],
      ],
      examples: [
        ["في رأيي، تعلم لغة جديدة يفتح آفاقاً واسعة.", "In my opinion, learning a new language opens broad horizons."],
        ["أتفق معك جزئياً، لكنني أرى أن الوقت عامل حاسم.", "I partially agree with you, but I see time as a decisive factor."],
        ["أفضل العمل الصباحي لأن التركيز يكون أعلى.", "I prefer morning work because focus is higher."],
      ],
      grammarChecks: [
        ["Which connector introduces a reason (“because”)?", ["لأن", "لكن", "أو", "هل"], 0, "«لأن» means 'because' and introduces a nominal clause."],
        ["How do you politely introduce your opinion?", ["في رأيي...", "أنت خطأ...", "لا تسمع...", "بسرعة الآن..."], 0, "«في رأيي» (in my opinion) is natural and courteous."],
      ],
    },
    {
      phrases: [
        ["المقابلة", "the interview", "work"],
        ["الخبرة", "the experience", "work"],
        ["المسؤولية", "the responsibility", "work"],
        ["المشروع", "the project", "work"],
        ["الموعد النهائي", "the deadline", "work"],
        ["تحية طيبة وبعد", "Kind regards (email opening)", "work"],
        ["الاجتماع", "the meeting", "work"],
        ["الفريق", "the team", "work"],
      ],
      examples: [
        ["لدي ثلاث سنوات من الخبرة في إدارة المشاريع.", "I have three years of experience in project management."],
        ["تحية طيبة وبعد، أرفق لكم ملخص الاجتماع.", "Kind regards, I attach for you the summary of the meeting."],
        ["هل يمكننا تأكيد موعد الاجتماع يوم الثلاثاء؟", "Can we confirm the meeting date on Tuesday?"],
      ],
      grammarChecks: [
        ["Which opening is standard in a formal Arabic email?", ["تحية طيبة وبعد،", "باي باي،", "أين أنت؟", "لا أعرف،"], 0, "«تحية طيبة وبعد» is the classic polite opening in Arabic correspondence."],
        ["Complete: “نحتاج إلى إنهاء التقرير قبل ___.”", ["الموعد النهائي", "الصباح أمس", "المقهى البارد", "القطار الماضي"], 0, "«الموعد النهائي» means 'the deadline'."],
      ],
    },
    {
      phrases: [
        ["الصيدلية", "the pharmacy", "daily-life"],
        ["صداع", "a headache", "daily-life"],
        ["يجب أن", "must / should", "grammar"],
        ["أنصحك بـ", "I advise you to", "opinions"],
        ["الراحة", "rest", "daily-life"],
        ["التأخير", "the delay", "travel"],
        ["الحل", "the solution", "daily-life"],
        ["إذا", "if", "grammar"],
      ],
      examples: [
        ["أشعر بصداع خفيف منذ الصباح.", "I have felt a mild headache since morning."],
        ["يجب أن تشرب الكثير من الماء وتأخذ قسطاً من الراحة.", "You should drink plenty of water and get some rest."],
        ["إذا تأخر القطار، سأرسل لك رسالة فوراً.", "If the train is delayed, I will send you a message right away."],
      ],
      grammarChecks: [
        ["Which structure expresses advice (“I advise you to rest”)?", ["أنصحك بالراحة.", "لا راحة لك.", "الراحة أمس.", "أين الراحة؟"], 0, "«أنصحك بـ» + noun/verbal noun gives polite advice."],
        ["Complete the conditional: “___ وصلتَ مبكراً، انتظرني عند المدخل.”", ["إذا", "لأن", "لكن", "أمس"], 0, "«إذا» introduces a real condition ('if')."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["سلاسل الإمداد", "supply chains", "work"],
        ["نتيجةً لـ", "as a result of", "academic"],
        ["غير أن", "however / nevertheless", "academic"],
        ["الربحية", "profitability", "work"],
        ["معايير الجودة", "quality standards", "work"],
        ["التكاليف", "costs", "work"],
        ["إعادة الهيكلة", "restructuring", "work"],
        ["الاستدامة", "sustainability", "society"],
      ],
      examples: [
        ["نتيجةً لارتفاع التكاليف، أعادت الشركات تنظيم سلاسل الإمداد.", "As a result of rising costs, companies reorganised supply chains."],
        ["حافظت المؤسسة على معايير الجودة، غير أن الربحية ما زالت تحت الضغط.", "The enterprise preserved quality standards, yet profitability remains under pressure."],
        ["يتطلب التحول المستدام تخطيطاً طويل الأمد.", "Sustainable transformation requires long-term planning."],
      ],
      grammarChecks: [
        ["Which formal connector means “however / whereas”?", ["غير أن", "بسبب أن", "قبل أن", "مثلما"], 0, "«غير أن» introduces a formal contrast in journalistic and business Arabic."],
        ["What does «سلاسل الإمداد» refer to in business news?", ["Supply chains", "Public libraries", "Weekend markets", "Train platforms"], 0, "«سلاسل الإمداد» is the standard Arabic economic term for 'supply chains'."],
      ],
    },
    {
      phrases: [
        ["النقل العام", "public transport", "society"],
        ["الازدحام المروري", "traffic congestion", "society"],
        ["الانبعاثات", "emissions", "society"],
        ["التخطيط العمراني", "urban planning", "society"],
        ["الطاقة المتجددة", "renewable energy", "society"],
        ["ينبغي", "it is advisable / ought to", "academic"],
        ["البنية التحتية", "infrastructure", "society"],
        ["الجدوى", "feasibility", "work"],
      ],
      examples: [
        ["ينبغي توسيع شبكة النقل العام لتقليل الازدحام المروري.", "The public transport network ought to be expanded to reduce traffic congestion."],
        ["تستثمر المدينة في الطاقة المتجددة وتحديث البنية التحتية.", "The city is investing in renewable energy and modernising infrastructure."],
        ["يرى الخبراء أن أثر الإجراءات سيبقى محدوداً دون مراجعة سياسة المواقف.", "Experts believe the impact of measures will remain limited without reviewing parking policy."],
      ],
      grammarChecks: [
        ["Which formal modal verb means “ought to / should”?", ["ينبغي", "أصبح", "ظل", "كاد"], 0, "«ينبغي أن + subjunctive» or «ينبغي + verbal noun» expresses formal recommendation."],
        ["What does «البنية التحتية» mean?", ["Infrastructure", "Weather forecast", "Daily menu", "Private car"], 0, "«البنية التحتية» is the standard term for infrastructure."],
      ],
    },
    {
      phrases: [
        ["شريطة أن", "provided that", "academic"],
        ["الجدول الزمني", "the schedule / timeline", "work"],
        ["المراحل الرئيسية", "key milestones", "work"],
        ["التأكيد الخطي", "written confirmation", "work"],
        ["تفضلوا بقبول فائق الاحترام", "Yours respectfully (formal closing)", "work"],
        ["التسوية", "the compromise", "work"],
        ["الأولويات", "priorities", "work"],
        ["النطاق", "the scope", "work"],
      ],
      examples: [
        ["نوافق على الجدول الزمني شريطة أن تُوثَّق المراحل الرئيسية كتابياً.", "We approve the schedule provided that key milestones are documented in writing."],
        ["أقترح تثبيت النطاق الحالي لضمان التسليم في الموعد المحدد.", "I propose locking the current scope to guarantee on-time delivery."],
        ["وتفضلوا بقبول فائق الاحترام والتقدير.", "Please accept our highest respect and appreciation."],
      ],
      grammarChecks: [
        ["What conditional nuance does «شريطة أن» express?", ["Provided that / on condition that", "Even though", "Long before", "Instead of"], 0, "«شريطة أن» sets an explicit formal condition in contracts and negotiations."],
        ["Which phrase closes a formal Arabic business letter?", ["وتفضلوا بقبول فائق الاحترام", "أراك غداً يا صديقي", "صباح الخير", "بكم هذا؟"], 0, "«وتفضلوا بقبول فائق الاحترام» is the standard formal closing."],
      ],
    },
    {
      phrases: [
        ["التحول الرقمي", "digital transformation", "society"],
        ["حماية الخصوصية", "privacy protection", "society"],
        ["التحقق من المصادر", "source verification", "society"],
        ["التحيّز", "bias", "society"],
        ["لو", "if (counterfactual)", "grammar"],
        ["الموثوقية", "reliability", "society"],
        ["الوعي الإعلامي", "media literacy", "society"],
        ["البيانات", "data", "society"],
      ],
      examples: [
        ["لو تم التحقق من المصادر مبكراً، لما انتشرت الشائعة.", "If the sources had been verified early, the rumour would not have spread."],
        ["يتطلب التحول الرقمي توازناً دقيقاً بين الكفاءة وحماية الخصوصية.", "Digital transformation requires a careful balance between efficiency and privacy protection."],
        ["يساعد الوعي الإعلامي القراء على كشف التحيّز في الأخبار.", "Media literacy helps readers detect bias in the news."],
      ],
      grammarChecks: [
        ["Which particle introduces a counterfactual “if ... would have” clause?", ["لو", "متى", "أين", "كيف"], 0, "«لو» introduces hypothetical/counterfactual conditions, often paired with «لَـ» in the result clause."],
        ["What does «التحقق من المصادر» mean?", ["Verifying sources", "Buying tickets", "Cooking dinner", "Booking a room"], 0, "«التحقق من المصادر» means source verification."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["الفرضية", "the hypothesis", "academic"],
        ["المنهجية", "the methodology", "academic"],
        ["الارتباط لا يعني السببية", "correlation does not imply causation", "academic"],
        ["بقدر ما", "inasmuch as / to the extent that", "academic"],
        ["الدلالة الإحصائية", "statistical significance", "academic"],
        ["تُشير النتائج إلى", "the findings suggest that", "academic"],
        ["التحفّظ المنهجي", "methodological caveat", "academic"],
        ["الإطار النظري", "theoretical framework", "academic"],
      ],
      examples: [
        ["تُشير النتائج الأولية إلى ارتباط واضح، غير أن الارتباط لا يعني السببية بالضرورة.", "Preliminary findings point to a clear correlation, though correlation does not necessarily imply causation."],
        ["تعتمد الدراسة منهجية مقارنة تستند إلى إطار نظري محكم.", "The study adopts a comparative methodology grounded in a rigorous theoretical framework."],
        ["ينبغي قراءة هذه الأرقام مع التحفّظ المنهجي اللازم.", "These figures should be read with the necessary methodological caveat."],
      ],
      grammarChecks: [
        ["Which phrase hedges a research claim appropriately in academic Arabic?", ["تُشير النتائج الأولية إلى...", "تثبت هذه الفكرة كل شيء للأبد...", "الجميع يعرف حتماً أن...", "لا شك إطلاقاً بدون دليل..."], 0, "«تُشير النتائج الأولية إلى» ('preliminary findings suggest') uses scholarly hedging."],
        ["What does «المنهجية» mean in an academic abstract?", ["Methodology", "Headline", "Salary", "Invitation"], 0, "«المنهجية» means methodology."],
      ],
    },
    {
      phrases: [
        ["الحوكمة", "governance", "society"],
        ["المساءلة", "accountability", "society"],
        ["الشفافية الخوارزمية", "algorithmic transparency", "society"],
        ["الموافقة المستنيرة", "informed consent", "society"],
        ["التدقيق المستقل", "independent audit", "society"],
        ["الضمانات القانونية", "legal safeguards", "society"],
        ["تضارب المصالح", "conflict of interest", "society"],
        ["الصالح العام", "the public interest", "society"],
      ],
      examples: [
        ["تستلزم الحوكمة الرشيدة آليات واضحة للشفافية والمساءلة.", "Sound governance requires clear mechanisms for transparency and accountability."],
        ["لا يجوز جمع البيانات الحساسة دون موافقة مستنيرة وضمانات قانونية صارمة.", "Sensitive data may not be collected without informed consent and strict legal safeguards."],
        ["يسهم التدقيق المستقل في تعزيز الثقة العامة بالمؤسسات.", "Independent auditing contributes to strengthening public trust in institutions."],
      ],
      grammarChecks: [
        ["Which term refers to “accountability” in governance texts?", ["المساءلة", "الضيافة", "الرحلة", "الذائقة"], 0, "«المساءلة» is the standard Arabic legal/institutional term for accountability."],
        ["What does «الموافقة المستنيرة» mean?", ["Informed consent", "Quick reply", "Public holiday", "Annual budget"], 0, "«الموافقة المستنيرة» means informed consent."],
      ],
    },
    {
      phrases: [
        ["الذائقة الأدبية", "literary sensibility", "culture"],
        ["الاستعارة", "metaphor", "culture"],
        ["المفارقة", "irony / paradox", "culture"],
        ["النبرة", "tone / register", "culture"],
        ["الإرث الثقافي", "cultural heritage", "culture"],
        ["التجديد الفني", "artistic renewal", "culture"],
        ["الإيحاء", "connotation / suggestion", "culture"],
        ["السياق التاريخي", "historical context", "culture"],
      ],
      examples: [
        ["يعتمد الكاتب على المفارقة الهادئة لإبراز التوتر بين الذاكرة والحداثة.", "The writer relies on quiet irony to highlight the tension between memory and modernity."],
        ["لا تُفهم الاستعارة بعمقها الحقيقي إلا ضمن سياقها التاريخي والثقافي.", "A metaphor is not understood in its true depth except within its historical and cultural context."],
        ["يعكس المقال ذائقة أدبية رفيعة ونبرة نقدية متزنة.", "The essay reflects a refined literary sensibility and a balanced critical tone."],
      ],
      grammarChecks: [
        ["What literary device is «المفارقة»?", ["Irony / paradox", "Footnote", "Bibliography", "Paragraph"], 0, "«المفارقة» refers to irony or paradox in Arabic literary criticism."],
        ["Which word denotes “connotation / subtle suggestion”?", ["الإيحاء", "الإحصاء", "الإملاء", "الإلغاء"], 0, "«الإيحاء» means connotation or evocative suggestion."],
      ],
    },
    {
      phrases: [
        ["إدارة الأزمات", "crisis management", "work"],
        ["أصحاب المصلحة", "stakeholders", "work"],
        ["الخطاب المؤسسي", "institutional communication", "work"],
        ["توحيد الرؤية", "aligning the vision", "work"],
        ["الاستجابة السريعة", "rapid response", "work"],
        ["الشفافية في الأزمات", "transparency during crises", "work"],
        ["خطة التعافي", "recovery plan", "work"],
        ["المصداقية", "credibility", "work"],
      ],
      examples: [
        ["تقوم إدارة الأزمات الفعالة على المصداقية والشفافية منذ اللحظة الأولى.", "Effective crisis management rests on credibility and transparency from the very first moment."],
        ["نجح الفريق في توحيد الرؤية بين مختلف أصحاب المصلحة.", "The team succeeded in aligning the vision among diverse stakeholders."],
        ["تتضمن خطة التعافي خطوات عملية ومواعيد واضحة للمراجعة.", "The recovery plan includes practical steps and clear dates for review."],
      ],
      grammarChecks: [
        ["Who are «أصحاب المصلحة» in strategic communication?", ["Stakeholders", "Tourists", "Passengers", "Subscribers"], 0, "«أصحاب المصلحة» is the standard Arabic term for stakeholders."],
        ["What does «المصداقية» mean?", ["Credibility", "Speed", "Distance", "Decor"], 0, "«المصداقية» means credibility."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["البلاغة", "eloquence / rhetoric", "culture"],
        ["التوازي الإيقاعي", "rhythmic parallelism", "culture"],
        ["دقة اللفظ", "lexical precision", "academic"],
        ["المعنى الضمني", "implicit meaning", "academic"],
        ["الإيجاز البليغ", "eloquent conciseness", "culture"],
        ["الفروق الدلالية", "semantic nuances", "academic"],
        ["التحفّظ الدبلوماسي", "diplomatic understatement", "society"],
        ["الجزالة", "stylistic grandeur / vigour", "culture"],
      ],
      examples: [
        ["يكمن جمال النص في الإيجاز البليغ ودقة اللفظ دون تكلّف.", "The beauty of the text lies in eloquent conciseness and lexical precision without affectation."],
        ["يتطلب فهم المعنى الضمني حساسية عالية للفروق الدلالية والسياق.", "Grasping implicit meaning requires keen sensitivity to semantic nuances and context."],
        ["يُضفي التوازي الإيقاعي على الخطاب اتزاناً ووضوحاً لافتين.", "Rhythmic parallelism lends the address striking balance and clarity."],
      ],
      grammarChecks: [
        ["What does «الإيجاز البليغ» praise in Arabic rhetoric?", ["Eloquent conciseness", "Excessive repetition", "Informal slang", "Literal word-for-word copying"], 0, "«الإيجاز البليغ» is the classical and modern ideal of expressing rich meaning concisely."],
        ["What are «الفروق الدلالية»?", ["Semantic nuances between near-synonyms", "Spelling errors", "Page numbers", "Pronunciation drills"], 0, "«الفروق الدلالية» refers to fine shades of meaning."],
      ],
    },
    {
      phrases: [
        ["نظرية المعرفة", "epistemology", "academic"],
        ["اليقين والشك المنهجي", "certainty and methodical doubt", "academic"],
        ["الثنائية المختزلة", "reductive binary", "academic"],
        ["التكامل المعرفي", "interdisciplinary integration", "academic"],
        ["الاستدلال", "reasoning / inference", "academic"],
        ["الحدود الأخلاقية", "ethical boundaries", "society"],
        ["إعادة التأطير", "reframing", "academic"],
        ["التماسك المفاهيمي", "conceptual coherence", "academic"],
      ],
      examples: [
        ["يتجاوز هذا الطرح الثنائية المختزلة عبر إعادة تأطير السؤال من جذوره.", "This thesis moves beyond the reductive binary by reframing the question from its roots."],
        ["يجمع البحث بين دقة الاستدلال العلمي والوعي بالحدود الأخلاقية.", "The inquiry combines the rigour of scientific reasoning with awareness of ethical boundaries."],
        ["يقوم التماسك المفاهيمي على تعريف المصطلحات بدقة قبل بناء الحجة.", "Conceptual coherence rests on defining terms precisely before building the argument."],
      ],
      grammarChecks: [
        ["What does «إعادة التأطير» mean in philosophical or analytical debate?", ["Reframing the question", "Cancelling the lecture", "Repeating the same slogan", "Shortening the title"], 0, "«إعادة التأطير» means reframing an issue to move past deadlocks."],
        ["What is «نظرية المعرفة»?", ["Epistemology", "Geography", "Accounting", "Botany"], 0, "«نظرية المعرفة» is the Arabic term for epistemology."],
      ],
    },
    {
      phrases: [
        ["الوساطة الدبلوماسية", "diplomatic mediation", "society"],
        ["الأرضية المشتركة", "common ground", "society"],
        ["حفظ ماء الوجه", "saving face", "culture"],
        ["التصعيد", "escalation", "society"],
        ["توافق الآراء", "consensus", "society"],
        ["الالتزام المتبادل", "mutual commitment", "society"],
        ["الخطاب الافتتاحي", "keynote address", "work"],
        ["رباطة الجأش", "composure under pressure", "culture"],
      ],
      examples: [
        ["تبدأ الوساطة الناجحة بتوسيع الأرضية المشتركة وتجنّب لغة التصعيد.", "Successful mediation begins by widening common ground and avoiding escalatory language."],
        ["أجاب المتحدث برباطة جأش لافتة عن أكثر الأسئلة حساسية.", "The speaker answered the most sensitive questions with remarkable composure."],
        ["يضمن الالتزام المتبادل استدامة الاتفاق وحفظ ماء الوجه لجميع الأطراف.", "Mutual commitment ensures the durability of the agreement and preserves face for all parties."],
      ],
      grammarChecks: [
        ["What idiomatic Arabic phrase means “composure / poise under pressure”?", ["رباطة الجأش", "سرعة القطار", "ارتفاع السعر", "بداية الأسبوع"], 0, "«رباطة الجأش» is a classic elevated Arabic idiom meaning calm composure."],
        ["What does «الأرضية المشتركة» mean in mediation?", ["Common ground", "Ground floor", "Public park", "Parking lot"], 0, "«الأرضية المشتركة» refers to shared principles or common ground."],
      ],
    },
    {
      phrases: [
        ["التكافؤ الثقافي", "cultural equivalence", "culture"],
        ["الترجمة الحرفية", "literal translation", "culture"],
        ["المقصد التداولي", "pragmatic intent", "academic"],
        ["الإحالة الثقافية", "cultural allusion", "culture"],
        ["تعدّد الأصوات", "polyphony / multiple voices", "culture"],
        ["سلاسة الأسلوب", "stylistic fluidity", "culture"],
        ["الأمانة للنص", "fidelity to the text", "culture"],
        ["الصوت الشخصي", "personal voice", "culture"],
      ],
      examples: [
        ["لا تتحقق الأمانة للنص بالترجمة الحرفية، بل بنقل المقصد التداولي بسلاسة.", "Fidelity to the text is achieved not by literal translation, but by conveying pragmatic intent fluidly."],
        ["تحتاج الإحالات الثقافية أحياناً إلى تكافؤ ثقافي يحفظ الأثر لدى القارئ.", "Cultural allusions sometimes require cultural equivalence that preserves the effect for the reader."],
        ["عند مستوى الإتقان، يتجلى الصوت الشخصي في وضوح العبارة ورشاقة البناء.", "At mastery level, personal voice shines through clarity of expression and elegance of structure."],
      ],
      grammarChecks: [
        ["In translation theory, what is «المقصد التداولي»?", ["Pragmatic intent", "Word count", "Font size", "Chapter order"], 0, "«المقصد التداولي» is the intended communicative effect in context."],
        ["What does «التكافؤ الثقافي» mean?", ["Cultural equivalence", "Literal spelling", "Grammar drill", "Silent reading"], 0, "«التكافؤ الثقافي» means finding an equivalent cultural resonance in the target language."],
      ],
    },
  ],
};
