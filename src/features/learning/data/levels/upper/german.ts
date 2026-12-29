import type { LanguageUpperSupplements } from "./types.ts";

export const germanUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Wirtschaftsbericht · Frankfurt",
          title: "Knappe Fristen, stabile Qualität",
          body: "Infolge der gestiegenen Energiekosten mussten zahlreiche Mittelstandsbetriebe ihre Lieferketten kurzfristig umstellen. Dennoch gelang es den meisten Unternehmen, bestehende Qualitätsstandards einzuhalten und neue regionale Partner zu gewinnen.",
          translation:
            "As a result of rising energy costs, numerous mid-sized companies had to restructure their supply chains at short notice. Nevertheless, most firms succeeded in maintaining existing quality standards and winning new regional partners.",
          registerNote:
            "Journalistic Nominalstil: «Infolge + Genitiv» condenses a causal clause into a compact prepositional phrase.",
        },
      ],
      bespokeQuestions: [
        [
          "In the excerpt, what does «Dennoch gelang es den meisten Unternehmen...» signal?",
          [
            "An expected consequence of rising costs",
            "A successful outcome despite the pressure described earlier",
            "A refusal to adjust supply chains",
            "A temporary pause in production",
          ],
          1,
          "«Dennoch» introduces a concession/contrast showing success despite earlier difficulties.",
          "comprehension",
        ],
        [
          "Transform «Weil die Kosten gestiegen sind» into formal German Nominalstil:",
          [
            "Infolge der gestiegenen Kosten",
            "Trotz den gestiegenen Kosten",
            "Während der gestiegenen Kosten",
            "Anstelle der gestiegenen Kosten",
          ],
          0,
          "«Infolge + Genitiv» converts a causal «weil» clause into formal nominal style.",
          "syntax",
        ],
        [
          "Which verb collocates naturally with «Qualitätsstandards» in formal German?",
          ["einhalten", "aufmachen", "spazieren", "mitbringen"],
          0,
          "«Standards einhalten» means to uphold or comply with standards.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Verkehrswende · Kommunalbericht",
          title: "Ausbau des Nahverkehrs in Ballungsräumen",
          body: "Um die Emissionen im Berufsverkehr spürbar zu senken, werden die Taktzeiten der S-Bahn ab Herbst verdichtet. Kritikern zufolge reicht der bloße Ausbau der Infrastruktur jedoch nicht aus, sofern Parkgebühren im Zentrum unverändert niedrig bleiben.",
          translation:
            "To noticeably cut commuter emissions, S-Bahn intervals will be made more frequent starting in autumn. According to critics, however, merely expanding infrastructure is not enough provided city-centre parking fees remain unchanged and low.",
          registerNote:
            "«Kritikern zufolge» (postposed dative preposition) is standard German news attribution.",
        },
      ],
      bespokeQuestions: [
        [
          "What condition do critics attach to the effectiveness of expanding transit?",
          [
            "S-Bahn fares must be doubled immediately.",
            "City-centre parking fees also need to be reconsidered.",
            "All regional lines must close during autumn.",
            "Commuters should switch exclusively to regional flights.",
          ],
          1,
          "«sofern Parkgebühren ... unverändert niedrig bleiben» identifies low parking fees as the limiting factor.",
          "comprehension",
        ],
        [
          "Which sentence shifts «Man verdichtet die Taktzeiten» into formal Vorgangspassiv?",
          [
            "Die Taktzeiten werden verdichtet.",
            "Die Taktzeiten haben verdichtet.",
            "Die Taktzeiten sind verdichten.",
            "Die Taktzeiten wurden verdichtend.",
          ],
          0,
          "Present Vorgangspassiv uses «werden + Partizip II»: «werden verdichtet».",
          "syntax",
        ],
        [
          "What is the pragmatic effect of «Kritikern zufolge» in a policy brief?",
          [
            "It endorses the critics unconditionally.",
            "It attributes the claim neutrally to critics without taking a side.",
            "It dismisses the critics as uninformed.",
            "It expresses a personal anecdote.",
          ],
          1,
          "«X zufolge» is an objective attribution marker common in German journalism and policy.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Geschäftskorrespondenz · Projektleitung",
          title: "Rückmeldung zum Vertragsentwurf",
          body: "Sehr geehrte Frau Becker, vielen Dank für die rasche Übersendung des Entwurfs. Wir stimmen dem Zeitplan grundsätzlich zu, sofern die Meilensteine für Phase zwei schriftlich festgehalten werden. Könnten wir die Details am Donnerstag kurz klären?",
          translation:
            "Dear Ms Becker, thank you very much for promptly sending the draft. We agree to the timeline in principle, provided the milestones for phase two are put in writing. Could we briefly clarify the details on Thursday?",
          registerNote:
            "«grundsätzlich zustimmen, sofern...» pairs cooperative tone with a firm contractual safeguard.",
        },
      ],
      bespokeQuestions: [
        [
          "Which revision best elevates «Schicken Sie mir die Daten bis Freitag!» to formal Geschäftsdeutsch?",
          [
            "Wären Sie so freundlich, uns die Unterlagen bis Freitag zukommen zu lassen?",
            "Gib mal die Daten bis Freitag rüber.",
            "Du musst die Daten bis Freitag schicken!",
            "Ich will die Daten am Freitag haben.",
          ],
          0,
          "Konjunktiv II («Wären Sie so freundlich...») plus «zukommen lassen» matches formal German business etiquette.",
          "register-shift",
        ],
        [
          "In the email, what does «grundsätzlich zustimmen, sofern...» indicate?",
          [
            "Unconditional acceptance of the draft",
            "Conditional agreement pending written phase-two milestones",
            "Total rejection of the project timeline",
            "A request to cancel phase two",
          ],
          1,
          "«grundsätzlich ... sofern» signals agreement in principle subject to a specific condition.",
          "comprehension",
        ],
        [
          "Which collocation means “to record milestones in writing”?",
          [
            "Meilensteine schriftlich festhalten",
            "Meilensteine laut wegwerfen",
            "Meilensteine schnell vergessen",
            "Meilensteine kurz anrufen",
          ],
          0,
          "«schriftlich festhalten» is the idiomatic business collocation for documenting something in writing.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Debatte · Arbeitswelt",
          title: "Vier-Tage-Woche: Chance mit Grenzen",
          body: "Zwar dürfte eine kürzere Arbeitswoche die Zufriedenheit vieler Beschäftigter steigern; allerdings lässt sich das Modell kaum ohne Anpassungen auf Krankenhäuser oder den Nahverkehr übertragen. Hätte man frühere Pilotprojekte genauer ausgewertet, wären einige Engpässe absehbar gewesen.",
          translation:
            "Admittedly a shorter working week would likely boost satisfaction for many employees; however, the model can hardly be transferred without adjustments to hospitals or public transport. Had earlier pilots been evaluated more closely, several bottlenecks would have been foreseeable.",
          registerNote:
            "Epistemic «dürfte» softens a prediction, while verb-first «Hätte man...» replaces «Wenn man ... hätte».",
        },
      ],
      bespokeQuestions: [
        [
          "What nuance does «dürfte ... steigern» add compared with «wird ... steigern»?",
          [
            "Absolute certainty",
            "A cautious, probable assessment (hedging)",
            "A legal prohibition",
            "A completed past event",
          ],
          1,
          "Epistemic Konjunktiv II «dürfte» signals a likely but hedged conclusion.",
          "nuance",
        ],
        [
          "Which sentence correctly uses verb-first counterfactual syntax without «wenn»?",
          [
            "Hätten wir früher reagiert, wären die Kosten geringer ausgefallen.",
            "Wir hätten früher reagiert, die Kosten wären geringer.",
            "Wenn hätten wir früher reagiert, wären die Kosten geringer.",
            "Haben wir früher reagiert, wären die Kosten geringer.",
          ],
          0,
          "Omitting «wenn» moves the Konjunktiv II auxiliary («Hätten») into position 1.",
          "syntax",
        ],
        [
          "What is the author's overall stance on the four-day week?",
          [
            "It works identically in every sector.",
            "It offers clear benefits, yet requires sector-specific adaptations.",
            "It reduces employee satisfaction everywhere.",
            "Pilot projects proved it completely unworkable.",
          ],
          1,
          "The two-part «Zwar ... allerdings» structure balances employee benefits against operational limits.",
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
          sourceLabel: "Verwaltungssprache · Widerspruch",
          title: "Einwand gegen den Gebührenbescheid",
          body: "Hiermit lege ich gegen den Bescheid vom 12. Mai form- und fristgerecht Widerspruch ein. Ungeachtet der vorgebrachten Einwände blieben die im Anhang dokumentierten Nachweise unberücksichtigt. Ich bitte daher um erneute Prüfung der Berechnungsgrundlage.",
          translation:
            "I hereby lodge a formal and timely objection to the fee notice of 12 May. Notwithstanding the objections raised, the supporting records documented in the appendix went unconsidered. I therefore request a fresh review of the basis of calculation.",
          registerNote:
            "«form- und fristgerecht» and «ungeachtet + Genitiv» are classic markers of German official correspondence.",
        },
      ],
      bespokeQuestions: [
        [
          "Which phrase best shifts «Das habt ihr einfach ignoriert» into C1 institutional German?",
          [
            "Die Nachweise blieben unberücksichtigt.",
            "Ihr habt die Nachweise total vergessen.",
            "Die Nachweise waren irgendwie weg.",
            "Niemand wollte die Nachweise sehen.",
          ],
          0,
          "«unberücksichtigt bleiben» conveys the exact point impersonally and formally.",
          "register-shift",
        ],
        [
          "Which preposition governs the genitive and means “notwithstanding”?",
          ["ungeachtet", "gegenüber", "entgegen", "gemäß"],
          0,
          "«ungeachtet + Genitiv» means notwithstanding or regardless of.",
          "collocation",
        ],
        [
          "Which extended participial attribute matches «die Nachweise, die im Anhang dokumentiert wurden»?",
          [
            "die im Anhang dokumentierten Nachweise",
            "die dokumentieren im Anhang Nachweise",
            "die im Anhang dokumentierende Nachweise",
            "die Nachweise im Anhang dokumentiert",
          ],
          0,
          "Passive completed meaning uses Partizip II with adjectival ending: «dokumentierten».",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Feuilleton & Forschung · Analyse",
          title: "Zwischen Datenlage und Schlagzeile",
          body: "Die Autorin der Studie betonte, die erhobenen Daten seien keineswegs endgültig; gleichwohl legten sie nahe, dass Regelmäßigkeit stärker ins Gewicht falle als bloße Lerndauer. Die kritischen Rückmeldungen entkräften diese zentrale These jedoch nur bedingt.",
          translation:
            "The study's author stressed that the data collected were by no means final; nonetheless, they suggested that regularity carried greater weight than sheer study duration. The critical responses, however, weaken this central thesis only to a limited extent.",
          registerNote:
            "German press indirect speech uses Konjunktiv I («seien», «falle») to keep journalistic distance.",
        },
      ],
      bespokeQuestions: [
        [
          "Why does the excerpt use «seien» and «falle» instead of «sind» and «fällt»?",
          [
            "To express an unreal wish",
            "To mark neutral journalistic indirect speech (Konjunktiv I)",
            "To signal a past conditional",
            "Because «betonte» requires the passive voice",
          ],
          1,
          "Konjunktiv I signals reported speech without endorsing or doubting the speaker's claim.",
          "syntax",
        ],
        [
          "What does «entkräften die These nur bedingt» imply about the criticisms?",
          [
            "They completely disprove the thesis.",
            "They are wholly irrelevant to the debate.",
            "They have some merit yet leave the core claim largely standing.",
            "They confirm the thesis without reservation.",
          ],
          2,
          "«nur bedingt» qualifies «entkräften» (weaken/refute): the core thesis is only partially affected.",
          "comprehension",
        ],
        [
          "What does the collocation «stärker ins Gewicht fallen» mean?",
          [
            "To lose significance over time",
            "To carry greater weight / matter more",
            "To become physically heavier",
            "To be excluded from evaluation",
          ],
          1,
          "«ins Gewicht fallen» is an elevated German idiom meaning to carry weight or be decisive.",
          "idiom",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Verwaltungsrecht · Beschlusszusammenfassung",
          title: "Auflagen für digitale Vertragsabschlüsse",
          body: "Gemäß § 4 der geänderten Verordnung gilt die Informationspflicht auch für rein digitale Vertragsabschlüsse. Anträge ohne nachvollziehbare Begründung sind mangels Prüfgrundlage abzuweisen; Ausnahmen gelten lediglich vorbehaltlich einer schriftlichen Genehmigung.",
          translation:
            "Under section 4 of the amended regulation, the duty of disclosure also applies to purely digital contracts. Applications lacking comprehensible justification are to be rejected for want of a basis for review; exceptions apply solely subject to written approval.",
          registerNote:
            "«sind ... abzuweisen» («sein + zu + Infinitiv») is a compact legal passive expressing obligation.",
        },
      ],
      bespokeQuestions: [
        [
          "What grammatical force does «sind abzuweisen» carry in this regulatory text?",
          [
            "Optional recommendation",
            "Binding obligation (must be rejected)",
            "Past completed event",
            "Hypothetical speculation",
          ],
          1,
          "«sein + zu + Infinitiv» in statutory German expresses a formal passive obligation («müssen abgewiesen werden»).",
          "syntax",
        ],
        [
          "Under what condition is an exception permitted according to the excerpt?",
          [
            "Whenever a contract is signed online",
            "Only if written approval has been granted",
            "Whenever the applicant requests an exemption orally",
            "Never under any circumstances",
          ],
          1,
          "«lediglich vorbehaltlich einer schriftlichen Genehmigung» restricts exceptions to written approval.",
          "comprehension",
        ],
        [
          "Choose the accurate gloss for «mangels Prüfgrundlage»:",
          [
            "Despite a thorough basis for review",
            "For lack of a basis for review",
            "In addition to the review basis",
            "Beyond the scope of review",
          ],
          1,
          "«mangels + Genitiv» is formal administrative German for 'for lack of'.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "dialogue-transcript",
          sourceLabel: "Podiumsdiskussion · Berlin",
          title: "Konsenssuche bei knappen Haushaltsmitteln",
          body: "«Ich räume durchaus ein, dass die Übergangsfrist knapp bemessen ist. Genauer gesagt geht es uns ja nicht um Tempo um jeden Preis, sondern um Verlässlichkeit. Im Grunde genommen ziehen wir doch am selben Strang — die Umsetzung steht allerdings vorbehaltlich der Finanzierung.»",
          translation:
            "“I readily concede that the transition period is tightly scheduled. More precisely, we are not after speed at any price, you know, but reliability. Fundamentally we are pulling in the same direction after all — implementation, however, remains subject to funding.”",
          registerNote:
            "Modal particles «ja» and «doch» appeal to shared knowledge to lower friction during debate.",
        },
      ],
      bespokeQuestions: [
        [
          "What pragmatic role does «doch» play in «Im Grunde genommen ziehen wir doch am selben Strang»?",
          [
            "It negates the speaker's previous point.",
            "It appeals to common ground the listener already knows.",
            "It marks a strict legal obligation.",
            "It introduces a chronological sequence.",
          ],
          1,
          "Unstressed modal particle «doch» reminds the listener of shared consensus to soften disagreement.",
          "nuance",
        ],
        [
          "Which phrase best introduces a diplomatic concession before a counterpoint?",
          [
            "Ich räume durchaus ein, dass...",
            "Das stimmt überhaupt nicht und...",
            "Das ist völlig nebensächlich, weil...",
            "Sie verstehen das ganz falsch, denn...",
          ],
          0,
          "«Ich räume durchaus ein, dass...» concedes validity calmly before steering the argument.",
          "register-shift",
        ],
        [
          "What does the idiom «am selben Strang ziehen» mean in a panel debate?",
          [
            "To compete for the same budget",
            "To pull in the same direction / share a common goal",
            "To postpone a decision indefinitely",
            "To break off negotiations",
          ],
          1,
          "«am selben Strang ziehen» literally means pulling the same rope — working toward the same goal.",
          "idiom",
        ],
      ],
    },
  ],
  C2: [
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Wochenzeitung · Leitartikel",
          title: "Symbolpolitik statt Strukturreform",
          body: "Wer glaubt, das kurzfristige Förderpaket löse die tiefgreifenden Engpässe, verkennt die Lage: Angesichts des Investitionsstaus bleibt die Maßnahme ein Tropfen auf den heißen Stein. Mit ihrer trockenen Bemerkung traf die Gutachterin den Nagel auf den Kopf — der ironische Unterton war kaum zu überhören.",
          translation:
            "Anyone who believes the short-term funding package will solve deep-seated bottlenecks misreads the situation: given the investment backlog, the measure remains a drop in the ocean. With her dry remark, the assessor hit the nail on the head — the ironic undertone was hard to miss.",
          registerNote:
            "Blends crisp journalistic register with idiomatic precision and restrained irony («kaum zu überhören»).",
        },
      ],
      bespokeQuestions: [
        [
          "What does the litotes «der ironische Unterton war kaum zu überhören» convey?",
          [
            "Nobody noticed any irony at all.",
            "The ironic undertone was unmistakable and clearly audible.",
            "The speaker spoke too quietly to be heard.",
            "The assessor avoided irony completely.",
          ],
          1,
          "«kaum zu überhören» is classic German understatement (litotes) meaning unmistakably clear.",
          "nuance",
        ],
        [
          "Why does the editorial call the package «ein Tropfen auf den heißen Stein»?",
          [
            "Because it solves the structural backlog permanently",
            "Because it is far too small relative to the scale of the backlog",
            "Because it was approved unexpectedly quickly",
            "Because it caused immediate overheating in the market",
          ],
          1,
          "«ein Tropfen auf den heißen Stein» denotes a remedy wholly inadequate for the problem's scale.",
          "idiom",
        ],
        [
          "Which rewrite preserves the elevated C2 register of «verkennt die Lage»?",
          [
            "schätzt die tatsächliche Ausgangslage grundlegend fehl ein",
            "hat halt keine Ahnung, was los ist",
            "liegt irgendwie voll daneben",
            "findet die Sache ziemlich komisch",
          ],
          0,
          "«grundlegend fehleinschätzen» matches the formal precision of «verkennen».",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "Literaturkritik · Essay",
          title: "Ambivalenz als Erzählprinzip",
          body: "Erst im Bezugsrahmen der Nachkriegsdebatten zeichnet sich die ganze Tragweite des Romans ab. Der Erzähler bleibt seinen Figuren gegenüber bewusst ambivalent und verweigert jene eindeutige Moral, die ein flüchtiger Leser erwarten mag.",
          translation:
            "Only within the frame of reference of post-war debates does the novel's full far-reaching significance emerge. The narrator remains deliberately ambivalent towards his characters and withholds the neat moral that a cursory reader might expect.",
          registerNote:
            "Uses elevated demonstrative «jene» and modal «mag» (concessive possibility) typical of German literary criticism.",
        },
      ],
      bespokeQuestions: [
        [
          "How does the critic characterise the narrator's relationship to the characters?",
          [
            "Openly moralising and partisan",
            "Deliberately ambivalent, resisting simplistic moral conclusions",
            "Indifferent to historical context",
            "Written exclusively for casual readers",
          ],
          1,
          "The essay notes that the narrator «bleibt bewusst ambivalent» and «verweigert jene eindeutige Moral».",
          "comprehension",
        ],
        [
          "What nuance does «erwarten mag» add in «die ein flüchtiger Leser erwarten mag»?",
          [
            "Strong affection for reading",
            "Concessive likelihood ('might well expect')",
            "Strict necessity",
            "Past habitual action",
          ],
          1,
          "In formal prose, «mögen» expresses epistemic/concessive possibility ('might expect').",
          "nuance",
        ],
        [
          "Which sentence handles the separable reflexive verb «sich abzeichnen» accurately?",
          [
            "Erst Jahre später zeichnete sich die Tragweite des Befunds ab.",
            "Erst Jahre später abzeichnete sich die Tragweite des Befunds.",
            "Erst Jahre später sich zeichnete die Tragweite ab.",
            "Erst Jahre später zeichnete die Tragweite ab sich.",
          ],
          0,
          "In a main clause with fronted adverbial, «zeichnete» sits in V2, «sich» follows, and prefix «ab» closes the clause.",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Schiedsverfahren · Gutachten",
          title: "Tragfähige Einigung unter Gegenleistung",
          body: "Obgleich die Ausgangspositionen unvereinbar erschienen, kam nach drei Verhandlungsrunden eine belastbare Verhandlungsbasis zustande. Eine dauerhafte Einigung setzt jedoch ein beiderseitiges Zugeständnis voraus; einseitige Vorleistungen untergraben die Glaubwürdigkeit des Verfahrens.",
          translation:
            "Although the initial positions appeared irreconcilable, a viable negotiating basis emerged after three rounds of talks. A lasting settlement, however, presupposes mutual concessions; unilateral concessions up front undermine the procedure's credibility.",
          registerNote:
            "«Obgleich» (elevated synonym of «obwohl») and «zustande kommen» anchor formal German diplomatic prose.",
        },
      ],
      bespokeQuestions: [
        [
          "According to the report, what threatens the credibility of the arbitration process?",
          [
            "Holding three rounds of negotiation",
            "Expecting unilateral concessions without reciprocity",
            "Starting from divergent initial positions",
            "Documenting the negotiating basis",
          ],
          1,
          "«einseitige Vorleistungen untergraben die Glaubwürdigkeit» warns against non-reciprocal concessions.",
          "comprehension",
        ],
        [
          "Which verb collocates idiomatically with «Verhandlungsbasis» to mean “came about / emerged”?",
          ["zustande kommen", "herumliegen", "vorbeischauen", "weggehen"],
          0,
          "«eine Verhandlungsbasis kommt zustande» is the standard high-register collocation.",
          "collocation",
        ],
        [
          "Choose the grammatically flawless sentence with «Obgleich»:",
          [
            "Obgleich die Risiken bekannt waren, ließ sich ein Kompromiss erzielen.",
            "Obgleich waren die Risiken bekannt, ließ sich ein Kompromiss erzielen.",
            "Obgleich die Risiken bekannt waren, ein Kompromiss ließ sich erzielen.",
            "Obgleich die Risiken waren bekannt, sich ließ ein Kompromiss erzielen.",
          ],
          0,
          "«Obgleich» sends «waren» to the end of the subordinate clause; the main clause opens with V2 «ließ».",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Sprachkritik · Redaktionsleitfaden",
          title: "Wider den verschleiernden Nominalstil",
          body: "Die Mehrdeutigkeit mancher Stellungnahme ist kein Zufall, sondern strategische Absicht. Wer das Augenmerk auf Ausgewogenheit und Angemessenheit legt, prüft unter Umständen jedes einzelne Verb — denn erst durch klare Differenzierung gewinnt ein Text stilistische Schärfe.",
          translation:
            "The ambiguity of many an official statement is no accident, but strategic intent. Anyone who focuses on balance and appropriateness will, under certain circumstances, examine every single verb — for only through clear differentiation does a text gain stylistic sharpness.",
          registerNote:
            "Contrasts heavy bureaucratic vagueness with crisp, balanced German editorial cadence.",
        },
      ],
      bespokeQuestions: [
        [
          "What does the editorial guide imply about ambiguous official statements?",
          [
            "They are usually simple proofreading slips.",
            "Their vagueness is often deliberate rather than accidental.",
            "They rely too heavily on active verbs.",
            "They achieve balance automatically.",
          ],
          1,
          "«kein Zufall, sondern strategische Absicht» identifies intentional ambiguity.",
          "comprehension",
        ],
        [
          "Which phrase best replaces heavy bureaucratic «zur Durchführung bringen» with elegant German?",
          ["durchführen", "in Durchführungsform versetzen", "durchführungsseitig anstoßen", "zur Durchführung veranlassen lassen"],
          0,
          "Replacing bloated Funktionsverbgefüge with a sharp active verb («durchführen») improves elegance and clarity.",
          "register-shift",
        ],
        [
          "What does «das Augenmerk auf etwas legen» mean?",
          [
            "To overlook a detail",
            "To direct careful attention to something",
            "To postpone a judgement",
            "To dispute a source",
          ],
          1,
          "«das Augenmerk legen auf» is an elevated collocation meaning to focus attention on.",
          "collocation",
        ],
      ],
    },
  ],
};
