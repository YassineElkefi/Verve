import { buildConversationScenarios } from "./types.ts";

export const frenchConversationSeeds = buildConversationScenarios(
  "French",
  "fr-FR",
  "🇫🇷",
  {
    A1: [
      [
        "french-a1-market",
        "At the market",
        "Buy fruit and ask about the price.",
        "Everyday",
        5,
        [
          [
            "Bonjour ! Vous désirez ?",
            "Greet the vendor and ask for a kilo of apples.",
            [
              "Bonjour, je voudrais un kilo de pommes, s'il vous plaît.",
              "Un kilo de pommes, s'il vous plaît.",
              "Je prends un kilo de pommes, s'il vous plaît.",
            ],
          ],
          [
            "Et avec ceci ?",
            "Finish politely or add one more item.",
            [
              "Non, merci. Combien ça coûte ?",
              "Oui, une baguette, s'il vous plaît.",
              "C'est tout, merci.",
            ],
          ],
        ],
      ],
      [
        "french-a1-family",
        "Talking about family",
        "Say how you are and whether you have siblings.",
        "Introductions",
        5,
        [
          [
            "Salut ! Comment ça va ?",
            "Say you are fine and return the question.",
            [
              "Salut ! Ça va bien, merci. Et toi ?",
              "Très bien, merci.",
              "Ça va, merci.",
            ],
          ],
          [
            "Tu as des frères ou des sœurs ?",
            "Say whether you have brothers or sisters.",
            [
              "Oui, j'ai une sœur.",
              "Non, je suis enfant unique.",
              "Oui, j'ai deux frères.",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "french-a2-weekend",
        "Weekend plans",
        "Describe your plans and respond to an invitation.",
        "Everyday",
        6,
        [
          [
            "Qu'est-ce que tu fais ce week-end ?",
            "Describe one plan using aller + infinitive.",
            [
              "Samedi, je vais au cinéma avec des amis.",
              "Je vais rendre visite à mes grands-parents.",
              "Je vais rester à la maison et me reposer.",
            ],
          ],
          [
            "Tu veux venir avec nous ?",
            "Accept with a logistics question or decline politely.",
            [
              "Oui, avec plaisir ! On se retrouve à quelle heure ?",
              "Oui, pourquoi pas ! Où se retrouve-t-on ?",
              "Merci, mais je ne peux pas, j'ai déjà un rendez-vous.",
            ],
          ],
        ],
      ],
      [
        "french-a2-ticket",
        "Buying a train ticket",
        "Ask for a ticket to Lyon and choose the journey type.",
        "Travel",
        6,
        [
          [
            "Bonjour, où souhaitez-vous aller ?",
            "Ask for a ticket to Lyon.",
            [
              "Je voudrais un billet pour Lyon, s'il vous plaît.",
              "Un billet pour Lyon, s'il vous plaît.",
              "Je prends le train pour Lyon.",
            ],
          ],
          [
            "Aller simple ou aller-retour ?",
            "Choose one-way or return.",
            [
              "Aller-retour, s'il vous plaît.",
              "Aller simple, s'il vous plaît.",
              "Un aller-retour pour dimanche, s'il vous plaît.",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "french-b1-trip",
        "Talking about a trip",
        "Recount a visit to Lyon and highlight your favourite part.",
        "Travel",
        8,
        [
          [
            "Raconte-moi ton voyage à Lyon !",
            "Summarise what you did in the past tense.",
            [
              "J'ai passé trois jours à Lyon et j'ai visité le Vieux Lyon.",
              "Je suis allé à Lyon avec des amis et nous avons beaucoup marché.",
              "J'ai découvert les bouchons lyonnais et les quais de la Saône.",
            ],
          ],
          [
            "Qu'est-ce qui t'a le plus plu ?",
            "Name one highlight and give a reason.",
            [
              "Ce qui m'a le plus plu, c'est la promenade le long de la Saône.",
              "J'ai adoré la cuisine lyonnaise et l'ambiance des ruelles.",
              "Les gens étaient chaleureux, c'est ce que j'ai préféré.",
            ],
          ],
        ],
      ],
      [
        "french-b1-doctor",
        "At the doctor's",
        "Describe symptoms and answer a question about medication.",
        "Health",
        8,
        [
          [
            "Bonjour, qu'est-ce qui ne va pas ?",
            "Explain what hurts and since when.",
            [
              "J'ai mal à la gorge depuis deux jours et j'ai un peu de fièvre.",
              "Je ne me sens pas bien, j'ai des maux de tête.",
              "J'ai attrapé un rhume et je tousse beaucoup.",
            ],
          ],
          [
            "Avez-vous déjà pris des médicaments ?",
            "Say what you took, or that you took nothing.",
            [
              "Oui, j'ai pris un comprimé hier.",
              "Non, pas encore.",
              "J'ai seulement bu du thé, sans médicament.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "french-b2-workplace",
        "Solving a problem at work",
        "Respond to a delayed delivery and prevent future issues.",
        "Work",
        11,
        [
          [
            "Le client vient de reporter la livraison. Quelle est votre proposition ?",
            "Suggest a concrete, professional response.",
            [
              "Je proposerais d'abord de prévenir l'équipe et de réorganiser le planning.",
              "Il me semble préférable d'appeler le client pour convenir d'une nouvelle date réaliste.",
              "Je suggère de réévaluer les priorités et d'informer toutes les personnes concernées.",
            ],
          ],
          [
            "Comment éviter que cela ne se reproduise ?",
            "Suggest a process improvement.",
            [
              "Nous pourrions confirmer chaque étape par écrit et faire un point hebdomadaire.",
              "Une marge de sécurité dans le calendrier et un responsable clair limiteraient le risque.",
              "Je recommande un suivi partagé des jalons et une check-list avant chaque livraison.",
            ],
          ],
        ],
      ],
      [
        "french-b2-opinion",
        "Discussing remote work",
        "Give a balanced opinion and recommend a company policy.",
        "Society",
        11,
        [
          [
            "Quel est votre avis sur le télétravail ?",
            "Give an opinion with a reason.",
            [
              "À mon avis, le télétravail est efficace à condition que la communication reste fluide.",
              "Je pense qu'un modèle hybride concilie souplesse et cohésion d'équipe.",
              "C'est un avantage pour l'équilibre de vie, mais le collectif peut s'en fragiliser.",
            ],
          ],
          [
            "Quelle politique recommanderiez-vous à une entreprise ?",
            "Propose a workable compromise.",
            [
              "Des règles claires avec une souplesse adaptée aux missions me paraissent le meilleur compromis.",
              "Un minimum de jours au bureau associé au télétravail me semble équilibré.",
              "Mieux vaut évaluer les résultats que compter les heures de présence.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "french-c1-negotiation",
        "Negotiating a deadline",
        "Explain a delay to management and propose ways to restore trust.",
        "Work",
        13,
        [
          [
            "Nous ne pourrons pas respecter le délai convenu. Comment le présenteriez-vous à la direction ?",
            "Give a transparent diagnosis and a revised plan.",
            [
              "Je présenterais un état des lieux transparent des blocages, accompagné d'un nouveau calendrier réaliste.",
              "J'exposerais les causes, l'impact estimé et les solutions de repli envisageables.",
              "Une alerte précoce associée à une proposition d'ajustement du périmètre serait plus crédible.",
            ],
          ],
          [
            "Quelles mesures permettraient de restaurer la confiance du client ?",
            "Offer a concrete follow-up commitment.",
            [
              "Proposer des livraisons partielles et un compte rendu hebdomadaire vérifiable.",
              "Désigner un interlocuteur unique et fixer des points de contrôle réguliers.",
              "Établir un plan d'action avec responsables, échéances et indicateurs de suivi.",
            ],
          ],
        ],
      ],
      [
        "french-c1-culture",
        "Debating a cultural trend",
        "Discuss decreasing long-form reading and how to encourage it.",
        "Culture",
        13,
        [
          [
            "On lit de moins en moins de textes longs. Est-ce un problème culturel ?",
            "Give a nuanced position.",
            [
              "C'est avant tout une évolution de nos habitudes d'attention, plutôt qu'un déclin intellectuel.",
              "Cela affaiblit sans doute la nuance dans le débat public, tout en démocratisant l'accès à l'information.",
              "Les formats courts facilitent l'entrée dans un sujet mais ne remplacent pas une lecture approfondie.",
            ],
          ],
          [
            "Comment relancer le goût de la lecture longue ?",
            "Suggest a thoughtful initiative.",
            [
              "En associant les livres à des temps d'échange autour de questions contemporaines.",
              "En développant des clubs de lecture en bibliothèque et dans les établissements scolaires.",
              "En présentant la lecture comme un plaisir partagé plutôt que comme une contrainte.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "french-c2-policy",
        "Debating urban policy",
        "Weigh environmental goals against social and commercial impact.",
        "Society",
        15,
        [
          [
            "La ville envisage de fermer le centre-ville aux voitures particulières. Qu'en pensez-vous ?",
            "Take a nuanced stance and name a condition or trade-off.",
            [
              "Une mesure d'une telle portée suppose des données robustes et une transition progressive pour les habitants.",
              "Je souscris à l'objectif, mais sans une offre de transport public équivalente le coût social serait considérable.",
              "La fermeture ne sera légitime que si des alternatives accessibles accompagnent les personnes dépendantes de la voiture.",
            ],
          ],
          [
            "Comment concilier impératifs écologiques et intérêts économiques ?",
            "Propose a balanced, implementable compromise.",
            [
              "Par un dispositif échelonné, des dérogations motivées et une évaluation indépendante des effets.",
              "En associant en amont les commerçants et les riverains à la concertation, avec des incitations au transport durable.",
              "En fixant des indicateurs publics d'impact et en révisant la décision après une période d'essai.",
            ],
          ],
        ],
      ],
      [
        "french-c2-ethics",
        "A formal panel discussion",
        "Argue about accountability and ethical limits of algorithmic decisions.",
        "Ethics",
        15,
        [
          [
            "Faut-il confier à des systèmes algorithmiques des décisions qui engagent l'avenir des personnes ?",
            "State a principled position with conditions.",
            [
              "Uniquement si ces systèmes sont auditables, explicables et soumis à un contrôle humain effectif.",
              "Déléguer des arbitrages sensibles sans responsabilité juridique claire est inacceptable.",
              "L'efficacité ne saurait primer sur le droit de chacun à comprendre et à contester une décision.",
            ],
          ],
          [
            "Où placeriez-vous la limite éthique ?",
            "Define a clear ethical boundary.",
            [
              "Au point où la personne concernée ne peut plus comprendre ni contester le résultat.",
              "Dans la protection des publics vulnérables contre des biais systémiques documentés.",
              "Là où la dignité et la redevabilité passeraient au second plan derrière l'automatisation.",
            ],
          ],
        ],
      ],
    ],
  },
);
