import { buildConversationScenarios } from "./types.ts";

export const expandedGlobalConversations = [
  ...buildConversationScenarios("Russian", "ru-RU", "🇷🇺", {
    A1: [
      [
        "russian-a1-directions",
        "Finding the metro",
        "Ask politely where the metro station is.",
        "Travel",
        4,
        [
          ["Здравствуйте! Вам помочь?", "Ask where the metro is.", ["Извините, где здесь метро?", "Скажите, пожалуйста, где станция метро?"]],
          ["Идите прямо, потом направо.", "Thank the person politely.", ["Большое спасибо! До свидания.", "Спасибо! Всего доброго."]],
        ],
      ],
      [
        "russian-a1-bookshop",
        "Buying a city map",
        "Ask for a map and check the price.",
        "Shopping",
        4,
        [
          ["Добрый день! Что вы ищете?", "Ask if they have a map of Moscow.", ["Здравствуйте, у вас есть карта Москвы?", "Мне нужна карта города, пожалуйста."]],
          ["Да, конечно. Она стоит триста рублей.", "Say you'll take it and thank them.", ["Отлично, я возьму её. Спасибо!", "Хорошо, беру. Спасибо!"]],
        ],
      ],
    ],
    A2: [
      [
        "russian-a2-hotel-checkin",
        "Hotel check-in",
        "Confirm your reservation and ask about Wi-Fi.",
        "Travel",
        5,
        [
          ["Добро пожаловать! У вас есть бронь?", "Confirm your booking under your name.", ["Да, у меня бронь на имя {name}.", "Да, я бронировал номер на имя {name}."]],
          ["Вот ваш ключ. Номер на четвёртом этаже.", "Thank them and ask for the Wi-Fi password.", ["Спасибо! Какой пароль от вай-фая?", "Большое спасибо! А здесь есть вай-фай?"]],
        ],
      ],
      [
        "russian-a2-weekend-plans",
        "Inviting a friend out",
        "Share your Saturday plans and invite a friend.",
        "Everyday",
        5,
        [
          ["Что ты делаешь в субботу?", "Say you are going to the park or museum.", ["В субботу я иду в музей. Хочешь пойти со мной?", "Я собираюсь в парк, пойдём вместе!"]],
          ["С удовольствием! Во сколько встретимся?", "Suggest meeting at eleven.", ["Давай встретимся в одиннадцать у входа.", "В одиннадцать часов, договорились!"]],
        ],
      ],
    ],
    B1: [
      [
        "russian-b1-reschedule",
        "Rescheduling a meeting",
        "Politely move a meeting using Perfective future.",
        "Work",
        6,
        [
          ["Мы встречаемся завтра в два часа?", "Explain you have a conflict and propose four o'clock.", ["Извините, в два я не смогу. Давайте перенесём на четыре часа?", "Можем ли мы встретиться в четыре вместо двух?"]],
          ["Хорошо, в четыре мне подходит.", "Confirm and promise to send the agenda.", ["Отлично, я отправлю повестку сегодня вечером.", "Договорились, до завтра!"]],
        ],
      ],
      [
        "russian-b1-pharmacy",
        "Asking a pharmacist for advice",
        "Describe cold symptoms and ask how to take medicine.",
        "Health",
        6,
        [
          ["Здравствуйте, чем я могу помочь?", "Say you have a cough and need something effective.", ["У меня кашель и болит горло. Что вы посоветуете?", "Посоветуйте, пожалуйста, средство от кашля."]],
          ["Принимайте по одной таблетке три раза в день.", "Confirm whether to take it after meals.", ["Их нужно принимать после еды? Спасибо!", "Понятно, после еды? Большое спасибо!"]],
        ],
      ],
    ],
    B2: [
      [
        "russian-b2-commute-chat",
        "Comparing ways to commute",
        "Use motion verbs accurately to contrast habits and single trips.",
        "Everyday",
        7,
        [
          ["Как ты обычно добираешься до работы?", "Explain you usually take the metro, though sometimes you walk.", ["Обычно я езжу на метро, но в хорошую погоду люблю ходить пешком.", "Как правило, я езжу на метро, это быстрее всего."]],
          ["А вчера почему опоздал?", "Mention heavy rain and traffic.", ["Вчера я ехал на автобусе и попал в пробку из-за дождя.", "Из-за сильного дождя транспорт шёл очень медленно."]],
        ],
      ],
      [
        "russian-b2-exhibition-review",
        "Discussing an art exhibition",
        "Share your impression of a gallery show.",
        "Culture",
        7,
        [
          ["Как тебе новая выставка в галерее?", "Praise the lighting and curation.", ["Мне очень понравилось, особенно свет и подбор работ.", "Выставка впечатляет, кураторы проделали отличную работу."]],
          ["Стоит ли идти в выходные?", "Recommend going early to avoid crowds.", ["Да, но лучше прийти с утра, чтобы избежать очередей.", "Обязательно сходи, только лучше пораньше."]],
        ],
      ],
    ],
    C1: [
      [
        "russian-c1-data-privacy",
        "Digital convenience vs. privacy",
        "Discuss user trust using formal analytical connectors.",
        "Tech",
        8,
        [
          ["Готовы ли пользователи делиться данными ради удобства?", "Argue that transparency is the precondition for trust.", ["Удобство важно, однако без прозрачности хранения данных доверие быстро снижается.", "Пользователи ценят удобство лишь при наличии чётких гарантий безопасности."]],
          ["Что должны делать компании в первую очередь?", "Recommend clear consent and minimal data collection.", ["Прежде всего, собирать только необходимые данные и объяснять правила простым языком.", "Обеспечить понятное согласие и независимый аудит."]],
        ],
      ],
      [
        "russian-c1-project-defense",
        "Presenting quarterly outcomes",
        "Summarize completed phases using participles/verbal adverbs.",
        "Work",
        8,
        [
          ["Каковы главные итоги первого этапа?", "Summarize completed milestones and next checks.", ["Завершив первый этап, команда сократила время обработки заявок на треть.", "Проанализировав отзывы, мы обновили ключевые процессы."]],
          ["Какие риски остаются?", "Flag supplier lead times neutrally.", ["Основной риск связан со сроками поставок, поэтому мы подготовили резервный план.", "Необходимо учитывать возможные задержки со стороны подрядчиков."]],
        ],
      ],
    ],
    C2: [
      [
        "russian-c2-academic-panel",
        "Interdisciplinary research",
        "Discuss breakthroughs with nuanced theme-rheme focus and 'ли'.",
        "Academic",
        8,
        [
          ["Возможны ли крупные открытия без междисциплинарного диалога?", "Argue that breakthroughs emerge at disciplinary boundaries.", ["Едва ли; именно на стыке дисциплин исследователи пересматривают устоявшиеся предпосылки.", "Опыт показывает, что наиболее плодотворные идеи рождаются в диалоге разных наук."]],
          ["Как университетам поощрять такой обмен?", "Propose joint seminars and shared labs.", ["Создавая совместные лаборатории и открытые межфакультетские семинары.", "Поддерживая гибкие гранты для смешанных исследовательских групп."]],
        ],
      ],
      [
        "russian-c2-urban-heritage",
        "Balancing heritage and growth",
        "Articulate a nuanced urban planning stance.",
        "Policy",
        8,
        [
          ["Сумеют ли мегаполисы сохранить исторический облик?", "Connect preservation with living neighborhood function.", ["Это зависит от того, удастся ли сочетать охрану памятников с живой городской средой.", "Сохранение возможно лишь при осмысленном и долгосрочном градостроительном плане."]],
          ["Какова роль самих горожан?", "Emphasize public consultation.", ["Ведь именно общественное обсуждение позволяет учесть реальные потребности жителей.", "Участие горожан делает решения устойчивыми и легитимными."]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("Arabic", "ar-SA", "🇸🇦", {
    A1: [
      [
        "arabic-a1-coffee-house",
        "Ordering Arabic coffee",
        "Order coffee and dates politely.",
        "Everyday",
        4,
        [
          ["أهلاً وسهلاً! ماذا تشرب؟", "Order Arabic coffee and water.", ["أريد قهوة عربية وماء من فضلك.", "قهوة عربية من فضلك."]],
          ["تفضّل، بالهناء والشفاء!", "Thank the host warmly.", ["شكراً جزيلاً!", "شكراً لك، الله يعطيك العافية."]],
        ],
      ],
      [
        "arabic-a1-directions",
        "Asking for the library",
        "Ask where the library is and thank the speaker.",
        "Travel",
        4,
        [
          ["مرحباً، كيف أساعدك؟", "Ask where the library is.", ["عفواً، أين المكتبة من فضلك؟", "لو سمحت، أين المكتبة؟"]],
          ["المكتبة قريبة، بجانب الحديقة.", "Thank them politely.", ["شكراً جزيلاً! مع السلامة.", "ممتاز، شكراً لك."]],
        ],
      ],
    ],
    A2: [
      [
        "arabic-a2-market-dates",
        "Buying dates at the market",
        "Ask the price per kilo and order two kilos.",
        "Shopping",
        5,
        [
          ["أهلاً بك! لدينا تمر طازج اليوم.", "Ask how much one kilo costs.", ["بكم الكيلو من فضلك؟", "كم سعر الكيلو؟"]],
          ["الكيلو بأربعين ريالاً.", "Ask for two kilos and thank the seller.", ["حسناً، أريد كيلوين من فضلك.", "ممتاز، أعطني كيلوين شكراً."]],
        ],
      ],
      [
        "arabic-a2-hotel-desk",
        "Checking into a hotel",
        "Confirm your booking and ask about breakfast.",
        "Travel",
        5,
        [
          ["أهلاً بك في الفندق! هل لديك حجز؟", "Confirm your reservation under your name.", ["نعم، لدي حجز باسم {name}.", "نعم، حجزت غرفة باسم {name}."]],
          ["غرفتك في الطابق الثالث.", "Ask when breakfast is served.", ["متى موعد الإفطار؟", "في أي ساعة يبدأ الإفطار؟"]],
        ],
      ],
    ],
    B1: [
      [
        "arabic-b1-reschedule",
        "Rescheduling a work call",
        "Apologize using 'لم' and suggest a new time.",
        "Work",
        6,
        [
          ["لم نرك في اجتماع أمس، هل كل شيء بخير؟", "Explain you were travelling and propose tomorrow morning.", ["أعتذر، لم أحضر أمس لأنني كنت مسافراً. هل نلتقي غداً صباحاً؟", "عذراً، لم أتمكن من الحضور أمس. هل يناسبك غداً؟"]],
          ["نعم، العاشرة صباحاً مناسبة جداً.", "Confirm and thank them.", ["ممتاز، سأكون متاحاً في العاشرة. شكراً لتفهمك.", "رائع، أراك غداً في العاشرة!"]],
        ],
      ],
      [
        "arabic-b1-airport-help",
        "At the departure gate",
        "Check boarding time and seat confirmation.",
        "Travel",
        6,
        [
          ["مساء الخير، كيف يمكنني مساعدتك؟", "Ask when boarding starts for the flight to Amman.", ["لو سمحت، متى يبدأ الصعود إلى رحلة عمّان؟", "متى نركب الطائرة المتجهة إلى عمّان؟"]],
          ["خلال عشر دقائق من البوابة اثني عشر.", "Thank the agent politely.", ["شكراً جزيلاً على المساعدة.", "ممتاز، شكراً لك."]],
        ],
      ],
    ],
    B2: [
      [
        "arabic-b2-book-fair",
        "Discussing reading habits",
        "Compare print and digital books thoughtfully.",
        "Culture",
        7,
        [
          ["هل تفضّل القراءة الورقية أم الرقمية؟", "Give a balanced answer highlighting both strengths.", ["أستخدم الكتب الرقمية في السفر، لكن القراءة الورقية تمنحني تركيزاً أعمق.", "لكل منهما مزايا، غير أن الكتاب الورقي يبقى الأقرب إليّ."]],
          ["ما نوع الكتب التي تجذبك أكثر؟", "Mention history and contemporary literature.", ["أميل إلى كتب التاريخ والأدب المعاصر.", "أحب السير الذاتية والروايات الهادفة."]],
        ],
      ],
      [
        "arabic-b2-team-workshop",
        "Planning a training workshop",
        "Coordinate logistics and learner feedback.",
        "Work",
        7,
        [
          ["كيف نضمن تفاعل المشاركين في الورشة؟", "Suggest hands-on exercises and small groups.", ["أقترح تخصيص وقت كافٍ للتطبيق العملي والعمل في مجموعات صغيرة.", "التدريب التفاعلي أفضل بكثير من المحاضرات الطويلة."]],
          ["ومتى نجمع التقييمات؟", "Propose a brief form right at the end.", ["في نهاية الورشة مباشرة عبر استبيان قصير.", "نجمع الملاحظات فوراً لضمان دقة الانطباعات."]],
        ],
      ],
    ],
    C1: [
      [
        "arabic-c1-sustainability",
        "Water & urban sustainability",
        "Discuss smart irrigation and community awareness formally.",
        "Policy",
        8,
        [
          ["ما أبرز أولوية لاستدامة الموارد المائية؟", "Combine smart technology with public awareness.", ["ينبغي الجمع بين تقنيات الري الذكي ورفع الوعي المجتمعي بأهمية الترشيد.", "تقليل الفاقد في الشبكات وتطوير الري الحديث هما الأساس."]],
          ["كيف نقيس أثر هذه المبادرات؟", "Suggest transparent annual consumption metrics.", ["عبر مؤشرات سنوية واضحة لمعدلات الاستهلاك وكفاءة الشبكات.", "من خلال تقارير دورية شفافة ومفتوحة."]],
        ],
      ],
      [
        "arabic-c1-innovation-panel",
        "Supporting young entrepreneurs",
        "Propose mentorship alongside funding.",
        "Business",
        8,
        [
          ["هل التمويل وحده كافٍ لنجاح المشاريع الناشئة؟", "Argue that mentorship and market access are equally vital.", ["إنّ التمويل مهم، لكنّ الإرشاد المهني والوصول إلى الأسواق لا يقلّان أهمية.", "لا يكفي التمويل وحده دون تدريب وتوجيه مستمر."]],
          ["ما دور الجامعات في ذلك؟", "Highlight incubators and applied research.", ["يمكن للجامعات إنشاء حاضنات أعمال تربط البحث العلمي بالسوق.", "دورها محوري في بناء المهارات التطبيقية."]],
        ],
      ],
    ],
    C2: [
      [
        "arabic-c2-manuscripts",
        "Preserving historical manuscripts",
        "Use formal MSA structures ('لا يقتصر على ... بل') in a symposium.",
        "Academic",
        8,
        [
          ["هل يكفي ترميم المخطوطات مادياً لحمايتها؟", "Explain that digital catalogs and scholarly access are equally essential.", ["لا يقتصر صون المخطوطات على الترميم المادي فحسب، بل يشمل إتاحتها عبر فهارس رقمية دقيقة.", "الترميم خطوة أولى، غير أن التوثيق الرقمي يضمن استدامة المعرفة."]],
          ["وكيف نضمن جودة الفهرسة الرقمية؟", "Recommend international metadata standards.", ["باعتماد معايير فهرسة دولية وتعاون وثيق بين المكتبات والباحثين.", "عبر تدقيق علمي مشترك ومعايير مفتوحة."]],
        ],
      ],
      [
        "arabic-c2-media-literacy",
        "Media literacy in the digital age",
        "Articulate a high-register argument on critical reading.",
        "Media",
        8,
        [
          ["كيف نُحصّن القارئ أمام المعلومات المضللة؟", "Advocate critical reading from an early stage.", ["لا بد من ترسيخ مهارات القراءة النقدية والتحقق من المصادر منذ المراحل الدراسية الأولى.", "الوعي الإعلامي المستدام هو خط الدفاع الأهم."]],
          ["وما مسؤولية المؤسسات الإعلامية؟", "Emphasize verification and editorial transparency.", ["الالتزام بالدقة المهنية وتصحيح الأخطاء بشفافية كاملة.", "تقديم سياق موضوعي يثري النقاش العام."]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("Japanese", "ja-JP", "🇯🇵", {
    A1: [
      [
        "japanese-a1-convenience-store",
        "At the convenience store",
        "Ask for a bag and pay politely.",
        "Everyday",
        4,
        [
          ["いらっしゃいませ！袋はいりますか。", "Say yes, one bag please.", ["はい、お願いします。", "はい、一つお願いします。"]],
          ["五百円になります。", "Thank the clerk politely.", ["ありがとうございます。", "どうもありがとうございます。"]],
        ],
      ],
      [
        "japanese-a1-directions",
        "Finding the station",
        "Ask politely where the station is.",
        "Travel",
        4,
        [
          ["はい、どうしましたか。", "Ask where the station is.", ["すみません、駅はどこですか。", "えきはどこですか。"]],
          ["まっすぐ行って、右です。", "Confirm and thank them.", ["まっすぐ行って、右ですね。ありがとうございます！", "わかりました。ありがとうございます！"]],
        ],
      ],
    ],
    A2: [
      [
        "japanese-a2-restaurant-request",
        "Ordering with て-form",
        "Ask for water and the menu politely.",
        "Dining",
        5,
        [
          ["ご注文はお決まりですか。", "Ask for a moment and some water.", ["すみません、お水をください。少し待ってください。", "お水を一つお願いします。"]],
          ["かしこまりました。すぐにお持ちします。", "Thank the server.", ["ありがとうございます！", "すみません、お願いします。"]],
        ],
      ],
      [
        "japanese-a2-weekend-story",
        "Talking about Sunday",
        "Chain two weekend activities with て-form.",
        "Everyday",
        5,
        [
          ["日曜日は何をしましたか。", "Say you went to a park and drank coffee.", ["公園へ行って、カフェでコーヒーを飲みました。", "友達と会って、昼ごはんを食べました。"]],
          ["楽しかったですか。", "Say yes, it was very relaxing.", ["はい、とても楽しかったです！", "はい、ゆっくり過ごせました。"]],
        ],
      ],
    ],
    B1: [
      [
        "japanese-b1-cafe-recommendation",
        "Recommending a café",
        "Use a plain-form modifier to describe a favorite spot.",
        "Everyday",
        6,
        [
          ["この辺りで静かなカフェを知っていますか。", "Recommend a café you went to last week.", ["先週行った駅の近くのカフェが静かでおすすめです。", "友達が教えてくれたカフェがとてもよかったですよ。"]],
          ["コーヒーはおいしいですか。", "Say yes, and the cake is great too.", ["はい、コーヒーもケーキもとてもおいしいと思います。", "ええ、特におすすめですよ。"]],
        ],
      ],
      [
        "japanese-b1-clinic-visit",
        "Explaining a mild cold",
        "Describe your symptoms politely.",
        "Health",
        6,
        [
          ["今日はどうされましたか。", "Say you have had a sore throat since yesterday.", ["昨日からのどが痛くて、少し熱があります。", "きのうからせきが出て、のどが痛いです。"]],
          ["お薬を出しますので、ゆっくり休んでください。", "Thank the doctor.", ["ありがとうございます。気をつけます。", "わかりました、ありがとうございます。"]],
        ],
      ],
    ],
    B2: [
      [
        "japanese-b2-travel-tips",
        "Giving Kyoto travel advice",
        "Use たら and ほうがいい naturally.",
        "Travel",
        7,
        [
          ["初めて京都へ行くのですが、アドバイスはありますか。", "Suggest leaving early and getting a day pass.", ["朝早く出発したほうがいいですよ。駅に着いたら一日券を買うと便利です。", "京都へ行くなら、午前中にお寺を回るのがおすすめです。"]],
          ["どの季節が一番いいですか。", "Recommend autumn or spring.", ["秋か春がきれいですが、少し早めに予約したほうがいいです。", "紅葉の季節は本当に素晴らしいですよ。"]],
        ],
      ],
      [
        "japanese-b2-project-sync",
        "Coordinating a slide review",
        "Ask teammates to share edits early.",
        "Work",
        7,
        [
          ["来週の発表資料はいつまでに確認しましょうか。", "Suggest finishing review by Wednesday.", ["水曜日までに最終確認を終えたいと思います。", "水曜日の夕方までに全員で確認できると安心です。"]],
          ["修正点はどう共有しましょうか。", "Ask them to post comments in the shared doc.", ["共有ドキュメントに直接コメントを入れていただけると助かります。", "チャットで早めに共有してもらえると嬉しいです。"]],
        ],
      ],
    ],
    C1: [
      [
        "japanese-c1-client-call",
        "Client follow-up in Keigo",
        "Use humble Kenjougo appropriately when addressing a client.",
        "Work",
        8,
        [
          ["先ほどお送りした企画書は届きましたでしょうか。", "Confirm politely that you have already reviewed it.", ["はい、先ほど拝見いたしました。分かりやすいご提案をありがとうございます。", "はい、無事に受け取り、すでに拝見いたしました。"]],
          ["来週、打ち合わせのお時間をいただけますか。", "Agree warmly in Keigo.", ["ぜひ来週、詳細についてお話しさせていただければと存じます。", "承知いたしました。ご都合のよろしい日時をお知らせください。"]],
        ],
      ],
      [
        "japanese-c1-urban-design",
        "Discussing walkable cities",
        "Present a structured opinion on public transit and pedestrian zones.",
        "Society",
        8,
        [
          ["歩行者優先の街づくりについてどう思われますか。", "Highlight local vitality and lower emissions.", ["安全性が高まるだけでなく、地域の商店街にも活気が戻ると思います。", "公共交通と組み合わせることで、暮らしやすさが大きく向上します。"]],
          ["導入時の課題は何でしょうか。", "Mention consensus building with local shops.", ["地元の方々との丁寧な合意形成と段階的な試行が重要です。", "配送動線の確保と住民への説明が欠かせません。"]],
        ],
      ],
    ],
    C2: [
      [
        "japanese-c2-policy-debate",
        "Regional revitalization",
        "Use formal written/spoken patterns (〜を踏まえて, 〜ざるを得ない).",
        "Policy",
        8,
        [
          ["地方自治体の産業政策で最も重要な点は何でしょうか。", "Argue for sustainable structures over one-off subsidies.", ["地域の特性を踏まえた持続可能な産業構造への転換が不可欠だと思います。", "単発の補助金に頼るのではなく、長期的な人材育成が求められます。"]],
          ["交通インフラの見直しも避けられませんか。", "Use 〜ざるを得ない accurately.", ["人口動態を踏まえると、運行体制を見直さざるを得ない状況にあります。", "利用実態に即した柔軟な再編に取り組まざるを得ません。"]],
        ],
      ],
      [
        "japanese-c2-cultural-forum",
        "Preserving traditional crafts",
        "Discuss balancing heritage fidelity with contemporary design.",
        "Culture",
        8,
        [
          ["伝統工芸を次世代につなぐには何が必要でしょうか。", "Connect authentic technique with modern everyday use.", ["本来の技法を守りつつも、現代の暮らしに馴染むデザインを取り入れることが鍵です。", "作り手の育成と国内外への丁寧な発信を両立させる必要があります。"]],
          ["デジタル技術との共存は可能でしょうか。", "Affirm that digital archiving supports craft.", ["記録や販路開拓の面でデジタル技術を活用する意義は極めて大きいと言えます。", "手仕事の価値を伝える手段として非常に有効です。"]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("Turkish", "tr-TR", "🇹🇷", {
    A1: [
      [
        "turkish-a1-directions",
        "Finding the ferry pier",
        "Ask politely where the pier is.",
        "Travel",
        4,
        [
          ["Buyurun, nasıl yardımcı olabilirim?", "Ask where the ferry pier is.", ["Affedersiniz, iskele nerede?", "Pardon, vapur iskelesi nerede?"]],
          ["Dümdüz gidin, sonra sola dönün.", "Thank them warmly.", ["Çok teşekkür ederim! İyi günler.", "Teşekkürler, sağ olun!"]],
        ],
      ],
      [
        "turkish-a1-bakery",
        "Buying simit and tea",
        "Order a simit and tea politely.",
        "Everyday",
        4,
        [
          ["Hoş geldiniz! Ne arzu edersiniz?", "Order one tea and one simit.", ["Bir çay ve bir simit alabilir miyim, lütfen?", "Bir çay, bir simit lütfen."]],
          ["Hemen geliyor, afiyet olsun!", "Thank the server.", ["Teşekkür ederim, elinize sağlık.", "Çok teşekkürler!"]],
        ],
      ],
    ],
    A2: [
      [
        "turkish-a2-bus-ticket",
        "Buying an intercity ticket",
        "Ask for a bus ticket to Izmir and check the departure time.",
        "Travel",
        5,
        [
          ["Nereye gitmek istiyorsunuz?", "Ask for one ticket to Izmir for tomorrow.", ["Yarın için İzmir'e bir bilet alabilir miyim?", "İzmir'e bir bilet istiyorum, lütfen."]],
          ["Sabah dokuzda otobüs var.", "Confirm and ask how long the trip takes.", ["Harika, yolculuk kaç saat sürüyor?", "Tamam, kaç saatte varıyoruz?"]],
        ],
      ],
      [
        "turkish-a2-market-fruit",
        "At the neighborhood bazaar",
        "Ask for a kilo of strawberries and check the price.",
        "Shopping",
        5,
        [
          ["Buyurun, taze çilek var!", "Ask how much one kilo is.", ["Kilosu ne kadar?", "Bir kilo çilek kaç lira?"]],
          ["Kilosu altmış lira.", "Ask for one kilo and thank the vendor.", ["Bir kilo alayım lütfen, teşekkürler.", "Tamam, bir kilo verir misiniz?"]],
        ],
      ],
    ],
    B1: [
      [
        "turkish-b1-evidential-news",
        "Sharing surprising news (-mIş)",
        "Use -mIş to share something you heard from a friend.",
        "Everyday",
        6,
        [
          ["Yeni açılan sergiye gittin mi?", "Say you haven't yet, but heard it's wonderful.", ["Henüz gitmedim ama arkadaşım gitmiş, çok güzelmiş.", "Daha gitmedim, çok beğenilmiş."]],
          ["Hafta sonu birlikte gidelim mi?", "Accept warmly.", ["Harika fikir! Cumartesi sabahı gidelim.", "Çok isterim, cumartesi uygunum."]],
        ],
      ],
      [
        "turkish-b1-hotel-request",
        "Requesting a quieter room",
        "Politely ask reception for a room away from the street.",
        "Travel",
        6,
        [
          ["Odanızdan memnun musunuz?", "Politely ask if a quieter room is available.", ["Oda güzel ama sokak biraz gürültülü. Daha sessiz bir odanız var mı?", "Mümkünse avluya bakan daha sessiz bir odaya geçebilir miyim?"]],
          ["Tabii, dördüncü katta sakin bir odamız boş.", "Thank them warmly.", ["Çok teşekkür ederim, harika olur.", "Sağ olun, çok naziksiniz."]],
        ],
      ],
    ],
    B2: [
      [
        "turkish-b2-film-discussion",
        "Reviewing a documentary",
        "Use relative participles (-DIK / -(y)An) to discuss a film.",
        "Culture",
        7,
        [
          ["Geçen hafta izlediğin belgesel nasıldı?", "Praise it using -DIK and recommend it.", ["İzlediğim en etkileyici belgesellerden biriydi, mutlaka tavsiye ediyorum.", "Hem bilgilendiriciydi hem de müzikleri harikaydı."]],
          ["En çok hangi bölümü beğendin?", "Highlight the interviews with local artisans.", ["Yerel ustalarla yapılan röportajlar çok samimiydi.", "Şehrin tarihini anlatan bölüm beni çok etkiledi."]],
        ],
      ],
      [
        "turkish-b2-work-coordination",
        "Planning a product launch",
        "Coordinate timelines and feedback loops clearly.",
        "Work",
        7,
        [
          ["Sunumdan önce hangi adımları tamamlamamız gerekiyor?", "Suggest reviewing data and rehearsing once.", ["Verileri son kez kontrol edip kısa bir prova yapmamız faydalı olur.", "Önce metni netleştirelim, ardından görselleri tamamlayalım."]],
          ["Müşteri geri bildirimlerini nasıl toplayalım?", "Propose a concise post-launch form.", ["Kısa bir anket ve doğrudan görüşmelerle düzenli geri bildirim toplayabiliriz.", "İlk hafta sonunda kısa bir değerlendirme toplantısı yapalım."]],
        ],
      ],
    ],
    C1: [
      [
        "turkish-c1-green-cities",
        "Urban green corridors",
        "Use converbs (-DIkçA, -(y)ArAk) to explain ecological benefits.",
        "Policy",
        8,
        [
          ["Kent içi yeşil koridorların en büyük katkısı nedir?", "Connect heat reduction and walking habits.", ["Yeşil koridorlar arttıkça hem yaz sıcakları azalıyor hem de yürüyüş kültürü güçleniyor.", "Doğal gölge alanları oluşturarak kent yaşamını çok daha sağlıklı kılıyor."]],
          ["Uygulamada neye dikkat edilmeli?", "Highlight native plants and low water use.", ["Yerel iklime uygun, az su isteyen bitkiler seçilmelidir.", "Bakım sürdürülebilirliği baştan planlanmalıdır."]],
        ],
      ],
      [
        "turkish-c1-language-learning",
        "How fluency develops",
        "Discuss active practice using converb structures.",
        "Education",
        8,
        [
          ["Yabancı dilde akıcılık kazanmak için en etkili alışkanlık nedir?", "Combine daily listening with active writing.", ["Her gün düzenli dinleme yaptıkça kulak alışıyor; yazarak pratik yapmak ise ifadeleri kalıcı kılıyor.", "Düzenli tekrar ve gerçek diyalog pratiği en hızlı sonucu verir."]],
          ["Hata yapma korkusu nasıl aşılır?", "Normalize mistakes as part of learning.", ["Hataları sürecin doğal bir parçası olarak gördükçe özgüven hızla artar.", "Mükemmellik yerine iletişim kurmaya odaklanmak gerekir."]],
        ],
      ],
    ],
    C2: [
      [
        "turkish-c2-open-science",
        "Open-access research data",
        "Use formal correlatives and stacked passive/potential verbs.",
        "Academic",
        8,
        [
          ["Araştırma verilerinin açık erişime açılması neleri değiştirir?", "Highlight transparency and cross-disciplinary work.", ["Yalnızca şeffaflığı artırmakla kalmaz, aynı zamanda disiplinler arası yeni iş birliklerinin önünü açar.", "Verilerin doğrulanabilir olması bilimsel güvenilirliği pekiştirir."]],
          ["Bu yaklaşım başka kurumlara da uyarlanabilir mi?", "Use passive + potential ('değerlendirilebilir').", ["Elbette, diğer kamu kurumları için de örnek bir model olarak değerlendirilebilir.", "Uygun gizlilik standartlarıyla geniş ölçekte uygulanabilir."]],
        ],
      ],
      [
        "turkish-c2-cultural-archive",
        "Digital archives & public memory",
        "Articulate a nuanced policy perspective on open archives.",
        "Culture",
        8,
        [
          ["Tarihi arşivlerin dijitalleştirilmesi tek başına yeterli midir?", "Argue for open standards and searchable catalogs.", ["Tek başına yeterli değildir; kalıcı erişim için açık standartlar ve nitelikli kataloglama şarttır.", "Belgelerin yalnızca taranması değil, araştırmacılara düzenli biçimde sunulması gerekir."]],
          ["Sürdürülebilirlik nasıl sağlanabilir?", "Advocate multi-year institutional support.", ["Uzun vadeli bütçe planlaması ve üniversiteler arası iş birliğiyle sağlanabilir.", "Kurumlar arası ortak standartlar belirlenmelidir."]],
        ],
      ],
    ],
  }),
];
