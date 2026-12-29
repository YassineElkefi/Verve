import { buildConversationScenarios } from "./types.ts";

export const japaneseConversationSeeds = buildConversationScenarios(
  "Japanese",
  "ja-JP",
  "🇯🇵",
  {
    A1: [
      [
        "japanese-a1-meeting",
        "Meeting someone",
        "Greet someone politely, say your name, and say where you are from.",
        "Introductions",
        5,
        [
          [
            "はじめまして！お名前は何ですか。",
            "Introduce yourself politely using です.",
            ["{name}です。", "私は{name}です。", "はじめまして、{name}です。"],
          ],
          [
            "どこから来ましたか。",
            "Say that you came from Canada or Japan.",
            ["カナダから来ました。", "日本から来ました。"],
          ],
        ],
      ],
      [
        "japanese-a1-cafe",
        "At the café",
        "Order a drink politely and ask for the bill.",
        "Everyday",
        5,
        [
          [
            "いらっしゃいませ！ご注文はお決まりですか。",
            "Order a coffee or green tea politely with をください.",
            [
              "コーヒーをください。",
              "お茶をお願いします。",
              "コーヒーをお願いします。",
            ],
          ],
          [
            "ほかにいかがですか。",
            "Politely decline and ask for the bill.",
            [
              "いいえ、大丈夫です。お会計をお願いします。",
              "大丈夫です。お会計をお願いします。",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "japanese-a2-weekend",
        "Weekend plans",
        "Talk about your weekend plans and respond to an invitation.",
        "Social",
        6,
        [
          [
            "週末は何をする予定ですか。",
            "Say you plan to meet a friend or visit a museum.",
            [
              "土曜日に友達と会う予定です。",
              "美術館に行く予定です。",
              "家でゆっくり本を読みます。",
            ],
          ],
          [
            "日曜日に一緒にランチを食べませんか。",
            "Accept the invitation warmly.",
            [
              "いいですね！ぜひ行きましょう。",
              "はい、喜んで！何時にしましょうか。",
            ],
          ],
        ],
      ],
      [
        "japanese-a2-station",
        "At the train station",
        "Buy a Shinkansen ticket and check the platform.",
        "Travel",
        6,
        [
          [
            "こんにちは。どちらまで行かれますか。",
            "Ask for a ticket to Kyoto politely.",
            [
              "京都まで一枚お願いします。",
              "京都行きの切符をください。",
            ],
          ],
          [
            "はい、こちらが切符です。",
            "Thank the staff and ask which platform the train departs from.",
            [
              "ありがとうございます。何番線から出ますか。",
              "ありがとうございます。乗り場はどこですか。",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "japanese-b1-work",
        "Remote work opinions",
        "Share your view on remote work using と思います and ので.",
        "Opinions",
        7,
        [
          [
            "在宅勤務と出社、どちらがいいと思いますか。",
            "Give a balanced opinion with と思います.",
            [
              "通勤時間が減るので、在宅勤務は便利だと思います。",
              "両方組み合わせるハイブリッドが一番いいと思います。",
            ],
          ],
          [
            "在宅勤務で大変なことは何ですか。",
            "Mention a challenge such as switching off or communication.",
            [
              "仕事と休みの切り替えが難しいと思います。",
              "チームとのちょっとした相談がしにくいので工夫が必要です。",
            ],
          ],
        ],
      ],
      [
        "japanese-b1-trip",
        "A memorable trip",
        "Describe a city you visited and recommend a season to visit.",
        "Travel",
        7,
        [
          [
            "最近行った場所で、一番印象に残っているのはどこですか。",
            "Name a place and explain why it stood out.",
            [
              "京都です。古いお寺と静かな庭園がとてもきれいでした。",
              "金沢です。街並みが落ち着いていて食べ物もおいしかったです。",
            ],
          ],
          [
            "どの季節に行くのがおすすめですか。",
            "Give a recommendation with a reason.",
            [
              "秋がおすすめです。紅葉がとても美しいからです。",
              "春がいいと思います。桜の季節は本当に素敵ですよ。",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "japanese-b2-deadline",
        "Negotiating a schedule",
        "Push back diplomatically on a tight deadline using formal keigo.",
        "Work",
        8,
        [
          [
            "第二段階の資料を木曜日までに全て仕上げていただけますか。",
            "Decline the full scope politely and propose a phased delivery.",
            [
              "恐れ入りますが、品質を保つため木曜日は骨子のみ共有させていただきたいです。",
              "木曜日に主要部分を提出し、最終版は月曜日に仕上げる形ではいかがでしょうか。",
            ],
          ],
          [
            "最終リリースに遅れが出ないよう、どう進めますか。",
            "Propose a clear safeguard such as daily check-ins.",
            [
              "毎朝短い進捗共有を行い、優先順位を明確にして進めます。",
              "現時点で範囲を確定していただければ、最終期日には確実に間に合わせます。",
            ],
          ],
        ],
      ],
      [
        "japanese-b2-city",
        "Sustainable cities",
        "Discuss public transit and urban environmental policy.",
        "Society",
        8,
        [
          [
            "渋滞を減らすには公共交通の拡充だけで十分でしょうか。",
            "Weigh transit expansion against broader urban incentives.",
            [
              "拡充は重要ですが、本数の安定と乗り換えのしやすさも不可欠です。",
              "公共交通の整備に加えて、都心部の駐車政策の見直しも必要だと思います。",
            ],
          ],
          [
            "市民の利用を促すにはどんな工夫が有効ですか。",
            "Suggest a practical policy measure.",
            [
              "割引定期の導入や、駅周辺の駐輪場整備が効果的だと思います。",
              "正確な運行情報と分かりやすい運賃体系が利用拡大につながります。",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "japanese-c1-ai",
        "Ethics of automation",
        "Debate accountability and transparency in automated systems.",
        "Ethics",
        9,
        [
          [
            "行政サービスへの自動判断システム導入についてどう考えますか。",
            "Take a nuanced stance and name a clear safeguard.",
            [
              "効率化には有効ですが、最終判断に人間の審査と説明責任を残すべきです。",
              "第三者監査と異議申し立ての仕組みを条件に、段階的に導入すべきだと考えます。",
            ],
          ],
          [
            "技術革新とプライバシー保護はどう両立できますか。",
            "Explain how clear rules and trust reinforce innovation.",
            [
              "透明な基準を設けることで社会的信頼が高まり、結果的に革新も持続します。",
              "目的外利用を厳格に制限しつつ、匿名化データの活用ルールを整備すべきです。",
            ],
          ],
        ],
      ],
      [
        "japanese-c1-heritage",
        "Living cultural heritage",
        "Discuss balancing preservation with modern urban renewal.",
        "Culture",
        9,
        [
          [
            "歴史的街並みの保存と近代化は両立できると思いますか。",
            "Weigh preservation against living cultural evolution.",
            [
              "外観の調和を守りつつ内部を現代の暮らしに合わせることで十分両立できます。",
              "伝統を固定化せず、地域の担い手が活用し続けることが生きた保存につながります。",
            ],
          ],
          [
            "文化施設はどのような役割を果たすべきでしょうか。",
            "Explain how institutions can bridge memory and creativity.",
            [
              "記録の保存だけでなく、現代の表現者と対話する開かれた場を提供すべきです。",
              "若い世代が伝統工芸に触れ、新しい価値を見いだせる機会を増やすべきです。",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "japanese-c2-mediation",
        "Mediating deadlocks",
        "Reframe rigid positions into shared principles with diplomatic grace.",
        "Diplomacy",
        10,
        [
          [
            "双方とも譲歩できないと主張しています。どう打開すべきでしょうか。",
            "Take a nuanced stance and propose a principled mediation path.",
            [
              "表面的な要求の対立から離れ、双方が共有する本質的な利害を言語化すべきです。",
              "まず合意可能な原則を確認し、論点を段階的に切り分けて協議するのが現実的です。",
            ],
          ],
          [
            "妥協が弱腰と見なされる懸念にはどう配慮しますか。",
            "Address face-saving and mutual commitment gracefully.",
            [
              "一方的な譲歩ではなく、将来の安定に向けた相互の責任ある決断として位置づけます。",
              "双方の面目を保つ表現で共同声明をまとめれば、合意の持続性も高まります。",
            ],
          ],
        ],
      ],
      [
        "japanese-c2-translation",
        "Translating nuance",
        "Discuss fidelity, tone, and cultural equivalence in translation.",
        "Language",
        10,
        [
          [
            "忠実な翻訳とは、逐語訳でしょうか、それとも文化的響きの再現でしょうか。",
            "Synthesise both views with stylistic precision.",
            [
              "真の忠実さとは字面をなぞることではなく、原文の意図と余韻を自然に届けることです。",
              "文体のリズムと語用論的な含意をすくい上げてこそ、生きた翻訳になります。",
            ],
          ],
          [
            "直接対応する表現がない比喩はどう扱いますか。",
            "Describe a thoughtful translation strategy.",
            [
              "修辞的効果が核であれば、目標言語で同等の響きを持つ比喩へ置き換えます。",
              "文脈と読者層を踏まえ、文化的等価表現か簡潔な補足のいずれかを選びます。",
            ],
          ],
        ],
      ],
    ],
  },
);
