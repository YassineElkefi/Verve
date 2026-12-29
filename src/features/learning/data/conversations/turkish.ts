import { buildConversationScenarios } from "./types.ts";

export const turkishConversationSeeds = buildConversationScenarios(
  "Turkish",
  "tr-TR",
  "🇹🇷",
  {
    A1: [
      [
        "turkish-a1-meeting",
        "Meeting someone",
        "Greet someone warmly, say your name, and say where you are from.",
        "Introductions",
        5,
        [
          [
            "Merhaba! Adınız ne?",
            "Say your name using a simple Turkish sentence.",
            ["Benim adım {name}.", "Adım {name}.", "Ben {name}."],
          ],
          [
            "Nerelisiniz?",
            "Say that you are from Canada or Turkey.",
            ["Kanadalıyım.", "Türkiyeliyim.", "Kanada'dan geliyorum."],
          ],
        ],
      ],
      [
        "turkish-a1-cafe",
        "At the café",
        "Order Turkish tea or coffee politely and ask for the bill.",
        "Everyday",
        5,
        [
          [
            "Hoş geldiniz! Ne içmek istersiniz?",
            "Order a tea or Turkish coffee politely.",
            [
              "Bir çay lütfen.",
              "Bir Türk kahvesi alabilir miyim?",
              "Bir kahve lütfen.",
            ],
          ],
          [
            "Başka bir şey ister misiniz?",
            "Politely decline and ask for the bill.",
            [
              "Hayır, teşekkürler. Hesap lütfen.",
              "Hayır teşekkürler, hesabı alabilir miyim?",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "turkish-a2-weekend",
        "Weekend plans",
        "Talk about your weekend plans and respond to an invitation.",
        "Social",
        6,
        [
          [
            "Hafta sonu ne yapacaksın?",
            "Say you will visit a friend or go to the seaside.",
            [
              "Cumartesi günü arkadaşımı ziyaret edeceğim.",
              "Sahile gideceğim ve biraz dinleneceğim.",
              "Evde kalıp kitap okuyacağım.",
            ],
          ],
          [
            "Pazar günü kafede buluşalım mı?",
            "Accept the invitation and suggest a time.",
            [
              "Harika fikir! Saat beşte buluşalım.",
              "Evet, çok isterim! Saat dört uygun mu?",
            ],
          ],
        ],
      ],
      [
        "turkish-a2-station",
        "At the train station",
        "Buy a ticket and ask about the departure time.",
        "Travel",
        6,
        [
          [
            "Günaydın! Nasıl yardımcı olabilirim?",
            "Ask for a train ticket to Ankara or İzmir.",
            [
              "Günaydın, Ankara'ya bir bilet alabilir miyim?",
              "İzmir'e gidiş dönüş bilet lütfen.",
            ],
          ],
          [
            "Buyurun, biletiniz hazır.",
            "Thank the clerk and ask what time the train departs.",
            [
              "Teşekkür ederim, tren saat kaçta kalkıyor?",
              "Çok teşekkürler, hangi perondan kalkıyor?",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "turkish-b1-work",
        "Remote work debate",
        "Share your opinion on remote work using bence and çünkü.",
        "Opinions",
        7,
        [
          [
            "Sence uzaktan çalışmak mı yoksa ofiste çalışmak mı daha iyi?",
            "Give a balanced opinion with bence or bana göre.",
            [
              "Bence uzaktan çalışmak zaman kazandırıyor ama iyi planlama gerektiriyor.",
              "Bana göre hibrit sistem en iyisi çünkü hem esneklik hem ekip iletişimi sağlıyor.",
            ],
          ],
          [
            "Evden çalışmanın en büyük zorluğu ne?",
            "Mention a challenge such as work-life boundaries or communication.",
            [
              "En büyük zorluk iş ile dinlenme saatlerini net biçimde ayırmak.",
              "Bazen ekiple hızlı iletişim kurmak ofisteki kadar kolay olmuyor.",
            ],
          ],
        ],
      ],
      [
        "turkish-b1-trip",
        "A memorable trip",
        "Describe a city you visited and recommend the best season.",
        "Travel",
        7,
        [
          [
            "Son zamanlarda gittiğin en güzel şehir hangisiydi?",
            "Name a city and mention what impressed you.",
            [
              "Geçen yıl İzmir'e gittim, sahili ve sıcak atmosferi beni çok etkiledi.",
              "Kapadokya'yı ziyaret ettim ve manzaraları gerçekten büyüleyiciydi.",
            ],
          ],
          [
            "Oraya hangi mevsimde gitmemi önerirsin?",
            "Give a recommendation with a reason.",
            [
              "İlkbaharda gitmeni öneririm çünkü hava çok ılık ve şehir daha sakin oluyor.",
              "Sonbahar en uygun zaman, ne çok sıcak ne de çok kalabalık.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "turkish-b2-deadline",
        "Negotiating a schedule",
        "Push back tactfully on a tight deadline and propose phased milestones.",
        "Work",
        8,
        [
          [
            "İkinci aşamanın tamamını perşembe gününe kadar teslim edebilir misiniz?",
            "Explain calmly why quality requires a phased delivery.",
            [
              "Tarihin önemini anlıyorum, ancak kaliteyi korumak için perşembe günü ilk taslağı paylaşmayı öneriyorum.",
              "Perşembe günü temel çıktıları teslim edip son kontrolü pazartesi tamamlayabiliriz.",
            ],
          ],
          [
            "Nihai lansmanın gecikmeyeceğini nasıl garanti edebiliriz?",
            "Offer a concrete safeguard such as brief daily updates.",
            [
              "Her sabah kısa bir ilerleme özeti paylaşarak öncelikleri net tutacağız.",
              "Kapsamı bugün sabitlersek nihai tarihe eksiksiz yetişeceğiz.",
            ],
          ],
        ],
      ],
      [
        "turkish-b2-city",
        "Sustainable cities",
        "Evaluate public transport investments and urban planning trade-offs.",
        "Society",
        8,
        [
          [
            "Büyük şehirlerde trafiği azaltmak için toplu taşımayı genişletmek tek başına yeterli mi?",
            "Take a nuanced stance weighing transit frequency and parking policy.",
            [
              "Ağı genişletmek önemli, ancak seferler düzenli ve güvenilir olmadıkça yeterli olmaz.",
              "Toplu taşıma yatırımlarının yanı sıra merkezdeki otopark politikasının da gözden geçirilmesi gerekiyor.",
            ],
          ],
          [
            "İnsanları özel araç yerine toplu taşımaya nasıl teşvik edebiliriz?",
            "Suggest a practical incentive.",
            [
              "Uygun fiyatlı abonman kartları ve hızlı aktarma hatları büyük fark yaratır.",
              "Dakik seferler ve temiz, erişilebilir istasyonlar toplu taşımayı en cazip seçenek haline getirir.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "turkish-c1-ai",
        "Ethics of automation",
        "Debate accountability and transparency in automated public decisions.",
        "Ethics",
        9,
        [
          [
            "Kamu hizmetlerinde otomatik karar sistemlerine ne ölçüde güvenilebilir?",
            "Take a nuanced stance and name a clear institutional safeguard.",
            [
              "Verimlilik için yararlı olabilirler, ancak nihai kararın insan denetimine ve itiraz hakkına açık kalması şarttır.",
              "Bağımsız denetim ve şeffaf ölçütler sağlandığı sürece destekleyici araç olarak kullanılabilirler.",
            ],
          ],
          [
            "Yenilikçilik ile mahremiyet koruması arasında nasıl denge kurulabilir?",
            "Explain how clear safeguards sustain public trust.",
            [
              "Açık veri koruma kuralları toplumsal güveni güçlendirir ve sürdürülebilir yeniliğin önünü açar.",
              "Amaç dışı kullanımı engelleyen yasal güvencelerle sorumlu araştırma bir arada yürütülebilir.",
            ],
          ],
        ],
      ],
      [
        "turkish-c1-heritage",
        "Living cultural heritage",
        "Discuss how architectural heritage coexists with modern urban life.",
        "Culture",
        9,
        [
          [
            "Kentsel modernleşme tarihi mirası tehdit ediyor mu?",
            "Weigh preservation against living cultural continuity.",
            [
              "Yerel kimliğe saygı gösteren ve geleneksel zanaatları yaşatan bir yenileme mirası tehdit etmez.",
              "Yaşayan miras, donmuş bir müze olmak yerine bugünün kent yaşamıyla diyalog kuran mirastır.",
            ],
          ],
          [
            "Kültür kurumları bu dengede nasıl bir rol üstlenmeli?",
            "Explain how institutions can bridge memory and creativity.",
            [
              "Hem arşivleme yapmalı hem de çağdaş sanatçıların gelenekle etkileşim kuracağı açık alanlar sunmalıdır.",
              "Bilinçli restorasyonu desteklerken genç kuşakların mirası yeniden yorumlamasını teşvik etmelidir.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "turkish-c2-mediation",
        "Mediating deadlocks",
        "Reframe rigid positions into shared principles with diplomatic precision.",
        "Diplomacy",
        10,
        [
          [
            "Tarafların her biri kendi şartlarından taviz veremeyeceğini söylüyor. Bu tıkanıklık nasıl aşılır?",
            "Take a nuanced stance and propose a principled mediation approach.",
            [
              "Katı tutumlar yerine tarafların paylaştığı temel çıkarları görünür kılarak müzakere zemini açabiliriz.",
              "Önce herkesin benimsediği ortak ilkeleri belirleyip ihtilaflı başlıkları aşamalı biçimde ele almalıyız.",
            ],
          ],
          [
            "Uzlaşmanın zayıflık olarak algılanması endişesini nasıl giderirsiniz?",
            "Address face-saving and mutual commitment gracefully.",
            [
              "Karşılıklı adımları tek taraflı taviz değil, ortak istikrar adına sorumluluk paylaşımı olarak çerçeveleriz.",
              "Tüm tarafların itibarını gözeten dengeli bir ortak metin, anlaşmanın kalıcılığını güvence altına alır.",
            ],
          ],
        ],
      ],
      [
        "turkish-c2-translation",
        "Translating cultural nuance",
        "Discuss fidelity, tone, and cultural equivalence in high-level translation.",
        "Language",
        10,
        [
          [
            "Sadık bir çeviri sözcüklerin birebir karşılığı mıdır, yoksa kültürel etkinin aktarımı mıdır?",
            "Synthesise both views with stylistic precision.",
            [
              "Gerçek sadakat mekanik birebirlik değil, özgün metnin edimsel niyetini ve ritmini doğal biçimde yaşatmaktır.",
              "Usta çevirmen, metnin yapısına saygı duyarken hedef okura kendi dilinde yazılmış hissi veren bir akıcılık kurar.",
            ],
          ],
          [
            "Doğrudan karşılığı olmayan metaforlarla nasıl başa çıkarsınız?",
            "Describe a thoughtful translation strategy.",
            [
              "Amaç retorik etkiyi korumaksa hedef kültürde eşdeğer yankı uyandıran bir imge tercih ederim.",
              "Metnin türüne ve okur kitlesine göre kültürel eşdeğerlik ile zarif bir bağlamsal açıklama arasında seçim yaparım.",
            ],
          ],
        ],
      ],
    ],
  },
);
