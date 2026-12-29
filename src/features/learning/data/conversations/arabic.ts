import { buildConversationScenarios } from "./types.ts";

export const arabicConversationSeeds = buildConversationScenarios(
  "Arabic",
  "ar-SA",
  "🇸🇦",
  {
    A1: [
      [
        "arabic-a1-meeting",
        "Meeting someone",
        "Greet someone warmly, say your name, and say where you are from.",
        "Introductions",
        5,
        [
          [
            "مرحباً! ما اسمك؟",
            "Say your name using a simple Arabic sentence.",
            ["اسمي {name}.", "أنا {name}."],
          ],
          [
            "من أين أنت؟",
            "Say that you are from Canada or Morocco.",
            ["أنا من كندا.", "أنا من المغرب."],
          ],
        ],
      ],
      [
        "arabic-a1-cafe",
        "At the café",
        "Order a drink politely and ask for the bill.",
        "Everyday",
        5,
        [
          [
            "أهلاً وسهلاً! ماذا تريد أن تشرب؟",
            "Greet the server and order coffee or mint tea politely.",
            [
              "مرحباً، أريد قهوة من فضلك.",
              "أريد شاي بالنعناع من فضلك.",
              "قهوة من فضلك.",
            ],
          ],
          [
            "هل تريد شيئاً آخر؟",
            "Politely decline and ask for the bill.",
            [
              "لا، شكراً. الحساب من فضلك.",
              "لا شكراً، الحساب من فضلك.",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "arabic-a2-weekend",
        "Weekend plans",
        "Talk about your weekend and respond to an invitation.",
        "Social",
        6,
        [
          [
            "ماذا ستفعل في نهاية الأسبوع؟",
            "Say you plan to visit a friend or go to the beach.",
            [
              "سأزور صديقي يوم السبت.",
              "سأذهب إلى الشاطئ مع عائلتي.",
              "سأبقى في البيت وأقرأ كتاباً.",
            ],
          ],
          [
            "هل تريد أن نلتقي يوم الأحد في المقهى؟",
            "Accept the invitation and suggest a time.",
            [
              "نعم، بكل سرور! لنلتقي الساعة الخامسة.",
              "فكرة رائعة! هل الساعة الرابعة مناسبة؟",
            ],
          ],
        ],
      ],
      [
        "arabic-a2-station",
        "At the train station",
        "Buy a ticket and check the departure time.",
        "Travel",
        6,
        [
          [
            "صباح الخير! كيف يمكنني مساعدتك؟",
            "Ask for a train ticket to Rabat or Riyadh.",
            [
              "صباح الخير، أريد تذكرة إلى الرباط من فضلك.",
              "أريد تذكرة قطار إلى الرياض من فضلك.",
            ],
          ],
          [
            "تفضل، التذكرة جاهزة.",
            "Ask when the train departs and thank the clerk.",
            [
              "شكراً! متى يغادر القطار؟",
              "شكراً جزيلاً، من أي رصيف يغادر القطار؟",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "arabic-b1-work-habits",
        "Remote work debate",
        "Share your opinion on remote work and explain your reason.",
        "Opinions",
        7,
        [
          [
            "في رأيك، هل العمل عن بُعد أفضل من العمل في المكتب؟",
            "Give a balanced opinion using في رأيي or أعتقد أن.",
            [
              "في رأيي، العمل عن بُعد يوفر الوقت لكنه يحتاج إلى تنظيم جيد.",
              "أعتقد أن النظام المختلط هو الأفضل لأنه يجمع بين المرونة والتواصل.",
            ],
          ],
          [
            "ما أكبر تحدٍّ يواجهه الناس عند العمل من المنزل؟",
            "Mention a challenge such as focus or separating work and rest.",
            [
              "أكبر تحدٍّ هو الفصل بين وقت العمل ووقت الراحة.",
              "أحياناً يكون من الصعب الحفاظ على التواصل السريع مع الفريق.",
            ],
          ],
        ],
      ],
      [
        "arabic-b1-travel-story",
        "A memorable trip",
        "Describe a city you visited and what impressed you.",
        "Travel",
        7,
        [
          [
            "ما أجمل مدينة زرتها مؤخراً؟",
            "Name a city and mention something memorable about it.",
            [
              "زرت مدينة مراكش مؤخراً وأعجبتني أسواقها التقليدية كثيراً.",
              "زرت القاهرة العام الماضي وكانت المتاحف رائعة جداً.",
            ],
          ],
          [
            "هل تنصحني بزيارتها في الربيع؟",
            "Give a recommendation with a reason.",
            [
              "نعم، أنصحك بزيارتها في الربيع لأن الطقس يكون معتدلاً جداً.",
              "بالتأكيد، الربيع أفضل وقت لأن الجو لطيف والمدينة هادئة أكثر.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "arabic-b2-schedule",
        "Negotiating a project deadline",
        "Push back politely on an unrealistic deadline and propose a realistic milestone.",
        "Work",
        8,
        [
          [
            "نحتاج إلى تسليم المرحلة الثانية بالكامل قبل يوم الخميس.",
            "Explain calmly why the timeline is tight and propose an alternative.",
            [
              "أفهم أهمية الموعد، غير أن الحفاظ على الجودة يتطلب تسليماً مرحلياً بحلول الخميس.",
              "يمكننا تسليم النسخة الأساسية يوم الخميس، على أن نكمل المراجعة النهائية يوم الإثنين.",
            ],
          ],
          [
            "كيف نضمن عدم تأخر الإطلاق النهائي؟",
            "Offer a concrete safeguard such as weekly checkpoints.",
            [
              "سأشارك تحديثاً يومياً موجزاً ونحدد أولوياتنا بوضوح منذ اليوم.",
              "إذا ثبتنا النطاق الحالي الآن، فسنلتزم بموعد الإطلاق النهائي دون تأخير.",
            ],
          ],
        ],
      ],
      [
        "arabic-b2-urban",
        "Sustainable cities",
        "Evaluate public transport investments and urban policy trade-offs.",
        "Society",
        8,
        [
          [
            "هل يكفي توسيع شبكات الحافلات لتقليل الازدحام في المدن الكبرى؟",
            "Take a nuanced position weighing transit quality and incentives.",
            [
              "توسيع الشبكة خطوة ضرورية، لكنه لن يكفي ما لم تكن الرحلات منتظمة وموثوقة.",
              "الاستثمار في النقل العام مهم جداً، غير أنه يحتاج أيضاً إلى تخطيط عمراني متكامل.",
            ],
          ],
          [
            "كيف يمكن تشجيع السكان على ترك سياراتهم الخاصة؟",
            "Propose a practical incentive.",
            [
              "يمكن تشجيعهم عبر تذاكر ميسورة التكلفة ومسارات مخصصة وسريعة للحافلات.",
              "توفير محطات قريبة ومواعيد دقيقة يجعل النقل العام الخيار الأسهل يومياً.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "arabic-c1-ai-ethics",
        "Ethics of automation",
        "Debate accountability and transparency in automated decision-making.",
        "Ethics",
        9,
        [
          [
            "إلى أي مدى يمكن الاعتماد على الأنظمة الذكية في القرارات العامة؟",
            "Take a nuanced stance and name a clear condition or safeguard.",
            [
              "يمكن الاستفادة منها لتحليل البيانات، شريطة أن يبقى القرار النهائي خاضعاً لمراجعة بشرية شفافة.",
              "لا مانع من استخدامها لدعم الكفاءة، ما دامت المعايير قابلة للتدقيق والمساءلة.",
            ],
          ],
          [
            "وكيف نوازن بين الابتكار وحماية الخصوصية؟",
            "Propose a principled balance between innovation and rights.",
            [
              "التوازن يتحقق عبر تشريعات واضحة تحمي البيانات دون أن تعيق البحث المسؤول.",
              "الثقة العامة هي أساس الابتكار المستدام، ولذلك لا تعارض حقيقياً بين الخصوصية والتقدم.",
            ],
          ],
        ],
      ],
      [
        "arabic-c1-culture",
        "Preserving heritage",
        "Discuss how cultural heritage evolves alongside modern life.",
        "Culture",
        9,
        [
          [
            "هل ترى أن التحديث يهدد التراث المعماري والثقافي؟",
            "Weigh preservation against living cultural renewal.",
            [
              "التحديث لا يهدد التراث بالضرورة إذا احترم الهوية المحلية ووظف الحرف التقليدية بوعي.",
              "التراث الحي هو الذي يتفاعل مع العصر دون أن يفقد جذوره وروحه الأصلية.",
            ],
          ],
          [
            "ما دور المؤسسات الثقافية في هذا التوازن؟",
            "Explain how institutions can support both memory and creativity.",
            [
              "دورها هو توثيق الإرث الثقافي وإتاحة مساحات مفتوحة للفنانين المعاصرين للحوار معه.",
              "ينبغي أن تدعم الترميم المدروس وتشجع المبادرات الشبابية التي تعيد تقديم التراث بلغة حديثة.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "arabic-c2-diplomacy",
        "Mediating competing priorities",
        "Reframe a tense disagreement into shared principles with diplomatic finesse.",
        "Diplomacy",
        10,
        [
          [
            "يرى كل طرف أن شروطه غير قابلة للتفاوض، فكيف نكسر هذا الجمود؟",
            "Take a nuanced stance and name a condition or trade-off.",
            [
              "نكسر الجمود بالانتقال من التمسك بالمواقف المعلنة إلى تحديد المصالح الجوهرية المشتركة.",
              "الحل يبدأ بصياغة مبادئ عامة يتفق عليها الجميع، ثم معالجة النقاط الخلافية على مراحل.",
            ],
          ],
          [
            "وماذا لو خشي أحد الأطراف أن يُفسَّر التنازل كضعف؟",
            "Address face-saving and mutual commitment gracefully.",
            [
              "ينبغي تقديم الخطوات المتبادلة بوصفها التزاماً مشتركاً بالنجاح لا تنازلاً أحادياً.",
              "عندما تُصاغ التسوية بلغة متوازنة تحفظ كرامة الجميع، يصبح الاتفاق أكثر استدامة.",
            ],
          ],
        ],
      ],
      [
        "arabic-c2-translation",
        "Translating cultural nuance",
        "Discuss fidelity, tone, and cultural resonance in high-level translation.",
        "Language",
        10,
        [
          [
            "هل الترجمة الأمينة هي التي تلتزم بحرفية النص أم التي تنقل أثره الثقافي؟",
            "Synthesise both views with stylistic precision.",
            [
              "الأمانة الحقيقية لا تعني الحرفية الجامدة، بل نقل المقصد والنبرة والإيقاع بأقرب صورة طبيعية.",
              "المترجم البارع يوازن بين احترام بنية النص الأصلي ومنح القارئ تجربة لغوية حية وسلسة.",
            ],
          ],
          [
            "وكيف نتعامل مع الاستعارات التي لا مقابل مباشراً لها؟",
            "Explain a thoughtful translation strategy.",
            [
              "يمكن استبدالها بصورة مكافئة في اللغة الهدف إذا كان الأثر البلاغي هو المقصود أساساً.",
              "نختار بين المقابل الثقافي أو التوضيح السياقي اللطيف بحسب طبيعة النص وجمهوره.",
            ],
          ],
        ],
      ],
    ],
  },
);
