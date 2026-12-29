import type { LanguageUpperSupplements } from "./types.ts";

export const frenchUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Presse économique · Lyon",
          title: "Délais serrés, qualité préservée",
          body: "En raison de la hausse des coûts énergétiques, de nombreuses PME ont dû réorganiser leurs chaînes d'approvisionnement. Néanmoins, la plupart d'entre elles sont parvenues à maintenir leurs exigences de qualité, quoique les marges restent réduites.",
          translation:
            "Due to rising energy costs, many SMEs had to reorganise their supply chains. Nevertheless, most of them succeeded in maintaining their quality standards, although margins remain tight.",
          registerNote:
            "« En raison de » (formal cause) and « quoique + subjonctif » anchor structured French press prose.",
        },
      ],
      bespokeQuestions: [
        [
          "Why does « restent » appear after « quoique » in « quoique les marges restent réduites »?",
          [
            "It is an imperative command.",
            "« quoique » requires the subjunctive mood (identical in -er 3rd-person plural).",
            "It marks the simple future.",
            "It expresses an unreal past condition.",
          ],
          1,
          "Concessive « quoique » and « bien que » always trigger the French subjunctive.",
          "syntax",
        ],
        [
          "In the excerpt, what contrast does « Néanmoins » introduce?",
          [
            "SMEs abandoned quality controls after costs rose.",
            "Despite restructuring pressures, most firms kept up their quality standards.",
            "Energy prices fell faster than expected.",
            "Margins expanded rapidly across all sectors.",
          ],
          1,
          "« Néanmoins » introduces a contrasting positive outcome despite cost pressures.",
          "comprehension",
        ],
        [
          "Which nominalisation best condenses « Les coûts ont augmenté » for a French headline?",
          [
            "La hausse des coûts",
            "Les coûts qui augmentent beaucoup",
            "Quand les coûts montent",
            "Avoir des coûts hauts",
          ],
          0,
          "French journalism favours crisp nominalisation: « la hausse des coûts ».",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Collectivité locale · Mobilités",
          title: "Développer les mobilités douces en centre-ville",
          body: "En développant des pistes cyclables continues et en renforçant la fréquence des tramways, la métropole espère réduire les émissions de 20 %. Selon plusieurs urbanistes, ces mesures porteraient toutefois moins de fruits sans une révision du stationnement.",
          translation:
            "By expanding continuous cycle lanes and increasing tram frequency, the metropolitan authority hopes to cut emissions by 20%. According to several urban planners, however, these measures would reportedly bear less fruit without a review of parking.",
          registerNote:
            "The gérondif (« en développant ») expresses means, while the conditionnel journalistique (« porteraient ») attributes an unconfirmed projection.",
        },
      ],
      bespokeQuestions: [
        [
          "What does the conditional « porteraient » signal in « Selon plusieurs urbanistes, ces mesures porteraient moins de fruits »?",
          [
            "A verified historical fact",
            "An attributed projection reported with journalistic distance",
            "A polite request to urban planners",
            "A completed past habit",
          ],
          1,
          "In French media, « selon X + conditionnel » distances the writer from an unverified claim or forecast.",
          "nuance",
        ],
        [
          "What relationship does the gérondif « en développant des pistes cyclables » express?",
          [
            "Concession (despite)",
            "Means / method (by developing)",
            "Cause in the distant past",
            "Unreal hypothesis",
          ],
          1,
          "« en + participe présent » here explains the method by which emissions will be reduced.",
          "syntax",
        ],
        [
          "According to the planners cited, what could limit the impact of new tram frequencies?",
          [
            "Lack of interest in cycling",
            "Leaving current parking rules unchanged",
            "Reducing tram frequency at weekends",
            "Expanding pedestrian zones too far",
          ],
          1,
          "« sans une révision du stationnement » points to unchanged parking policy as the bottleneck.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Courriel professionnel · Direction de projet",
          title: "Validation du calendrier — Phase 2",
          body: "Madame, je vous remercie pour l'envoi rapide de votre proposition. Nous pouvons valider ce calendrier à condition que les livrables intermédiaires soient précisés par écrit. Je vous serais reconnaissant de bien vouloir nous confirmer vos disponibilités pour jeudi.",
          translation:
            "Dear Madam, thank you for promptly sending your proposal. We can approve this timeline provided that intermediate deliverables are specified in writing. I would be grateful if you could kindly confirm your availability for Thursday.",
          registerNote:
            "« Je vous serais reconnaissant de bien vouloir... » is the gold standard of courteous French business prose.",
        },
      ],
      bespokeQuestions: [
        [
          "Which sentence shifts « Dis-moi si tu es libre jeudi » into polished formal French?",
          [
            "Je vous serais reconnaissant de bien vouloir me confirmer vos disponibilités pour jeudi.",
            "Tu peux me dire vite fait pour jeudi ?",
            "Confirme jeudi tout de suite, merci.",
            "Dis-moi jeudi si ça te va ou pas.",
          ],
          0,
          "The conditional « Je vous serais reconnaissant de bien vouloir... » matches formal French workplace etiquette.",
          "register-shift",
        ],
        [
          "Complete: « Nous acceptons l'accord à condition que les délais ___ respectés. »",
          ["sont", "soient", "seront", "étaient"],
          1,
          "« à condition que » always requires the subjunctive: « soient ».",
          "syntax",
        ],
        [
          "What condition must be met before the team approves the schedule?",
          [
            "The budget must be reduced immediately.",
            "Intermediate deliverables must be put in writing.",
            "Phase two must be moved to next year.",
            "The meeting must be cancelled.",
          ],
          1,
          "« à condition que les livrables intermédiaires soient précisés par écrit » states the written condition.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Tribune · Société",
          title: "Télétravail : un équilibre à réinventer",
          body: "Certes, le travail hybride favorise dans une certaine mesure l'autonomie des équipes ; cependant, l'absence d'échanges informels finit par fragiliser la cohésion. Si les entreprises avaient consulté leurs salariés plus tôt, bien des tensions auraient pu être évitées.",
          translation:
            "Admittedly, hybrid work fosters team autonomy to a certain extent; however, the lack of informal exchanges eventually weakens cohesion. If companies had consulted their staff earlier, many tensions could have been avoided.",
          registerNote:
            "Pairs concessive « Certes ... cependant » with a third-conditional (« Si + plus-que-parfait → conditionnel passé »).",
        },
      ],
      bespokeQuestions: [
        [
          "Which third-conditional sentence is grammatically accurate in French?",
          [
            "Si nous avions anticipé ce risque, nous aurions évité ce retard.",
            "Si nous aurions anticipé ce risque, nous avions évité ce retard.",
            "Si nous anticipons ce risque, nous aurions évité ce retard hier.",
            "Si nous avions anticipé ce risque, nous éviterons ce retard.",
          ],
          0,
          "Never put conditional directly after « si »: use « Si + plus-que-parfait, conditionnel passé ».",
          "syntax",
        ],
        [
          "What is the rhetorical effect of « Certes ... cependant » in the editorial?",
          [
            "It dismisses hybrid work as entirely harmful.",
            "It concedes one advantage before introducing a structural drawback.",
            "It argues that informal exchanges are unnecessary.",
            "It announces a new labour law.",
          ],
          1,
          "« Certes ... cependant » concedes partial validity to build a balanced, persuasive argument.",
          "nuance",
        ],
        [
          "According to the author, what might have prevented workplace friction?",
          [
            "Ending remote work completely",
            "Consulting employees earlier in the rollout",
            "Adding more formal reporting layers",
            "Hiring external auditors",
          ],
          1,
          "« Si les entreprises avaient consulté leurs salariés plus tôt... » identifies early consultation.",
          "comprehension",
        ],
      ],
    },
  ],
  C1: [
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Recours gracieux · Administration",
          title: "Contestation d'une décision administrative",
          body: "Par la présente, j'entends former un recours contre la décision du 12 mai. Nonobstant les pièces justificatives transmises dans les délais, l'avis rendu s'avère dépourvu de motivation précise. Je vous prie en conséquence de bien vouloir réexaminer mon dossier.",
          translation:
            "I hereby intend to lodge an appeal against the decision of 12 May. Notwithstanding the supporting documents submitted within the deadline, the opinion issued proves devoid of precise reasoning. I consequently ask you to kindly review my file.",
          registerNote:
            "« Par la présente », « Nonobstant » and « s'avérer dépourvu de » exemplify French registre soutenu.",
        },
      ],
      bespokeQuestions: [
        [
          "Which phrase best shifts « Votre réponse n'explique rien » into C1 registre soutenu?",
          [
            "L'avis rendu s'avère dépourvu de motivation précise.",
            "Votre papier ne dit vraiment rien du tout.",
            "C'est franchement mal expliqué votre truc.",
            "On ne comprend pas pourquoi vous dites ça.",
          ],
          0,
          "« s'avérer dépourvu de motivation précise » renders the complaint with formal administrative precision.",
          "register-shift",
        ],
        [
          "What does « Nonobstant les pièces justificatives transmises » mean?",
          [
            "Because of the supporting documents submitted",
            "Notwithstanding / despite the supporting documents submitted",
            "Instead of submitting supporting documents",
            "Prior to submitting supporting documents",
          ],
          1,
          "« Nonobstant » is an elevated legal/formal preposition meaning notwithstanding.",
          "collocation",
        ],
        [
          "On what grounds is the writer requesting a review?",
          [
            "The deadline was missed due to postal delays.",
            "The decision lacked clear reasoning despite timely supporting evidence.",
            "The fee had already been refunded.",
            "The file was sent to the wrong city.",
          ],
          1,
          "The letter highlights timely documents (« dans les délais ») and missing reasoning (« dépourvu de motivation »).",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Note de synthèse · Presse nationale",
          title: "Des conclusions à manier avec prudence",
          body: "Si les deux études convergent sur l'essor des pratiques numériques, elles divergent quant à leurs effets à long terme. Loin de clore le débat, ces résultats laissent entendre que la régularité prime sur l'intensité — quand bien même les objections soulevées ne seraient pas dénuées de fondement.",
          translation:
            "While the two studies converge on the rise of digital practices, they diverge regarding their long-term effects. Far from closing the debate, these results suggest that regularity outweighs intensity — even though the objections raised may not be devoid of merit.",
          registerNote:
            "« Loin de + infinitif » and « quand bien même + conditionnel » build crisp C1 synthesis and rebuttal.",
        },
      ],
      bespokeQuestions: [
        [
          "Which verb mood normally follows « quand bien même » in elevated French?",
          ["Indicatif présent", "Conditionnel", "Impératif", "Futur simple"],
          1,
          "« quand bien même » (even if / even though) takes the conditional: « ne seraient pas ».",
          "syntax",
        ],
        [
          "What does the synthesis conclude about the two studies?",
          [
            "They agree completely on both trends and long-term impact.",
            "They agree on rising digital use, but differ on its long-term effects.",
            "Both studies prove that intensity matters more than regularity.",
            "Neither study examines digital habits.",
          ],
          1,
          "« Si les deux études convergent sur..., elles divergent quant à... » contrasts agreement vs divergence.",
          "comprehension",
        ],
        [
          "What nuance does « laissent entendre que » convey compared with « prouvent que »?",
          [
            "Unquestionable mathematical proof",
            "Cautious implication / suggestion",
            "Outright refutation",
            "Personal regret",
          ],
          1,
          "« laisser entendre » is an academic hedging verb meaning to suggest or imply.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Bulletin officiel · Juridique",
          title: "Obligations contractuelles en ligne",
          body: "Aux termes de l'article 4, il incombe au prestataire de fournir une notice claire avant toute souscription. Faute de justification conforme, la demande est irrecevable ; toute dérogation demeure subordonnée à un accord écrit préalable.",
          translation:
            "Under the terms of Article 4, it is incumbent upon the provider to supply a clear notice prior to any subscription. For lack of compliant justification, the request is inadmissible; any waiver remains subject to prior written agreement.",
          registerNote:
            "« Aux termes de », « il incombe à » and « faute de » are pillars of French institutional writing.",
        },
      ],
      bespokeQuestions: [
        [
          "What does « il incombe au prestataire de... » mean?",
          [
            "The provider is free to ignore...",
            "It is the provider's responsibility / duty to...",
            "The provider may charge extra for...",
            "The provider has completed...",
          ],
          1,
          "« il incombe à quelqu'un de » expresses a formal legal or institutional duty.",
          "collocation",
        ],
        [
          "What happens if an application lacks compliant justification?",
          [
            "It is approved automatically after ten days.",
            "It is declared inadmissible.",
            "It is forwarded to a public debate.",
            "It receives an automatic waiver.",
          ],
          1,
          "« Faute de justification conforme, la demande est irrecevable » states inadmissibility.",
          "comprehension",
        ],
        [
          "Which phrase translates “subject to prior written agreement” in formal French?",
          [
            "subordonnée à un accord écrit préalable",
            "malgré un accord écrit",
            "à la place d'un accord écrit",
            "en dehors de tout accord écrit",
          ],
          0,
          "« subordonné(e) à » introduces a binding precondition in formal texts.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "dialogue-transcript",
          sourceLabel: "Table ronde · Paris",
          title: "Recadrer un débat complexe",
          body: "« Je vous accorde que le calendrier paraît ambitieux. Autrement dit, il ne s'agit pas de brûler les étapes, mais de sécuriser l'adhésion des acteurs locaux. Au fond, nous partageons le même constat — reste à préciser les garanties budgétaires. »",
          translation:
            "“I grant you that the schedule looks ambitious. In other words, it is not a matter of rushing ahead, but of securing buy-in from local stakeholders. At heart, we share the same diagnosis — what remains is to spell out the budget safeguards.”",
          registerNote:
            "Combines diplomatic concession (« Je vous accorde que »), reformulation (« Autrement dit ») and ellipsis (« reste à préciser »).",
        },
      ],
      bespokeQuestions: [
        [
          "What does the idiom « brûler les étapes » mean in this discussion?",
          [
            "To abandon a project halfway",
            "To rush ahead and skip necessary stages",
            "To document every milestone carefully",
            "To increase local funding",
          ],
          1,
          "« brûler les étapes » means skipping essential steps in haste.",
          "idiom",
        ],
        [
          "How does the speaker handle criticism of the ambitious schedule?",
          [
            "By dismissing the criticism outright",
            "By conceding the point calmly, then reframing the goal around stakeholder buy-in",
            "By ending the meeting early",
            "By denying any budget issues exist",
          ],
          1,
          "« Je vous accorde que... Autrement dit... » concedes first, then reformulates constructively.",
          "comprehension",
        ],
        [
          "Which discourse marker best introduces a clearer reformulation of a delicate point?",
          ["Autrement dit", "Quoi qu'il en soit", "Par hasard", "N'importe comment"],
          0,
          "« Autrement dit » ('in other words') signals precise reformulation.",
          "nuance",
        ],
      ],
    },
  ],
  C2: [
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Chronique · Hebdomadaire",
          title: "L'illusion des demi-mesures",
          body: "Présenter cette enveloppe ponctuelle comme un tournant historique relève de l'euphémisme : face à l'ampleur des besoins, ce n'est qu'une goutte d'eau dans l'océan. L'auteure du rapport n'a pas mâché ses mots et a mis le doigt sur le véritable nœud du problème — non sans une pointe d'ironie.",
          translation:
            "Presenting this one-off allocation as a historic turning point is an understatement: given the scale of needs, it is merely a drop in the ocean. The report's author did not mince her words and put her finger on the real crux of the problem — not without a touch of irony.",
          registerNote:
            "Layers litotes (« non sans une pointe d'ironie ») with idiomatic editorial crispness.",
        },
      ],
      bespokeQuestions: [
        [
          "What does the litotes « non sans une pointe d'ironie » convey?",
          [
            "Completely devoid of irony",
            "With a distinct, unmistakable touch of irony",
            "With unintended confusion",
            "Without addressing the main issue",
          ],
          1,
          "Double-negative litotes « non sans... » emphasises the presence of subtle irony.",
          "nuance",
        ],
        [
          "What does « ne pas mâcher ses mots » mean?",
          [
            "To speak indistinctly",
            "To speak bluntly / not mince one's words",
            "To refuse to answer questions",
            "To soften every criticism",
          ],
          1,
          "« ne pas mâcher ses mots » is an idiomatic expression meaning to speak candidly without sugar-coating.",
          "idiom",
        ],
        [
          "Which rewrite best preserves the C2 editorial tone of « relève de l'euphémisme »?",
          [
            "constitue une atténuation manifeste de la réalité",
            "est un peu bizarre comme phrase",
            "fait rire tout le monde dans la salle",
            "ne sert absolument à rien",
          ],
          0,
          "« constitue une atténuation manifeste » preserves the precision and register of the original.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "Essai critique · Revue littéraire",
          title: "La distance ironique du narrateur",
          body: "Ce n'est qu'à l'aune des débats de l'époque que se révèle toute la portée du récit. Quoiqu'il eût pu conclure par une morale univoque, le romancier privilégie l'équivoque et laisse au lecteur le soin d'en démêler les sous-entendus.",
          translation:
            "It is only by the yardstick of the era's debates that the full significance of the narrative reveals itself. Although he could have concluded with an unambiguous moral, the novelist favours ambiguity and leaves it to the reader to untangle the undertones.",
          registerNote:
            "Features literary « à l'aune de » and literary pluperfect subjunctive (« quoiqu'il eût pu »).",
        },
      ],
      bespokeQuestions: [
        [
          "What tense and mood is « eût pu » in « Quoiqu'il eût pu conclure... »?",
          [
            "Passé composé de l'indicatif",
            "Subjonctif plus-que-parfait (literary register)",
            "Futur antérieur",
            "Conditionnel présent",
          ],
          1,
          "« eût pu » is the literary pluperfect subjunctive of « pouvoir », common in C2 critical prose.",
          "syntax",
        ],
        [
          "What does the collocation « à l'aune de » mean?",
          [
            "Measured by the standard / in light of",
            "In direct opposition to",
            "Without reference to",
            "Long before the arrival of",
          ],
          0,
          "« à l'aune de » literally invokes an old measuring rod — meaning judged against the standard of.",
          "collocation",
        ],
        [
          "How does the critic describe the novelist's ending?",
          [
            "It spells out a single explicit moral lesson.",
            "It deliberately preserves ambiguity for the reader to interpret.",
            "It ignores the historical context completely.",
            "It switches abruptly to an administrative style.",
          ],
          1,
          "« privilégie l'équivoque et laisse au lecteur le soin d'en démêler les sous-entendus » highlights deliberate ambiguity.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Commission d'arbitrage · Synthèse",
          title: "Compromis durable et concessions réciproques",
          body: "Bien que les positions initiales parussent inconciliables, un socle de négociation s'est dégagé au fil des échanges. Toutefois, aucun règlement pérenne ne saurait aboutir sans concessions mutuelles ; la crédibilité de l'arbitrage en dépend.",
          translation:
            "Although initial positions appeared irreconcilable, a basis for negotiation emerged over the course of exchanges. However, no lasting settlement can succeed without mutual concessions; the credibility of arbitration depends on it.",
          registerNote:
            "« ne saurait + infinitif » is a refined C2 formal equivalent of « ne peut pas ».",
        },
      ],
      bespokeQuestions: [
        [
          "What does formal « ne saurait aboutir » express in French?",
          [
            "Would not know how to begin",
            "Could not possibly succeed / cannot succeed (formal)",
            "Will certainly succeed soon",
            "Failed accidentally yesterday",
          ],
          1,
          "In high-register French, « ne saurait + infinitive » (without « pas ») means 'cannot / could not possibly'.",
          "syntax",
        ],
        [
          "What condition does the brief identify as essential for a lasting settlement?",
          [
            "Keeping initial positions unchanged",
            "Reciprocal concessions from both parties",
            "Ending arbitration immediately",
            "Replacing the mediator",
          ],
          1,
          "« sans concessions mutuelles » makes mutual concessions the prerequisite for a durable agreement.",
          "comprehension",
        ],
        [
          "Which collocation means “a lasting settlement” in executive French?",
          [
            "un règlement pérenne",
            "un petit papier vite fait",
            "une discussion sans fin",
            "un bruit de couloir",
          ],
          0,
          "« pérenne » is the signature formal French adjective for enduring/sustainable institutional arrangements.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Guide éditorial · Style et clarté",
          title: "Débusquer l'ambiguïté stratégique",
          body: "L'équivoque d'un communiqué officiel procède rarement d'une maladresse : elle ménage sciemment plusieurs lectures. Réviser un texte pour lui conférer justesse et cadence suppose d'alléger les lourdeurs bureaucratiques tout en préservant chaque nuance de sens.",
          translation:
            "The ambiguity of an official communiqué rarely stems from clumsiness: it deliberately leaves room for several readings. Editing a text to give it accuracy and cadence means trimming bureaucratic heaviness while preserving every shade of meaning.",
          registerNote:
            "« procéder de » ('to stem from') and « ménager » ('to leave room for') show peak lexical precision.",
        },
      ],
      bespokeQuestions: [
        [
          "What does « procéder de » mean in « L'équivoque procède rarement d'une maladresse »?",
          [
            "To move forward rapidly",
            "To stem from / arise from",
            "To contradict directly",
            "To replace entirely",
          ],
          1,
          "In formal French, « procéder de » means to originate or stem from.",
          "collocation",
        ],
        [
          "According to the editorial guide, why are official communiqués often ambiguous?",
          [
            "Writers usually lack time to proofread.",
            "They are crafted intentionally to allow multiple interpretations.",
            "French grammar prevents precise statements.",
            "Short sentences create confusion.",
          ],
          1,
          "« ménage sciemment plusieurs lectures » notes deliberate strategic ambiguity.",
          "comprehension",
        ],
        [
          "Which edit best trims bureaucratic heaviness without losing formal register?",
          [
            "Replace « procéder à la vérification de » with « vérifier »",
            "Replace « vérifier » with « faire un check rapide »",
            "Add three extra subordinate clauses",
            "Remove all logical connectors",
          ],
          0,
          "Replacing bloated « procéder à + noun » with the crisp verb « vérifier » achieves C2 elegance.",
          "register-shift",
        ],
      ],
    },
  ],
};
