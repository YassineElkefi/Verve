import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const turkishLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["evden", "from home", "daily-life"],
        ["işe", "to work", "work"],
        ["her zaman", "always", "daily-life"],
        ["bazen", "sometimes", "daily-life"],
        ["hiç", "never (with negative)", "daily-life"],
        ["çalışmıyorum", "I do not work", "work"],
        ["seviyorum", "I love / enjoy", "daily-life"],
        ["hafta sonu", "weekend", "daily-life"],
      ],
      examples: [
        ["Sabah sekizde evden işe gidiyorum.", "At eight in the morning I go from home to work."],
        ["Pazar günleri hiç çalışmıyorum.", "On Sundays I never work."],
        ["Akşamları yürüyüş yapmayı seviyorum.", "In the evenings I enjoy going for a walk."],
      ],
      grammarChecks: [
        ["How do you say “I never work on Sundays” in Turkish?", ["Pazar günleri hiç çalışmıyorum.", "Pazar günleri hiç çalışıyorum.", "Pazar günleri çalışmıyor ben.", "Hiç çalışmak pazar."], 0, "«hiç» pairs with a negative verb (-miyor): «hiç çalışmıyorum»."],
        ["Which suffix means “from” after «ev» (house)?", ["evden", "evde", "eve", "evi"], 0, "Ablative «-den» means 'from': «evden» (from home)."],
      ],
    },
    {
      phrases: [
        ["vapur", "ferry", "travel"],
        ["tren istasyonu", "train station", "travel"],
        ["bilet", "ticket", "travel"],
        ["gidiş dönüş", "round-trip", "travel"],
        ["kalkıyor", "departs", "travel"],
        ["varıyor", "arrives", "travel"],
        ["otel", "hotel", "travel"],
        ["rezervasyonum var", "I have a reservation", "travel"],
      ],
      examples: [
        ["Ankara treni saat dokuzda kalkıyor.", "The Ankara train departs at nine o'clock."],
        ["İki gece için rezervasyonum var.", "I have a reservation for two nights."],
        ["Bana yolu gösterebilir misiniz?", "Could you show me the way?"],
      ],
      grammarChecks: [
        ["Which phrase is a polite request (“Could you help me?”)?", ["Bana yardım edebilir misiniz?", "Bana yardım ettin.", "Yardım yok.", "Yardım nerede?"], 0, "«-(y)ebilir misiniz?» is the polite Turkish request structure."],
        ["Complete: «Tren saat kaçta ___?» (What time does the train depart?)", ["kalkıyor", "kalkıyorum", "kalkıyorsun", "kalkıyoruz"], 0, "«Tren» is third-person singular: «kalkıyor»."],
      ],
    },
    {
      phrases: [
        ["beden", "clothing size", "food"],
        ["denemek", "to try on", "food"],
        ["daha büyük", "larger", "food"],
        ["sipariş vermek", "to order", "food"],
        ["ana yemek", "main dish", "food"],
        ["fiyat", "price", "food"],
        ["taze", "fresh", "food"],
        ["hesap", "the bill", "food"],
      ],
      examples: [
        ["Bu gömleğin daha büyük bedeni var mı?", "Do you have this shirt in a larger size?"],
        ["Mercimek çorbası ve taze salata sipariş etmek istiyorum.", "I would like to order lentil soup and a fresh salad."],
        ["Kahveyi şekersiz içiyorum.", "I drink the coffee without sugar."],
      ],
      grammarChecks: [
        ["How do you say “larger” in Turkish?", ["daha büyük", "en küçük", "çok değil", "büyükten"], 0, "Turkish forms comparatives with «daha» + adjective: «daha büyük»."],
        ["Which form marks the definite direct object “the coffee”?", ["kahveyi", "kahvede", "kahveden", "kahveyle"], 0, "Definite accusative attaches «-(y)i» with vowel harmony: «kahveyi»."],
      ],
    },
    {
      phrases: [
        ["dün", "yesterday", "daily-life"],
        ["yarın", "tomorrow", "daily-life"],
        ["gittim", "I went", "travel"],
        ["ziyaret ettim", "I visited", "travel"],
        ["okudum", "I read (past)", "daily-life"],
        ["hava durumu", "weather forecast", "daily-life"],
        ["gideceğim", "I will go", "travel"],
        ["buluşalım mı?", "shall we meet?", "daily-life"],
      ],
      examples: [
        ["Dün şehir merkezinde bir arkadaşımı ziyaret ettim.", "Yesterday I visited a friend in the city centre."],
        ["Yarın hava güneşli olacak.", "Tomorrow the weather will be sunny."],
        ["Cumartesi günü saat beşte buluşalım mı?", "Shall we meet on Saturday at five?"],
      ],
      grammarChecks: [
        ["Choose the correct definite past for “Yesterday I went to the museum.”", ["Dün müzeye gittim.", "Dün müzeye gideceğim.", "Dün müzeye gidiyorum.", "Dün müzeye gitmek."], 0, "«dün» (yesterday) pairs with definite past «-tim»: «gittim»."],
        ["Which sentence proposes a meetup (“Shall we meet?”)?", ["Buluşalım mı?", "Buluştuk.", "Buluşmadım.", "Buluşuyorsun."], 0, "First-person plural optative «-(y)elim / -(y)alım mı?» makes friendly suggestions."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["gitmiş", "apparently went (-miş)", "travel"],
        ["genellikle", "usually", "daily-life"],
        ["anı", "memory", "culture"],
        ["yolculuk", "journey", "travel"],
        ["etkileyici", "impressive", "culture"],
        ["gittiğim şehir", "the city I went to", "travel"],
        ["en güzel", "the most beautiful", "grammar"],
        ["konaklama", "accommodation", "travel"],
      ],
      examples: [
        ["Duyduğuma göre geçen ay Kapadokya'ya gitmiş.", "From what I heard, she went to Cappadocia last month."],
        ["Geçen yaz gittiğim şehir beklediğimden daha güzeldi.", "The city I went to last summer was more beautiful than I expected."],
        ["Sabahları genellikle yürüyerek işe giderim.", "In the mornings I usually walk to work."],
      ],
      grammarChecks: [
        ["When do you use the «-miş» past suffix in Turkish?", ["For heard, inferred, or newly discovered past events", "Only for future plans", "Only for commands", "Only for questions"], 0, "«-miş» marks evidential / reported past, distinct from witnessed «-di»."],
        ["What does «gittiğim şehir» mean?", ["The city that I went to", "I will go to the city", "Go to the city", "Without a city"], 0, "The «-dik + possessive» participle forms compact relative clauses before nouns."],
      ],
    },
    {
      phrases: [
        ["bence", "in my opinion", "opinions"],
        ["bana göre", "according to me", "opinions"],
        ["katılıyorum", "I agree", "opinions"],
        ["katılmıyorum", "I disagree", "opinions"],
        ["çünkü", "because", "opinions"],
        ["oysa", "whereas / however", "opinions"],
        ["avantaj", "advantage", "opinions"],
        ["yapmalıyız", "we should / must do", "opinions"],
      ],
      examples: [
        ["Bence yeni bir dil öğrenmek ufkumuzu genişletir.", "In my opinion, learning a new language broadens our horizon."],
        ["Sana kısmen katılıyorum, ancak zaman planlaması çok önemli.", "I partially agree with you, however time planning is very important."],
        ["Daha verimli çalışmak için önceliklerimizi belirlemeliyiz.", "To work more efficiently, we should set our priorities."],
      ],
      grammarChecks: [
        ["Which suffix expresses “should / must” in Turkish?", ["-meli / -malı", "-de / -da", "-den / -dan", "-ler / -lar"], 0, "The necessitative mood suffix «-meli / -malı» expresses obligation or strong advice."],
        ["Which connector introduces a reason (“because”)?", ["çünkü", "oysa", "veya", "acaba"], 0, "«çünkü» means 'because'."],
      ],
    },
    {
      phrases: [
        ["iş görüşmesi", "job interview", "work"],
        ["deneyim", "experience", "work"],
        ["sorumluluk", "responsibility", "work"],
        ["proje", "project", "work"],
        ["son teslim tarihi", "deadline", "work"],
        ["Saygılarımla", "Sincerely / Kind regards", "work"],
        ["toplantı", "meeting", "work"],
        ["ekip", "team", "work"],
      ],
      examples: [
        ["Proje yönetimi alanında üç yıllık deneyimim var.", "I have three years of experience in project management."],
        ["Sayın Yılmaz, toplantı özetini ekte bilgilerinize sunarım.", "Dear Yılmaz, I submit the meeting summary attached for your review."],
        ["Raporu son teslim tarihinden önce tamamlayacağız.", "We will complete the report before the deadline."],
      ],
      grammarChecks: [
        ["Which closing is standard in a formal Turkish email?", ["Saygılarımla,", "Görüşürüz dostum!", "Neredesin?", "Hoş bulduk,"], 0, "«Saygılarımla» is the classic formal Turkish closing."],
        ["What does «son teslim tarihi» mean?", ["Deadline", "Holiday", "Breakfast", "Platform"], 0, "«son teslim tarihi» means final delivery date / deadline."],
      ],
    },
    {
      phrases: [
        ["eczane", "pharmacy", "daily-life"],
        ["baş ağrısı", "headache", "daily-life"],
        ["dinlenmek", "to rest", "daily-life"],
        ["eğer", "if", "grammar"],
        ["gecikme", "delay", "travel"],
        ["çözüm", "solution", "daily-life"],
        ["öneririm", "I recommend", "opinions"],
        ["acil", "urgent", "daily-life"],
      ],
      examples: [
        ["Sabahtan beri hafif bir baş ağrım var.", "I have had a mild headache since morning."],
        ["Eğer tren gecikirse sana hemen haber veririm.", "If the train is delayed, I will let you know right away."],
        ["Biraz dinlenmeni ve bol su içmeni öneririm.", "I recommend that you rest a little and drink plenty of water."],
      ],
      grammarChecks: [
        ["Which suffix marks a conditional clause (“if it is delayed”)?", ["-se / -sa (gecikirse)", "-di (gecikti)", "-miş (gecikmiş)", "-ecek (gecikecek)"], 0, "«-se / -sa» forms conditional verbs: «gecikirse» ('if it is delayed')."],
        ["What does «öneririm» mean?", ["I recommend", "I forgot", "I cancelled", "I bought"], 0, "Aorist of «önermek» ('to recommend')."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["tedarik zinciri", "supply chain", "work"],
        ["sonucunda", "as a result of", "academic"],
        ["buna karşın", "nevertheless / whereas", "academic"],
        ["kârlılık", "profitability", "work"],
        ["kalite standartları", "quality standards", "work"],
        ["maliyetler", "costs", "work"],
        ["yeniden yapılanma", "restructuring", "work"],
        ["sürdürülebilirlik", "sustainability", "society"],
      ],
      examples: [
        ["Lojistik maliyetlerinin artması sonucunda birçok işletme tedarik zincirini yeniledi.", "As a result of rising logistics costs, many businesses renewed their supply chains."],
        ["Kalite standartları korundu, buna karşın kârlılık baskı altında kaldı.", "Quality standards were preserved; nevertheless, profitability remained under pressure."],
        ["Sürdürülebilirlik uzun vadeli stratejik planlama gerektirir.", "Sustainability requires long-term strategic planning."],
      ],
      grammarChecks: [
        ["What relationship does «buna karşın» introduce?", ["Formal contrast ('nevertheless / in contrast')", "Time sequence", "Simple addition", "Casual greeting"], 0, "«buna karşın» signals a formal contrast in analytical Turkish."],
        ["What does «tedarik zinciri» mean?", ["Supply chain", "Train ticket", "City map", "Book cover"], 0, "«tedarik zinciri» is the standard Turkish business term for supply chain."],
      ],
    },
    {
      phrases: [
        ["toplu taşıma", "public transport", "society"],
        ["trafik yoğunluğu", "traffic congestion", "society"],
        ["emisyonlar", "emissions", "society"],
        ["kent planlaması", "urban planning", "society"],
        ["yenilenebilir enerji", "renewable energy", "society"],
        ["gerekmektedir", "it is necessary / ought to", "academic"],
        ["altyapı", "infrastructure", "society"],
        ["etkinlik", "effectiveness", "work"],
      ],
      examples: [
        ["Trafik yoğunluğunu azaltmak için toplu taşıma seferlerinin artırılması gerekmektedir.", "To reduce traffic congestion, public transport frequency ought to be increased."],
        ["Şehir, yenilenebilir enerji ve modern altyapı yatırımlarına öncelik veriyor.", "The city prioritises renewable energy and modern infrastructure investments."],
        ["Otopark politikası gözden geçirilmedikçe alınan önlemlerin etkisi sınırlı kalacaktır.", "Unless parking policy is reviewed, the impact of measures will remain limited."],
      ],
      grammarChecks: [
        ["What register does «gerekmektedir» belong to?", ["Formal written/policy register ('is required / ought to')", "Casual street slang", "Childish speech", "Informal exclamation"], 0, "«-mektedir» elevates statements in policy briefs and journalism."],
        ["What does «altyapı» mean?", ["Infrastructure", "Weather", "Dessert", "Magazine"], 0, "«altyapı» literally means 'under-structure' — infrastructure."],
      ],
    },
    {
      phrases: [
        ["koşuluyla", "on condition that / provided that", "academic"],
        ["zaman çizelgesi", "schedule / timeline", "work"],
        ["kilometre taşları", "key milestones", "work"],
        ["yazılı teyit", "written confirmation", "work"],
        ["Saygılarımızla", "Respectfully yours (formal)", "work"],
        ["uzlaşma", "compromise / agreement", "work"],
        ["öncelikler", "priorities", "work"],
        ["kapsam", "scope", "work"],
      ],
      examples: [
        ["Temel kilometre taşlarının yazılı olarak kayıt altına alınması koşuluyla takvimi onaylıyoruz.", "We approve the schedule provided that key milestones are recorded in writing."],
        ["Mevcut kapsamı sabitlememiz halinde teslim tarihine eksiksiz uyabiliriz.", "If we lock the current scope, we can meet the delivery date in full."],
        ["Uygun olduğunuz saati teyit etmenizden memnuniyet duyarız.", "We would be pleased if you could confirm a convenient time."],
      ],
      grammarChecks: [
        ["What does «koşuluyla» express in formal agreements?", ["Provided that / on condition that", "Even though", "Long before", "Instead of"], 0, "«koşuluyla» sets a formal contractual or scheduling condition."],
        ["What does «yazılı teyit» mean?", ["Written confirmation", "Quick phone call", "Lunch meeting", "Oral rumour"], 0, "«yazılı teyit» means written confirmation."],
      ],
    },
    {
      phrases: [
        ["dijital dönüşüm", "digital transformation", "society"],
        ["mahremiyet koruması", "privacy protection", "society"],
        ["kaynak doğrulama", "source verification", "society"],
        ["önyargı", "bias", "society"],
        ["medya okuryazarlığı", "media literacy", "society"],
        ["güvenilirlik", "reliability", "society"],
        ["ışığında", "in light of", "academic"],
        ["veri", "data", "society"],
      ],
      examples: [
        ["Kaynak doğrulama erken yapılsaydı yanlış bilgi bu kadar hızlı yayılmayacaktı.", "Had source verification been done early, misinformation would not have spread so fast."],
        ["Güncel veriler ışığında, medya okuryazarlığı odaklanmayı korumanın ilk savunma hattıdır.", "In light of current data, media literacy is the first line of defence for protecting focus."],
        ["Dijital dönüşüm verimlilik ile mahremiyet arasında hassas bir denge gerektirir.", "Digital transformation requires a delicate balance between efficiency and privacy."],
      ],
      grammarChecks: [
        ["What does «veriler ışığında» mean?", ["In light of the data", "Without any data", "Against the data", "Before collecting data"], 0, "«ışığında» ('in light of') grounds an argument in evidence."],
        ["What does «kaynak doğrulama» mean?", ["Source verification", "Ticket booking", "Password change", "Hotel check-in"], 0, "«kaynak doğrulama» means source verification."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["hipotez", "hypothesis", "academic"],
        ["yöntembilim", "methodology", "academic"],
        ["nedensellik", "causation", "academic"],
        ["korelasyon", "correlation", "academic"],
        ["işaret etmektedir", "points to / suggests", "academic"],
        ["yöntemsel çekince", "methodological caveat", "academic"],
        ["boylamsal çalışma", "longitudinal study", "academic"],
        ["kuramsal çerçeve", "theoretical framework", "academic"],
      ],
      examples: [
        ["Ön bulgular belirgin bir korelasyona işaret etmektedir, ancak bu durum mutlaka nedensellik anlamına gelmez.", "Preliminary findings point to a clear correlation, yet this does not necessarily imply causation."],
        ["Araştırma, sağlam bir kuramsal çerçeveye dayanan karşılaştırmalı bir yöntembilim izlemektedir.", "The study follows a comparative methodology grounded in a solid theoretical framework."],
        ["Örneklem büyüklüğü nedeniyle kesin genellemeler için boylamsal çalışmalara ihtiyaç vardır.", "Due to sample size, longitudinal studies are needed for definitive generalisations."],
      ],
      grammarChecks: [
        ["Which phrasing hedges a scholarly finding appropriately?", ["Bulgular belirgin bir iyileşmeye işaret etmektedir.", "Bu fikir her şeyi sonsuza dek kanıtlar.", "Herkes bunu zaten biliyor.", "Kanıta hiç gerek yok."], 0, "«işaret etmektedir» ('points to / suggests') maintains academic neutrality."],
        ["What is a «boylamsal çalışma»?", ["Longitudinal study", "Short quiz", "Travel blog", "Press release"], 0, "Standard Turkish academic term for a longitudinal study."],
      ],
    },
    {
      phrases: [
        ["yönetişim", "governance", "society"],
        ["hesap verebilirlik", "accountability", "society"],
        ["algoritmik şeffaflık", "algorithmic transparency", "society"],
        ["aydınlatılmış onam", "informed consent", "society"],
        ["bağımsız denetim", "independent audit", "society"],
        ["hukuki güvenceler", "legal safeguards", "society"],
        ["itiraz hakkı", "right of appeal", "society"],
        ["kamu yararı", "public interest", "society"],
      ],
      examples: [
        ["Ne kadar verimli olursa olsun, bağımsız denetime ve itiraz hakkına kapalı bir sistem meşruiyet kazanamaz.", "No matter how efficient it may be, a system closed to independent audit and right of appeal cannot gain legitimacy."],
        ["Kurumsal güven yalnızca hıza değil, açıklanabilirlik ve hesap verebilirliğe dayanır.", "Institutional trust rests not on speed alone, but on explainability and accountability."],
        ["Kişisel veriler ancak aydınlatılmış onam ve sıkı hukuki güvencelerle işlenebilir.", "Personal data may only be processed with informed consent and strict legal safeguards."],
      ],
      grammarChecks: [
        ["What does «hesap verebilirlik» mean in governance?", ["Accountability", "Hospitality", "Speed", "Decoration"], 0, "«hesap verebilirlik» is the formal Turkish term for accountability."],
        ["What does «itiraz hakkı» mean?", ["Right of appeal / objection", "Discount coupon", "Weekend pass", "Office key"], 0, "Legal term for the right to appeal a decision."],
      ],
    },
    {
      phrases: [
        ["deneme", "literary essay", "culture"],
        ["metafor", "metaphor", "culture"],
        ["ironi", "irony", "culture"],
        ["üslup", "literary style / tone", "culture"],
        ["kültürel miras", "cultural heritage", "culture"],
        ["sanatsal yenilenme", "artistic renewal", "culture"],
        ["yan anlam", "connotation", "culture"],
        ["tarihsel bağlam", "historical context", "culture"],
      ],
      examples: [
        ["Yazar, bellek ile modernite arasındaki gerilimi ölçülü bir ironi ve sade bir üslupla yansıtıyor.", "The writer reflects the tension between memory and modernity with measured irony and spare style."],
        ["Bir metaforun yan anlamı ancak kendi tarihsel bağlamı içinde tam olarak kavranır.", "A metaphor's connotation is only fully grasped within its historical context."],
        ["Yaşayan miras, donmuş bir müze değil bugünün kentiyle diyalog kuran bir sürekliliktir.", "Living heritage is not a frozen museum, but a continuity in dialogue with today's city."],
      ],
      grammarChecks: [
        ["What does «yan anlam» mean in literary analysis?", ["Connotation / secondary nuance", "Literal spelling", "Page footer", "Table of contents"], 0, "«yan anlam» means connotation."],
        ["What does «üslup» refer to?", ["Writing style / tone", "Ticket price", "Train route", "Daily schedule"], 0, "«üslup» means style or register."],
      ],
    },
    {
      phrases: [
        ["kriz yönetimi", "crisis management", "work"],
        ["paydaşlar", "stakeholders", "work"],
        ["kurumsal iletişim", "institutional communication", "work"],
        ["ortak vizyon", "shared vision", "work"],
        ["hızlı müdahale", "rapid response", "work"],
        ["şeffaf paylaşım", "transparent sharing", "work"],
        ["iyileşme planı", "recovery plan", "work"],
        ["güvenilirlik", "credibility", "work"],
      ],
      examples: [
        ["Etkili kriz yönetimi ilk günden itibaren şeffaf paylaşım ve güvenilirlik gerektirir.", "Effective crisis management requires transparent sharing and credibility from day one."],
        ["Ekiplerdeki meşru soruları dikkate alarak altmış gün sonra kapsamlı bir değerlendirme yapacağız.", "Taking legitimate team questions into account, we will conduct a comprehensive review after sixty days."],
        ["Farklı paydaşlar arasında ortak vizyon oluşturmak kararlı bir diyalogla mümkündür.", "Building a shared vision among diverse stakeholders is possible through steady dialogue."],
      ],
      grammarChecks: [
        ["Who are «paydaşlar» in strategic communication?", ["Stakeholders", "Tourists", "Passengers", "Readers"], 0, "«paydaşlar» is the standard Turkish term for stakeholders."],
        ["What does «iyileşme planı» mean?", ["Recovery plan", "Vacation itinerary", "Lunch menu", "Floor plan"], 0, "«iyileşme planı» means recovery plan."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["özlülük", "conciseness / economy of style", "culture"],
        ["retorik denge", "rhetorical balance", "culture"],
        ["sözcük seçimi", "lexical precision", "academic"],
        ["örtük anlam", "implicit meaning", "academic"],
        ["satır aralarını okumak", "read between the lines", "culture"],
        ["anlam incelikleri", "semantic nuances", "academic"],
        ["diplomatik ölçülülük", "diplomatic restraint", "society"],
        ["duruluk", "clarity / lucidity", "culture"],
      ],
      examples: [
        ["Usta bir metnin gücü gösterişli sözcüklerde değil, özlülük ve durulukla hedefi vuran sözcük seçiminde yatar.", "The power of a masterful text lies not in showy words, but in word choice hitting the mark with conciseness and lucidity."],
        ["Örtük anlamı sezmek, anlam inceliklerine ve bağlama karşı yüksek bir duyarlılık gerektirir.", "Sensing implicit meaning requires keen sensitivity to semantic nuances and context."],
        ["Diplomatik metinlerde satır aralarını okumak çoğu kez açık ifadeler kadar belirleyicidir.", "In diplomatic texts, reading between the lines is often as decisive as explicit statements."],
      ],
      grammarChecks: [
        ["What does «satır aralarını okumak» mean?", ["To read between the lines", "To skip pages", "To read aloud quickly", "To copy literally"], 0, "Classic Turkish idiom for grasping implicit meaning."],
        ["What literary quality does «özlülük» praise?", ["Expressing rich meaning concisely", "Adding unnecessary repetition", "Using casual slang", "Writing without punctuation"], 0, "«özlülük» means eloquent conciseness."],
      ],
    },
    {
      phrases: [
        ["bilgi kuramı", "epistemology", "academic"],
        ["yöntemsel kuşku", "methodical doubt", "academic"],
        ["indirgemeci ikilik", "reductive binary", "academic"],
        ["disiplinlerarası", "interdisciplinary", "academic"],
        ["akıl yürütme", "reasoning / inference", "academic"],
        ["etik sınırlar", "ethical boundaries", "society"],
        ["yeniden çerçeveleme", "reframing", "academic"],
        ["kavramsal tutarlılık", "conceptual coherence", "academic"],
      ],
      examples: [
        ["Yöntemsel kuşku hakikatten kaçış değil, temellendirilmiş bilgiyi sorgulanmamış varsayımlardan ayıran ölçüttür.", "Methodical doubt is not an escape from truth, but the criterion separating grounded knowledge from unexamined assumptions."],
        ["İndirgemeci ikilikleri aşmanın yolu soruyu kökünden yeniden çerçevelemektir.", "The way beyond reductive binaries is reframing the question from its roots."],
        ["Kavramsal tutarlılık, akıl yürütmeye başlamadan önce terimleri özenle tanımlamayı gerektirir.", "Conceptual coherence requires carefully defining terms before reasoning begins."],
      ],
      grammarChecks: [
        ["What does «yeniden çerçeveleme» mean in analytical debate?", ["Reframing the question", "Ending the debate", "Repeating the same slogan", "Printing a photo"], 0, "«yeniden çerçeveleme» means reframing an issue."],
        ["What is «bilgi kuramı»?", ["Epistemology", "Biology", "Accounting", "Architecture"], 0, "«bilgi kuramı» is the Turkish term for epistemology."],
      ],
    },
    {
      phrases: [
        ["arabuluculuk", "mediation", "society"],
        ["ortak zemin", "common ground", "society"],
        ["itibarını korumak", "preserve dignity / save face", "culture"],
        ["gerilimi düşürmek", "de-escalate", "society"],
        ["uzlaşı", "consensus", "society"],
        ["karşılıklı taahhüt", "mutual commitment", "society"],
        ["açılış konuşması", "keynote address", "work"],
        ["soğukkanlılık", "composure under pressure", "culture"],
      ],
      examples: [
        ["Kalıcı bir çözüm tek taraflı dayatmayla değil, tüm tarafların itibarını koruyan karşılıklı taahhütlerle kurulur.", "A lasting solution is built not by unilateral imposition, but by mutual commitments preserving all parties' dignity."],
        ["Başarılı arabuluculuk, ortak zemini genişleterek gerilimi düşürmeyi hedefler.", "Successful mediation aims to de-escalate tension by widening common ground."],
        ["En zorlu soruları bile olağanüstü bir soğukkanlılıkla yanıtladı.", "She answered even the toughest questions with remarkable composure."],
      ],
      grammarChecks: [
        ["What does «soğukkanlılık» describe?", ["Calm composure under pressure", "Sudden anger", "Fast travel", "Cold weather"], 0, "«soğukkanlılık» means staying cool-headed and composed."],
        ["What does «ortak zemin» mean in mediation?", ["Common ground", "Ground floor", "Public park", "Parking space"], 0, "«ortak zemin» refers to shared principles or common ground."],
      ],
    },
    {
      phrases: [
        ["kültürel eşdeğerlik", "cultural equivalence", "culture"],
        ["birebir çeviri", "literal translation", "culture"],
        ["edimsel niyet", "pragmatic intent", "academic"],
        ["kültürel gönderme", "cultural allusion", "culture"],
        ["üslup akıcılığı", "stylistic fluidity", "culture"],
        ["çokseslilik", "polyphony / multiple voices", "culture"],
        ["metne sadakat", "fidelity to the text", "culture"],
        ["özgün ses", "personal voice", "culture"],
      ],
      examples: [
        ["Metne gerçek sadakat birebir çeviriyle değil, edimsel niyeti üslup akıcılığıyla aktarmakla sağlanır.", "True fidelity to a text is achieved not by literal translation, but by conveying pragmatic intent with stylistic fluidity."],
        ["Kültürel göndermeler kimi zaman hedef okurda aynı etkiyi uyandıran kültürel eşdeğerlik gerektirir.", "Cultural allusions sometimes require cultural equivalence that evokes the same effect in the target reader."],
        ["Ustalık düzeyinde özgün ses, berraklık ve zarafetin doğal birleşiminde kendini gösterir.", "At mastery level, personal voice reveals itself in the natural union of clarity and grace."],
      ],
      grammarChecks: [
        ["What is «edimsel niyet» in translation theory?", ["Pragmatic communicative intent", "Word count", "Page layout", "Alphabetical order"], 0, "«edimsel niyet» refers to pragmatic intent in context."],
        ["What does «kültürel eşdeğerlik» mean?", ["Cultural equivalence", "Literal spelling", "Grammar drill", "Silent reading"], 0, "«kültürel eşdeğerlik» means recreating equivalent cultural resonance."],
      ],
    },
  ],
};
