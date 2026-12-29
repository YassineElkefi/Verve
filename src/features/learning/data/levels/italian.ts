import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const italianLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["svegliarsi", "to wake up", "daily-life"],
        ["fare colazione", "to have breakfast", "food"],
        ["andare a lavorare", "to go to work", "work"],
        ["sempre", "always", "daily-life"],
        ["a volte", "sometimes", "daily-life"],
        ["mai", "never", "daily-life"],
        ["alle sette", "at seven o'clock", "daily-life"],
        ["la routine", "the routine", "daily-life"],
      ],
      examples: [
        ["Mi sveglio alle sette del mattino.", "I wake up at seven in the morning."],
        ["A volte faccio colazione al bar.", "Sometimes I have breakfast at the café."],
        ["Non lavoro mai la domenica.", "I never work on Sundays."],
      ],
      grammarChecks: [
        ["Which sentence says “I wake up at seven”?", ["Mi sveglio alle sette.", "Sveglio mi alle sette.", "Mi sveglio a sette.", "Si sveglio alle sette."], 0, "The reflexive pronoun precedes the verb: mi sveglio."],
        ["How do you say “I never work”?", ["Non lavoro mai.", "Non mai lavoro.", "Lavoro non mai.", "Mai non lavoro."], 0, "“non ... mai” brackets the verb."],
      ],
    },
    {
      phrases: [
        ["la stazione", "the station", "travel"],
        ["il biglietto", "the ticket", "travel"],
        ["il treno", "the train", "travel"],
        ["partire", "to depart", "travel"],
        ["arrivare", "to arrive", "travel"],
        ["il binario", "the platform", "travel"],
        ["l'albergo", "the hotel", "travel"],
        ["la prenotazione", "the reservation", "travel"],
      ],
      examples: [
        ["Il treno per Milano parte alle quattordici e trenta.", "The train to Milan departs at 2:30 p.m."],
        ["Ho una prenotazione per due notti.", "I have a reservation for two nights."],
        ["Da quale binario parte il treno?", "From which platform does the train leave?"],
      ],
      grammarChecks: [
        ["Complete: “Il treno ___ alle otto.”", ["partire", "parte", "parto", "parti"], 1, "Il treno is third-person singular: parte."],
        ["How do you ask for a ticket politely?", ["Un biglietto per Roma, per favore.", "Dove biglietto Roma?", "Un biglietto è Roma?", "Dammi Roma."], 0, "“Un biglietto per + destination, per favore” is standard."],
        ["Choose the right articulated preposition: “Il treno arriva ___ binario 4.”", ["a il", "al", "nel il", "su il"], 1, "Italian combines “a + il” into the articulated preposition “al”."],
      ],
    },
    {
      phrases: [
        ["la taglia", "the size", "food"],
        ["provare", "to try on", "food"],
        ["troppo caro", "too expensive", "food"],
        ["il conto", "the bill", "food"],
        ["ordinare", "to order", "food"],
        ["il piatto", "the dish", "food"],
        ["il prezzo", "the price", "food"],
        ["un po' di", "a little / some", "food"],
      ],
      examples: [
        ["Ha questa camicia in una taglia più grande?", "Do you have this shirt in a larger size?"],
        ["Vorrei ordinare la zuppa e un po' di pane.", "I would like to order the soup and some bread."],
        ["Il conto, per favore.", "The bill, please."],
      ],
      grammarChecks: [
        ["Polite order: “___ un caffè, per favore.”", ["Vorrei", "Voglio essere", "Ho volere", "Sarei volere"], 0, "“Vorrei ...” is the standard polite order."],
        ["Which agreement is correct?", ["È troppo caro.", "È troppo cara.", "È troppo cari.", "È troppo care."], 0, "“troppo caro” agrees with a masculine singular noun."],
      ],
    },
    {
      phrases: [
        ["ieri", "yesterday", "daily-life"],
        ["il fine settimana", "the weekend", "daily-life"],
        ["visitare", "to visit", "daily-life"],
        ["sono andato(a)", "I went", "travel"],
        ["ho fatto", "I did / made", "daily-life"],
        ["il tempo", "the weather", "daily-life"],
        ["domani", "tomorrow", "daily-life"],
        ["incontrarsi", "to meet up", "daily-life"],
      ],
      examples: [
        ["Ieri ho visitato la mia amica in centro.", "Yesterday I visited my friend in the city centre."],
        ["Domani fa bel tempo.", "Tomorrow the weather will be good."],
        ["Ci vediamo sabato alle cinque?", "Shall we meet on Saturday at five?"],
      ],
      grammarChecks: [
        ["Choose the correct passato prossimo.", ["Ieri visito la mia amica.", "Ieri ho visitato la mia amica.", "Ieri visiting la mia amica.", "Ieri ho visitare la mia amica."], 1, "Ieri signals a completed action: ho visitato."],
        ["Which sentence uses the near future?", ["Domani vado al cinema.", "Domani sono andato al cinema.", "Domani andare io al cinema.", "Domani ero al cinema."], 0, "“vado al cinema” with domani expresses a near-future plan."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["già", "already", "travel"],
        ["non sono mai stato(a)", "I have never been", "travel"],
        ["il viaggio", "the journey", "travel"],
        ["raccontare", "to tell / recount", "culture"],
        ["il ricordo", "the memory", "culture"],
        ["lungo il cammino", "along the way", "travel"],
        ["l'alloggio", "the accommodation", "travel"],
        ["impressionante", "impressive", "culture"],
      ],
      examples: [
        ["Sono già stato una volta a Firenze.", "I have already been to Florence once."],
        ["Mi ha raccontato del suo viaggio sulle Alpi.", "She told me about her trip through the Alps."],
        ["La città mi ha impressionato più di quanto immaginassi.", "The city impressed me more than I imagined."],
      ],
      grammarChecks: [
        ["Choose the correct passato prossimo with andare.", ["Sono già andato a Roma.", "Ho già andato a Roma.", "Sono già andare a Roma.", "Ho già stato andato a Roma."], 0, "Andare uses essere in the passato prossimo: sono andato(a)."],
        ["Complete: “È ___ di quanto pensassi.”", ["più interessante", "molto interessante", "il più interessante", "così interessante"], 0, "“più ... di quanto” forms a comparison."],
      ],
    },
    {
      phrases: [
        ["secondo me", "in my opinion", "opinions"],
        ["pensare che", "to think that", "opinions"],
        ["essere d'accordo", "to agree", "opinions"],
        ["non essere d'accordo", "to disagree", "opinions"],
        ["per questo", "therefore", "opinions"],
        ["anche se", "although", "grammar"],
        ["la ragione", "the reason", "opinions"],
        ["valere la pena", "to be worthwhile", "opinions"],
      ],
      examples: [
        ["Penso che sia importante perché migliora la sicurezza.", "I think it is important because it improves safety."],
        ["Anche se pioveva, il concerto si è svolto all'aperto.", "Although it was raining, the concert took place outdoors."],
        ["Secondo me, lo sforzo vale la pena.", "In my opinion, the effort is worthwhile."],
      ],
      grammarChecks: [
        ["Complete: “Questa è la collega ___ mi ha spiegato il progetto.”", ["che", "cui", "di cui", "dove"], 0, "“che” is the subject of mi ha spiegato."],
        ["Which connector expresses contrast?", ["per questo", "anche se", "inoltre", "quindi"], 1, "“anche se” means although / even though."],
        ["Complete with the congiuntivo presente: “Penso che questo progetto ___ molto utile.”", ["è", "sia", "era", "sarà"], 1, "Verbs of opinion like “pensare che” trigger the Italian subjunctive: “sia”."],
      ],
    },
    {
      phrases: [
        ["candidarsi a", "to apply for", "work"],
        ["il posto", "the position", "work"],
        ["il curriculum", "the CV", "work"],
        ["l'esperienza", "experience", "work"],
        ["il colloquio di lavoro", "the job interview", "work"],
        ["la competenza", "the skill", "work"],
        ["lo stipendio", "the salary", "work"],
        ["la formazione", "training / education", "work"],
      ],
      examples: [
        ["Mi sono candidato a un posto di traduttore.", "I have applied for a translator position."],
        ["Nel curriculum compare la mia esperienza precedente.", "My CV lists my previous experience."],
        ["Il colloquio di lavoro è giovedì.", "The job interview is on Thursday."],
      ],
      grammarChecks: [
        ["What does “candidarsi a un posto” mean?", ["To resign", "To apply for a position", "To change departments", "To found a company"], 1, "“candidarsi a” means to apply for."],
        ["Complete: “Mi ___ al posto.”", ["sono candidato", "ho candidato", "candidato", "candidarmi"], 0, "Reflexive with essere: mi sono candidato(a)."],
      ],
    },
    {
      phrases: [
        ["invitare", "to invite", "greetings"],
        ["annullare", "to cancel", "greetings"],
        ["lasciare un messaggio", "to leave a message", "daily-life"],
        ["informarsi", "to enquire", "daily-life"],
        ["il consiglio", "the advice", "opinions"],
        ["la visita medica", "the doctor's appointment", "daily-life"],
        ["sentirsi", "to feel", "daily-life"],
        ["passare il messaggio", "to pass on a message", "daily-life"],
      ],
      examples: [
        ["Ti inviterei volentieri a cena.", "I would gladly invite you to dinner."],
        ["Se fossi in te, andrei dal medico.", "If I were you, I would see a doctor."],
        ["Può passargli questo messaggio, per favore?", "Could you pass on this message?"],
      ],
      grammarChecks: [
        ["Which sentence gives polite advice?", ["Devi andare dal medico subito.", "Se fossi in te, andrei dal medico.", "Vai dal medico!", "Dal medico andrei tu."], 1, "“Se fossi in te, andrei ...” is polite conditional advice."],
        ["Complete: “Ti invito ___ cena.”", ["per", "a", "con", "in"], 1, "“invitare a + infinitive”: invitare a cena."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["la causa", "the cause", "academic"],
        ["la conseguenza", "the consequence", "academic"],
        ["nondimeno", "nevertheless", "grammar"],
        ["mentre", "whereas / while", "grammar"],
        ["in considerazione di", "in view of", "academic"],
        ["l'impatto", "the impact", "academic"],
        ["di conseguenza", "consequently", "grammar"],
        ["l'ipotesi", "the assumption", "academic"],
      ],
      examples: [
        ["La scadenza era stretta; nondimeno abbiamo consegnato tutto in tempo.", "The deadline was tight; nevertheless, we handed everything in on time."],
        ["La misura è stata riveduta in considerazione delle critiche.", "The measure was revised in view of the criticism."],
        ["Mentre alcuni approvavano, altri sollevavano dubbi.", "While some approved, others raised doubts."],
      ],
      grammarChecks: [
        ["Which connector means “nevertheless”?", ["per questo", "nondimeno", "non appena", "mentre"], 1, "“nondimeno” means nevertheless."],
        ["What happened? “La misura non è stata abolita, ma riveduta.”", ["It was abolished.", "It was revised.", "It was ignored.", "It was introduced unchanged."], 1, "“non ... ma ...” contrasts abolished with revised."],
      ],
    },
    {
      phrases: [
        ["la sostenibilità", "sustainability", "society"],
        ["la tutela ambientale", "environmental protection", "society"],
        ["l'emissione", "emission", "society"],
        ["rinnovabile", "renewable", "society"],
        ["la misura", "the measure", "society"],
        ["la popolazione", "the population", "society"],
        ["l'infrastruttura", "infrastructure", "society"],
        ["incidere su", "to affect", "society"],
      ],
      examples: [
        ["Le energie rinnovabili incidono sulle emissioni nel lungo termine.", "Renewable energy affects emissions in the long term."],
        ["La città investe nelle infrastrutture pubbliche.", "The city invests in public infrastructure."],
        ["La popolazione ha valutato con attenzione le nuove misure.", "The public carefully assessed the new measures."],
      ],
      grammarChecks: [
        ["Complete: “La decisione ___ dalla commissione.”", ["è stata presa", "ha preso", "è prendere", "ha stato presa"], 0, "Passive in passato prossimo: è stata presa."],
        ["Which phrase means “to affect”?", ["candidarsi a", "incidere su", "ricordarsi di", "rinunciare a"], 1, "“incidere su” means to have an impact on."],
      ],
    },
    {
      phrases: [
        ["la proposta", "the proposal", "work"],
        ["la riunione", "the meeting", "work"],
        ["il contratto", "the contract", "work"],
        ["la responsabilità", "responsibility", "work"],
        ["la scadenza", "the deadline", "work"],
        ["chiarire", "to clarify", "work"],
        ["il progresso", "progress", "work"],
        ["l'accordo", "the agreement", "work"],
      ],
      examples: [
        ["Vorrei illustrare brevemente la proposta.", "I would like to briefly explain the proposal."],
        ["La scadenza per il rapporto è il prossimo venerdì.", "The deadline for the report is next Friday."],
        ["Abbiamo raggiunto un accordo sulle responsabilità.", "We reached an agreement on responsibilities."],
      ],
      grammarChecks: [
        ["Which response supports a proposal while acknowledging a concern?", ["Non mi interessa.", "La proposta è sensata purché i costi restino trasparenti.", "Non ho tempo.", "Forse domani."], 1, "“purché” introduces a constructive condition."],
        ["Complete: “Il rapporto ___ presentato entro venerdì.”", ["deve essere", "ha", "è stato essere", "avrà"], 0, "“deve essere + past participle” expresses passive obligation."],
      ],
    },
    {
      phrases: [
        ["i dubbi", "concerns / doubts", "opinions"],
        ["presumibilmente", "presumably", "opinions"],
        ["in caso di dubbio", "if in doubt", "opinions"],
        ["la posizione contraria", "the opposing view", "opinions"],
        ["per quanto", "as far as", "grammar"],
        ["presupporre", "to presuppose", "academic"],
        ["il limite", "the limitation", "academic"],
        ["prevalere", "to outweigh / prevail", "opinions"],
      ],
      examples: [
        ["I vantaggi prevalgono sui dubbi, purché i rischi restino contenuti.", "The advantages outweigh the doubts provided risks remain contained."],
        ["Per quanto ne sappiamo, non ci sono stati ritardi.", "As far as we know, there were no delays."],
        ["Se avessimo più tempo, potremmo esaminare entrambe le opzioni.", "If we had more time, we could examine both options."],
      ],
      grammarChecks: [
        ["Complete: “Vorrei sapere se ___ aiutarmi.”", ["potessi", "puoi", "potessi avere", "potere"], 0, "“potessi” (imperfect subjunctive) is polite in indirect questions."],
        ["Which is an unreal conditional?", ["Se piove, restiamo a casa.", "Se avessimo più tempo, verremmo.", "Quando sono arrivato, era già notte.", "Perché ha piovuto, siamo rimasti."], 1, "“avessimo ... verremmo” forms an unreal conditional."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["le obiezioni", "the objections", "opinions"],
        ["nonostante", "notwithstanding / despite", "academic"],
        ["la formulazione", "the wording", "academic"],
        ["il registro linguistico", "the register", "academic"],
        ["pronunciarsi su", "to comment on", "academic"],
        ["la precisione", "the precision", "academic"],
        ["in sostanza", "in substance", "academic"],
        ["il carattere vincolante", "the binding nature", "academic"],
      ],
      examples: [
        ["Nonostante le obiezioni, il comitato ha confermato la decisione.", "Notwithstanding the objections, the committee confirmed the decision."],
        ["Con la presente deseo sollevare un'obiezione a questa decisione.", "I hereby wish to lodge an objection to this decision."],
        ["La formulazione consente maggiore precisione.", "The wording allows for greater precision."],
      ],
      grammarChecks: [
        ["Which expression means “notwithstanding the objections”?", ["nonostante le obiezioni", "a causa delle obiezioni", "al posto delle obiezioni", "in assenza di obiezioni"], 0, "“nonostante” means despite / notwithstanding."],
        ["Which opening fits a formal written objection?", ["Ehi, non va bene!", "Con la presente deseo sollevare un'obiezione.", "Be', sono contro.", "È una schifezza."], 1, "“Con la presente” is formal written register."],
      ],
    },
    {
      phrases: [
        ["la tesi", "the thesis", "academic"],
        ["confutare", "to refute", "academic"],
        ["la conclusione", "the conclusion", "academic"],
        ["lo stato dell'arte", "the state of the art", "academic"],
        ["suggerire", "to suggest / imply", "academic"],
        ["la posizione", "the stance", "academic"],
        ["il presupposto", "the implicit assumption", "academic"],
        ["infondato", "groundless", "academic"],
      ],
      examples: [
        ["Le obiezioni non sono infondate, ma indeboliscono solo parzialmente la tesi.", "The objections are not groundless, but only partly weaken the thesis."],
        ["Lo studio suggerisce che la regolarità conti più della durata.", "The study suggests that regularity matters more than duration."],
        ["L'autore riconosce la posizione avversa senza adottarla.", "The author acknowledges the opposing position without adopting it."],
      ],
      grammarChecks: [
        ["“Lo studio suggerisce che ...” means:", ["The study proves definitively.", "The study suggests.", "The study denies.", "The study commissions."], 1, "In academic Italian, “suggerire” means to indicate or imply."],
        ["Choose the correct subjunctive after “suggerisce che”.", ["la regolarità conti più della durata", "la regolarità conta più della durata", "la regolarità conterà più della durata", "la regolarità contava più della durata"], 0, "“suggerire che” takes the subjunctive: conti."],
      ],
    },
    {
      phrases: [
        ["la disposizione", "the provision / rule", "academic"],
        ["la richiesta", "the application / motion", "academic"],
        ["il requisito", "the requirement", "academic"],
        ["la procedura", "the procedure", "academic"],
        ["la competenza", "jurisdiction", "academic"],
        ["la motivazione", "the reasoning", "academic"],
        ["approvare", "to pass / adopt", "academic"],
        ["la legittimità", "lawfulness", "academic"],
      ],
      examples: [
        ["La richiesta è stata respinta per mancanza di motivazione.", "The application was rejected for lack of reasoning."],
        ["Ai sensi dell'articolo 4, la disposizione si applica anche ai contratti online.", "Under article 4, the provision also applies to online contracts."],
        ["È stata verificata la legittimità della procedura.", "The lawfulness of the procedure was examined."],
      ],
      grammarChecks: [
        ["Which modal expresses a binding rule?", ["Potrebbe", "Dovrebbe", "Deve", "Vorrebbe"], 2, "“deve” states an obligation; “dovrebbe” is softer advice."],
        ["“Per mancanza di motivazione” means:", ["Because of the reasoning", "For lack of reasoning", "Despite the reasoning", "Regarding reasoning"], 1, "“per mancanza di” means for lack of."],
      ],
    },
    {
      phrases: [
        ["la sfumatura", "the nuance", "opinions"],
        ["intendersi", "to reach an understanding", "culture"],
        ["concedere", "to concede", "opinions"],
        ["scegliere le parole", "to choose one's words", "academic"],
        ["in fondo", "fundamentally", "opinions"],
        ["salvo", "subject to / except for", "academic"],
        ["le reazioni", "the reactions", "culture"],
        ["prendere le distanze da", "to distance oneself from", "opinions"],
      ],
      examples: [
        ["In fondo siamo d'accordo, anche se le sfumature differiscono.", "Fundamentally we agree, even though the nuances differ."],
        ["Concedo che l'obiezione sia legittima.", "I concede that the objection is legitimate."],
        ["La decisione vale salvo verifica finale.", "The decision applies subject to final review."],
      ],
      grammarChecks: [
        ["Which phrase politely concedes a point?", ["È falso.", "Concedo che ...", "Non mi interessa.", "Insisto sul fatto che ..."], 1, "“Concedo che ...” concedes a point calmly."],
        ["“Salvo verifica finale” means:", ["In addition to final review", "Subject to final review", "Instead of final review", "Regardless of final review"], 1, "“salvo” introduces a condition or exception."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["un palliativo", "a stopgap / superficial fix", "culture"],
        ["colpire nel segno", "to hit the nail on the head", "culture"],
        ["tirarsi fuori", "to extricate oneself", "culture"],
        ["buttarsi nell'acqua", "to jump in at the deep end", "culture"],
        ["la sfumatura ironica", "the ironic nuance", "culture"],
        ["il sottotesto", "the subtext / undertone", "culture"],
        ["relativizzare", "to put in perspective", "culture"],
        ["la scelta lessicale", "lexical choice", "culture"],
      ],
      examples: [
        ["Il provvedimento è stato solo un palliativo.", "The measure was merely a stopgap."],
        ["Con quella battuta ha colpito nel segno.", "With that remark he hit the nail on the head."],
        ["Il sottotesto della sua risposta era difficile da ignorare.", "The subtext of his reply was hard to ignore."],
      ],
      grammarChecks: [
        ["Which expression means a superficial remedy?", ["un palliativo", "buttarsi nell'acqua", "colpire nel segno", "tirarsi fuori"], 0, "“un palliativo” is a makeshift or superficial fix."],
        ["What does “colpire nel segno” mean?", ["To miss the point", "To hit the nail on the head", "To change the subject", "To postpone a decision"], 1, "It means to identify the essential point precisely."],
      ],
    },
    {
      phrases: [
        ["il quadro teorico", "the theoretical framework", "academic"],
        ["la problematica", "the problem statement", "academic"],
        ["il riscontro", "the finding", "academic"],
        ["la forma di rappresentazione", "the mode of representation", "academic"],
        ["il narratore", "the narrator", "culture"],
        ["l'ambivalenza", "ambivalence", "academic"],
        ["profilarsi", "to emerge / take shape", "academic"],
        ["la portata", "the far-reaching significance", "academic"],
      ],
      examples: [
        ["Solo nel quadro della ricerca successiva si misura la portata dell'opera.", "Only within the frame of later research does the work's significance become clear."],
        ["Il narratore mantiene un'ambivalenza deliberata.", "The narrator maintains a deliberate ambivalence."],
        ["La problematica si profila già nel primo paragrafo.", "The problem statement already emerges in the first paragraph."],
      ],
      grammarChecks: [
        ["“La portata di una decisione” refers to:", ["Its immediate cost", "Its far-reaching significance", "Its wording", "Its popularity"], 1, "“portata” denotes the scope and lasting impact."],
        ["Choose the correct sentence.", ["I risultati si profilano solo dopo anni.", "I risultati profilano solo dopo anni.", "I risultati si profilare solo dopo anni.", "I risultati si sono profilati per anni."], 0, "“profilarsi” is pronominal: si profilano."],
      ],
    },
    {
      phrases: [
        ["la configurazione degli interessi", "the configuration of interests", "academic"],
        ["la base di negoziazione", "the negotiating basis", "work"],
        ["la concessione", "the concession", "work"],
        ["la credibilità", "credibility", "opinions"],
        ["la contropartita", "the counter-performance", "work"],
        ["imperturbabile", "unmoved / imperturbable", "opinions"],
        ["l'arbitrato", "arbitration", "academic"],
        ["l'intesa", "the settlement / understanding", "work"],
      ],
      examples: [
        ["Ogni intesa presuppone concessioni reciproche.", "Any understanding presupposes mutual concessions."],
        ["I negoziatori sono rimasti imperturbabili di fronte alle accuse.", "The negotiators remained unmoved by the accusations."],
        ["Solo dopo vari incontri è emersa una base di negoziazione.", "Only after several rounds did a negotiating basis emerge."],
      ],
      grammarChecks: [
        ["Which sentence uses the most precise formal register?", ["La faccenda è andata male.", "Il progetto è fallito a causa di una serie di ostacoli strutturali.", "È stato un po' difficile.", "Non è andata proprio bene."], 1, "Nominal style and precise lexis suit formal discourse."],
        ["“Ogni intesa presuppone ...” means:", ["It rules out ...", "It presupposes ...", "It replaces ...", "It delays ..."], 1, "“presuppore” means to presuppose."],
      ],
    },
    {
      phrases: [
        ["l'ambiguità", "ambiguity", "academic"],
        ["la sfumatura", "differentiation / nuancing", "academic"],
        ["l'angolo di analisi", "the angle / approach", "academic"],
        ["la pertinenza", "appropriacy / relevance", "academic"],
        ["in determinate circostanze", "under certain circumstances", "academic"],
        ["l'allusione", "the allusion", "culture"],
        ["l'equilibrio", "balance", "academic"],
        ["il centro dell'attenzione", "the focus of attention", "academic"],
      ],
      examples: [
        ["L'ambiguità della formulazione ammette diverse interpretazioni.", "The ambiguity of the wording permits several interpretations."],
        ["In determinate circostanze, un'altra formulazione risulta più pertinente.", "Under certain circumstances, another wording is more appropriate."],
        ["L'attenzione si concentra sull'equilibrio dell'analisi.", "The focus is on the balance of the analysis."],
      ],
      grammarChecks: [
        ["Which sentence contains a concessive clause with correct subjunctive?", ["Benché i dati siano incompleti, emerge un chiaro schema.", "Benché sono i dati incompleti, emerge un chiaro schema.", "Benché i dati incompleti siano, emerge un chiaro schema.", "Benché i dati siano incompleti, emerge uno schema chiaro no."], 0, "“benché” takes the subjunctive: siano."],
        ["“Pertinenza” means:", ["Ambiguity", "Relevance / appropriacy", "Delay", "Opposition"], 1, "“pertinenza” denotes suitability to context."],
      ],
    },
  ],
};
