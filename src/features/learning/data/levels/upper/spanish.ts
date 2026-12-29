import type { LanguageUpperSupplements } from "./types.ts";

export const spanishUpperSupplements: LanguageUpperSupplements = {
  B2: [
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Prensa económica · Madrid",
          title: "Plazos ajustados, calidad intacta",
          body: "Debido al encarecimiento energético, numerosas pymes tuvieron que reestructurar sus cadenas de suministro en pocos meses. No obstante, la mayoría logró mantener sus estándares de calidad, aunque los márgenes sigan siendo estrechos.",
          translation:
            "Due to rising energy costs, many SMEs had to restructure their supply chains within a few months. Nevertheless, most managed to maintain their quality standards, even though margins remain narrow.",
          registerNote:
            "Contrasts formal «Debido a» (cause) and «No obstante» (contrast) with concessive «aunque + subjuntivo».",
        },
      ],
      bespokeQuestions: [
        [
          "Why is «sigan» in the subjunctive in «aunque los márgenes sigan siendo estrechos»?",
          [
            "It narrates a completed past action.",
            "«aunque + subjuntivo» downplays a known drawback as secondary to the main achievement.",
            "It is an informal command.",
            "«seguir» has no indicative form.",
          ],
          1,
          "With a known fact, «aunque + subjuntivo» pragmatically sidelines the concession ('even though / granted that').",
          "nuance",
        ],
        [
          "What outcome does «No obstante» introduce in the excerpt?",
          [
            "Most SMEs lowered their quality standards.",
            "Despite cost pressures, most firms upheld quality standards.",
            "Energy prices dropped rapidly.",
            "Supply chains remained untouched.",
          ],
          1,
          "«No obstante» signals successful resilience despite the restructuring pressure.",
          "comprehension",
        ],
        [
          "Which verbal periphrasis expresses “keep being narrow” in the excerpt?",
          ["sigan siendo", "acaben de ser", "vuelvan a ser", "dejen de ser"],
          0,
          "«seguir + gerundio» expresses continuation of an ongoing state.",
          "syntax",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Informe municipal · Movilidad urbana",
          title: "Impulso al transporte público metropolitano",
          body: "Con el fin de reducir las emisiones en hora punta, se ampliarán las frecuencias de Cercanías a partir de otoño. Según diversos urbanistas, estas medidas repercutirán positivamente en la calidad del aire siempre que se limite el tráfico privado en el centro.",
          translation:
            "In order to cut rush-hour emissions, commuter-rail frequencies will be expanded starting in autumn. According to several urban planners, these measures will have a positive impact on air quality provided private traffic in the centre is restricted.",
          registerNote:
            "Uses pasiva refleja («se ampliarán las frecuencias») — far more natural in Spanish than «serán ampliadas».",
        },
      ],
      bespokeQuestions: [
        [
          "Why does the brief prefer «se ampliarán las frecuencias» over «las frecuencias serán ampliadas»?",
          [
            "The future passive with «ser» is ungrammatical in Spanish.",
            "Pasiva refleja («se + verb agreeing with plural subject») is the idiomatic default in Spanish policy and press.",
            "«se» indicates a reflexive action performed by the trains.",
            "It refers to an event in the past.",
          ],
          1,
          "Spanish strongly favours «se + 3rd-person verb» (agreeing in number with the noun) for impersonal passive statements.",
          "syntax",
        ],
        [
          "Under what condition do urban planners expect the measures to improve air quality?",
          [
            "If commuter fares are doubled",
            "Provided private car traffic in the city centre is curbed",
            "If autumn services are reduced",
            "Only if new motorways are opened",
          ],
          1,
          "«siempre que se limite el tráfico privado» states the essential condition.",
          "comprehension",
        ],
        [
          "Which preposition collocates with «repercutir» to mean “to have an impact on”?",
          ["repercutir en", "repercutir por", "repercutir desde", "repercutir hacia"],
          0,
          "«repercutir en» is the standard B2–C1 Spanish collocation for 'to impact / affect'.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "formal-letter",
          sourceLabel: "Correo corporativo · Coordinación",
          title: "Confirmación de calendario — Fase 2",
          body: "Estimada Sra. Navarro: Le agradecemos el pronto envío de la propuesta. Podemos aprobar el calendario siempre que los hitos de la segunda fase queden recogidos por escrito. Le agradecería que nos confirmara su disponibilidad para el jueves.",
          translation:
            "Dear Ms Navarro, we thank you for promptly sending the proposal. We can approve the schedule provided the phase-two milestones are recorded in writing. I would be grateful if you could confirm your availability for Thursday.",
          registerNote:
            "«Le agradecería que + imperfecto de subjuntivo» is the hallmark of formal Spanish workplace requests.",
        },
      ],
      bespokeQuestions: [
        [
          "Which sentence shifts «Dime si puedes el jueves» into polished formal Spanish?",
          [
            "Le agradecería que nos confirmara su disponibilidad para el jueves.",
            "Oye, dime rápido si vas el jueves.",
            "Confirma el jueves ya, por favor.",
            "¿Puedes el jueves sí o no?",
          ],
          0,
          "Conditional + imperfect subjunctive («Le agradecería que nos confirmara...») is standard formal Spanish.",
          "register-shift",
        ],
        [
          "Complete: «Aprobaremos el acuerdo siempre que los costes ___ transparentes.»",
          ["son", "sean", "serán", "fueron"],
          1,
          "Conditional «siempre que» (provided that) always triggers the subjunctive: «sean».",
          "syntax",
        ],
        [
          "What condition does the team attach before approving the timeline?",
          [
            "The budget must be cut in half.",
            "Phase-two milestones must be documented in writing.",
            "Thursday's call must be skipped.",
            "A different coordinator must be assigned.",
          ],
          1,
          "«siempre que los hitos ... queden recogidos por escrito» specifies written documentation.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Columna de opinión · Sociedad",
          title: "Jornada flexible: ventajas y cautelas",
          body: "Si bien el modelo híbrido mejora en cierta medida la conciliación, conviene señalar que no resulta igualmente viable en todos los sectores. Si se hubieran evaluado antes los proyectos piloto, varios desajustes habrían podido corregirse a tiempo.",
          translation:
            "While the hybrid model improves work-life balance to a certain extent, it is worth pointing out that it is not equally viable across all sectors. Had the pilot projects been evaluated earlier, several mismatches could have been corrected in time.",
          registerNote:
            "«Si bien» introduces an indicative concession, followed by a third-conditional «Si + pluscuamperfecto de subjuntivo».",
        },
      ],
      bespokeQuestions: [
        [
          "Which third-conditional sentence is grammatically accurate in Spanish?",
          [
            "Si hubiéramos revisado los datos antes, habríamos evitado el error.",
            "Si habríamos revisado los datos antes, hubiéramos evitado el error.",
            "Si revisamos los datos ayer, habríamos evitado el error.",
            "Si hubiéramos revisado los datos, evitaremos el error ayer.",
          ],
          0,
          "Counterfactual past «si»-clauses use «Si + pluscuamperfecto de subjuntivo, condicional compuesto».",
          "syntax",
        ],
        [
          "What is the pragmatic effect of «en cierta medida» and «conviene señalar»?",
          [
            "They make the argument aggressively one-sided.",
            "They hedge the claim and maintain an analytical, measured tone.",
            "They express anger towards pilot projects.",
            "They introduce a colloquial anecdote.",
          ],
          1,
          "Hedging markers like «en cierta medida» and «conviene señalar» avoid overstatement in formal prose.",
          "nuance",
        ],
        [
          "What is the columnist's main reservation about hybrid schedules?",
          [
            "They hurt work-life balance everywhere.",
            "They cannot be applied identically to every industry without adjustment.",
            "No pilot projects were ever run.",
            "Employees strongly oppose flexibility.",
          ],
          1,
          "«no resulta igualmente viable en todos los sectores» points to sector-specific limits.",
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
          sourceLabel: "Alegación administrativa · Registro oficial",
          title: "Escrito de oposición a resolución",
          body: "Por la presente deseo formular alegaciones contra la resolución del 12 de mayo. Pese a la documentación aportada en plazo, el dictamen carece de motivación suficiente. En virtud de lo expuesto, solicito la revisión íntegra del expediente.",
          translation:
            "I hereby wish to submit formal objections to the resolution of 12 May. Notwithstanding the documentation provided on time, the ruling lacks sufficient reasoning. By virtue of the foregoing, I request a full review of the file.",
          registerNote:
            "«Por la presente», «carecer de» and «En virtud de lo expuesto» define formal Spanish administrative style.",
        },
      ],
      bespokeQuestions: [
        [
          "Which phrase best shifts «No han explicado bien por qué dicen que no» into C1 official Spanish?",
          [
            "El dictamen carece de motivación suficiente.",
            "No nos han contado nada claro sobre esto.",
            "La respuesta está fatal explicada.",
            "Me parece raro que digan que no.",
          ],
          0,
          "«carecer de motivación suficiente» is the exact legal-administrative formula.",
          "register-shift",
        ],
        [
          "What does «aportada en plazo» mean in this filing?",
          [
            "Submitted after the deadline",
            "Submitted within the required deadline",
            "Lost during review",
            "Withdrawn by the applicant",
          ],
          1,
          "«en plazo» means on time / within the statutory timeframe.",
          "collocation",
        ],
        [
          "What is the writer asking the authority to do?",
          [
            "Extend the submission deadline by six months",
            "Conduct a complete re-examination of the file",
            "Publish the ruling in the press",
            "Close the file without further action",
          ],
          1,
          "«solicito la revisión íntegra del expediente» requests a full file review.",
          "comprehension",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Análisis de prensa · Cultura y ciencia",
          title: "Entre los datos y el titular fácil",
          body: "Aunque ambos informes coinciden en el auge del aprendizaje digital, discrepan respecto a su alcance real. Lejos de zanjar la cuestión, los hallazgos sugieren que la constancia pesa más que la duración — aun cuando las críticas planteadas no resulten infundadas.",
          translation:
            "Although both reports agree on the rise of digital learning, they disagree regarding its real scope. Far from settling the question, the findings suggest that consistency carries more weight than duration — even though the criticisms raised are not unfounded.",
          registerNote:
            "Combines «Lejos de + infinitivo» with «aun cuando + subjuntivo» to concede partial validity without yielding the thesis.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «Lejos de zanjar la cuestión» imply about the new findings?",
          [
            "They put an end to the debate once and for all.",
            "They leave the debate open rather than settling it.",
            "They contradict the growth of digital tools.",
            "They prove consistency is unimportant.",
          ],
          1,
          "«Lejos de zanjar» ('far from settling') signals that debate continues.",
          "comprehension",
        ],
        [
          "What nuance does «no resulten infundadas» convey about the criticisms?",
          [
            "They are completely baseless.",
            "They carry real merit (understated double negative).",
            "They are identical to the study's thesis.",
            "They were never submitted in writing.",
          ],
          1,
          "«no resultar infundado» is a measured academic double negative conceding merit.",
          "nuance",
        ],
        [
          "Which verb collocates naturally with «la cuestión» to mean “to settle the matter”?",
          ["zanjar la cuestión", "romper la cuestión", "guardar la cuestión", "llamar la cuestión"],
          0,
          "«zanjar una cuestión / un debate» is a high-frequency C1–C2 Spanish collocation.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Boletín normativo · Disposición general",
          title: "Garantías en la contratación electrónica",
          body: "Conforme al artículo 4, toda plataforma deberá facilitar información verificable antes de formalizar el contrato. Las solicitudes carentes de justificación serán desestimadas; cualquier excepción quedará supeditada a autorización expresa.",
          translation:
            "Pursuant to Article 4, every platform shall provide verifiable information prior to formalising the contract. Applications lacking justification shall be dismissed; any exception shall remain subject to express authorisation.",
          registerNote:
            "Legal future («deberá», «serán desestimadas», «quedará supeditada») states binding statutory obligations.",
        },
      ],
      bespokeQuestions: [
        [
          "What function does the future tense «deberá facilitar» serve in Spanish statutory texts?",
          [
            "Uncertain speculation about next year",
            "Binding normative obligation ('shall provide')",
            "Polite conversational suggestion",
            "Past probability",
          ],
          1,
          "In Spanish legal/regulatory writing, «futuro de mandato» states enforceable obligations.",
          "syntax",
        ],
        [
          "When is an exception allowed under this provision?",
          [
            "Whenever a platform operates exclusively online",
            "Only subject to explicit authorisation",
            "Whenever justification is omitted",
            "After verbal notice to customers",
          ],
          1,
          "«quedará supeditada a autorización expresa» requires express authorisation.",
          "comprehension",
        ],
        [
          "Choose the accurate meaning of «carentes de justificación»:",
          [
            "Backed by thorough justification",
            "Lacking justification",
            "Exempt from justification",
            "Pending future justification",
          ],
          1,
          "«carente de» is the formal adjectival equivalent of «sin / que carece de».",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "dialogue-transcript",
          sourceLabel: "Mesa redonda · Barcelona",
          title: "Hacia un consenso viable",
          body: "«Reconozco que el calendario resulta exigente. Mejor dicho, no pretendemos improvisar, sino asegurar el respaldo técnico antes del despliegue. En el fondo, perseguimos el mismo objetivo — eso sí, sujeto a la disponibilidad presupuestaria.»",
          translation:
            "“I recognise that the timeline is demanding. Or rather, we do not intend to improvise, but to secure technical backing prior to rollout. At bottom, we pursue the same goal — mind you, subject to budget availability.”",
          registerNote:
            "«Mejor dicho» refines a claim mid-speech; «eso sí» adds a crisp spoken caveat without sounding hostile.",
        },
      ],
      bespokeQuestions: [
        [
          "What pragmatic role does «eso sí» play before «sujeto a la disponibilidad presupuestaria»?",
          [
            "It retracts the entire agreement.",
            "It introduces an important qualifying caveat naturally in spoken debate.",
            "It expresses surprise.",
            "It changes the subject completely.",
          ],
          1,
          "«eso sí» is an idiomatic Spanish discourse marker meaning 'mind you / granted, however'.",
          "nuance",
        ],
        [
          "Which phrase refines or sharpens a speaker's own preceding statement?",
          ["Mejor dicho", "Por casualidad", "Ni mucho menos", "A lo mejor"],
          0,
          "«Mejor dicho» ('or rather / more accurately') signals deliberate self-reformulation.",
          "register-shift",
        ],
        [
          "What does the speaker prioritise before rollout?",
          [
            "Speeding up the launch without preparation",
            "Securing technical backing and verifying budget availability",
            "Cancelling the project completely",
            "Replacing all stakeholders",
          ],
          1,
          "The speaker emphasizes «asegurar el respaldo técnico» and «disponibilidad presupuestaria».",
          "comprehension",
        ],
      ],
    },
  ],
  C2: [
    {
      authenticMaterials: [
        {
          kind: "editorial",
          sourceLabel: "Artículo de fondo · Prensa ibérica",
          title: "Más allá de los parches coyunturales",
          body: "Calificar esta partida puntual de reforma estructural peca de optimismo: ante la magnitud del déficit, no pasa de ser un parche. Con su diagnóstico sobrio, la ponente dio en el clavo — y el matiz irónico de su réplica no pasó inadvertido para nadie.",
          translation:
            "Calling this one-off allocation a structural reform errs on the side of optimism: given the scale of the deficit, it amounts to no more than a stopgap patch. With her sober diagnosis, the rapporteur hit the nail on the head — and the ironic undertone of her reply went unnoticed by no one.",
          registerNote:
            "Blends «pecar de», idiomatic «dar en el clavo» and litotes «no pasó inadvertido para nadie».",
        },
      ],
      bespokeQuestions: [
        [
          "What does «peca de optimismo» mean in elevated Spanish?",
          [
            "Is completely pessimistic",
            "Errs on the side of being overly optimistic",
            "Violates a statutory clause",
            "Avoids taking any stance",
          ],
          1,
          "«pecar de + abstract noun» idiomatically means to err on the side of excess (e.g. «pecar de ingenuo»).",
          "collocation",
        ],
        [
          "What does «no pasa de ser un parche» imply about the funding allocation?",
          [
            "It resolves the structural deficit permanently.",
            "It is merely a superficial, temporary fix.",
            "It exceeded all budget forecasts.",
            "It was rejected before debate.",
          ],
          1,
          "«un parche» (literally a patch) idiomatically describes an inadequate stopgap remedy.",
          "idiom",
        ],
        [
          "What effect does «no pasó inadvertido para nadie» create?",
          [
            "It states that the irony was completely missed.",
            "It uses double-negative understatement to stress everyone noticed the irony.",
            "It criticises the audience for inattention.",
            "It signals an accidental slip of the tongue.",
          ],
          1,
          "Litotes («no pasar inadvertido») underlines how unmistakable the ironic remark was.",
          "nuance",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "literary-excerpt",
          sourceLabel: "Ensayo literario · Crítica",
          title: "La voz esquiva y el lector activo",
          body: "Solo dentro del marco histórico de la posguerra se vislumbra la verdadera trascendencia de la novela. El narrador mantiene una deliberada ambivalencia y rehúye toda moraleja fácil, obligando al lector a sopesar cada sobreentendido.",
          translation:
            "Only within the historical framework of the post-war era does the novel's true far-reaching significance come into view. The narrator maintains a deliberate ambivalence and shuns every easy moral, compelling the reader to weigh each unspoken implication.",
          registerNote:
            "Uses «vislumbrarse», «rehúye» (from «rehuir») and «sopesar» — hallmarks of C2 critical prose.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «rehúye toda moraleja fácil» tell us about the narrator?",
          [
            "The narrator repeatedly states simple moral lessons.",
            "The narrator deliberately avoids simplistic moralising.",
            "The narrator rejects historical settings.",
            "The narrator writes primarily for children.",
          ],
          1,
          "«rehuir» means to shun or deliberately avoid.",
          "comprehension",
        ],
        [
          "Which sentence conjugates pronominal «vislumbrarse» correctly in formal Spanish?",
          [
            "Solo tras años de estudio se vislumbran los efectos reales.",
            "Solo tras años de estudio vislumbran los efectos reales a sí.",
            "Solo tras años de estudio se vislumbrar los efectos reales.",
            "Solo tras años de estudio se vislumbra los efectos reales.",
          ],
          0,
          "With plural «los efectos», the verb agrees in the plural: «se vislumbran».",
          "syntax",
        ],
        [
          "What does «sopesar cada sobreentendido» mean?",
          [
            "To ignore subtle hints",
            "To weigh each implied nuance carefully",
            "To rewrite the ending aloud",
            "To translate word for word",
          ],
          1,
          "«sopesar» means to weigh carefully (originally by hand); «sobreentendido» means unspoken implication.",
          "collocation",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "policy-brief",
          sourceLabel: "Dictamen arbitral · Alta dirección",
          title: "Equilibrio de intereses y concesiones mutuas",
          body: "Aun cuando las posturas de partida parecían irreconciliables, tras tres rondas se consolidó una base negociadora sólida. Con todo, cualquier acuerdo duradero presupone concesiones recíprocas; las exigencias unilaterales erosionan la credibilidad del proceso.",
          translation:
            "Even though the starting positions seemed irreconcilable, after three rounds a solid negotiating basis took shape. Even so, any lasting agreement presupposes reciprocal concessions; unilateral demands erode the credibility of the process.",
          registerNote:
            "«Con todo» ('even so / for all that') is an elegant high-register concessive transition.",
        },
      ],
      bespokeQuestions: [
        [
          "What does the discourse marker «Con todo» mean in this executive brief?",
          [
            "Together with everyone",
            "Even so / nevertheless",
            "In total sum",
            "Because of all factors",
          ],
          1,
          "In formal Spanish, «Con todo» is an elevated concessive connector equivalent to 'nevertheless / even so'.",
          "nuance",
        ],
        [
          "According to the ruling, what undermines the arbitration's credibility?",
          [
            "Holding three negotiation rounds",
            "One-sided demands without mutual compromise",
            "Documenting a negotiating basis",
            "Starting from opposing viewpoints",
          ],
          1,
          "«las exigencias unilaterales erosionan la credibilidad» identifies unilateral demands as corrosive.",
          "comprehension",
        ],
        [
          "Which phrase best elevates «El proyecto salió fatal» to C2 institutional register?",
          [
            "La iniciativa fracasó debido a una serie de obstáculos estructurales.",
            "El proyecto no fue muy bien la verdad.",
            "La cosa se complicó un montón al final.",
            "El plan salió regular por varias cosas.",
          ],
          0,
          "Precise nouns («iniciativa», «obstáculos estructurales») and «fracasar» match C2 formal discourse.",
          "register-shift",
        ],
      ],
    },
    {
      authenticMaterials: [
        {
          kind: "article-excerpt",
          sourceLabel: "Manual de estilo · Redacción avanzada",
          title: "Precisión frente a la ambigüedad deliberada",
          body: "La vaguedad de ciertos comunicados rara vez obedece al descuido: suele responder a la intención de dejar abiertas varias interpretaciones. Pulir un texto para ganar ritmo y pertinencia exige podar la retórica superflua sin sacrificar el matiz.",
          translation:
            "The vagueness of certain communiqués rarely stems from carelessness: it usually reflects an intention to leave several interpretations open. Polishing a text to gain rhythm and relevance requires pruning superfluous rhetoric without sacrificing nuance.",
          registerNote:
            "«obedecer a» ('to be due to') and «podar la retórica» ('to prune rhetoric') exemplify crisp C2 prose.",
        },
      ],
      bespokeQuestions: [
        [
          "What does «obedecer a» mean in «rara vez obedece al descuido»?",
          [
            "To follow a strict order",
            "To stem from / be attributable to",
            "To contradict directly",
            "To apologise for",
          ],
          1,
          "In formal Spanish, «obedecer a» means to be caused by or attributable to.",
          "collocation",
        ],
        [
          "What does the style guide advise editors to do?",
          [
            "Keep deliberate vagueness in every paragraph",
            "Cut redundant rhetoric while preserving meaningful nuance",
            "Remove all subtle distinctions for brevity",
            "Avoid reviewing rhythm altogether",
          ],
          1,
          "«podar la retórica superflua sin sacrificar el matiz» balances economy with precision.",
          "comprehension",
        ],
        [
          "What does «pertinencia» denote in editorial evaluation?",
          [
            "Persistence over time",
            "Relevance and appropriacy to context",
            "Deliberate ambiguity",
            "Grammatical length",
          ],
          1,
          "«pertinencia» refers to relevance and contextual suitability (a classic C2 false-friend check vs English 'pertinence').",
          "nuance",
        ],
      ],
    },
  ],
};
