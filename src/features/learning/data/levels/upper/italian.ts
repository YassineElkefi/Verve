import type { LanguageUpperSupplements } from "./types.ts";

export const italianUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Cronaca economica · Milano",
          title: "Scadenze strette, qualità invariata",
          body: "A causa del rincaro energetico, numerose piccole imprese hanno dovuto riorganizzare le filiere in tempi brevi. Nondimeno, la maggior parte è riuscita a mantenere gli standard qualitativi, benché i margini restino contenuti.",
          translation:
            "Because of rising energy costs, many small businesses had to reorganise their supply chains within a short time. Nevertheless, most succeeded in maintaining quality standards, although margins remain modest.",
          registerNote:
            "Pairs «A causa di» and «Nondimeno» with concessive «benché + congiuntivo» («restino»).",
        },
      ],
      bespokeQuestions: [
        [
          "Why does «restino» appear in the subjunctive after «benché»?",
          [
            "Because it refers to a distant historical event",
            "Concessive «benché» and «sebbene» always trigger the Italian congiuntivo",
            "Because «margini» is singular",
            "To give an informal command",
          ],
          1,
          "«benché» and «sebbene» obligatorily take the subjunctive in standard Italian.",
          "syntax",
        ],
        [
          "What contrast does «Nondimeno» introduce in the excerpt?",
          [
            "Most firms lowered quality after supply-chain shifts.",
            "Despite energy cost pressures, most firms preserved their quality standards.",
            "Energy costs fell sharply in Milan.",
            "Small businesses refused to reorganise.",
          ],
          1,
          "«Nondimeno» ('nevertheless') signals resilience despite rising costs.",
          "comprehension",
        ],
        [
          "Which Italian noun phrase concisely translates “supply chains” in economic journalism?",
          ["le filiere", "le finestre", "le vacanze", "le ricette"],
          0,
          "«la filiera / le filiere» is the authentic Italian business term for supply/production chain.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Piano urbano · Mobilità sostenibile",
          title: "Potenziamento del trasporto pubblico",
          body: "Per ridurre le emissioni nelle ore di punta, le corse della metropolitana vengono intensificate a partire dall'autunno. Stando ad alcuni urbanisti, tali interventi inciderebbero però in misura limitata senza una revisione della sosta in centro.",
          translation:
            "To cut rush-hour emissions, metro services are being increased starting in autumn. According to some urban planners, however, such measures would reportedly have a limited impact without a review of city-centre parking.",
          registerNote:
            "Uses dynamic passive «vengono intensificate» (venire + participio) and journalistic conditional «inciderebbero».",
        },
      ],
      bespokeQuestions: [
        [
          "Why does the brief use «vengono intensificate» rather than «sono intensificate»?",
          [
            "«essere» cannot form a passive in Italian.",
            "«venire + participio» emphasizes an ongoing action/process rather than a static state.",
            "«venire» marks a completed past event.",
            "It is only used in informal conversation.",
          ],
          1,
          "In simple tenses, «venire + past participle» highlights dynamic passive action unambiguously.",
          "syntax",
        ],
        [
          "What nuance does «Stando ad alcuni urbanisti, tali interventi inciderebbero...» add?",
          [
            "Unquestioned authorial endorsement",
            "Attributed journalistic reporting using the condizionale di dissociazione",
            "A polite request to city planners",
            "A past habitual description",
          ],
          1,
          "«Stando a X + condizionale» attributes a projection while maintaining editorial distance.",
          "nuance",
        ],
        [
          "According to the planners cited, what could limit the effect of more frequent metro services?",
          [
            "Starting the schedule in autumn",
            "Leaving city-centre parking rules unchanged",
            "Extending cycle lanes too quickly",
            "Lowering metro ticket prices",
          ],
          1,
          "«senza una revisione della sosta in centro» points to parking policy as a key lever.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Corrispondenza aziendale · Direzione",
          title: "Conferma del calendario — Fase 2",
          body: "Gentile Dott.ssa Conti, La ringraziamo per il tempestivo invio della proposta. Possiamo approvare il calendario purché le scadenze della seconda fase vengano definite per iscritto. Le sarei grato se volesse confermare la Sua disponibilità per giovedì.",
          translation:
            "Dear Dr Conti, we thank you for promptly sending the proposal. We can approve the schedule provided the phase-two deadlines are set out in writing. I would be grateful if you could confirm your availability for Thursday.",
          registerNote:
            "Capitalised «La / Sua» and «Le sarei grato se + congiuntivo imperfetto» embody formal Italian Lei prose.",
        },
      ],
      bespokeQuestions: [
        [
          "Which revision best shifts «Dimmi se ci sei giovedì» into formal Italian business style?",
          [
            "Le sarei grato se volesse confermare la Sua disponibilità per giovedì.",
            "Mi fai sapere al volo per giovedì?",
            "Conferma giovedì subito, grazie.",
            "Ci sei giovedì o no?",
          ],
          0,
          "«Le sarei grato se + congiuntivo imperfetto» is the hallmark of formal Italian correspondence.",
          "register-shift",
        ],
        [
          "Complete: «Approviamo l'accordo purché i costi ___ trasparenti.»",
          ["sono", "siano", "saranno", "erano"],
          1,
          "Conditional «purché» ('provided that') always triggers the subjunctive: «siano».",
          "syntax",
        ],
        [
          "What condition must be fulfilled before the schedule is approved?",
          [
            "Phase two must be moved to next year.",
            "Phase-two deadlines must be documented in writing.",
            "The Thursday meeting must be cancelled.",
            "The proposal must be shortened.",
          ],
          1,
          "«purché le scadenze ... vengano definite per iscritto» states the written prerequisite.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Commento · Mondo del lavoro",
          title: "Lavoro agile: opportunità e limiti",
          body: "Pur migliorando in una certa misura la conciliazione, il lavoro ibrido non risulta applicabile allo stesso modo in ogni settore. Se le sperimentazioni fossero state valutate con maggiore anticipo, diverse criticità avrebbero potuto essere evitate.",
          translation:
            "While improving work-life balance to a certain extent, hybrid work is not applicable in the same way across every sector. Had the trials been evaluated earlier, several critical issues could have been avoided.",
          registerNote:
            "«Pur + gerundio» forms a sleek Italian concession; «Se + congiuntivo trapassato» builds the 3rd-type periodo ipotetico.",
        },
      ],
      bespokeQuestions: [
        [
          "What grammatical relationship does «Pur migliorando la conciliazione» express?",
          [
            "Strict cause",
            "Concession ('even while / although improving')",
            "Future sequence",
            "Direct command",
          ],
          1,
          "«Pur + gerundio» is a compact, idiomatic Italian concessive structure.",
          "syntax",
        ],
        [
          "Choose the grammatically flawless third-type periodo ipotetico:",
          [
            "Se avessimo avuto più tempo, avremmo esaminato entrambe le opzioni.",
            "Se avremmo avuto più tempo, avessimo esaminato entrambe le opzioni.",
            "Se abbiamo avuto più tempo, avremmo esaminato entrambe le opzioni.",
            "Se avessimo avuto più tempo, esaminiamo entrambe le opzioni ieri.",
          ],
          0,
          "Counterfactual past uses «Se + congiuntivo trapassato, condizionale passato».",
          "syntax",
        ],
        [
          "What is the author's balanced conclusion about hybrid work?",
          [
            "It has no benefits for work-life balance.",
            "It helps balance work and life, yet varies in feasibility by sector.",
            "No pilot trials ever took place.",
            "It should be banned in every sector.",
          ],
          1,
          "«Pur migliorando ... non risulta applicabile allo stesso modo in ogni settore» weighs benefit against scope.",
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
          sourceLabel: "Ricorso amministrativo · Protocollo",
          title: "Istanza di riesame del provvedimento",
          body: "Con la presente intendo presentare formale opposizione avverso il provvedimento del 12 maggio. Malgrado la documentazione prodotta nei termini, la delibera risulta priva di adeguata motivazione. Si richiede pertanto il riesame integrale della pratica.",
          translation:
            "I hereby intend to lodge a formal objection against the order of 12 May. Despite the documentation submitted within the deadline, the resolution proves devoid of adequate reasoning. A full review of the file is therefore requested.",
          registerNote:
            "«Con la presente», «avverso» and «si richiede pertanto» exemplify Italian bureaucratic/legal C1 style.",
        },
      ],
      bespokeQuestions: [
        [
          "Which phrase best shifts «Non avete spiegato il perché della decisione» into C1 official Italian?",
          [
            "La delibera risulta priva di adeguata motivazione.",
            "Non ci avete fatto capire niente di questa storia.",
            "Questa risposta è proprio scritta male.",
            "Secondo me non avete spiegato bene.",
          ],
          0,
          "«risultare privo di adeguata motivazione» captures the complaint in formal administrative register.",
          "register-shift",
        ],
        [
          "What does «prodotta nei termini» mean in formal Italian?",
          [
            "Manufactured abroad",
            "Submitted within the statutory deadline",
            "Delivered late without notice",
            "Withdrawn before review",
          ],
          1,
          "In legal Italian, «produrre documentazione nei termini» means submitting documents on time.",
          "collocation",
        ],
        [
          "What remedy is requested at the end of the letter?",
          [
            "An extension of the filing window",
            "A comprehensive review of the entire file",
            "Publication of a press note",
            "Closure of the file without review",
          ],
          1,
          "«il riesame integrale della pratica» requests a complete re-examination.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Rivista culturale · Rassegna critica",
          title: "Oltre le semplificazioni statistiche",
          body: "Se i due studi convergono sulla diffusione delle piattaforme digitali, divergono quanto agli esiti nel lungo periodo. Lungi dal chiudere il dibattito, i dati lasciano intendere che la regolarità conti più della durata — per quanto le riserve avanzate non siano prive di fondamento.",
          translation:
            "While the two studies converge on the spread of digital platforms, they diverge regarding long-term outcomes. Far from closing the debate, the data suggest that regularity matters more than duration — however much the reservations raised are not without foundation.",
          registerNote:
            "«Lungi da + infinito» and «per quanto + congiuntivo» create authoritative C1 analytical prose.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «Lungi dal chiudere il dibattito» signal about the study's data?",
          [
            "They settle the debate permanently.",
            "Far from ending the debate, they leave key questions open.",
            "They reject digital platforms completely.",
            "They ignore long-term outcomes.",
          ],
          1,
          "«Lungi da + infinitive» ('far from') contrasts expectation with reality.",
          "comprehension",
        ],
        [
          "Why is «siano» in the subjunctive after «per quanto»?",
          [
            "«per quanto» in concessive use ('however much / even though') governs the congiuntivo.",
            "Because it is a direct question.",
            "Because it refers to a future certainty.",
            "Because «riserve» is singular.",
          ],
          0,
          "Concessive «per quanto» requires the subjunctive in elevated Italian.",
          "syntax",
        ],
        [
          "What nuance does «non siano prive di fondamento» convey?",
          [
            "The reservations are totally groundless.",
            "The reservations have genuine merit (understated double negative).",
            "The reservations completely disprove the study.",
            "No reservations were raised.",
          ],
          1,
          "Double negative «non privo di fondamento» politely concedes substantive merit.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Circolare normativa · Contratti digitali",
          title: "Obblighi informativi ai sensi dell'art. 4",
          body: "Ai sensi dell'articolo 4, la disposizione si applica altresì ai contratti stipulati online. Le istanze presentate in assenza di giustificazione vanno respinte; eventuali deroghe restano subordinate ad autorizzazione scritta.",
          translation:
            "Pursuant to Article 4, the provision likewise applies to contracts concluded online. Applications submitted in the absence of justification must be rejected; any waivers remain subject to written authorisation.",
          registerNote:
            "Passive modal «vanno respinte» («andare + participio») expresses formal obligation ('must be rejected').",
        },
      ],
      bespokeQuestions: [
        [
          "What does «vanno respinte» express in Italian regulatory prose?",
          [
            "Applications are travelling slowly.",
            "Binding obligation: applications must be rejected.",
            "Applications might optionally be delayed.",
            "Applications were approved yesterday.",
          ],
          1,
          "In Italian, «andare + past participle» expresses necessity/obligation («devono essere respinte»).",
          "syntax",
        ],
        [
          "What does the formal adverb «altresì» mean?",
          ["nevertheless", "likewise / also", "instead", "barely"],
          1,
          "«altresì» is a hallmark legal/institutional Italian synonym for «anche / inoltre».",
          "collocation",
        ],
        [
          "Under what condition can a waiver be granted?",
          [
            "Whenever a contract is digital",
            "Only subject to written authorisation",
            "When justification is omitted",
            "After an informal phone call",
          ],
          1,
          "«restano subordinate ad autorizzazione scritta» requires written approval.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "dialogue-transcript",
          sourceLabel: "Tavola rotonda · Bologna",
          title: "Trovare un punto di caduta condiviso",
          body: "«Riconosco che i tempi siano stretti. Vale a dire, non si tratta di forzare la mano, bensì di costruire consenso prima del varo. In sostanza condividiamo l'obiettivo — fermo restando il vincolo di bilancio.»",
          translation:
            "“I recognise that the timeline is tight. That is to say, it is not a matter of forcing the issue, but rather of building consensus before launch. In essence we share the goal — subject to the budget constraint.”",
          registerNote:
            "«bensì» (adversative after negation) and «fermo restando» ('subject to / without prejudice to') elevate spoken debate.",
        },
      ],
      bespokeQuestions: [
        [
          "When is «bensì» used in Italian instead of «ma»?",
          [
            "After any affirmative statement",
            "After a negated clause to introduce the true contrasting alternative ('not X, but rather Y')",
            "Only at the start of a question",
            "Exclusively in informal slang",
          ],
          1,
          "«non ... bensì ...» neatly pairs a negation with the intended alternative.",
          "syntax",
        ],
        [
          "What does «fermo restando il vincolo di bilancio» mean?",
          [
            "Ignoring the budget constraint completely",
            "Subject to / keeping intact the budget constraint",
            "Abolishing the current budget",
            "Postponing the budget indefinitely",
          ],
          1,
          "«fermo restando» is a signature Italian institutional formula meaning 'subject to / while keeping unchanged'.",
          "collocation",
        ],
        [
          "What does the idiom «forzare la mano» mean in this discussion?",
          [
            "To shake hands warmly",
            "To force someone's hand / push things aggressively",
            "To sign a contract early",
            "To step back from a project",
          ],
          1,
          "«forzare la mano» idiomatically means pushing aggressively to compel an outcome.",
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
          sourceLabel: "Editoriale · Quotidiano nazionale",
          title: "Rimedi apparenti e nodi strutturali",
          body: "Definire svolta storica questo stanziamento episodico è un palese eufemismo: rispetto all'entità del divario, resta una goccia nel mare. La relatrice ha colto nel segno senza giri di parole — e la venatura ironica non è sfuggita a nessuno.",
          translation:
            "Calling this sporadic allocation a historic turning point is a blatant understatement: relative to the size of the gap, it remains a drop in the ocean. The rapporteur hit the mark without mincing words — and the ironic undertone escaped no one.",
          registerNote:
            "Combines «cogliere nel segno», «senza giri di parole» and litotes «non è sfuggita a nessuno».",
        },
      ],
      bespokeQuestions: [
        [
          "What does «senza giri di parole» mean?",
          [
            "Speaking in long circumlocutions",
            "Directly, without beating around the bush",
            "Without preparing notes",
            "Using poetic rhyme",
          ],
          1,
          "«senza giri di parole» means bluntly / straight to the point.",
          "idiom",
        ],
        [
          "Why does the editorial call the allocation «una goccia nel mare»?",
          [
            "Because it permanently closes the funding gap",
            "Because it is tiny compared with the scale of the structural gap",
            "Because it concerns maritime transport",
            "Because it exceeded every expectation",
          ],
          1,
          "«una goccia nel mare» denotes a wholly insufficient remedy.",
          "comprehension",
        ],
        [
          "What rhetorical effect does «non è sfuggita a nessuno» create?",
          [
            "It claims everyone missed the irony.",
            "It uses double-negative understatement to emphasise the irony was unmistakable.",
            "It suggests the rapporteur spoke too softly.",
            "It criticises the listeners.",
          ],
          1,
          "Litotes («non sfuggire a nessuno») heightens emphasis with understated restraint.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "Saggio critico · Letteratura",
          title: "L'ambivalenza della voce narrante",
          body: "Solo entro il quadro storico del dopoguerra si delineò la reale portata del romanzo. Il narratore mantenne una calcolata ambivalenza e rifiutò ogni morale univoca, affidando al lettore l'onere di decifrare i sottintesi.",
          translation:
            "Only within the historical framework of the post-war era did the novel's real significance take shape. The narrator maintained a calculated ambivalence and rejected any single-track moral, entrusting to the reader the burden of decoding the undertones.",
          registerNote:
            "Uses literary passato remoto («si delineò», «mantenne», «rifiutò») standard in Italian criticism and fiction.",
        },
      ],
      bespokeQuestions: [
        [
          "Why does this critical essay use «si delineò», «mantenne» and «rifiutò»?",
          [
            "They are future-tense predictions.",
            "Passato remoto is the standard literary and historical narrative tense in written Italian.",
            "They are informal commands.",
            "They express unreal present hypotheses.",
          ],
          1,
          "Recognising and controlling passato remoto is essential for C2 Italian literary and historical prose.",
          "syntax",
        ],
        [
          "What does the critic say the narrator asks of the reader?",
          [
            "To accept an explicit moral conclusion",
            "To interpret the unspoken implications actively",
            "To disregard post-war history",
            "To read only the closing chapter",
          ],
          1,
          "«affidando al lettore l'onere di decifrare i sottintesi» puts interpretive responsibility on the reader.",
          "comprehension",
        ],
        [
          "What does «l'onere di decifrare» imply compared with «il piacere di leggere»?",
          [
            "An effortless pastime",
            "A demanding responsibility or interpretive burden",
            "A legal fine",
            "An accidental mistake",
          ],
          1,
          "«onere» carries a formal weight of duty or demanding task.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Lodo arbitrale · Sintesi esecutiva",
          title: "Equilibrio negoziale e reciprocità",
          body: "Benché le posizioni iniziali apparissero inconciliabili, dopo tre sessioni è emersa una solida base negoziale. Tuttavia, nessuna intesa duratura può prescindere da concessioni reciproche; pretese unilaterali minano la credibilità del negoziato.",
          translation:
            "Although the initial positions appeared irreconcilable, after three sessions a solid negotiating basis emerged. However, no lasting understanding can dispense with reciprocal concessions; unilateral demands undermine the negotiation's credibility.",
          registerNote:
            "«prescindere da» ('to do without / disregard') and «minare la credibilità» anchor high-level Italian rhetoric.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «non può prescindere da concessioni reciproche» mean?",
          [
            "Cannot include reciprocal concessions",
            "Cannot do without / necessarily presupposes reciprocal concessions",
            "Must postpone concessions until later",
            "Replaces concessions with arbitration",
          ],
          1,
          "«non poter prescindere da» is a classic C2 Italian formula meaning 'cannot do without / must include'.",
          "collocation",
        ],
        [
          "According to the brief, what damages negotiating credibility?",
          [
            "Holding three sessions",
            "Unilateral demands without reciprocity",
            "Reaching a negotiating basis",
            "Starting with differing views",
          ],
          1,
          "«pretese unilaterali minano la credibilità» identifies one-sided demands as corrosive.",
          "comprehension",
        ],
        [
          "Which sentence best matches C2 formal register for «Il progetto è andato malissimo»?",
          [
            "L'iniziativa è fallita a causa di una serie di ostacoli strutturali.",
            "La cosa è proprio andata storta alla fine.",
            "Il progetto non era granché buono.",
            "Tutto è andato un po' così così.",
          ],
          0,
          "Precise nominal style («l'iniziativa», «ostacoli strutturali») fits executive and academic Italian.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Prontuario redazionale · Stile",
          title: "Contro il burocratese e l'ambiguità",
          body: "L'ambiguità di molti comunicati raramente nasce da distrazione: risponde spesso alla volontà di lasciare aperte letture divergenti. Affinare un testo per renderlo incisivo ed equilibrato impone di sfrondare il burocratese senza impoverire le sfumature.",
          translation:
            "The ambiguity of many communiqués rarely arises from distraction: it often reflects a desire to leave divergent readings open. Refining a text to make it incisive and balanced requires pruning bureaucratese without impoverishing nuance.",
          registerNote:
            "«burocratese» (inflated officialese) and «sfrondare» ('to prune excess') capture Italian editorial craft.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «sfrondare il burocratese» recommend?",
          [
            "Adding more legalistic formulas",
            "Pruning bloated officialese for cleaner, sharper prose",
            "Eliminating all formal vocabulary",
            "Writing exclusively in dialect",
          ],
          1,
          "«sfrondare» literally means pruning branches — figuratively trimming verbal excess.",
          "idiom",
        ],
        [
          "Why does the guide say official communiqués are frequently ambiguous?",
          [
            "Because editors rush deadlines",
            "Because authors deliberately leave room for multiple interpretations",
            "Because Italian lacks precise verbs",
            "Because short sentences hide meaning",
          ],
          1,
          "«risponde spesso alla volontà di lasciare aperte letture divergenti» highlights intentional ambiguity.",
          "comprehension",
        ],
        [
          "Which edit cleanly replaces heavy Italian burocratese «effettuare la consegna»?",
          ["consegnare", "procedere all'effettuazione della consegna", "fare una roba di consegna", "consegnare effettuativamente"],
          0,
          "Replacing bloated «effettuare + noun» with crisp «consegnare» preserves elegance and clarity.",
          "register-shift",
        ],
      ],
    },
  ],
};
