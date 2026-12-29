import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const frenchLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["se lever", "to get up", "daily-life"],
        ["prendre le petit-déjeuner", "to have breakfast", "food"],
        ["aller au travail", "to go to work", "work"],
        ["toujours", "always", "daily-life"],
        ["parfois", "sometimes", "daily-life"],
        ["jamais", "never", "daily-life"],
        ["à sept heures", "at seven o'clock", "daily-life"],
        ["la routine", "the routine", "daily-life"],
      ],
      examples: [
        ["Je me lève à sept heures du matin.", "I get up at seven in the morning."],
        ["Parfois je prends le petit-déjeuner au café.", "Sometimes I have breakfast at the café."],
        ["Je ne travaille jamais le dimanche.", "I never work on Sundays."],
      ],
      grammarChecks: [
        ["Which sentence says “I get up at seven”?", ["Je me lève à sept heures.", "Je lève me à sept heures.", "Je me lève en sept heures.", "Je se lève à sept heures."], 0, "The reflexive pronoun precedes the conjugated verb: je me lève."],
        ["How do you say “I never work”?", ["Je ne travaille jamais.", "Je ne jamais travaille.", "Je travaille ne jamais.", "Jamais je ne travaille pas."], 0, "« ne ... jamais » brackets the conjugated verb."],
        ["How do you say “I have lived in Lyon for three years” (and still live there)?", ["J'habite à Lyon depuis trois ans.", "J'ai habité à Lyon depuis trois ans.", "J'habite à Lyon pour trois ans.", "J'habitais à Lyon depuis trois ans."], 0, "French uses « depuis » + present tense for an action that started in the past and continues now."],
      ],
    },
    {
      phrases: [
        ["la gare", "the station", "travel"],
        ["le billet", "the ticket", "travel"],
        ["le train", "the train", "travel"],
        ["partir", "to depart", "travel"],
        ["arriver", "to arrive", "travel"],
        ["le quai", "the platform", "travel"],
        ["l'hôtel", "the hotel", "travel"],
        ["la réservation", "the reservation", "travel"],
      ],
      examples: [
        ["Le train pour Lyon part à quatorze heures trente.", "The train to Lyon departs at 2:30 p.m."],
        ["J'ai une réservation pour deux nuits.", "I have a reservation for two nights."],
        ["De quel quai part le train ?", "From which platform does the train leave?"],
      ],
      grammarChecks: [
        ["Complete: « Le train ___ à huit heures. »", ["partir", "part", "pars", "partent"], 1, "Le train is third-person singular: part."],
        ["How do you ask for a ticket politely?", ["Un billet pour Marseille, s'il vous plaît.", "Où billet Marseille ?", "Un billet est Marseille ?", "Donnez Marseille."], 0, "« Un billet pour + destination, s'il vous plaît » is standard."],
        ["Choose the right transport prepositions: “Je vais ___ train, puis ___ pied.”", ["à / en", "en / à", "dans / sur", "par / en"], 1, "Use « en » for enclosed transport (en train, en métro) and « à » for à pied / à vélo."],
      ],
    },
    {
      phrases: [
        ["la taille", "the size", "food"],
        ["essayer", "to try on", "food"],
        ["trop cher", "too expensive", "food"],
        ["l'addition", "the bill", "food"],
        ["commander", "to order", "food"],
        ["le plat", "the dish", "food"],
        ["le prix", "the price", "food"],
        ["un peu de", "a little / some", "food"],
      ],
      examples: [
        ["Avez-vous cette chemise en une taille plus grande ?", "Do you have this shirt in a larger size?"],
        ["Je voudrais commander la soupe et un peu de pain.", "I would like to order the soup and some bread."],
        ["L'addition, s'il vous plaît.", "The bill, please."],
      ],
      grammarChecks: [
        ["Polite order: « ___ un café, s'il vous plaît. »", ["Je voudrais", "Je veux être", "J'ai vouloir", "Je serais vouloir"], 0, "« Je voudrais ... » is the standard polite order."],
        ["Which agreement is correct for a masculine singular item?", ["C'est trop cher.", "C'est trop chère.", "C'est trop chers.", "C'est trop chères."], 0, "« cher » agrees in gender and number with the noun."],
      ],
    },
    {
      phrases: [
        ["hier", "yesterday", "daily-life"],
        ["le week-end", "the weekend", "daily-life"],
        ["visiter", "to visit", "daily-life"],
        ["je suis allé(e)", "I went", "travel"],
        ["j'ai fait", "I did / made", "daily-life"],
        ["le temps", "the weather", "daily-life"],
        ["demain", "tomorrow", "daily-life"],
        ["se retrouver", "to meet up", "daily-life"],
      ],
      examples: [
        ["Hier j'ai rendu visite à mon amie.", "Yesterday I visited my friend."],
        ["Demain il fera beau.", "Tomorrow the weather will be good."],
        ["On se retrouve samedi à cinq heures ?", "Shall we meet on Saturday at five?"],
      ],
      grammarChecks: [
        ["Choose the correct passé composé.", ["Hier je visite mon amie.", "Hier j'ai visité mon amie.", "Hier je visiting mon amie.", "Hier j'ai visiter mon amie."], 1, "Hier signals a completed action: j'ai visité."],
        ["Which sentence expresses a near-future plan?", ["Demain je vais au cinéma.", "Demain je suis allé au cinéma.", "Demain aller je au cinéma.", "Demain j'étais au cinéma."], 0, "« je vais au cinéma » with demain expresses a near-future plan."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["déjà", "already", "travel"],
        ["je n'ai jamais été", "I have never been", "travel"],
        ["le voyage", "the journey", "travel"],
        ["raconter", "to tell / recount", "culture"],
        ["le souvenir", "the memory", "culture"],
        ["en chemin", "on the way", "travel"],
        ["le logement", "the accommodation", "travel"],
        ["impressionnant", "impressive", "culture"],
      ],
      examples: [
        ["Je suis déjà allé une fois à Lyon.", "I have already been to Lyon once."],
        ["Elle m'a raconté son voyage dans les Alpes.", "She told me about her trip through the Alps."],
        ["La ville m'a impressionné plus que je ne l'attendais.", "The city impressed me more than I expected."],
      ],
      grammarChecks: [
        ["Choose the correct passé composé with aller.", ["Je suis déjà allé à Paris.", "J'ai déjà allé à Paris.", "Je suis déjà aller à Paris.", "J'ai déjà été allé à Paris."], 0, "Aller uses être in the passé composé: je suis allé(e)."],
        ["Complete: « C'est ___ que je ne pensais. »", ["plus intéressant", "très intéressant", "le plus intéressant", "si intéressant"], 0, "« plus ... que » forms a comparison."],
        ["Choose the right contrast of imparfait (scene) and passé composé (event):", ["Il pleuvait quand le train est arrivé.", "Il a plu quand le train arrivait souvent.", "Il pleut quand le train est arrivé hier.", "Il pleuvait quand le train arrivait soudain."], 0, "Use « imparfait » for background weather (« il pleuvait ») and « passé composé » for the sudden event (« est arrivé »)."],
      ],
    },
    {
      phrases: [
        ["à mon avis", "in my opinion", "opinions"],
        ["penser que", "to think that", "opinions"],
        ["être d'accord", "to agree", "opinions"],
        ["ne pas être d'accord", "to disagree", "opinions"],
        ["c'est pourquoi", "therefore", "opinions"],
        ["bien que", "although", "grammar"],
        ["la raison", "the reason", "opinions"],
        ["valoir la peine", "to be worthwhile", "opinions"],
      ],
      examples: [
        ["Je pense que c'est important parce que cela améliore la sécurité.", "I think it is important because it improves safety."],
        ["Bien qu'il pleuve, le concert a lieu en plein air.", "Although it is raining, the concert is taking place outdoors."],
        ["À mon avis, l'effort vaut la peine.", "In my opinion, the effort is worthwhile."],
      ],
      grammarChecks: [
        ["Complete: « Voici la collègue ___ m'a expliqué le projet. »", ["qui", "que", "dont", "où"], 0, "« qui » is the subject of m'a expliqué."],
        ["Which connector expresses contrast?", ["c'est pourquoi", "bien que", "en outre", "donc"], 1, "« bien que » means although and takes the subjunctive."],
        ["Complete with the present subjunctive: « Bien qu'il ___ tard, nous continuons. »", ["est", "soit", "était", "sera"], 1, "« bien que » triggers the subjunctive: « soit » (être)."],
      ],
    },
    {
      phrases: [
        ["postuler à", "to apply for", "work"],
        ["le poste", "the position", "work"],
        ["le CV", "the CV", "work"],
        ["l'expérience", "experience", "work"],
        ["l'entretien d'embauche", "the job interview", "work"],
        ["la compétence", "the skill", "work"],
        ["le salaire", "the salary", "work"],
        ["la formation", "training / education", "work"],
      ],
      examples: [
        ["Je postule à un poste de traducteur.", "I am applying for a translator position."],
        ["Mon CV présente mon expérience précédente.", "My CV presents my previous experience."],
        ["L'entretien d'embauche a lieu jeudi.", "The job interview is on Thursday."],
      ],
      grammarChecks: [
        ["What does « postuler à un poste » mean?", ["To resign", "To apply for a position", "To change departments", "To found a company"], 1, "« postuler à » means to apply for."],
        ["Complete: « J'ai ___ à ce poste. »", ["postulé", "postuler", "postule", "postulant"], 0, "Passé composé with avoir: j'ai postulé."],
      ],
    },
    {
      phrases: [
        ["inviter", "to invite", "greetings"],
        ["annuler", "to cancel", "greetings"],
        ["laisser un message", "to leave a message", "daily-life"],
        ["se renseigner", "to enquire", "daily-life"],
        ["le conseil", "the advice", "opinions"],
        ["le rendez-vous chez le médecin", "the doctor's appointment", "daily-life"],
        ["se sentir", "to feel", "daily-life"],
        ["transmettre le message", "to pass on a message", "daily-life"],
      ],
      examples: [
        ["Je t'inviterais volontiers à dîner.", "I would gladly invite you to dinner."],
        ["Si j'étais toi, j'irais chez le médecin.", "If I were you, I would see a doctor."],
        ["Pouvez-vous lui transmettre ce message ?", "Could you pass on this message?"],
      ],
      grammarChecks: [
        ["Which sentence gives polite advice?", ["Tu dois aller chez le médecin tout de suite.", "Si j'étais toi, j'irais chez le médecin.", "Va chez le médecin !", "Chez le médecin irais tu."], 1, "« Si j'étais toi, j'irais ... » is polite conditional advice."],
        ["Complete: « Je t'invite ___ dîner. »", ["pour", "à", "avec", "en"], 1, "« inviter à + infinitive »: inviter à dîner."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["la cause", "the cause", "academic"],
        ["la conséquence", "the consequence", "academic"],
        ["néanmoins", "nevertheless", "grammar"],
        ["tandis que", "whereas", "grammar"],
        ["compte tenu de", "in view of", "academic"],
        ["l'impact", "the impact", "academic"],
        ["par conséquent", "consequently", "grammar"],
        ["l'hypothèse", "the assumption", "academic"],
      ],
      examples: [
        ["Le délai était court ; néanmoins, nous avons tout rendu à temps.", "The deadline was tight; nevertheless, we handed everything in on time."],
        ["La mesure a été révisée compte tenu des critiques.", "The measure was revised in view of the criticism."],
        ["Tandis que certains approuvaient, d'autres exprimaient des réserves.", "While some approved, others voiced reservations."],
      ],
      grammarChecks: [
        ["Which connector means “nevertheless”?", ["c'est pourquoi", "néanmoins", "dès que", "tandis que"], 1, "« néanmoins » means nevertheless."],
        ["What happened? « La mesure n'a pas été supprimée, mais révisée. »", ["It was abolished.", "It was revised.", "It was ignored.", "It was introduced unchanged."], 1, "« pas ... mais ... » contrasts suppressed with revised."],
      ],
    },
    {
      phrases: [
        ["la durabilité", "sustainability", "society"],
        ["la protection de l'environnement", "environmental protection", "society"],
        ["l'émission", "emission", "society"],
        ["renouvelable", "renewable", "society"],
        ["la mesure", "the measure", "society"],
        ["la population", "the population", "society"],
        ["l'infrastructure", "infrastructure", "society"],
        ["avoir un effet sur", "to affect", "society"],
      ],
      examples: [
        ["Les énergies renouvelables ont un effet sur les émissions à long terme.", "Renewable energy affects emissions in the long term."],
        ["La ville investit dans les infrastructures publiques.", "The city invests in public infrastructure."],
        ["La population a examiné les nouvelles mesures avec attention.", "The public scrutinised the new measures carefully."],
      ],
      grammarChecks: [
        ["Complete: « La décision ___ par la commission. »", ["a été prise", "a pris", "est prendre", "a été prendre"], 0, "Passive in passé composé: a été prise."],
        ["Which phrase means “to affect”?", ["postuler à", "avoir un effet sur", "se souvenir de", "renoncer à"], 1, "« avoir un effet sur » means to have an effect on."],
      ],
    },
    {
      phrases: [
        ["la proposition", "the proposal", "work"],
        ["la réunion", "the meeting", "work"],
        ["le contrat", "the contract", "work"],
        ["la responsabilité", "responsibility", "work"],
        ["le délai", "the deadline", "work"],
        ["clarifier", "to clarify", "work"],
        ["le progrès", "progress", "work"],
        ["l'accord", "the agreement", "work"],
      ],
      examples: [
        ["Je voudrais présenter brièvement la proposition.", "I would like to briefly present the proposal."],
        ["Le délai pour le rapport est vendredi prochain.", "The deadline for the report is next Friday."],
        ["Nous sommes parvenus à un accord sur les responsabilités.", "We reached an agreement on responsibilities."],
      ],
      grammarChecks: [
        ["Which response supports a proposal while acknowledging a concern?", ["Cela m'est égal.", "La proposition est pertinente à condition que les coûts restent transparents.", "Je n'ai pas le temps.", "Peut-être demain."], 1, "« à condition que » introduces a constructive condition."],
        ["Complete: « Le rapport ___ être remis avant vendredi. »", ["doit", "a", "est", "aura"], 0, "« doit + infinitive » expresses obligation."],
      ],
    },
    {
      phrases: [
        ["les réserves", "concerns / reservations", "opinions"],
        ["présumablement", "presumably", "opinions"],
        ["en cas de doute", "if in doubt", "opinions"],
        ["la position contraire", "the opposing view", "opinions"],
        ["pour autant que", "as far as", "grammar"],
        ["présupposer", "to presuppose", "academic"],
        ["la limite", "the limitation", "academic"],
        ["l'emporter sur", "to outweigh", "opinions"],
      ],
      examples: [
        ["Les avantages l'emportent sur les réserves, à condition que les risques restent limités.", "The advantages outweigh the concerns provided risks remain limited."],
        ["Autant que nous sachions, il n'y a eu aucun retard.", "As far as we know, there was no delay."],
        ["Si nous avions plus de temps, nous pourrions examiner les deux options.", "If we had more time, we could examine both options."],
      ],
      grammarChecks: [
        ["Complete: « J'aimerais savoir si vous ___ m'aider. »", ["pourriez", "pouvez", "pourriez avoir", "pouvoir"], 0, "« pourriez » (conditional) is polite in indirect questions."],
        ["Which is an unreal conditional?", ["S'il pleut, nous restons chez nous.", "Si nous avions plus de temps, nous viendrions.", "Quand je suis arrivé, il faisait nuit.", "Parce qu'il a plu, nous sommes restés."], 1, "« avions ... viendrions » is a second conditional."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["les objections", "the objections", "opinions"],
        ["nonobstant", "notwithstanding", "academic"],
        ["la formulation", "the wording", "academic"],
        ["le registre de langue", "the register", "academic"],
        ["se prononcer sur", "to comment on", "academic"],
        ["la précision", "the precision", "academic"],
        ["en substance", "in substance", "academic"],
        ["le caractère contraignant", "the binding nature", "academic"],
      ],
      examples: [
        ["Nonobstant les objections, le comité a maintenu sa décision.", "Notwithstanding the objections, the committee upheld its decision."],
        ["Par la présente, je souhaite formuler une objection à cette décision.", "I hereby wish to lodge an objection to this decision."],
        ["La formulation permet une plus grande précision.", "The wording allows for greater precision."],
      ],
      grammarChecks: [
        ["Which expression means “notwithstanding the objections”?", ["nonobstant les objections", "en raison des objections", "à la place des objections", "malgré l'absence d'objections"], 0, "« nonobstant » is formal for notwithstanding / despite."],
        ["Which opening fits a formal written objection?", ["Hé, c'est inacceptable !", "Par la présente, je souhaite formuler une objection.", "Ben, je suis contre.", "C'est vraiment nul."], 1, "« Par la présente » is formal written register."],
      ],
    },
    {
      phrases: [
        ["la thèse", "the thesis", "academic"],
        ["réfuter", "to refute", "academic"],
        ["la conclusion", "the conclusion", "academic"],
        ["l'état de la question", "the state of the art", "academic"],
        ["suggérer", "to suggest / imply", "academic"],
        ["la posture", "the stance", "academic"],
        ["le présupposé", "the implicit assumption", "academic"],
        ["sans fondement", "groundless", "academic"],
      ],
      examples: [
        ["Les objections ne sont pas sans fondement, mais elles n'affaiblissent la thèse que partiellement.", "The objections are not groundless, but only partly weaken the thesis."],
        ["L'étude suggère que la régularité compte davantage que la durée.", "The study suggests that regularity matters more than duration."],
        ["L'auteur reconnaît la position adverse sans l'adopter.", "The author acknowledges the opposing position without adopting it."],
      ],
      grammarChecks: [
        ["« L'étude suggère que ... » means:", ["The study proves definitively.", "The study suggests.", "The study denies.", "The study commissions."], 1, "In academic French, « suggérer » means to indicate or imply."],
        ["Choose the correct reported speech after « elle a déclaré que ... ».", ["les résultats étaient encore provisoires", "les résultats soient encore provisoires", "les résultats seraient encore provisoires", "les résultats fussent encore provisoires"], 0, "Reported speech after a past verb keeps the indicative in French: étaient."],
      ],
    },
    {
      phrases: [
        ["la disposition", "the provision / rule", "academic"],
        ["la demande", "the application / motion", "academic"],
        ["la condition", "the requirement", "academic"],
        ["la procédure", "the procedure", "academic"],
        ["la compétence", "jurisdiction", "academic"],
        ["la motivation", "the reasoning", "academic"],
        ["adopter", "to pass / adopt", "academic"],
        ["la légalité", "lawfulness", "academic"],
      ],
      examples: [
        ["La demande a été rejetée faute de motivation.", "The application was rejected for lack of reasoning."],
        ["Selon l'article 4, la disposition s'applique aussi aux contrats en ligne.", "Under article 4, the provision also applies to online contracts."],
        ["La légalité de la procédure a été vérifiée.", "The lawfulness of the procedure was examined."],
      ],
      grammarChecks: [
        ["Which modal expresses a binding rule?", ["Pourrait", "Devrait", "Doit", "Voudrait"], 2, "« doit » states an obligation; « devrait » is softer advice."],
        ["« Faute de motivation » means:", ["Because of the reasoning", "For lack of reasoning", "Despite the reasoning", "Regarding reasoning"], 1, "« faute de » means for lack of."],
      ],
    },
    {
      phrases: [
        ["la nuance", "the nuance", "opinions"],
        ["se comprendre", "to reach an understanding", "culture"],
        ["concéder", "to concede", "opinions"],
        ["choisir ses mots", "to choose one's words", "academic"],
        ["au fond", "fundamentally", "opinions"],
        ["sous réserve de", "subject to", "academic"],
        ["les réactions", "the reactions", "culture"],
        ["se distancer de", "to distance oneself from", "opinions"],
      ],
      examples: [
        ["Au fond, nous sommes d'accord, même si les nuances diffèrent.", "Fundamentally we agree, even though the nuances differ."],
        ["Je concède que l'objection est légitime.", "I concede that the objection is legitimate."],
        ["La décision s'applique sous réserve d'une vérification finale.", "The decision applies subject to final review."],
      ],
      grammarChecks: [
        ["Which phrase politely concedes a point?", ["C'est faux.", "Je concède que ...", "Cela ne m'intéresse pas.", "J'insiste sur le fait que ..."], 1, "« Je concède que ... » concedes a point in measured register."],
        ["« Sous réserve de » means:", ["In addition to", "Subject to / conditional on", "Instead of", "Regardless of"], 1, "« sous réserve de » introduces a condition or reservation."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["être dans de beaux draps", "to be in a tight spot", "culture"],
        ["mettre le doigt sur", "to hit the nail on the head", "culture"],
        ["se tirer d'affaire", "to muddle through", "culture"],
        ["se jeter à l'eau", "to jump in at the deep end", "culture"],
        ["la nuance ironique", "the ironic nuance", "culture"],
        ["le sous-texte", "the subtext / undertone", "culture"],
        ["relativiser", "to put in perspective", "culture"],
        ["le choix des mots", "word choice", "culture"],
      ],
      examples: [
        ["Cette mesure n'était qu'un pis-aller.", "This measure was merely a stopgap."],
        ["Par cette remarque, il a mis le doigt sur le problème.", "With that remark he hit the nail on the head."],
        ["Le sous-texte de sa réponse était difficile à ignorer.", "The subtext of his reply was hard to ignore."],
      ],
      grammarChecks: [
        ["Which expression means a superficial or makeshift remedy?", ["un pis-aller", "se jeter à l'eau", "mettre le doigt sur", "se tirer d'affaire"], 0, "« un pis-aller » is a fallback solution, not a real fix."],
        ["What does « mettre le doigt sur » mean?", ["To miss the point", "To hit the nail on the head", "To change the subject", "To postpone a decision"], 1, "It means to pinpoint the essential issue."],
      ],
    },
    {
      phrases: [
        ["le cadre théorique", "the theoretical framework", "academic"],
        ["la problématique", "the problem statement", "academic"],
        ["le résultat", "the finding", "academic"],
        ["le mode de représentation", "the mode of representation", "academic"],
        ["le narrateur", "the narrator", "culture"],
        ["l'ambivalence", "ambivalence", "academic"],
        ["se dessiner", "to emerge / take shape", "academic"],
        ["la portée", "the far-reaching significance", "academic"],
      ],
      examples: [
        ["C'est seulement dans le cadre de la recherche ultérieure que l'on mesure la portée de l'œuvre.", "Only within the frame of later research does the work's significance become clear."],
        ["Le narrateur maintient une ambivalence délibérée.", "The narrator maintains a deliberate ambivalence."],
        ["La problématique se dessine dès le premier paragraphe.", "The problem statement already emerges in the first paragraph."],
      ],
      grammarChecks: [
        ["« La portée d'une décision » refers to:", ["Its immediate cost", "Its far-reaching significance", "Its wording", "Its popularity"], 1, "« portée » denotes the scope and lasting consequence of an act."],
        ["Choose the correct sentence.", ["Les résultats se dessinent seulement après plusieurs années.", "Les résultats dessinent seulement après plusieurs années.", "Les résultats se dessiner seulement après plusieurs années.", "Les résultats se sont dessinés par plusieurs années."], 0, "« se dessiner » is pronominal: se dessinent."],
      ],
    },
    {
      phrases: [
        ["la configuration des intérêts", "the configuration of interests", "academic"],
        ["la base de négociation", "the negotiating basis", "work"],
        ["la concession", "the concession", "work"],
        ["la crédibilité", "credibility", "opinions"],
        ["la contrepartie", "the counter-performance", "work"],
        ["imperturbable", "unmoved / imperturbable", "opinions"],
        ["l'arbitrage", "arbitration", "academic"],
        ["l'accord", "the settlement / agreement", "work"],
      ],
      examples: [
        ["Tout accord suppose des concessions réciproques.", "Any agreement presupposes mutual concessions."],
        ["Les négociateurs sont restés imperturbables face aux accusations.", "The negotiators remained unmoved by the accusations."],
        ["Ce n'est qu'après plusieurs tours qu'une base de négociation a émergé.", "Only after several rounds did a negotiating basis emerge."],
      ],
      grammarChecks: [
        ["Which sentence uses the most precise formal register?", ["L'affaire a complètement raté.", "Le projet a échoué en raison d'une série d'obstacles structurels.", "C'était un peu difficile.", "Ça ne s'est pas très bien passé."], 1, "Nominal style and precise lexis suit high-register discourse."],
        ["« Tout accord suppose ... » means:", ["It rules out ...", "It presupposes ...", "It replaces ...", "It delays ..."], 1, "« supposer » here means to presuppose or require."],
      ],
    },
    {
      phrases: [
        ["l'ambiguïté", "ambiguity", "academic"],
        ["la nuance", "differentiation / nuancing", "academic"],
        ["l'angle d'analyse", "the angle / approach", "academic"],
        ["la pertinence", "appropriacy / relevance", "academic"],
        ["en certaines circonstances", "under certain circumstances", "academic"],
        ["l'allusion", "the allusion", "culture"],
        ["l'équilibre", "balance", "academic"],
        ["le centre d'attention", "the focus of attention", "academic"],
      ],
      examples: [
        ["L'ambiguïté de la formulation autorise plusieurs interprétations.", "The ambiguity of the wording permits several interpretations."],
        ["En certaines circonstances, une autre formulation s'avère plus pertinente.", "Under certain circumstances, another wording proves more appropriate."],
        ["L'attention porte sur l'équilibre de l'analyse.", "The focus is on the balance of the analysis."],
      ],
      grammarChecks: [
        ["Which sentence contains a concessive clause with correct structure?", ["Bien que les données soient incomplètes, un schéma clair se dégage.", "Bien que sont les données incomplètes, un schéma clair se dégage.", "Bien que les données incomplètes soient, un schéma clair se dégage.", "Bien que les données soient incomplètes, se dégage un schéma clair non."], 0, "« bien que » takes the subjunctive: soient."],
        ["« Pertinence » means:", ["Ambiguity", "Relevance / appropriacy", "Delay", "Opposition"], 1, "« pertinence » denotes suitability to context."],
      ],
    },
  ],
};
