import type { LanguageUpperSupplements } from "./types.ts";

export const arabicUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "المراجعة الاقتصادية · الرياض",
          title: "سلاسل الإمداد بين الضغط والجودة",
          body: "نتيجةً لارتفاع تكاليف الشحن والطاقة، اضطرت كثير من المؤسسات المتوسطة إلى إعادة تنظيم سلاسل الإمداد خلال فترة وجيزة. غير أن معظمها نجح في الحفاظ على معايير الجودة، في حين لا تزال هوامش الربح تواجه ضغوطاً متزايدة.",
          translation:
            "As a result of rising shipping and energy costs, many mid-sized enterprises were forced to reorganise supply chains in a short period. Nevertheless, most of them succeeded in maintaining quality standards, whereas profit margins continue to face mounting pressure.",
          registerNote:
            "Combines formal causal «نتيجةً لـ» and adversative «غير أن» with contrastive «في حين» typical of Arabic economic journalism.",
        },
      ],
      bespokeQuestions: [
        [
          "What relationship does «في حين» establish in the final clause?",
          [
            "It lists a second cause for rising shipping costs.",
            "It contrasts preserved quality standards against pressured profit margins.",
            "It states that enterprises abandoned quality standards.",
            "It predicts immediate profit growth.",
          ],
          1,
          "«في حين» ('whereas / while') sets up a direct contrast between maintained quality and squeezed profit margins.",
          "comprehension",
        ],
        [
          "Which phrase in the excerpt means “were forced to reorganise”?",
          [
            "اضطرت إلى إعادة تنظيم",
            "نجحت في الحفاظ على",
            "تواجه ضغوطاً متزايدة",
            "خلال فترة وجيزة",
          ],
          0,
          "«اضطرت إلى + مصدر» expresses being compelled to do something.",
          "collocation",
        ],
        [
          "What grammatical role does «نتيجةً لـ» play at the opening of the passage?",
          [
            "Temporal marker meaning 'afterwards'",
            "Formal causal adverbial meaning 'as a result of'",
            "Conditional particle meaning 'unless'",
            "Interrogative phrase",
          ],
          1,
          "«نتيجةً لـ» (adverbial accusative + preposition) introduces a formal cause.",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "مرصد المدن المستدامة · النقل الحضري",
          title: "تطوير النقل العام في المدن الكبرى",
          body: "سعياً إلى خفض الانبعاثات في ساعات الذروة، تعمل البلدية على تقليص فترات الانتظار بين الرحلات التي تخدم الضواحي. بيد أن خبراء التخطيط العمراني يرون أن هذه الإجراءات ستظل محدودة الأثر ما لم تُراجَع سياسة مواقف السيارات في المركز.",
          translation:
            "Seeking to cut emissions during peak hours, the municipality is working to shorten waiting intervals between services serving the suburbs. Yet urban planning experts view that these measures will remain limited in impact unless downtown parking policy is reviewed.",
          registerNote:
            "Features adverbial of purpose «سعياً إلى» (مفعول لأجله), formal «بيد أن», and passive jussive «ما لم تُراجَع».",
        },
      ],
      bespokeQuestions: [
        [
          "What grammatical function does «سعياً إلى» serve at the start of the sentence?",
          [
            "An adverbial of purpose (مفعول لأجله) explaining the municipality's goal",
            "A past-tense verb",
            "A plural adjective",
            "A direct quote",
          ],
          0,
          "Indefinite accusative verbal noun «سعياً إلى» states purpose ('seeking to / in pursuit of').",
          "syntax",
        ],
        [
          "According to urban planners, what could limit the effect of shorter transit intervals?",
          [
            "Serving suburban neighbourhoods",
            "Leaving downtown parking policy unreviewed",
            "Reducing peak-hour emissions",
            "Running trains on schedule",
          ],
          1,
          "«ما لم تُراجَع سياسة مواقف السيارات» ('unless parking policy is reviewed') names the missing condition.",
          "comprehension",
        ],
        [
          "What is the closest formal equivalent of «بيد أن»?",
          [
            "However / yet",
            "Therefore / thus",
            "For example",
            "In addition",
          ],
          0,
          "«بيد أن» is a high-register adversative connector meaning 'however / yet'.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "مراسلة تنفيذية · إدارة المشاريع",
          title: "اعتماد الجدول الزمني — المرحلة الثانية",
          body: "السيدة سلمى المحترمة، تحية طيبة وبعد، نشكركم على إرسال مسودة العقد في وقتها. نؤكد استعدادنا لاعتماد الجدول الزمني شريطة أن تُوثَّق المراحل الرئيسية كتابياً قبل نهاية الأسبوع. وسنكون ممتنين لتأكيد موعد مناسب يوم الخميس.",
          translation:
            "Dear Ms Salma, kind regards. We thank you for sending the draft contract on time. We confirm our readiness to approve the schedule provided that the key milestones are documented in writing before the end of the week. We would be grateful if you could confirm a suitable time on Thursday.",
          registerNote:
            "Demonstrates formal Arabic business register with «المحترمة», «شريطة أن», passive subjunctive «تُوثَّق», and courteous «سنكون ممتنين».",
        },
      ],
      bespokeQuestions: [
        [
          "Which phrase best matches a diplomatic, high-register business request in Arabic?",
          [
            "وسنكون ممتنين لتأكيد موعد مناسب يوم الخميس.",
            "أخبريني بسرعة متى الخميس!",
            "لا أعرف متى نلتقي.",
            "الموعد الخميس وبس.",
          ],
          0,
          "«وسنكون ممتنين لـ...» ('We would be grateful for...') is polite and executive.",
          "register-shift",
        ],
        [
          "Under what condition is the sender willing to approve the schedule?",
          [
            "If the contract is cancelled",
            "Provided that key milestones are documented in writing before the end of the week",
            "Only after the project ends",
            "Without any written confirmation",
          ],
          1,
          "«شريطة أن تُوثَّق المراحل الرئيسية كتابياً» states the explicit condition.",
          "comprehension",
        ],
        [
          "What verb voice is «تُوثَّق» in «شريطة أن تُوثَّق المراحل الرئيسية»?",
          [
            "Active imperative",
            "Passive subjunctive ('be documented')",
            "Past active plural",
            "Future indicative",
          ],
          1,
          "Internal vowel pattern «تُـ...ـَـ» marks the present passive subjunctive after «أن».",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "آفاق رقمية · مقال رأي",
          title: "الانتباه عملة العصر الرقمي",
          body: "لو توقّفت المنصات عن تصميم الإشعارات لاستدراج الانتباه اللحظي، لاكتشف المستخدمون أن كثيراً من التصفح اليومي ليس حاجة حقيقية بل عادة مبرمجة. ومع ذلك، يظل الوعي الإعلامي الفردي خط الدفاع الأول لحماية التركيز.",
          translation:
            "If platforms stopped designing notifications to lure momentary attention, users would discover that much daily browsing is not a genuine need but a programmed habit. Even so, individual media literacy remains the first line of defence for protecting focus.",
          registerNote:
            "Uses counterfactual «لو ... لَـ» and editorial metaphor «خط الدفاع الأول» ('first line of defence').",
        },
      ],
      bespokeQuestions: [
        [
          "What does the counterfactual structure «لو توقّفت ... لاكتشف» express?",
          [
            "An imagined scenario and its likely consequence",
            "A scheduled software update tomorrow",
            "A direct command to users",
            "A confirmed historical event",
          ],
          0,
          "«لو + past ... لَـ + past» frames a hypothetical scenario and its result.",
          "syntax",
        ],
        [
          "What does the editorial argue is the first line of defence for focus?",
          [
            "Disabling the internet worldwide",
            "Individual media literacy",
            "More frequent notifications",
            "Longer daily browsing",
          ],
          1,
          "«يظل الوعي الإعلامي الفردي خط الدفاع الأول» directly identifies individual media literacy.",
          "comprehension",
        ],
        [
          "Which collocation means “programmed habit”?",
          [
            "عادة مبرمجة",
            "حاجة حقيقية",
            "انتباه لحظي",
            "خط الدفاع",
          ],
          0,
          "«عادة مبرمجة» pairs «عادة» (habit) with passive participle «مبرمجة» (programmed).",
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
          sourceLabel: "مجلة الدراسات اللغوية · ملخص بحثي",
          title: "أثر القراءة الموسعة في اكتساب المفردات",
          body: "تتناول هذه الدراسة العلاقة بين القراءة الموسعة واكتساب التراكيب الاصطلاحية لدى متعلمي العربية المتقدمين. وتُشير النتائج إلى تحسّن ملحوظ في الدقة المعجمية، مع التحفّظ بأن حجم العينة لا يتيح تعميماً مطلقاً دون دراسات طولية لاحقة.",
          translation:
            "This study examines the relationship between extensive reading and the acquisition of idiomatic structures among advanced Arabic learners. The findings point to a notable improvement in lexical accuracy, with the caveat that sample size does not permit absolute generalisation without subsequent longitudinal studies.",
          registerNote:
            "Exemplifies scholarly Arabic hedging («تُشير النتائج إلى», «مع التحفّظ بأن») and nominalised syntax.",
        },
      ],
      bespokeQuestions: [
        [
          "Why does the abstract include the phrase «مع التحفّظ بأن حجم العينة...»?",
          [
            "To dismiss the study's own findings entirely",
            "To hedge the claim transparently due to sample-size limits",
            "To prove that extensive reading has no effect",
            "To avoid mentioning longitudinal research",
          ],
          1,
          "Academic Arabic uses «مع التحفّظ بأن» to qualify the scope of generalisation honestly.",
          "comprehension",
        ],
        [
          "What does «دراسات طولية» mean in research methodology?",
          [
            "Longitudinal studies",
            "Short pop quizzes",
            "Dictionary glossaries",
            "Oral interviews only",
          ],
          0,
          "«دراسات طولية» is the standard Arabic term for longitudinal studies.",
          "collocation",
        ],
        [
          "Which verb phrase best conveys scholarly neutrality?",
          [
            "تُشير النتائج إلى تحسّن ملحوظ",
            "النتائج تصرخ بأننا فزنا",
            "الأمر واضح للجميع بدون بحث",
            "لا أحد يستطيع إنكار ذلك أبداً",
          ],
          0,
          "«تُشير النتائج إلى» maintains measured academic objectivity.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "مركز أخلاقيات التقنية · ورقة سياسات",
          title: "الشفافية الخوارزمية في الخدمات العامة",
          body: "مهما بلغت كفاءة الأنظمة المؤتمتة في تسريع المعاملات، فإن توظيفها في القرارات التي تمسّ حقوق المواطنين يظل غير مقبول ما لم يخضع لتدقيق مستقل وإمكانية الطعن البشري. فالثقة المؤسسية تُبنى على قابلية التفسير لا على السرعة وحدها.",
          translation:
            "No matter how high the efficiency of automated systems in accelerating transactions, deploying them in decisions affecting citizens' rights remains unacceptable unless subject to independent audit and human appeal. Institutional trust is built on explainability, not speed alone.",
          registerNote:
            "Uses concessive «مهما بلغت» and antithetical closing «تُبنى على ... لا على ... وحدها».",
        },
      ],
      bespokeQuestions: [
        [
          "What is the core principle stated in the final sentence?",
          [
            "Speed is the sole foundation of institutional trust.",
            "Institutional trust rests on explainability rather than speed alone.",
            "Automated systems should replace all human appeals.",
            "Independent audits slow down transparency.",
          ],
          1,
          "«تُبنى على قابلية التفسير لا على السرعة وحدها» explicitly grounds trust in explainability.",
          "comprehension",
        ],
        [
          "What nuance does «مهما بلغت» convey at the opening?",
          [
            "Strong concession: 'no matter how great / however high'",
            "Simple sequence: 'firstly'",
            "Temporal limit: 'until yesterday'",
            "Cause: 'because of'",
          ],
          0,
          "«مهما + past verb» introduces a strong concessive clause.",
          "syntax",
        ],
        [
          "What does «إمكانية الطعن البشري» mean in this governance context?",
          [
            "The possibility of human appeal / challenge",
            "Faster data entry",
            "Automatic password reset",
            "Public advertising",
          ],
          0,
          "In legal/administrative Arabic, «الطعن» means formal appeal or legal challenge.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "دفاتر ثقافية · مقالة نقدية",
          title: "المدينة بوصفها ذاكرة حيّة",
          body: "لا تُقاس حيوية المدينة بارتفاع أبراجها، بل بقدرتها على حفظ طبقات الذاكرة دون أن تتحول إلى متحف جامد. فالتراث الحيّ هو الذي يقبل الحوار مع الحاضر، فيستعيد معناه كلما أعيدت قراءته بعين جديدة.",
          translation:
            "A city's vitality is not measured by the height of its towers, but by its ability to preserve layers of memory without turning into a static museum. Living heritage is that which welcomes dialogue with the present, recovering its meaning whenever it is reread with fresh eyes.",
          registerNote:
            "Rich cultural essay style using «بوصفها» ('as / in its capacity as'), balanced negation «لا ... بل ...», and passive «أعيدت قراءته».",
        },
      ],
      bespokeQuestions: [
        [
          "How does the essay define «التراث الحيّ» (living heritage)?",
          [
            "Preserving buildings strictly untouched as a static museum",
            "Heritage that engages in dialogue with the present and renews its meaning",
            "Replacing all older neighbourhoods with glass towers",
            "Ignoring historical context completely",
          ],
          1,
          "The essay contrasts a 'static museum' with living heritage that dialogues with the present.",
          "comprehension",
        ],
        [
          "What stylistic nuance does «لا تُقاس ... بل ...» create?",
          [
            "A sharp rhetorical contrast rejecting a superficial metric for a deeper one",
            "A casual list of tourist attractions",
            "An uncertain guess",
            "A technical footnote",
          ],
          0,
          "«لا ... بل ...» ('not ... rather ...') is a classic Arabic rhetorical pivot.",
          "nuance",
        ],
        [
          "What does «متحف جامد» metaphorically criticise here?",
          [
            "A city frozen in nostalgia rather than lived in",
            "A well-funded art gallery",
            "An affordable public library",
            "A busy central station",
          ],
          0,
          "«جامد» (rigid/static) warns against treating heritage as lifeless rather than evolving.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "إحاطة قيادية · التحول المؤسسي",
          title: "الوضوح في أوقات التغيير",
          body: "نُدرك تماماً أن إعادة توزيع الأولويات تثير تساؤلات مشروعة داخل الفرق. ولذلك اخترنا مشاركة المعطيات الكاملة منذ اليوم الأول، مع التزام واضح بمراجعة الأثر بعد ستين يوماً وتعديل المسار متى اقتضت الحاجة.",
          translation:
            "We fully recognise that reallocating priorities raises legitimate questions within teams. That is why we chose to share the complete data from day one, alongside a clear commitment to review the impact after sixty days and adjust course whenever needed.",
          registerNote:
            "Executive Arabic combining empathetic acknowledgement («تساؤلات مشروعة») with accountable governance («تعديل المسار متى اقتضت الحاجة»).",
        },
      ],
      bespokeQuestions: [
        [
          "How does the speaker build credibility with internal teams?",
          [
            "By dismissing team questions as premature",
            "By acknowledging legitimate concerns, sharing full data, and setting a 60-day review",
            "By refusing to adjust course under any circumstances",
            "By delaying communication until next year",
          ],
          1,
          "The briefing pairs validation, transparency, and a concrete review milestone.",
          "comprehension",
        ],
        [
          "What does «تعديل المسار متى اقتضت الحاجة» mean?",
          [
            "Adjusting course whenever needed",
            "Ending the project immediately",
            "Hiring a new consultant",
            "Publishing an advertisement",
          ],
          0,
          "«متى اقتضت الحاجة» is an idiomatic formal clause meaning 'whenever necessity requires'.",
          "collocation",
        ],
        [
          "Which phrase softens potential resistance by validating staff reactions?",
          [
            "تثير تساؤلات مشروعة",
            "تفرض أوامر نهائية",
            "تنهي النقاش فوراً",
            "تتجاهل كل الملاحظات",
          ],
          0,
          "Calling questions «مشروعة» (legitimate) signals respect and psychological safety.",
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
          sourceLabel: "مجلة البيان · نقد أسلوبي",
          title: "جمال الإيجاز ودقة التخيّر",
          body: "ليست البلاغة في حشد المترادفات أو استعراض الغريب من الألفاظ، وإنما في إصابة المعنى بأقرب عبارة وأصفاها إيقاعاً. فالكلمة الدقيقة تُغني عن جملة مطوّلة، والسكوت في موضعه أبلغ أحياناً من الإطناب.",
          translation:
            "Eloquence does not lie in crowding synonyms or parading rare vocabulary, but rather in hitting the meaning with the most direct phrase and purest cadence. A precise word spares a sprawling sentence, and silence in its proper place is at times more eloquent than verbosity.",
          registerNote:
            "Classical-modern rhetorical prose using «ليست ... وإنما ...», elative precision («أصفاها إيقاعاً», «أبلغ»), and antithesis («السكوت» vs «الإطناب»).",
        },
      ],
      bespokeQuestions: [
        [
          "What does the commentary identify as the true mark of eloquence?",
          [
            "Using as many rare synonyms as possible",
            "Hitting the exact meaning with directness, pure cadence, and restraint",
            "Writing the longest possible sentences",
            "Avoiding rhythm altogether",
          ],
          1,
          "The passage defines eloquence through precision, clarity, and knowing when to hold back.",
          "comprehension",
        ],
        [
          "What is the rhetorical contrast between «الإيجاز» and «الإطناب»?",
          [
            "Conciseness versus verbosity / prolixity",
            "Grammar versus punctuation",
            "Poetry versus journalism",
            "Past versus future tense",
          ],
          0,
          "In Arabic «بلاغة», «الإيجاز» (conciseness) and «الإطناب» (elaboration/verbosity) are classic paired terms.",
          "nuance",
        ],
        [
          "What does «تُغني عن جملة مطوّلة» mean?",
          [
            "Makes a lengthy sentence unnecessary",
            "Requires a lengthy sentence",
            "Contradicts the previous paragraph",
            "Changes the topic completely",
          ],
          0,
          "«أغنى عن» means 'to suffice in place of / dispense with'.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "دراسات فكرية · إبستمولوجيا",
          title: "الشك المنهجي وبناء اليقين",
          body: "ليس الشك المنهجي هروباً من الحقيقة، بل هو الاختبار الذي يميّز المعرفة المؤسَّسة من المسلّمات الموروثة. وحين نُعيد تأطير الخلاف بعيداً عن الثنائيات المختزلة، نفتح أفقاً لحوارٍ يجمع بين الصرامة العقلية والتواضع المعرفي.",
          translation:
            "Methodical doubt is not an escape from truth, but the test that distinguishes grounded knowledge from inherited assumptions. When we reframe disagreement away from reductive binaries, we open a horizon for dialogue uniting intellectual rigour with epistemic humility.",
          registerNote:
            "Elevated philosophical register pairing «المسلّمات الموروثة» ('inherited axioms/assumptions') and «التواضع المعرفي» ('epistemic humility').",
        },
      ],
      bespokeQuestions: [
        [
          "How does the passage characterise methodical doubt?",
          [
            "As a refusal to seek any truth",
            "As a test separating grounded knowledge from unexamined assumptions",
            "As a reductive binary",
            "As an obstacle to intellectual rigour",
          ],
          1,
          "The author frames methodical doubt constructively as a filter for grounded knowledge.",
          "comprehension",
        ],
        [
          "What does «المسلّمات الموروثة» refer to?",
          [
            "Inherited unexamined assumptions",
            "Recent laboratory measurements",
            "Peer-reviewed footnotes",
            "Formal contracts",
          ],
          0,
          "«المسلّمات» are taken-for-granted axioms or assumptions.",
          "nuance",
        ],
        [
          "Which phrase captures “epistemic humility”?",
          [
            "التواضع المعرفي",
            "الصرامة العقلية",
            "الثنائيات المختزلة",
            "الشك المنهجي",
          ],
          0,
          "«التواضع المعرفي» pairs humility («التواضع») with knowledge («المعرفي»).",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "منتدى الحوار الدولي · بيان ختامي",
          title: "نحو أرضية مشتركة مستدامة",
          body: "إن بلوغ تسوية دائمة لا يتحقق بإملاء الشروط، بل بصياغة التزامات متبادلة تحفظ كرامة جميع الأطراف وتجعل الاستقرار مصلحة مشتركة. ومن هنا تظل لغة التهدئة وبناء الثقة التدريجي أجدى من الخطاب المتصلّب.",
          translation:
            "Reaching a lasting settlement is not achieved by dictating terms, but by crafting mutual commitments that preserve the dignity of all parties and make stability a shared interest. Hence the language of de-escalation and gradual confidence-building remains more fruitful than rigid rhetoric.",
          registerNote:
            "Diplomatic Arabic using «إملاء الشروط» ('dictating terms'), «أجدى من» ('more fruitful than'), and «الخطاب المتصلّب» ('intransigent rhetoric').",
        },
      ],
      bespokeQuestions: [
        [
          "Which diplomatic principle does the statement endorse?",
          [
            "Dictating non-negotiable terms unilaterally",
            "Mutual commitments, dignity for all parties, and gradual confidence-building",
            "Using rigid rhetoric to force quick concessions",
            "Postponing stability indefinitely",
          ],
          1,
          "The statement explicitly favours mutual commitments and gradual trust over unilateral pressure.",
          "comprehension",
        ],
        [
          "What does the elative «أجدى من» mean in formal Arabic?",
          [
            "More fruitful / more effective than",
            "Older than",
            "Further away than",
            "Less clear than",
          ],
          0,
          "«أجدى» (from «جدوى», usefulness/feasibility) means 'more effective/fruitful'.",
          "register-shift",
        ],
        [
          "Which phrase best describes “intransigent / rigid rhetoric”?",
          [
            "الخطاب المتصلّب",
            "لغة التهدئة",
            "بناء الثقة",
            "التسوية الدائمة",
          ],
          0,
          "«المتصلّب» (hardened/rigid) describes uncompromising discourse.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "أوراق في الترجمة · مقالة ختامية",
          title: "الترجمة بوصفها جسراً لا مرآة حرفية",
          body: "المترجم الذي يكتفي بمطابقة الألفاظ يقدّم هيكلاً بلا روح؛ أما المترجم البارع فيصغي إلى النبرة والمقصد التداولي، فيعيد خلق الأثر الثقافي بلغة طبيعية تشعر قارئها أنها كُتبت له أصلاً.",
          translation:
            "The translator who settles for matching words offers a frame without a soul; the skilled translator, however, listens to tone and pragmatic intent, recreating the cultural effect in natural language that makes its reader feel it was originally written for them.",
          registerNote:
            "Mastery-level essay using «أما ... فـ...» contrast, «هيكلاً بلا روح» ('a frame without a soul'), and passive «كُتبت له أصلاً».",
        },
      ],
      bespokeQuestions: [
        [
          "What contrast does «أما المترجم البارع فـ...» introduce?",
          [
            "Word-by-word matching versus recreating tone, pragmatic intent, and natural cultural resonance",
            "Fast typing versus slow proofreading",
            "Spoken dialects versus dictionaries",
            "Short essays versus long novels",
          ],
          0,
          "«أما ... فـ...» pivots cleanly from soulless literalism to skilled pragmatic mediation.",
          "comprehension",
        ],
        [
          "What does the metaphor «هيكلاً بلا روح» critique?",
          [
            "A mechanically accurate translation that loses tone and life",
            "An unfinished architectural drawing",
            "A minimalist poem",
            "A technical glossary",
          ],
          0,
          "It criticises literal word-matching that strips away voice and communicative vitality.",
          "nuance",
        ],
        [
          "In «تشعر قارئها أنها كُتبت له أصلاً», what ideal of translation is expressed?",
          [
            "The translated text reads as naturally as if originally authored in the target language",
            "The reader must consult the original text for every line",
            "The translator should add lengthy footnotes to every word",
            "The style should sound deliberately foreign",
          ],
          0,
          "The ideal is idiomatic fluency where the target text feels native to its reader.",
          "nuance",
        ],
      ],
    },
  ],
};
