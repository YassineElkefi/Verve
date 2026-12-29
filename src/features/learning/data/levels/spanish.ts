import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const spanishLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["levantarse", "to get up", "daily-life"],
        ["desayunar", "to have breakfast", "food"],
        ["trabajar", "to work", "work"],
        ["siempre", "always", "daily-life"],
        ["a veces", "sometimes", "daily-life"],
        ["nunca", "never", "daily-life"],
        ["a las siete", "at seven o'clock", "daily-life"],
        ["la rutina", "the routine", "daily-life"],
      ],
      examples: [
        ["Me levanto a las siete de la mañana.", "I get up at seven in the morning."],
        ["A veces desayuno en casa y a veces en la cafetería.", "Sometimes I have breakfast at home and sometimes at the café."],
        ["Nunca trabajo los domingos.", "I never work on Sundays."],
      ],
      grammarChecks: [
        ["Which sentence says “I get up at seven”?", ["Me levanto a las siete.", "Levanto me a las siete.", "Me levanto en las siete.", "Se levanto a las siete."], 0, "The reflexive pronoun goes before the conjugated verb: me levanto."],
        ["Choose the correct frequency placement.", ["Voy siempre al gimnasio.", "Siempre voy al gimnasio.", "Voy al siempre gimnasio.", "Siempre ir al gimnasio."], 1, "Frequency adverbs normally precede the verb: siempre voy."],
      ],
    },
    {
      phrases: [
        ["la estación", "the station", "travel"],
        ["el billete", "the ticket", "travel"],
        ["el tren", "the train", "travel"],
        ["salir", "to depart / leave", "travel"],
        ["llegar", "to arrive", "travel"],
        ["el andén", "the platform", "travel"],
        ["el hotel", "the hotel", "travel"],
        ["la reserva", "the reservation", "travel"],
      ],
      examples: [
        ["El tren a Valencia sale a las quince horas.", "The train to Valencia departs at 3 p.m."],
        ["Tengo una reserva para dos noches.", "I have a reservation for two nights."],
        ["¿De qué andén sale el tren?", "From which platform does the train leave?"],
      ],
      grammarChecks: [
        ["Complete: “El tren ___ a las ocho.”", ["salir", "sale", "salgo", "sales"], 1, "El tren is third-person singular: sale."],
        ["How do you ask for a ticket politely?", ["¿Un billete a Sevilla, por favor?", "¿Dónde billete Sevilla?", "¿Un billete es Sevilla?", "¿Darme Sevilla?"], 0, "“Un billete a + destination, por favor” is polite and standard."],
      ],
    },
    {
      phrases: [
        ["la talla", "the size", "food"],
        ["probarse", "to try on", "food"],
        ["demasiado caro", "too expensive", "food"],
        ["la cuenta", "the bill", "food"],
        ["pedir", "to order / ask for", "food"],
        ["el plato", "the dish", "food"],
        ["el precio", "the price", "food"],
        ["un poco de", "a little / some", "food"],
      ],
      examples: [
        ["¿Tiene esta camisa en una talla más grande?", "Do you have this shirt in a larger size?"],
        ["Quisiera pedir la sopa y un poco de pan.", "I would like to order the soup and some bread."],
        ["La cuenta, por favor.", "The bill, please."],
      ],
      grammarChecks: [
        ["Polite order: “___ un café, por favor.”", ["Quisiera", "Quiero ser", "Tengo querer", "Me gustaría ser"], 0, "“Quisiera ...” is a polite way to order."],
        ["Which sentence is correct?", ["Es demasiado caro.", "Es demasiada caro.", "Es demasiado cara el zapato.", "Es demasiado caros."], 0, "“demasiado caro” agrees with a masculine singular noun."],
      ],
    },
    {
      phrases: [
        ["ayer", "yesterday", "daily-life"],
        ["el fin de semana", "the weekend", "daily-life"],
        ["visitar", "to visit", "daily-life"],
        ["fui", "I went / was", "travel"],
        ["hice", "I did / made", "daily-life"],
        ["el tiempo", "the weather", "daily-life"],
        ["mañana", "tomorrow", "daily-life"],
        ["quedar", "to arrange to meet", "daily-life"],
      ],
      examples: [
        ["Ayer visité a mi amiga en el centro.", "Yesterday I visited my friend in the city centre."],
        ["Mañana hace buen tiempo.", "Tomorrow the weather will be good."],
        ["¿Quedamos el sábado a las cinco?", "Shall we meet on Saturday at five?"],
      ],
      grammarChecks: [
        ["Choose the correct preterite.", ["Ayer visito a mi amiga.", "Ayer visité a mi amiga.", "Ayer visiting a mi amiga.", "Ayer visitaba a mi amiga ayer."], 1, "Ayer signals a completed action: visité."],
        ["Which phrase arranges a meeting?", ["¿Quedamos el sábado?", "¿Estamos el sábado?", "¿Hacemos el sábado?", "¿Vamos ser el sábado?"], 0, "“¿Quedamos ...?” means shall we meet up."],
        ["Contrast today vs yesterday in peninsular Spanish: “Esta mañana ___ al mercado, pero ayer ___ en casa.”", ["he ido / estuve", "fui / he estado", "voy / estoy", "iba / fui"], 0, "In Spain, unfinished time (“esta mañana”) uses pretérito perfecto (“he ido”), while “ayer” uses indefinido (“estuve”)."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["alguna vez", "ever / at some time", "travel"],
        ["nunca he estado", "I have never been", "travel"],
        ["el viaje", "the journey", "travel"],
        ["contar", "to tell / recount", "culture"],
        ["el recuerdo", "the memory", "culture"],
        ["por el camino", "on the way", "travel"],
        ["el alojamiento", "the accommodation", "travel"],
        ["impresionante", "impressive", "culture"],
      ],
      examples: [
        ["Ya he estado una vez en Barcelona.", "I have already been to Barcelona once."],
        ["Me contó historias de su viaje por los Andes.", "She told me stories about her trip through the Andes."],
        ["La ciudad me impresionó más de lo que esperaba.", "The city impressed me more than I expected."],
      ],
      grammarChecks: [
        ["Choose the correct present perfect.", ["He ido ya una vez a Madrid.", "Ya fui una vez a Madrid ayer.", "He ir ya una vez a Madrid.", "Ya voy una vez a Madrid."], 0, "“He ido” is the present perfect of ir."],
        ["Complete: “Es ___ de lo que esperaba.”", ["más interesante", "muy interesante", "interesantísimo", "tan interesante"], 0, "Comparison with “de lo que” uses más + adjective."],
      ],
    },
    {
      phrases: [
        ["en mi opinión", "in my opinion", "opinions"],
        ["opinar", "to be of the opinion", "opinions"],
        ["estar de acuerdo", "to agree", "opinions"],
        ["no estar de acuerdo", "to disagree", "opinions"],
        ["por eso", "therefore", "opinions"],
        ["aunque", "although", "grammar"],
        ["la razón", "the reason", "opinions"],
        ["merecer la pena", "to be worthwhile", "opinions"],
      ],
      examples: [
        ["Opino que es importante porque mejora la seguridad.", "I think it is important because it improves safety."],
        ["Aunque llovía, el concierto se celebró al aire libre.", "Although it was raining, the concert took place outdoors."],
        ["En mi opinión, merece la pena el esfuerzo.", "In my opinion, the effort is worthwhile."],
      ],
      grammarChecks: [
        ["Complete: “Esta es la compañera ___ me explicó el proyecto.”", ["que", "cuya", "cual", "donde"], 0, "“que” introduces a defining relative clause for a person."],
        ["Which connector shows contrast?", ["por eso", "aunque", "además", "por tanto"], 1, "“aunque” means although."],
        ["Choose por vs para: “Gracias ___ tu ayuda; este informe es ___ el director.”", ["para / por", "por / para", "por / por", "para / para"], 1, "Use “por” for gratitude/cause (“gracias por”) and “para” for recipient (“para el director”)."],
      ],
    },
    {
      phrases: [
        ["solicitar un puesto", "to apply for a position", "work"],
        ["el puesto", "the position", "work"],
        ["el currículum", "the CV", "work"],
        ["la experiencia", "experience", "work"],
        ["la entrevista de trabajo", "the job interview", "work"],
        ["la habilidad", "the skill", "work"],
        ["el salario", "the salary", "work"],
        ["la formación", "training / education", "work"],
      ],
      examples: [
        ["He solicitado un puesto de traductor.", "I have applied for a translator position."],
        ["En mi currículum aparece mi experiencia previa.", "My CV lists my previous experience."],
        ["La entrevista de trabajo es el jueves.", "The job interview is on Thursday."],
      ],
      grammarChecks: [
        ["What does “solicitar un puesto” mean?", ["To resign", "To apply for a position", "To change departments", "To found a company"], 1, "“solicitar” means to apply for or request."],
        ["Complete: “Me ___ por el puesto.”", ["he presentado", "presentado", "presento haber", "he presentar"], 0, "“presentarse” in the perfect: me he presentado."],
      ],
    },
    {
      phrases: [
        ["invitar", "to invite", "greetings"],
        ["cancelar", "to cancel", "greetings"],
        ["dejar un mensaje", "to leave a message", "daily-life"],
        ["informarse", "to enquire", "daily-life"],
        ["el consejo", "the advice", "opinions"],
        ["la cita médica", "the doctor's appointment", "daily-life"],
        ["sentirse", "to feel", "daily-life"],
        ["pasar el mensaje", "to pass on a message", "daily-life"],
      ],
      examples: [
        ["Te invitaría gustoso a cenar.", "I would be glad to invite you to dinner."],
        ["Si fuera tú, iría al médico.", "If I were you, I would see a doctor."],
        ["¿Puede pasarle el mensaje, por favor?", "Could you pass on the message, please?"],
      ],
      grammarChecks: [
        ["Which sentence gives polite advice?", ["Debes ir al médico ya.", "Si fuera tú, iría al médico.", "¡Ve al médico!", "Al médico iría tú."], 1, "“Si fuera tú, iría ...” is a polite conditional suggestion."],
        ["Complete: “Te invito ___ cenar.”", ["para", "a", "con", "en"], 1, "“invitar a + infinitive”: invitar a cenar."],
        ["Complete with the present subjunctive: “Te recomiendo que ___ un poco.”", ["descansas", "descanses", "descansar", "descansaste"], 1, "“Recomendar que” triggers the present subjunctive: “descanses”."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["la causa", "the cause", "academic"],
        ["la consecuencia", "the consequence", "academic"],
        ["no obstante", "nevertheless", "grammar"],
        ["mientras que", "whereas", "grammar"],
        ["ante", "in view of / faced with", "academic"],
        ["el impacto", "the impact", "academic"],
        ["por consiguiente", "consequently", "grammar"],
        ["la suposición", "the assumption", "academic"],
      ],
      examples: [
        ["El plazo era ajustado; no obstante, entregamos todo a tiempo.", "The deadline was tight; nevertheless, we handed everything in on time."],
        ["La medida se revisó ante las críticas.", "The measure was revised in view of the criticism."],
        ["Mientras unos apoyaban la idea, otros mostraban dudas.", "While some supported the idea, others expressed doubts."],
      ],
      grammarChecks: [
        ["Which connector means “nevertheless”?", ["por eso", "no obstante", "tan pronto como", "mientras"], 1, "“no obstante” means nevertheless."],
        ["What happened? “La medida no se eliminó, sino que se revisó.”", ["It was abolished.", "It was revised.", "It was ignored.", "It was introduced unchanged."], 1, "“no ... sino que ...” contrasts eliminated with revised."],
      ],
    },
    {
      phrases: [
        ["la sostenibilidad", "sustainability", "society"],
        ["la protección ambiental", "environmental protection", "society"],
        ["la emisión", "emission", "society"],
        ["renovable", "renewable", "society"],
        ["la medida", "the measure", "society"],
        ["la población", "the population", "society"],
        ["la infraestructura", "infrastructure", "society"],
        ["afectar a", "to affect", "society"],
      ],
      examples: [
        ["Las energías renovables afectan a las emisiones a largo plazo.", "Renewable energies affect emissions in the long term."],
        ["La ciudad invierte en infraestructura pública.", "The city invests in public infrastructure."],
        ["La población evaluó críticamente las nuevas medidas.", "The public critically assessed the new measures."],
      ],
      grammarChecks: [
        ["Complete: “La decisión ___ por la comisión.”", ["se tomó", "tomó se", "se tomar", "fue tomar"], 0, "The se-passive: se tomó por la comisión."],
        ["Which phrase means “to affect”?", ["solicitar a", "afectar a", "acostumbrarse a", "renunciar a"], 1, "“afectar a” means to affect."],
      ],
    },
    {
      phrases: [
        ["la propuesta", "the proposal", "work"],
        ["la reunión", "the meeting", "work"],
        ["el contrato", "the contract", "work"],
        ["la responsabilidad", "responsibility", "work"],
        ["el plazo", "the deadline", "work"],
        ["aclarar", "to clarify", "work"],
        ["el progreso", "progress", "work"],
        ["el acuerdo", "the agreement", "work"],
      ],
      examples: [
        ["Quisiera explicar brevemente la propuesta.", "I would like to briefly explain the proposal."],
        ["El plazo para el informe es el próximo viernes.", "The deadline for the report is next Friday."],
        ["Llegamos a un acuerdo sobre las responsabilidades.", "We reached an agreement on responsibilities."],
      ],
      grammarChecks: [
        ["Which response supports a proposal while acknowledging a concern?", ["Me da igual.", "La propuesta es sensata siempre que los costes sean transparentes.", "No tengo tiempo.", "Quizá mañana."], 1, "“siempre que” introduces a constructive condition."],
        ["Complete: “El informe ___ presentarse antes del viernes.”", ["debe", "tiene", "está", "habrá"], 0, "“debe + infinitive” expresses obligation."],
      ],
    },
    {
      phrases: [
        ["las dudas", "concerns / doubts", "opinions"],
        ["presumiblemente", "presumably", "opinions"],
        ["en caso de duda", "if in doubt", "opinions"],
        ["la postura contraria", "the opposing view", "opinions"],
        ["en la medida en que", "insofar as", "grammar"],
        ["presuponer", "to presuppose", "academic"],
        ["la limitación", "the limitation", "academic"],
        ["predominar", "to outweigh / predominate", "opinions"],
      ],
      examples: [
        ["Las ventajas predominan sobre las dudas, siempre que los riesgos se mantengan limitados.", "The advantages outweigh the doubts provided risks remain limited."],
        ["Según consta, no hubo ningún retraso.", "As far as is known, there was no delay."],
        ["Si tuviéramos más tiempo, podríamos analizar ambas opciones.", "If we had more time, we could analyse both options."],
      ],
      grammarChecks: [
        ["Complete: “Me gustaría saber si ___ ayudarme.”", ["pudiera", "puedas", "podrías haber", "poder"], 0, "“pudiera” (imperfect subjunctive) is polite in indirect questions."],
        ["Which is an unreal conditional?", ["Si llueve, nos quedamos en casa.", "Si tuviéramos más tiempo, vendríamos.", "Cuando llegué, ya era de noche.", "Porque llovió, nos quedamos."], 1, "“tuviéramos ... vendríamos” is a second conditional."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["las objeciones", "the objections", "opinions"],
        ["pese a", "notwithstanding / despite", "academic"],
        ["la formulación", "the wording", "academic"],
        ["el registro lingüístico", "the register", "academic"],
        ["pronunciarse sobre", "to comment on", "academic"],
        ["la precisión", "the precision", "academic"],
        ["en esencia", "in substance", "academic"],
        ["el carácter vinculante", "the binding nature", "academic"],
      ],
      examples: [
        ["Pese a las objeciones, el comité mantuvo el acuerdo.", "Notwithstanding the objections, the committee upheld the decision."],
        ["Por la presente deseo presentar una objeción a la resolución.", "I hereby wish to lodge an objection to the resolution."],
        ["La formulación admite una mayor precisión.", "The wording allows for greater precision."],
      ],
      grammarChecks: [
        ["Which expression means “notwithstanding the objections”?", ["pese a las objeciones", "debido a las objeciones", "en lugar de las objeciones", "frente a las objeciones"], 0, "“pese a” means despite / notwithstanding."],
        ["Which opening suits a formal objection?", ["¡Oye, esto no vale!", "Por la presente deseo presentar una objeción.", "Bueno, estoy en contra.", "Me parece fatal."], 1, "“Por la presente” is formal written register."],
      ],
    },
    {
      phrases: [
        ["la tesis", "the thesis", "academic"],
        ["refutar", "to refute", "academic"],
        ["la conclusión", "the conclusion", "academic"],
        ["el estado de la cuestión", "the state of the art", "academic"],
        ["sugerir", "to suggest / imply", "academic"],
        ["la postura", "the stance", "academic"],
        ["la presuposición", "the implicit assumption", "academic"],
        ["infundado", "groundless", "academic"],
      ],
      examples: [
        ["Las objeciones no son infundadas, pero solo debilitan parcialmente la tesis.", "The objections are not groundless, but only partly weaken the thesis."],
        ["El estudio sugiere que la regularidad importa más que la duración.", "The study suggests that regularity matters more than duration."],
        ["El autor reconoce la postura contraria sin adoptarla.", "The author acknowledges the opposing stance without adopting it."],
      ],
      grammarChecks: [
        ["“El estudio sugiere que ...” means:", ["The study proves definitively.", "The study suggests.", "The study denies.", "The study commissions."], 1, "“sugerir” in academic style means to suggest or indicate."],
        ["Choose the correct indirect statement.", ["La portavoz declaró que los resultados son aún provisionales.", "La portavoz declaró que los resultados fueran aún provisionales.", "La portavoz declaró que los resultados sean aún provisionales.", "La portavoz declaró que los resultados hayan sido aún provisionales."], 0, "After declarar que, the indicative is used for asserted facts in Spanish."],
      ],
    },
    {
      phrases: [
        ["la disposición", "the provision / rule", "academic"],
        ["la solicitud", "the application / motion", "academic"],
        ["el requisito", "the requirement", "academic"],
        ["el procedimiento", "the procedure", "academic"],
        ["la competencia", "jurisdiction / competence", "academic"],
        ["la motivación", "the reasoning", "academic"],
        ["aprobar", "to pass / adopt", "academic"],
        ["la legalidad", "lawfulness", "academic"],
      ],
      examples: [
        ["La solicitud se rechazó por falta de motivación.", "The application was rejected for lack of reasoning."],
        ["Según el artículo 4, la disposición también se aplica a los contratos en línea.", "Under article 4, the provision also applies to online contracts."],
        ["Se examinó la legalidad del procedimiento.", "The lawfulness of the procedure was examined."],
      ],
      grammarChecks: [
        ["Which verb expresses a binding rule?", ["Podría", "Debería", "Debe", "Quisiera"], 2, "“debe” expresses obligation; “debería” is softer advice."],
        ["“Por falta de motivación” means:", ["Because of the reasoning", "For lack of reasoning", "Despite the reasoning", "Regarding reasoning"], 1, "“por falta de” means for lack of."],
      ],
    },
    {
      phrases: [
        ["el matiz", "the nuance", "opinions"],
        ["entenderse", "to reach an understanding", "culture"],
        ["admitir", "to concede", "opinions"],
        ["elegir las palabras", "to choose one's words", "academic"],
        ["en el fondo", "fundamentally", "opinions"],
        ["salvo", "subject to / except for", "academic"],
        ["las reacciones", "the reactions", "culture"],
        ["distanciarse de", "to distance oneself from", "opinions"],
      ],
      examples: [
        ["En el fondo coincidimos, aunque los matices difieran.", "Fundamentally we agree, even though the nuances differ."],
        ["Admito que la objeción es legítima.", "I concede that the objection is legitimate."],
        ["La decisión rige salvo revisión final.", "The decision applies subject to final review."],
      ],
      grammarChecks: [
        ["Which phrase politely concedes a point?", ["Eso es falso.", "Admito que ...", "No me interesa.", "Insisto en que ..."], 1, "“Admito que ...” concedes a point calmly."],
        ["“Salvo revisión final” means:", ["In addition to final review", "Subject to final review", "Instead of final review", "Regardless of final review"], 1, "“salvo” introduces an exception or condition."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["un parche", "a stopgap / superficial fix", "culture"],
        ["dar en el clavo", "to hit the nail on the head", "culture"],
        ["salir del paso", "to muddle through", "culture"],
        ["tirarse a la piscina", "to jump in at the deep end", "culture"],
        ["el matiz irónico", "the ironic nuance", "culture"],
        ["el trasfondo", "the undertone / background", "culture"],
        ["relativizar", "to put in perspective", "culture"],
        ["la elección léxica", "lexical choice", "culture"],
      ],
      examples: [
        ["La medida fue un parche, no una solución.", "The measure was a stopgap, not a solution."],
        ["Con ese comentario dio en el clavo.", "With that remark he hit the nail on the head."],
        ["El trasfondo de su respuesta era difícil de ignorar.", "The undertone of his reply was hard to ignore."],
      ],
      grammarChecks: [
        ["Which expression means a superficial remedy?", ["un parche", "tirarse a la piscina", "dar en el clavo", "salir del paso"], 0, "“un parche” describes a makeshift or superficial fix."],
        ["What does “dar en el clavo” mean?", ["To miss the point", "To hit the nail on the head", "To change the subject", "To postpone a decision"], 1, "It means to get to the heart of the matter."],
      ],
    },
    {
      phrases: [
        ["el marco teórico", "the theoretical framework", "academic"],
        ["el planteamiento", "the problem statement", "academic"],
        ["el hallazgo", "the finding", "academic"],
        ["la forma de representación", "the mode of representation", "academic"],
        ["el narrador", "the narrator", "culture"],
        ["la ambivalencia", "ambivalence", "academic"],
        ["vislumbrarse", "to emerge / become dimly visible", "academic"],
        ["la trascendencia", "the far-reaching significance", "academic"],
      ],
      examples: [
        ["Solo en el marco de la investigación posterior se aprecia la trascendencia de la obra.", "Only within the frame of later research does the work's significance become clear."],
        ["El narrador mantiene una ambivalencia deliberada.", "The narrator maintains a deliberate ambivalence."],
        ["El planteamiento se vislumbra ya en el primer párrafo.", "The problem statement already emerges in the first paragraph."],
      ],
      grammarChecks: [
        ["“La trascendencia de una decisión” refers to:", ["Its immediate cost", "Its far-reaching significance", "Its wording", "Its popularity"], 1, "“trascendencia” denotes lasting importance and impact."],
        ["Choose the correct sentence.", ["Los resultados se vislumbran solo tras años.", "Los resultados vislumbran solo tras años.", "Los resultados se vislumbrar solo tras años.", "Los resultados se han vislumbrado por años."], 0, "“vislumbrarse” is a pronominal verb: se vislumbran."],
      ],
    },
    {
      phrases: [
        ["la concatenación de intereses", "the configuration of interests", "academic"],
        ["la base de negociación", "the negotiating basis", "work"],
        ["la concesión", "the concession", "work"],
        ["la credibilidad", "credibility", "opinions"],
        ["la contrapartida", "the counter-performance", "work"],
        ["imperturbable", "unmoved / imperturbable", "opinions"],
        ["el arbitraje", "arbitration", "academic"],
        ["el entendimiento", "the settlement / understanding", "work"],
      ],
      examples: [
        ["Un entendimiento requiere concesiones mutuas.", "An understanding requires mutual concessions."],
        ["Los negociadores permanecieron imperturbables ante las acusaciones.", "The negotiators remained unmoved by the accusations."],
        ["Solo tras varias rondas surgió una base de negociación.", "Only after several rounds did a negotiating basis emerge."],
      ],
      grammarChecks: [
        ["Which sentence uses the most precise formal register?", ["El asunto salió fatal.", "El proyecto fracasó debido a una serie de obstáculos estructurales.", "Fue un poco difícil.", "No salió muy bien."], 1, "Nominal style and precise lexis suit formal discourse."],
        ["“Requiere concesiones mutuas” means:", ["It rules out concessions", "It presupposes concessions on both sides", "It replaces concessions", "It delays concessions"], 1, "“requiere” means to require or presuppose."],
      ],
    },
    {
      phrases: [
        ["la ambigüedad", "ambiguity", "academic"],
        ["la matización", "differentiation / nuancing", "academic"],
        ["el enfoque", "the angle / approach", "academic"],
        ["la pertinencia", "appropriacy / relevance", "academic"],
        ["en determinadas circunstancias", "under certain circumstances", "academic"],
        ["la alusión", "the allusion", "culture"],
        ["el equilibrio", "balance", "academic"],
        ["el foco de atención", "the focus of attention", "academic"],
      ],
      examples: [
        ["La ambigüedad de la redacción admite varias interpretaciones.", "The ambiguity of the wording permits several interpretations."],
        ["En determinadas circunstancias, otra formulación resulta más pertinente.", "Under certain circumstances, another wording is more appropriate."],
        ["El foco de atención es el equilibrio del análisis.", "The focus is on the balance of the analysis."],
      ],
      grammarChecks: [
        ["Which sentence contains a concessive clause with correct word order?", ["Aunque los datos eran incompletos, se apreciaba un patrón claro.", "Aunque eran los datos incompletos, se apreciaba un patrón claro.", "Aunque los datos incompletos eran, un patrón claro se apreciaba.", "Aunque los datos eran incompletos, un patrón claro apreciaba se."], 0, "Aunque introduces a subordinate clause with natural verb–subject order."],
        ["“Pertinencia” means:", ["Ambiguity", "Relevance / appropriacy", "Delay", "Opposition"], 1, "“pertinencia” denotes suitability or relevance to context."],
      ],
    },
  ],
};
