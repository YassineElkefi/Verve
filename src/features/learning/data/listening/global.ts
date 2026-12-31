import type { ListeningTrackItem } from "./types.ts";

export const globalListeningTracks: ListeningTrackItem[] = [
  // RUSSIAN (ru-RU)
  {
    id: "ru-a1-listen-cafe",
    languageCode: "ru-RU",
    level: "A1",
    title: "Ordering Tea & Pie",
    context: "Café counter",
    transcript: "Здравствуйте! Можно, пожалуйста, чёрный чай с лимоном и один пирожок? Конечно! С вас двести пятьдесят рублей. Спасибо!",
    translation: "Hello! May I please have black tea with lemon and one pastry? Of course! That is 250 rubles. Thank you!",
    questions: [
      { prompt: "What drink does the speaker ask for?", options: ["Coffee with milk", "Black tea with lemon", "Green tea", "Juice"], correct: 1, explanation: "'чёрный чай с лимоном'." },
      { prompt: "How much does it cost?", options: ["150 rubles", "250 rubles", "350 rubles", "500 rubles"], correct: 1, explanation: "'двести пятьдесят рублей' = 250 rubles." },
    ],
    dictation: [
      { sentence: "Можно чёрный чай с лимоном?", translation: "May I have black tea with lemon?" },
      { sentence: "С вас двести пятьдесят рублей.", translation: "That will be 250 rubles." },
    ],
  },
  {
    id: "ru-a2-listen-metro",
    languageCode: "ru-RU",
    level: "A2",
    title: "Metro Station Announcement",
    context: "Subway audio",
    transcript: "Осторожно, двери закрываются. Следующая станция — Парк культуры. Переход на Кольцевую линию.",
    translation: "Mind the closing doors. The next station is Park Kultury. Transfer to the Circle Line.",
    questions: [
      { prompt: "What is the next station?", options: ["Arbatskaya", "Park Kultury", "Kievskaya", "Sokol"], correct: 1, explanation: "'Следующая станция — Парк культуры'." },
      { prompt: "Which line can you transfer to?", options: ["Line 1", "The Circle Line", "Airport Express", "River tram"], correct: 1, explanation: "'Переход на Кольцевую линию'." },
    ],
    dictation: [
      { sentence: "Осторожно, двери закрываются.", translation: "Careful, the doors are closing." },
      { sentence: "Следующая станция — Парк культуры.", translation: "Next station: Park Kultury." },
    ],
  },
  {
    id: "ru-b1-listen-weekend",
    languageCode: "ru-RU",
    level: "B1",
    title: "Weekend Trip Plan",
    context: "Voice message from a friend",
    transcript: "Привет! В субботу мы с друзьями едем на озеро на электричке. Поезд отправляется в девять утра с вокзала. Возьми тёплую куртку, потому что вечером будет прохладно.",
    translation: "Hi! On Saturday my friends and I are going to the lake by commuter train. The train departs at 9 a.m. from the station. Bring a warm jacket because it will be chilly in the evening.",
    questions: [
      { prompt: "How are they travelling to the lake?", options: ["By car", "By commuter train", "By bus", "By bicycle"], correct: 1, explanation: "'на электричке'." },
      { prompt: "Why should you bring a warm jacket?", options: ["It will snow", "It will be chilly in the evening", "The train is cold", "It is raining now"], correct: 1, explanation: "'вечером будет прохладно'." },
    ],
    dictation: [
      { sentence: "Поезд отправляется в девять утра.", translation: "The train departs at nine in the morning." },
      { sentence: "Вечером будет прохладно.", translation: "It will be chilly in the evening." },
    ],
  },
  {
    id: "ru-b2-listen-exhibition",
    languageCode: "ru-RU",
    level: "B2",
    title: "Gallery Audio Guide",
    context: "Art exhibition intro",
    transcript: "На этой выставке представлены работы художников начала двадцатого века. Особое внимание уделено тому, как городской пейзаж менял их представление о цвете и движении.",
    translation: "This exhibition presents works by early twentieth-century artists. Special attention is given to how the urban landscape changed their perception of color and movement.",
    questions: [
      { prompt: "Which period do the artworks come from?", options: ["18th century", "Early 20th century", "Contemporary", "Medieval"], correct: 1, explanation: "'начала двадцатого века'." },
      { prompt: "What influenced the artists' view of color and movement?", options: ["The sea", "The urban landscape", "Portraits", "Architecture books"], correct: 1, explanation: "'городской пейзаж'." },
    ],
    dictation: [
      { sentence: "На выставке представлены работы художников.", translation: "Works by artists are presented at the exhibition." },
      { sentence: "Городской пейзаж менял представление о цвете.", translation: "The urban landscape changed the perception of color." },
    ],
  },
  {
    id: "ru-c1-listen-tech",
    languageCode: "ru-RU",
    level: "C1",
    title: "Digital Privacy Discussion",
    context: "Radio interview",
    transcript: "Повышая удобство повседневных сервисов, компании обязаны одновременно обеспечивать прозрачность хранения данных. Без этого доверие пользователей быстро снижается.",
    translation: "While increasing the convenience of everyday services, companies must simultaneously ensure transparency in data storage. Without this, user trust declines quickly.",
    questions: [
      { prompt: "What must companies ensure alongside convenience?", options: ["Free subscriptions", "Transparency in data storage", "24/7 phone lines", "Local offices"], correct: 1, explanation: "'прозрачность хранения данных'." },
      { prompt: "What happens without transparency?", options: ["Costs rise", "User trust declines quickly", "Apps crash", "Laws change"], correct: 1, explanation: "'доверие пользователей быстро снижается'." },
    ],
    dictation: [
      { sentence: "Компании обязаны обеспечивать прозрачность данных.", translation: "Companies must ensure data transparency." },
      { sentence: "Доверие пользователей быстро снижается.", translation: "User trust declines quickly." },
    ],
  },
  {
    id: "ru-c2-listen-lecture",
    languageCode: "ru-RU",
    level: "C2",
    title: "History of Science Seminar",
    context: "Academic commentary",
    transcript: "Любопытно, что многие научные прорывы возникали вовсе не в изоляции, а на стыке дисциплин, где исследователи осмеливались пересмотреть устоявшиеся предпосылки.",
    translation: "It is intriguing that many scientific breakthroughs arose not in isolation at all, but at the intersection of disciplines where researchers dared to reconsider established assumptions.",
    questions: [
      { prompt: "Where did many breakthroughs emerge?", options: ["In isolated labs", "At the intersection of disciplines", "In commercial firms", "By accident alone"], correct: 1, explanation: "'на стыке дисциплин'." },
      { prompt: "What did researchers dare to do?", options: ["Publish faster", "Reconsider established assumptions", "Ignore data", "Work alone"], correct: 1, explanation: "'пересмотреть устоявшиеся предпосылки'." },
    ],
    dictation: [
      { sentence: "Многие прорывы возникали на стыке дисциплин.", translation: "Many breakthroughs arose at the intersection of disciplines." },
      { sentence: "Исследователи пересматривали устоявшиеся предпосылки.", translation: "Researchers reconsidered established assumptions." },
    ],
  },

  // ARABIC (ar-SA)
  {
    id: "ar-a1-listen-intro",
    languageCode: "ar-SA",
    level: "A1",
    title: "Friendly Introduction",
    context: "Everyday greeting",
    transcript: "مرحباً! اسمي كريم وأنا من المغرب. أسكن الآن في الرياض وأدرس الهندسة. تشرفت بمعرفتك!",
    translation: "Hello! My name is Karim and I am from Morocco. I live in Riyadh now and study engineering. Pleased to meet you!",
    questions: [
      { prompt: "Where is Karim from?", options: ["Egypt", "Morocco", "Jordan", "Oman"], correct: 1, explanation: "'أنا من المغرب' (from Morocco)." },
      { prompt: "What does Karim study?", options: ["Medicine", "Engineering", "History", "Law"], correct: 1, explanation: "'أدرس الهندسة' (I study engineering)." },
    ],
    dictation: [
      { sentence: "اسمي كريم وأنا من المغرب.", translation: "My name is Karim and I am from Morocco." },
      { sentence: "تشرفت بمعرفتك!", translation: "Pleased to meet you!" },
    ],
  },
  {
    id: "ar-a2-listen-souq",
    languageCode: "ar-SA",
    level: "A2",
    title: "Shopping at the Market",
    context: "Market conversation",
    transcript: "بكم هذا التمر الممتاز؟ الكيلو بأربعين ريالاً، وهو طازج جداً اليوم. حسناً، أريد كيلوين من فضلك.",
    translation: "How much are these premium dates? A kilo is forty riyals, and they are very fresh today. Alright, I would like two kilos please.",
    questions: [
      { prompt: "How much is one kilo of dates?", options: ["20 riyals", "30 riyals", "40 riyals", "50 riyals"], correct: 2, explanation: "'الكيلو بأربعين ريالاً'." },
      { prompt: "How much does the buyer ask for?", options: ["Half a kilo", "One kilo", "Two kilos", "Three kilos"], correct: 2, explanation: "'أريد كيلوين' (two kilos)." },
    ],
    dictation: [
      { sentence: "الكيلو بأربعين ريالاً.", translation: "One kilo is forty riyals." },
      { sentence: "أريد كيلوين من فضلك.", translation: "I want two kilos please." },
    ],
  },
  {
    id: "ar-b1-listen-flight",
    languageCode: "ar-SA",
    level: "B1",
    title: "Airport Boarding Call",
    context: "Departure gate announcement",
    transcript: "السادة المسافرون على الرحلة المتجهة إلى عمّان، يُرجى التوجه الآن إلى البوابة رقم اثني عشر. سيبدأ الصعود إلى الطائرة خلال عشر دقائق.",
    translation: "Passengers on the flight bound for Amman, please proceed now to gate number twelve. Boarding will begin in ten minutes.",
    questions: [
      { prompt: "What is the flight's destination?", options: ["Cairo", "Amman", "Dubai", "Tunis"], correct: 1, explanation: "'المتجهة إلى عمّان'." },
      { prompt: "Which gate should passengers go to?", options: ["Gate 2", "Gate 10", "Gate 12", "Gate 20"], correct: 2, explanation: "'البوابة رقم اثني عشر' (gate 12)." },
    ],
    dictation: [
      { sentence: "يُرجى التوجه إلى البوابة رقم اثني عشر.", translation: "Please proceed to gate number twelve." },
      { sentence: "سيبدأ الصعود خلال عشر دقائق.", translation: "Boarding will begin in ten minutes." },
    ],
  },
  {
    id: "ar-b2-listen-reading",
    languageCode: "ar-SA",
    level: "B2",
    title: "Book Fair Report",
    context: "Cultural broadcast",
    transcript: "شهد معرض الكتاب الدولي هذا العام إقبالاً كبيراً من الشباب، خاصة على ورش الكتابة الإبداعية والترجمة. وأكد المنظمون أن القراءة الورقية ما زالت تحظى بمكانة خاصة.",
    translation: "The international book fair saw a large turnout from young people this year, especially for creative writing and translation workshops. Organizers emphasized that print reading still holds a special place.",
    questions: [
      { prompt: "Which workshops drew particular interest?", options: ["Coding and robotics", "Creative writing and translation", "Cooking", "Photography"], correct: 1, explanation: "'ورش الكتابة الإبداعية والترجمة'." },
      { prompt: "What did organizers emphasize?", options: ["Print books are gone", "Print reading still holds a special place", "Tickets sold out", "Fair moved online"], correct: 1, explanation: "'القراءة الورقية ما زالت تحظى بمكانة خاصة'." },
    ],
    dictation: [
      { sentence: "شهد معرض الكتاب إقبالاً كبيراً.", translation: "The book fair saw a large turnout." },
      { sentence: "القراءة الورقية ما زالت مهمة.", translation: "Print reading is still important." },
    ],
  },
  {
    id: "ar-c1-listen-water",
    languageCode: "ar-SA",
    level: "C1",
    title: "Water Conservation Brief",
    context: "Environmental report",
    transcript: "تعتمد استدامة الموارد المائية في المناطق الجافة على تطوير تقنيات الري الذكي وتقليل الفاقد في الشبكات، إلى جانب رفع الوعي المجتمعي بأهمية الترشيد.",
    translation: "The sustainability of water resources in arid regions depends on developing smart irrigation technologies and reducing network losses, alongside raising community awareness of conservation.",
    questions: [
      { prompt: "What technology is highlighted?", options: ["Wind turbines", "Smart irrigation", "Solar cars", "Cloud computing"], correct: 1, explanation: "'تقنيات الري الذكي'." },
      { prompt: "What social factor is mentioned alongside technology?", options: ["Tourism growth", "Community awareness of conservation", "Urban expansion", "Export tariffs"], correct: 1, explanation: "'رفع الوعي المجتمعي بأهمية الترشيد'." },
    ],
    dictation: [
      { sentence: "تعتمد الاستدامة على تقنيات الري الذكي.", translation: "Sustainability depends on smart irrigation technologies." },
      { sentence: "يجب رفع الوعي بأهمية الترشيد.", translation: "Awareness of conservation must be raised." },
    ],
  },
  {
    id: "ar-c2-listen-heritage",
    languageCode: "ar-SA",
    level: "C2",
    title: "Manuscript Preservation Talk",
    context: "Academic symposium",
    transcript: "أُشير في الندوة إلى أنّ صون المخطوطات التاريخية لا يقتصر على ترميم الورق فحسب، بل يشمل أيضاً إتاحتها للباحثين عبر فهارس رقمية دقيقة وموثّقة.",
    translation: "It was noted at the symposium that preserving historical manuscripts is not limited to restoring paper alone, but also includes making them available to researchers through accurate, verified digital catalogs.",
    questions: [
      { prompt: "What goes beyond restoring the physical paper?", options: ["Selling copies", "Providing accurate digital catalogs for researchers", "Private auctions", "Short summaries"], correct: 1, explanation: "'إتاحتها للباحثين عبر فهارس رقمية دقيقة'." },
      { prompt: "What grammatical voice opens the sentence ('أُشير')?", options: ["Imperative", "Internal passive", "Future active", "Conditional"], correct: 1, explanation: "'أُشير' = 'it was noted' (internal passive)." },
    ],
    dictation: [
      { sentence: "صون المخطوطات يشمل الفهارس الرقمية.", translation: "Preserving manuscripts includes digital catalogs." },
      { sentence: "أُشير إلى أهمية إتاحتها للباحثين.", translation: "The importance of making them available to researchers was noted." },
    ],
  },

  // JAPANESE (ja-JP)
  {
    id: "ja-a1-listen-cafe",
    languageCode: "ja-JP",
    level: "A1",
    title: "Ordering at a Café",
    context: "Everyday counter order",
    transcript: "いらっしゃいませ！ホットコーヒーを一つと、チーズケーキを一つお願いします。かしこまりました。全部で八百円です。",
    translation: "Welcome! One hot coffee and one cheesecake, please. Certainly. That is 800 yen in total.",
    questions: [
      { prompt: "What does the customer order?", options: ["Green tea and bread", "One hot coffee and one cheesecake", "Two iced coffees", "Sandwich and juice"], correct: 1, explanation: "'ホットコーヒーを一つと、チーズケーキを一つ'." },
      { prompt: "What is the total price?", options: ["500 yen", "700 yen", "800 yen", "900 yen"], correct: 2, explanation: "'全部で八百円です' = 800 yen." },
    ],
    dictation: [
      { sentence: "ホットコーヒーを一つお願いします。", translation: "One hot coffee, please." },
      { sentence: "全部で八百円です。", translation: "It is 800 yen in total." },
    ],
  },
  {
    id: "ja-a2-listen-train",
    languageCode: "ja-JP",
    level: "A2",
    title: "Station Platform Notice",
    context: "Train announcement",
    transcript: "まもなく二番線に京都行きの急行電車がまいります。危ないですから、黄色い線の内側までお下がりください。",
    translation: "Soon the express train bound for Kyoto will arrive on track 2. For your safety, please step back behind the yellow line.",
    questions: [
      { prompt: "Where is the train going?", options: ["Osaka", "Kyoto", "Nara", "Kobe"], correct: 1, explanation: "'京都行きの急行電車'." },
      { prompt: "Which track is announced?", options: ["Track 1", "Track 2", "Track 3", "Track 4"], correct: 1, explanation: "'二番線'." },
    ],
    dictation: [
      { sentence: "まもなく電車がまいります。", translation: "The train will arrive shortly." },
      { sentence: "黄色い線の内側にお下がりください。", translation: "Please step behind the yellow line." },
    ],
  },
  {
    id: "ja-b1-listen-schedule",
    languageCode: "ja-JP",
    level: "B1",
    title: "Weekend Plan Message",
    context: "Friend's voice message",
    transcript: "土曜日は晴れるみたいだから、みんなで公園にピクニックに行かない？午前十時に駅の南口で待ち合わせしよう。",
    translation: "It looks like it'll be sunny on Saturday, so why don't we all go for a picnic in the park? Let's meet at the south exit of the station at 10 a.m.",
    questions: [
      { prompt: "What activity is suggested?", options: ["Going to a museum", "A picnic in the park", "Watching a movie", "Shopping"], correct: 1, explanation: "'公園にピクニックに行かない？'" },
      { prompt: "Where should they meet?", options: ["North exit at 9:00", "South exit at 10:00", "East exit at 11:00", "Inside the park"], correct: 1, explanation: "'午前十時に駅の南口で'." },
    ],
    dictation: [
      { sentence: "土曜日は晴れるみたいです。", translation: "It looks like it will be sunny on Saturday." },
      { sentence: "十時に駅の南口で会いましょう。", translation: "Let's meet at the south exit at ten." },
    ],
  },
  {
    id: "ja-b2-listen-workplace",
    languageCode: "ja-JP",
    level: "B2",
    title: "Team Stand-Up Announcement",
    context: "Office update",
    transcript: "来週のクライアント発表に向けて、水曜日までに資料の最終確認を終えたいと思います。修正点があれば、早めに共有していただけると助かります。",
    translation: "Ahead of next week's client presentation, I'd like to finish the final review of the slides by Wednesday. It would really help if you could share any revisions early.",
    questions: [
      { prompt: "By when should the final review be finished?", options: ["Monday", "Wednesday", "Friday", "Next week"], correct: 1, explanation: "'水曜日までに'." },
      { prompt: "What does the speaker ask the team to do?", options: ["Cancel the meeting", "Share revisions early", "Print handouts", "Call the client"], correct: 1, explanation: "'修正点があれば、早めに共有して'." },
    ],
    dictation: [
      { sentence: "水曜日までに資料を確認します。", translation: "We will review the materials by Wednesday." },
      { sentence: "早めに共有していただけると助かります。", translation: "It would help if you could share it early." },
    ],
  },
  {
    id: "ja-c1-listen-keigo",
    languageCode: "ja-JP",
    level: "C1",
    title: "Client Voicemail in Keigo",
    context: "Formal business message",
    transcript: "お忙しいところ恐れ入ります。先ほどお送りいただいた企画書を拝見いたしました。ぜひ来週、詳細についてお話しさせていただければと存じます。",
    translation: "I apologize for troubling you while you are busy. I have reviewed the proposal you just sent. I would very much like to discuss the details next week.",
    questions: [
      { prompt: "What has the caller already done?", options: ["Signed the contract", "Reviewed the proposal", "Booked a flight", "Sent an invoice"], correct: 1, explanation: "'企画書を拝見いたしました' (humble for 'looked at')." },
      { prompt: "What does the caller propose?", options: ["Ending the project", "Discussing the details next week", "Meeting today", "Sending a new quote"], correct: 1, explanation: "'来週、詳細についてお話しさせていただければ'." },
    ],
    dictation: [
      { sentence: "お送りいただいた企画書を拝見いたしました。", translation: "I have reviewed the proposal you sent." },
      { sentence: "詳細についてお話しさせてください。", translation: "Please allow me to discuss the details." },
    ],
  },
  {
    id: "ja-c2-listen-policy",
    languageCode: "ja-JP",
    level: "C2",
    title: "Regional Revitalization Commentary",
    context: "News analysis",
    transcript: "人口減少が進む地方自治体においては、単発の補助金に頼るのではなく、地域の特性を踏まえた持続可能な産業構造への転換が不可欠である。",
    translation: "In regional municipalities facing population decline, rather than relying on one-off subsidies, shifting to a sustainable industrial structure grounded in local strengths is indispensable.",
    questions: [
      { prompt: "What should municipalities avoid relying on?", options: ["Local tourism", "One-off subsidies", "Public transit", "Universities"], correct: 1, explanation: "'単発の補助金に頼るのではなく'." },
      { prompt: "What is deemed indispensable?", options: ["Lower taxes", "A sustainable industrial structure based on local strengths", "Merging cities", "New highways"], correct: 1, explanation: "'地域の特性を踏まえた持続可能な産業構造への転換'." },
    ],
    dictation: [
      { sentence: "地域の特性を踏まえた転換が不可欠です。", translation: "A transition grounded in local characteristics is indispensable." },
      { sentence: "単発の補助金に頼るべきではありません。", translation: "One should not rely on one-off subsidies." },
    ],
  },

  // TURKISH (tr-TR)
  {
    id: "tr-a1-listen-tea",
    languageCode: "tr-TR",
    level: "A1",
    title: "Tea & Simit by the Ferry",
    context: "Street café order",
    transcript: "Merhaba! İki çay ve bir simit alabilir miyim, lütfen? Tabii, hemen getiriyorum. Buyurun, afiyet olsun!",
    translation: "Hello! May I have two teas and one simit, please? Of course, I am bringing them right away. Here you go, enjoy!",
    questions: [
      { prompt: "What does the customer order?", options: ["One coffee", "Two teas and one simit", "Two simits and water", "Juice and cake"], correct: 1, explanation: "'İki çay ve bir simit'." },
      { prompt: "What polite phrase closes the interaction?", options: ["Hoşça kal", "Afiyet olsun", "İyi geceler", "Geçmiş olsun"], correct: 1, explanation: "'Afiyet olsun' = Enjoy your meal/drink." },
    ],
    dictation: [
      { sentence: "İki çay ve bir simit alabilir miyim?", translation: "May I have two teas and a simit?" },
      { sentence: "Buyurun, afiyet olsun!", translation: "Here you go, enjoy!" },
    ],
  },
  {
    id: "tr-a2-listen-ferry",
    languageCode: "tr-TR",
    level: "A2",
    title: "Bosphorus Ferry Announcement",
    context: "Pier loudspeaker",
    transcript: "Sayın yolcularımız, Kadıköy'e gidecek vapurumuz beş dakika sonra üçüncü iskeleden hareket edecektir. İyi yolculuklar dileriz.",
    translation: "Dear passengers, our ferry to Kadıköy will depart in five minutes from pier three. We wish you a pleasant journey.",
    questions: [
      { prompt: "Where is the ferry headed?", options: ["Beşiktaş", "Kadıköy", "Üsküdar", "Karaköy"], correct: 1, explanation: "'Kadıköy'e gidecek vapurumuz'." },
      { prompt: "Which pier does it depart from?", options: ["Pier 1", "Pier 2", "Pier 3", "Pier 5"], correct: 2, explanation: "'üçüncü iskeleden'." },
    ],
    dictation: [
      { sentence: "Vapur beş dakika sonra hareket edecek.", translation: "The ferry will depart in five minutes." },
      { sentence: "İyi yolculuklar dileriz.", translation: "We wish you a pleasant journey." },
    ],
  },
  {
    id: "tr-b1-listen-story",
    languageCode: "tr-TR",
    level: "B1",
    title: "Unexpected Snowfall",
    context: "Morning chat using -mIş",
    transcript: "Günaydın! Pencereden baktın mı? Gece çok kar yağmış, bütün sokaklar bembeyaz olmuş. Bugün metroyla gitmek daha güvenli olacak.",
    translation: "Good morning! Did you look out the window? It snowed heavily overnight—all the streets have turned pure white. Going by metro will be safer today.",
    questions: [
      { prompt: "Why does the speaker use '-mış' ('yağmış')?", options: ["It's a future plan", "They inferred it happened overnight while asleep", "It's a command", "It's a habit"], correct: 1, explanation: "Evidential '-mış' marks an unwitnessed past event inferred from evidence." },
      { prompt: "How does the speaker suggest commuting?", options: ["By car", "By metro", "By ferry", "On foot"], correct: 1, explanation: "'metroyla gitmek daha güvenli olacak'." },
    ],
    dictation: [
      { sentence: "Gece çok kar yağmış.", translation: "Apparently it snowed a lot overnight." },
      { sentence: "Bugün metroyla gitmek daha güvenli.", translation: "Going by metro is safer today." },
    ],
  },
  {
    id: "tr-b2-listen-culture",
    languageCode: "tr-TR",
    level: "B2",
    title: "Neighborhood Book Café",
    context: "Local radio interview",
    transcript: "Mahallemizde açılan bu kitap kafe, hem sakin bir çalışma ortamı sunuyor hem de her hafta sonu yerel yazarlarla söyleşiler düzenliyor.",
    translation: "This book café that opened in our neighborhood offers both a calm workspace and weekend talks with local authors.",
    questions: [
      { prompt: "What happens every weekend?", options: ["Live jazz", "Talks with local authors", "Cooking classes", "Book auctions"], correct: 1, explanation: "'yerel yazarlarla söyleşiler düzenliyor'." },
      { prompt: "What else does the café provide?", options: ["Free laptops", "A calm workspace", "Hotel rooms", "Delivery"], correct: 1, explanation: "'sakin bir çalışma ortamı'." },
    ],
    dictation: [
      { sentence: "Sakin bir çalışma ortamı sunuyor.", translation: "It offers a calm workspace." },
      { sentence: "Her hafta sonu söyleşiler düzenleniyor.", translation: "Talks are organized every weekend." },
    ],
  },
  {
    id: "tr-c1-listen-urban",
    languageCode: "tr-TR",
    level: "C1",
    title: "Green Corridors in Cities",
    context: "Environmental podcast",
    transcript: "Kent içinde kesintisiz yeşil koridorlar oluşturdukça, hem yaz sıcaklarının etkisi azalıyor hem de yurttaşların günlük yürüyüş alışkanlıkları güçleniyor.",
    translation: "The more continuous green corridors we create within cities, the more summer heat effects diminish and residents' daily walking habits strengthen.",
    questions: [
      { prompt: "What two benefits are linked to green corridors?", options: ["Faster traffic and parking", "Less summer heat and stronger walking habits", "Lower taxes and more malls", "Taller towers"], correct: 1, explanation: "'yaz sıcaklarının etkisi azalıyor' and 'günlük yürüyüş alışkanlıkları güçleniyor'." },
      { prompt: "What does the suffix '-dukça' ('oluşturdukça') express?", options: ["Past regret", "Proportional progression ('the more...')", "Negation", "Hearsay"], correct: 1, explanation: "'-DIkçA' expresses 'the more / as long as'." },
    ],
    dictation: [
      { sentence: "Yeşil koridorlar yaz sıcaklarını azaltıyor.", translation: "Green corridors reduce summer heat." },
      { sentence: "Günlük yürüyüş alışkanlıkları güçleniyor.", translation: "Daily walking habits grow stronger." },
    ],
  },
  {
    id: "tr-c2-listen-policy",
    languageCode: "tr-TR",
    level: "C2",
    title: "Academic Publishing Standards",
    context: "University panel",
    transcript: "Araştırma verilerinin açık erişime sunulması, yalnızca şeffaflığı artırmakla kalmaz; aynı zamanda farklı disiplinler arasında yeni iş birliklerinin önünü açar.",
    translation: "Making research data open access not only increases transparency, it also paves the way for new collaborations across different disciplines.",
    questions: [
      { prompt: "What is the second benefit of open research data?", options: ["Shorter papers", "New cross-disciplinary collaborations", "Lower tuition", "Fewer conferences"], correct: 1, explanation: "'farklı disiplinler arasında yeni iş birliklerinin önünü açar'." },
      { prompt: "What correlative structure is used?", options: ["ne ... ne", "yalnızca ... kalmaz; aynı zamanda", "hem ... ya da", "eğer ... ise"], correct: 1, explanation: "'yalnızca ... kalmaz; aynı zamanda' = 'not only ... but also'." },
    ],
    dictation: [
      { sentence: "Açık erişim şeffaflığı artırır.", translation: "Open access increases transparency." },
      { sentence: "Yeni iş birliklerinin önünü açar.", translation: "It paves the way for new collaborations." },
    ],
  },
];
