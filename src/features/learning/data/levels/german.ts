import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const germanLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["aufstehen", "to get up", "daily-life"],
        ["sich waschen", "to wash oneself", "daily-life"],
        ["frühstücken", "to have breakfast", "food"],
        ["zur Arbeit gehen", "to go to work", "work"],
        ["immer", "always", "daily-life"],
        ["manchmal", "sometimes", "daily-life"],
        ["nie", "never", "daily-life"],
        ["um sieben Uhr", "at seven o'clock", "daily-life"],
      ],
      examples: [
        ["Ich stehe um sieben Uhr auf.", "I get up at seven o'clock."],
        ["Manchmal frühstücke ich erst um neun.", "Sometimes I have breakfast only at nine."],
        ["Am Wochenende gehe ich nie früh zur Arbeit.", "At weekends I never go to work early."],
      ],
      grammarChecks: [
        ["Which sentence says “I get up at seven”?", ["Ich gehe um sieben auf.", "Ich stehe um sieben auf.", "Ich mache um sieben auf.", "Ich komme um sieben auf."], 1, "Separable verb: aufstehen → Ich stehe ... auf."],
        ["Complete: „Ich ___ Kaffee.“", ["trink immer", "immer trinke", "trinke immer", "immer trinkst"], 2, "The verb is in second position; frequency adverbs follow the verb."],
        ["Choose the correct V2 word order starting with „Morgens“:", ["Morgens ich stehe früh auf.", "Morgens stehe ich früh auf.", "Morgens aufstehe ich früh.", "Morgens ich früh stehe auf."], 1, "In German main clauses, the conjugated verb stays in position 2 after an initial time adverb."],
      ],
    },
    {
      phrases: [
        ["der Bahnhof", "the train station", "travel"],
        ["die Fahrkarte", "the ticket", "travel"],
        ["der Zug", "the train", "travel"],
        ["abfahren", "to depart", "travel"],
        ["ankommen", "to arrive", "travel"],
        ["das Gleis", "the platform", "travel"],
        ["das Hotel", "the hotel", "travel"],
        ["die Reservierung", "the reservation", "travel"],
      ],
      examples: [
        ["Der Zug nach Hamburg fährt um 14:30 Uhr ab.", "The train to Hamburg departs at 2:30 p.m."],
        ["Ich habe eine Reservierung für zwei Nächte.", "I have a reservation for two nights."],
        ["Von welchem Gleis fährt der Zug ab?", "From which platform does the train depart?"],
      ],
      grammarChecks: [
        ["Choose the correct sentence about the train.", ["Der Zug fährt um 14:30 Uhr ab.", "Der Zug abfährt um 14:30 Uhr.", "Der Zug fährt ab um 14:30 Uhr.", "Der Zug fährt um 14:30 Uhr an."], 0, "The separable prefix goes to the end: fährt ... ab."],
        ["Complete: „Ich ___ ein Doppelzimmer reserviert.“", ["habe", "bin", "werde", "hätte gern"], 0, "Reservieren takes haben in the perfect: ich habe reserviert."],
        ["Complete with mit + dative: „Ich fahre mit ___ Zug nach München.“", ["der", "den", "dem", "des"], 2, "The preposition „mit“ always governs the dative: der Zug → dem Zug."],
      ],
    },
    {
      phrases: [
        ["die Größe", "the size", "food"],
        ["probieren", "to try on", "food"],
        ["zu teuer", "too expensive", "food"],
        ["die Rechnung", "the bill", "food"],
        ["bestellen", "to order", "food"],
        ["das Gericht", "the dish", "food"],
        ["der Preis", "the price", "food"],
        ["ein bisschen", "a little", "food"],
      ],
      examples: [
        ["Haben Sie das eine Nummer größer?", "Do you have this one size larger?"],
        ["Ich hätte gern die Suppe und einen Salat.", "I would like the soup and a salad."],
        ["Die Rechnung, bitte!", "The bill, please!"],
      ],
      grammarChecks: [
        ["How do you order politely? „Ich ___ einen Kaffee.“", ["hätte gern", "will haben", "möchte sein", "bin gern"], 0, "„Ich hätte gern ...“ is the standard polite order."],
        ["Which comparison is correct?", ["Das ist zu teuerer.", "Das ist zu teuer.", "Das ist zu teuersten.", "Das ist teuer als."], 1, "„zu + adjective“ uses the base form: zu teuer."],
      ],
    },
    {
      phrases: [
        ["gestern", "yesterday", "daily-life"],
        ["am Wochenende", "at the weekend", "daily-life"],
        ["besuchen", "to visit", "daily-life"],
        ["gegangen", "gone", "travel"],
        ["gemacht", "done", "daily-life"],
        ["das Wetter", "the weather", "daily-life"],
        ["morgen", "tomorrow", "daily-life"],
        ["sich treffen", "to meet up", "daily-life"],
      ],
      examples: [
        ["Gestern habe ich meine Freundin besucht.", "Yesterday I visited my friend."],
        ["Am Samstag wird das Wetter sonnig.", "On Saturday the weather will be sunny."],
        ["Morgen treffen wir uns um drei.", "Tomorrow we are meeting at three."],
      ],
      grammarChecks: [
        ["Choose the correct sentence about yesterday.", ["Gestern besuche ich meine Freundin.", "Gestern habe ich meine Freundin besucht.", "Gestern bin ich meine Freundin besucht.", "Gestern besucht ich meine Freundin."], 1, "Most verbs form the perfect with haben: habe ... besucht."],
        ["Which sentence expresses a plan for tomorrow?", ["Morgen gehe ich ins Kino.", "Morgen gegangen ich ins Kino.", "Morgen bin ich ins Kino gehen.", "Morgen gehe ich ins Kino gegangen."], 0, "German often uses the present with a future time expression: morgen gehe ich."],
        ["Choose the right auxiliary for movement: „Gestern ___ wir nach Köln gefahren.“", ["haben", "sind", "werden", "waren"], 1, "Verbs of motion from A to B take „sein“ in the Perfekt: wir sind gefahren."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["schon einmal", "once / already", "travel"],
        ["nie gewesen", "never been", "travel"],
        ["die Reise", "the journey", "travel"],
        ["erzählen", "to tell / recount", "culture"],
        ["die Erinnerung", "the memory", "culture"],
        ["unterwegs", "on the way", "travel"],
        ["die Unterkunft", "the accommodation", "travel"],
        ["beeindruckend", "impressive", "culture"],
      ],
      examples: [
        ["Ich bin schon einmal in Wien gewesen.", "I have already been to Vienna once."],
        ["Sie erzählte von ihrer Reise durch die Alpen.", "She told stories about her trip through the Alps."],
        ["Die Stadt war beeindruckender als ich erwartet hatte.", "The city was more impressive than I had expected."],
      ],
      grammarChecks: [
        ["Choose the correct present perfect.", ["Ich bin schon einmal in Berlin gewesen.", "Ich habe schon einmal in Berlin gewesen.", "Ich bin schon einmal in Berlin gehen.", "Ich war schon einmal in Berlin gewesen."], 0, "Movement to a place uses sein: ich bin ... gewesen."],
        ["Complete: „Die Reise war ___ als erwartet.“", ["interessant", "interessanter", "am interessantesten", "interessanteste"], 1, "Comparative with als: interessanter als."],
      ],
    },
    {
      phrases: [
        ["meiner Meinung nach", "in my opinion", "opinions"],
        ["finden", "to find / think", "opinions"],
        ["zustimmen", "to agree", "opinions"],
        ["widersprechen", "to disagree", "opinions"],
        ["deshalb", "therefore", "opinions"],
        ["obwohl", "although", "grammar"],
        ["der Grund", "the reason", "opinions"],
        ["sich lohnen", "to be worthwhile", "opinions"],
      ],
      examples: [
        ["Ich finde, das ist wichtig, weil es die Sicherheit verbessert.", "I think this matters because it improves safety."],
        ["Obwohl es regnete, fand das Konzert im Freien statt.", "Although it was raining, the concert took place outdoors."],
        ["Meiner Meinung nach lohnt sich die Mühe.", "In my opinion, the effort is worthwhile."],
      ],
      grammarChecks: [
        ["Complete: „Das ist die Kollegin, ___ mir das Projekt erklärt hat.“", ["der", "die", "den", "das"], 1, "„Kollegin“ is feminine, so the relative pronoun is die."],
        ["Which connector expresses a contrast?", ["deshalb", "obwohl", "außerdem", "deswegen"], 1, "„obwohl“ means although and introduces a contrast."],
        ["Choose the correct verb-final clause with „weil“:", ["Ich bleibe zu Hause, weil ich habe keine Zeit.", "Ich bleibe zu Hause, weil ich keine Zeit habe.", "Ich bleibe zu Hause, weil habe ich keine Zeit.", "Ich bleibe zu Hause, weil keine Zeit ich habe."], 1, "Subordinating conjunctions like „weil“ send the conjugated verb to the end."],
      ],
    },
    {
      phrases: [
        ["sich bewerben um", "to apply for", "work"],
        ["die Stelle", "the position", "work"],
        ["der Lebenslauf", "the CV", "work"],
        ["die Erfahrung", "experience", "work"],
        ["das Vorstellungsgespräch", "the job interview", "work"],
        ["die Fähigkeit", "the skill", "work"],
        ["das Gehalt", "the salary", "work"],
        ["die Ausbildung", "vocational training", "work"],
      ],
      examples: [
        ["Ich bewerbe mich um eine Stelle als Übersetzer.", "I am applying for a position as a translator."],
        ["In meinem Lebenslauf steht meine bisherige Erfahrung.", "My CV lists my previous experience."],
        ["Das Vorstellungsgespräch findet am Donnerstag statt.", "The job interview is on Thursday."],
      ],
      grammarChecks: [
        ["What does „sich bewerben um eine Stelle“ mean?", ["To resign from a job", "To apply for a position", "To change departments", "To start a company"], 1, "„sich bewerben um“ means to apply for."],
        ["Complete: „Ich ___ mich um die Stelle beworben.“", ["bin", "habe", "werde", "würde"], 1, "Reflexive verbs with an accusative object take haben: habe mich beworben."],
      ],
    },
    {
      phrases: [
        ["einladen", "to invite", "greetings"],
        ["absagen", "to cancel", "greetings"],
        ["eine Nachricht hinterlassen", "to leave a message", "daily-life"],
        ["sich erkundigen", "to enquire", "daily-life"],
        ["der Rat", "the advice", "opinions"],
        ["der Arzttermin", "the doctor's appointment", "daily-life"],
        ["sich fühlen", "to feel", "daily-life"],
        ["weitergeben", "to pass on", "daily-life"],
      ],
      examples: [
        ["Ich würde dich gern zum Essen einladen.", "I would like to invite you to dinner."],
        ["Wenn ich du wäre, würde ich zum Arzt gehen.", "If I were you, I would see a doctor."],
        ["Können Sie bitte die Nachricht weitergeben?", "Could you please pass on the message?"],
      ],
      grammarChecks: [
        ["Which sentence gives polite advice?", ["Du musst sofort zum Arzt.", "Wenn ich du wäre, würde ich zum Arzt gehen.", "Geh mal zum Arzt!", "Zum Arzt gegangen wärst du."], 1, "„Wenn ich du wäre, würde ich ...“ is a polite way to advise."],
        ["Complete: „Ich würde dich gern ___ Essen einladen.“", ["für", "zu", "mit", "bei"], 1, "„einladen zu“ is used for events: zum Essen einladen."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["die Ursache", "the cause", "academic"],
        ["die Folge", "the consequence", "academic"],
        ["dennoch", "nevertheless", "grammar"],
        ["während", "whereas / while", "grammar"],
        ["angesichts", "in view of", "academic"],
        ["die Auswirkung", "the impact", "academic"],
        ["folglich", "consequently", "grammar"],
        ["die Annahme", "the assumption", "academic"],
      ],
      examples: [
        ["Die Frist war knapp; dennoch reichten wir alles pünktlich ein.", "The deadline was tight; nevertheless, we submitted everything on time."],
        ["Die Maßnahme wurde angesichts der Kritik überarbeitet.", "The measure was revised in view of the criticism."],
        ["Während einige zustimmten, äußerten andere Bedenken.", "While some agreed, others raised concerns."],
      ],
      grammarChecks: [
        ["Choose the connector meaning “nevertheless”.", ["deshalb", "dennoch", "sobald", "während"], 1, "„dennoch“ means nevertheless."],
        ["What happened? „Die Maßnahme wurde nicht abgeschafft, sondern überarbeitet.“", ["The measure was abolished.", "The measure was revised.", "The criticism was ignored.", "The measure was newly introduced."], 1, "„nicht ... sondern ...“ contrasts abolished with revised."],
      ],
    },
    {
      phrases: [
        ["die Nachhaltigkeit", "sustainability", "society"],
        ["der Umweltschutz", "environmental protection", "society"],
        ["die Emission", "emission", "society"],
        ["erneuerbar", "renewable", "society"],
        ["die Maßnahme", "the measure", "society"],
        ["die Bevölkerung", "the population", "society"],
        ["die Infrastruktur", "infrastructure", "society"],
        ["sich auswirken auf", "to affect", "society"],
      ],
      examples: [
        ["Erneuerbare Energien wirken sich langfristig auf die Emissionen aus.", "Renewable energy affects emissions over the long term."],
        ["Die Stadt investiert in die öffentliche Infrastruktur.", "The city is investing in public infrastructure."],
        ["Die neuen Maßnahmen wurden von der Bevölkerung kritisch geprüft.", "The new measures were scrutinised by the public."],
      ],
      grammarChecks: [
        ["Complete: „Die Entscheidung ___ von der Kommission getroffen.“", ["wurde", "hat", "ist", "wird haben"], 0, "Passive with werden: wurde ... getroffen (past)."],
        ["Which phrase means “to have an effect on”?", ["sich bewerben um", "sich auswirken auf", "sich erinnern an", "sich verlassen auf"], 1, "„sich auswirken auf + accusative“ means to affect."],
      ],
    },
    {
      phrases: [
        ["der Vorschlag", "the proposal", "work"],
        ["die Besprechung", "the meeting", "work"],
        ["der Vertrag", "the contract", "work"],
        ["die Zuständigkeit", "responsibility", "work"],
        ["die Frist", "the deadline", "work"],
        ["klären", "to clarify", "work"],
        ["der Fortschritt", "progress", "work"],
        ["die Vereinbarung", "the agreement", "work"],
      ],
      examples: [
        ["Ich möchte den Vorschlag kurz erläutern.", "I would like to briefly explain the proposal."],
        ["Die Frist für den Bericht ist der nächste Freitag.", "The deadline for the report is next Friday."],
        ["Wir haben eine Vereinbarung zu den Zuständigkeiten getroffen.", "We reached an agreement on responsibilities."],
      ],
      grammarChecks: [
        ["Which response supports a proposal while acknowledging a concern?", ["Das ist mir egal.", "Der Vorschlag ist sinnvoll, sofern die Kosten transparent bleiben.", "Ich habe keine Zeit.", "Vielleicht morgen."], 1, "„sofern“ introduces a condition while showing support."],
        ["Complete: „Der Bericht ___ bis Freitag eingereicht werden.“", ["muss", "hat", "ist", "wurde sein"], 0, "„muss ... eingereicht werden“ expresses obligation in the passive."],
      ],
    },
    {
      phrases: [
        ["die Bedenken", "concerns", "opinions"],
        ["voraussichtlich", "presumably", "opinions"],
        ["im Zweifel", "if in doubt", "opinions"],
        ["die Gegenmeinung", "the opposing view", "opinions"],
        ["soweit", "as far as", "grammar"],
        ["voraussetzen", "to presuppose", "academic"],
        ["die Einschränkung", "the limitation", "academic"],
        ["überwiegen", "to outweigh", "opinions"],
      ],
      examples: [
        ["Die Vorteile überwiegen die Bedenken, sofern die Risiken begrenzt bleiben.", "The benefits outweigh the concerns provided the risks remain contained."],
        ["Soweit bekannt, gab es keine Verzögerung.", "As far as is known, there was no delay."],
        ["Wenn wir mehr Zeit hätten, könnten wir beide Optionen prüfen.", "If we had more time, we could examine both options."],
      ],
      grammarChecks: [
        ["Complete: „Ich hätte gern gewusst, ob Sie mir ___.“", ["helfen könnten", "helfen könnt", "geholfen haben", "helfen werden"], 0, "Konjunktiv II: „ob Sie mir helfen könnten“ for polite indirect questions."],
        ["Which sentence is a hypothetical condition?", ["Wenn es regnet, bleiben wir zu Hause.", "Wenn wir mehr Zeit hätten, würden wir kommen.", "Als ich ankam, war es dunkel.", "Weil es regnete, blieben wir zu Hause."], 1, "„hätten ... würden“ forms an unreal conditional."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["die Einwände", "the objections", "opinions"],
        ["ungeachtet", "notwithstanding", "academic"],
        ["die Formulierung", "the wording", "academic"],
        ["der Sprachregister", "the register", "academic"],
        ["sich äußern zu", "to comment on", "academic"],
        ["die Präzisierung", "the clarification", "academic"],
        ["sinngemäß", "in substance", "academic"],
        ["die Verbindlichkeit", "the binding nature", "academic"],
      ],
      examples: [
        ["Ungeachtet der Einwände hielt das Gremium an dem Beschluss fest.", "Notwithstanding the objections, the committee upheld the decision."],
        ["Hiermit möchte ich gegen die Entscheidung Einwand erheben.", "I hereby wish to lodge an objection to the decision."],
        ["Die Formulierung lässt eine Präzisierung zu.", "The wording allows for clarification."],
      ],
      grammarChecks: [
        ["Which expression means “notwithstanding the objections”?", ["ungeachtet der Einwände", "wegen der Einwände", "anstelle der Einwände", "im Gegensatz zu den Einwänden"], 0, "„ungeachtet + genitive“ means notwithstanding."],
        ["Which opening fits a formal written objection?", ["Hey, das geht gar nicht.", "Hiermit möchte ich Einwand erheben.", "Na ja, ich bin dagegen.", "Das finde ich blöd."], 1, "„Hiermit ...“ is formal and appropriate for written objections."],
      ],
    },
    {
      phrases: [
        ["die These", "the thesis", "academic"],
        ["entkräften", "to refute / weaken", "academic"],
        ["die Schlussfolgerung", "the conclusion", "academic"],
        ["die Quellenlage", "the state of sources", "academic"],
        ["nahelegen", "to suggest / imply", "academic"],
        ["die Haltung", "the stance", "academic"],
        ["die Unterstellung", "the implicit assumption", "academic"],
        ["gegenstandslos", "groundless", "academic"],
      ],
      examples: [
        ["Die Einwände sind keineswegs gegenstandslos, entkräften die These jedoch nur bedingt.", "The objections are by no means groundless, yet only partly weaken the thesis."],
        ["Die Studie legt nahe, dass Regelmäßigkeit wichtiger ist als Dauer.", "The study suggests that regularity matters more than duration."],
        ["Der Autor erkennt die Gegenposition an, ohne sie zu übernehmen.", "The author acknowledges the opposing position without adopting it."],
      ],
      grammarChecks: [
        ["„Die Studie legt nahe, dass ...“ means:", ["The study proves definitively.", "The study suggests.", "The study denies.", "The study commissions."], 1, "„nahelegen“ means to suggest or imply rather than prove."],
        ["Complete indirect speech: „Die Sprecherin erklärte, die Ergebnisse ___ noch nicht endgültig.“", ["sind", "seien", "werden", "waren"], 1, "Indirect speech uses Konjunktiv I: „seien“."],
      ],
    },
    {
      phrases: [
        ["die Bestimmung", "the provision / rule", "academic"],
        ["der Antrag", "the application / motion", "academic"],
        ["die Auflage", "the condition / requirement", "academic"],
        ["das Verfahren", "the procedure", "academic"],
        ["die Zuständigkeit", "jurisdiction", "academic"],
        ["die Begründung", "the reasoning", "academic"],
        ["verabschieden", "to pass / adopt", "academic"],
        ["die Rechtmäßigkeit", "lawfulness", "academic"],
      ],
      examples: [
        ["Der Antrag wurde mangels Begründung abgelehnt.", "The motion was rejected for lack of justification."],
        ["Nach § 4 gilt die Bestimmung auch für Online-Verträge.", "Under section 4, the provision also applies to online contracts."],
        ["Die Rechtmäßigkeit des Verfahrens wurde geprüft.", "The lawfulness of the procedure was examined."],
      ],
      grammarChecks: [
        ["Which modal expresses formal obligation in a regulation?", ["Könnte", "Dürfte", "Muss", "Würde"], 2, "„muss“ states a binding legal or regulatory obligation."],
        ["„Mangels Begründung“ means:", ["Because of a justification", "For lack of justification", "Despite the justification", "With regard to justification"], 1, "„mangels + genitive“ means for lack of."],
      ],
    },
    {
      phrases: [
        ["die Nuance", "the nuance", "opinions"],
        ["sich verständigen", "to reach an understanding", "culture"],
        ["einräumen", "to concede", "opinions"],
        ["die Formulierung wählen", "to choose one's phrasing", "academic"],
        ["im Grunde genommen", "fundamentally", "opinions"],
        ["vorbehaltlich", "subject to", "academic"],
        ["die Reaktionen", "the reactions", "culture"],
        ["sich abgrenzen von", "to distance oneself from", "opinions"],
      ],
      examples: [
        ["Im Grunde genommen sind wir uns einig, auch wenn die Nuancen unterschiedlich sind.", "Fundamentally we agree, even though the nuances differ."],
        ["Ich räume ein, dass der Einwand berechtigt ist.", "I concede that the objection is justified."],
        ["Die Entscheidung gilt vorbehaltlich der endgültigen Prüfung.", "The decision applies subject to final review."],
      ],
      grammarChecks: [
        ["Which phrase politely concedes a point?", ["Das ist falsch.", "Ich räume ein, dass ...", "Das interessiert mich nicht.", "Ich bestehe darauf, dass ..."], 1, "„Ich räume ein, dass ...“ concedes a point while staying measured."],
        ["„Vorbehaltlich + genitive“ means:", ["in addition to", "subject to / conditional on", "instead of", "regardless of"], 1, "„vorbehaltlich“ introduces a condition or reservation."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["ein Tropfen auf den heißen Stein", "a drop in the ocean", "culture"],
        ["den Nagel auf den Kopf treffen", "to hit the nail on the head", "culture"],
        ["aus dem Schneider sein", "to be out of the woods", "culture"],
        ["ins kalte Wasser springen", "to jump in at the deep end", "culture"],
        ["die Pointierung", "the pointed phrasing", "culture"],
        ["der Unterton", "the undertone", "culture"],
        ["sich relativieren", "to put things in perspective", "culture"],
        ["die Wortwahl", "word choice", "culture"],
      ],
      examples: [
        ["Die Maßnahme war nur ein Tropfen auf den heißen Stein.", "The measure was merely a drop in the ocean."],
        ["Mit dieser Bemerkung hat er den Nagel auf den Kopf getroffen.", "With that remark he hit the nail on the head."],
        ["Der Unterton seiner Antwort war kaum zu überhören.", "The undertone of his reply was hard to miss."],
      ],
      grammarChecks: [
        ["Which expression means a superficial remedy?", ["ein Tropfen auf den heißen Stein", "ins kalte Wasser springen", "den Nagel auf den Kopf treffen", "aus dem Schneider sein"], 0, "„ein Tropfen auf den heißen Stein“ describes an inadequate remedy."],
        ["What does „den Nagel auf den Kopf treffen“ mean?", ["To miss the point", "To hit the nail on the head", "To change the subject", "To avoid a decision"], 1, "It means to identify the essential point precisely."],
      ],
    },
    {
      phrases: [
        ["der Bezugsrahmen", "the frame of reference", "academic"],
        ["die Problemstellung", "the problem statement", "academic"],
        ["die Erkenntnis", "the insight / finding", "academic"],
        ["die Darstellungsform", "the mode of representation", "academic"],
        ["der Erzähler", "the narrator", "culture"],
        ["die Ambivalenz", "ambivalence", "academic"],
        ["sich abzeichnen", "to emerge / become apparent", "academic"],
        ["die Tragweite", "the far-reaching significance", "academic"],
      ],
      examples: [
        ["Erst im Bezugsrahmen der späteren Forschung wird die Tragweite der Arbeit sichtbar.", "Only within the frame of later research does the work's significance become apparent."],
        ["Der Erzähler bleibt bewusst ambivalent gegenüber der Figur.", "The narrator remains deliberately ambivalent towards the character."],
        ["Die Problemstellung zeichnet sich bereits im ersten Absatz ab.", "The problem statement already emerges in the first paragraph."],
      ],
      grammarChecks: [
        ["„Die Tragweite einer Entscheidung“ refers to:", ["Its immediate cost", "Its far-reaching consequences", "Its wording", "Its popularity"], 1, "„Tragweite“ denotes the scope and lasting impact of a decision."],
        ["Complete: „Die Ergebnisse ___ sich erst nach Jahren ab.“", ["zeichnen", "zeichnen ab", "abzeichnen", "gezeichnet"], 1, "Separable verb: „zeichnen sich ... ab“ in the main clause."],
      ],
    },
    {
      phrases: [
        ["die Interessenlage", "the configuration of interests", "academic"],
        ["die Verhandlungsbasis", "the negotiating basis", "work"],
        ["das Zugeständnis", "the concession", "work"],
        ["die Glaubwürdigkeit", "credibility", "opinions"],
        ["die Gegenleistung", "the consideration / counter-performance", "work"],
        ["unbeeindruckt", "unmoved / unfazed", "opinions"],
        ["die Schiedsstellung", "the arbitral position", "academic"],
        ["die Einigung", "the settlement / agreement", "work"],
      ],
      examples: [
        ["Eine Einigung setzt ein beiderseitiges Zugeständnis voraus.", "An agreement presupposes a concession on both sides."],
        ["Die Verhandlungspartner blieben von den Vorwürfen unbeeindruckt.", "The negotiating partners were unmoved by the accusations."],
        ["Erst nach mehreren Runden kam eine Verhandlungsbasis zustande.", "Only after several rounds did a basis for negotiation emerge."],
      ],
      grammarChecks: [
        ["Which sentence uses the most precise formal register?", ["Die Sache ist total schiefgelaufen.", "Das Vorhaben scheiterte an einer Reihe struktureller Hindernisse.", "Das Projekt war irgendwie schwierig.", "Es ging nicht so gut."], 1, "Nominal style and precise vocabulary suit high-register discourse."],
        ["„Eine Einigung setzt ... voraus“ means:", ["An agreement rules out ...", "An agreement presupposes ...", "An agreement replaces ...", "An agreement delays ..."], 1, "„voraussetzen“ means to presuppose or require as a condition."],
      ],
    },
    {
      phrases: [
        ["die Mehrdeutigkeit", "ambiguity", "academic"],
        ["die Differenzierung", "differentiation", "academic"],
        ["der Gesichtspunkt", "the angle / consideration", "academic"],
        ["die Angemessenheit", "appropriacy", "academic"],
        ["unter Umständen", "under certain circumstances", "academic"],
        ["die Anspielung", "the allusion", "culture"],
        ["die Ausgewogenheit", "balance / even-handedness", "academic"],
        ["das Augenmerk", "the focus / attention", "academic"],
      ],
      examples: [
        ["Die Mehrdeutigkeit der Formulierung lässt mehrere Auslegungen zu.", "The ambiguity of the wording permits several interpretations."],
        ["Unter Umständen ist eine andere Formulierung angemessener.", "Under certain circumstances a different wording may be more appropriate."],
        ["Das Augenmerk liegt auf der Ausgewogenheit der Darstellung.", "The focus is on the balance of the presentation."],
      ],
      grammarChecks: [
        ["Choose the sentence with correct word order and a concessive clause.", ["Obgleich die Daten lückenhaft waren, ließ sich ein klares Muster erkennen.", "Obgleich waren die Daten lückenhaft, ein klares Muster ließ sich erkennen.", "Obgleich die Daten waren lückenhaft, ließ sich ein klares Muster erkennen.", "Obgleich die Daten lückenhaft waren, ein klares Muster ließ erkennen sich."], 0, "The conjugated verb is final in the subordinate clause; the main clause follows with verb in second position."],
        ["„Das Augenmerk auf etwas legen“ means:", ["To ignore something", "To focus attention on something", "To criticise something", "To postpone something"], 1, "„Augenmerk“ means attention or focus."],
      ],
    },
  ],
};
