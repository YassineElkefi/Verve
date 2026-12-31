import { buildConversationScenarios } from "./types.ts";

export const expandedEuropeanConversations = [
  ...buildConversationScenarios("German", "de-DE", "🇩🇪", {
    A1: [
      [
        "german-a1-pharmacy",
        "At the pharmacy",
        "Ask for a simple remedy and thank the pharmacist.",
        "Everyday",
        4,
        [
          ["Guten Tag! Wie kann ich Ihnen helfen?", "Say you have a headache and need tablets.", ["Ich habe Kopfschmerzen. Haben Sie Tabletten?", "Ich brauche Tabletten gegen Kopfschmerzen."]],
          ["Hier bitte, nehmen Sie eine nach dem Essen.", "Thank the pharmacist politely.", ["Vielen Dank! Auf Wiedersehen.", "Danke schön! Tschüss."]],
        ],
      ],
      [
        "german-a1-directions",
        "Asking for the station",
        "Ask where the train station is and confirm the direction.",
        "Travel",
        4,
        [
          ["Ja, bitte? Suchen Sie etwas?", "Ask politely where the main train station is.", ["Entschuldigung, wo ist der Hauptbahnhof?", "Wo ist der Bahnhof, bitte?"]],
          ["Gehen Sie einfach geradeaus und dann links.", "Confirm and thank the speaker.", ["Geradeaus und dann links. Vielen Dank!", "Alles klar, danke schön!"]],
        ],
      ],
    ],
    A2: [
      [
        "german-a2-hotel-checkin",
        "Hotel check-in",
        "Confirm your reservation and ask about breakfast times.",
        "Travel",
        5,
        [
          ["Willkommen im Hotel Linden! Haben Sie reserviert?", "Confirm your booking under your name.", ["Ja, ich habe ein Zimmer auf den Namen {name} reserviert.", "Ja, ich habe eine Reservierung auf {name}."]],
          ["Wunderbar, hier ist Ihre Schlüsselkarte.", "Ask when breakfast is served.", ["Wann gibt es Frühstück?", "Ab wie viel Uhr gibt es Frühstück?"]],
        ],
      ],
      [
        "german-a2-clothing-store",
        "Trying on a jacket",
        "Ask for a different size and ask for the price.",
        "Shopping",
        5,
        [
          ["Passt die Jacke?", "Say it is a bit small and ask for a larger size.", ["Sie ist ein bisschen klein. Haben Sie sie größer?", "Haben Sie die Jacke eine Nummer größer?"]],
          ["Ja, hier ist Größe L.", "Say it fits well and ask how much it costs.", ["Die passt gut! Wie viel kostet sie?", "Super, was kostet die Jacke?"]],
        ],
      ],
    ],
    B1: [
      [
        "german-b1-apartment-issue",
        "Reporting a heating issue",
        "Call your landlord to explain a broken heater and arrange a technician.",
        "Housing",
        6,
        [
          ["Hausverwaltung Meyer, guten Tag.", "Explain that the heating in your apartment is not working.", ["Guten Tag, die Heizung in meiner Wohnung funktioniert nicht.", "Hallo, meine Heizung bleibt kalt."]],
          ["Passt es Ihnen morgen Vormittag um zehn?", "Confirm the appointment and thank them.", ["Ja, morgen um zehn Uhr passt mir gut. Vielen Dank!", "Ja, das passt. Bis morgen!"]],
        ],
      ],
      [
        "german-b1-job-interview",
        "Strengths in an interview",
        "Share your experience and explain why you want the role.",
        "Work",
        6,
        [
          ["Erzählen Sie bitte kurz von Ihrer bisherigen Erfahrung.", "Mention three years of teamwork and project experience.", ["Ich habe drei Jahre Erfahrung in der Projektarbeit und arbeite gern im Team.", "Ich arbeite seit drei Jahren im Team an verschiedenen Projekten."]],
          ["Warum interessieren Sie sich für diese Stelle?", "Highlight the company's innovative projects.", ["Mich interessieren Ihre innovativen Projekte und die internationale Zusammenarbeit.", "Ich finde Ihre Projekte sehr spannend."]],
        ],
      ],
    ],
    B2: [
      [
        "german-b2-project-delay",
        "Negotiating a deadline",
        "Explain a supplier delay and propose a realistic revised schedule.",
        "Work",
        7,
        [
          ["Können wir den Termin am Freitag noch halten?", "Explain the delay neutrally and propose Tuesday.", ["Leider verzögert sich die Lieferung, daher schlage ich Dienstag als neuen Termin vor.", "Wegen einer Verzögerung wäre Dienstag realistischer."]],
          ["Wie sichern wir die Qualität trotz Zeitdruck?", "Outline a brief review step before release.", ["Wir planen am Montag eine kurze Qualitätsprüfung ein, bevor wir veröffentlichen.", "Eine gezielte Prüfung am Montag sichert die Qualität."]],
        ],
      ],
      [
        "german-b2-neighborhood-meeting",
        "Community bike lane debate",
        "Weigh safety benefits against parking concerns constructively.",
        "Society",
        7,
        [
          ["Was halten Sie vom neuen Radweg in unserer Straße?", "Support safety while acknowledging delivery needs.", ["Einerseits erhöht der Radweg die Sicherheit, andererseits brauchen Lieferanten klare Ladezonen.", "Ich befürworte den Radweg, sofern es genügend Ladezonen gibt."]],
          ["Würden Sie einen Pilotversuch unterstützen?", "Agree to a six-month trial with feedback.", ["Ja, ein sechsmonatiger Pilotversuch mit anschließender Auswertung wäre sinnvoll.", "Auf jeden Fall, ein befristeter Test liefert gute Daten."]],
        ],
      ],
    ],
    C1: [
      [
        "german-c1-research-panel",
        "Defending a study's methodology",
        "Respond to a peer question about sample size and longitudinal scope.",
        "Academic",
        8,
        [
          ["Lassen sich Ihre Ergebnisse auf ländliche Regionen übertragen?", "Acknowledge scope limits and cite follow-up data.", ["Die aktuelle Stichprobe konzentriert sich auf Ballungsräume; für ländliche Gebiete planen wir eine Folgestudie.", "Eine direkte Übertragung erfordert zusätzliche Daten aus dem ländlichen Raum."]],
          ["Welche Variable erwies sich als ausschlaggebend?", "Highlight service reliability over pricing.", ["Ausschlaggebend war weniger der Preis als vielmehr die Verlässlichkeit der Taktzeiten.", "Die Verlässlichkeit erwies sich als entscheidender Faktor."]],
        ],
      ],
      [
        "german-c1-policy-briefing",
        "Budget prioritization",
        "Justify investing in preventive maintenance over emergency fixes.",
        "Policy",
        8,
        [
          ["Warum sollten wir jetzt zusätzliche Mittel für Wartung bewilligen?", "Argue that prevention lowers long-term costs.", ["Aufgrund des Investitionsstaus verhindert vorausschauende Wartung weitaus höhere Folgekosten.", "Langfristig spart Prävention erheblich mehr Mittel als Notfallreparaturen."]],
          ["Wie messen wir den Erfolg dieser Maßnahme?", "Propose transparent annual benchmarks.", ["Anhand jährlicher Kennzahlen zu Ausfallzeiten und Lebensdauer der Infrastruktur.", "Durch regelmäßige, transparente Kennzahlen."]],
        ],
      ],
    ],
    C2: [
      [
        "german-c2-editorial-board",
        "Editorial ethics & reported claims",
        "Discuss how to report an unverified allegation using Konjunktiv I.",
        "Media",
        8,
        [
          ["Wie formulieren wir die Aussage des Zeugen rechtssicher?", "Recommend Konjunktiv I and explicit attribution.", ["Wir sollten durchgehend den Konjunktiv I verwenden und deutlich machen, die Behauptung sei bislang unbelegt.", "Mit indirekter Rede im Konjunktiv I wahren wir die gebotene journalistische Distanz."]],
          ["Sollten wir dennoch eine Gegendarstellung abwarten?", "Insist on due diligence before publication.", ["Unbedingt; ohne vorherige Stellungnahme der Betroffenen ließe sich eine Veröffentlichung kaum verantworten.", "Ja, journalistische Sorgfalt verlangt eine faire Gelegenheit zur Stellungnahme."]],
        ],
      ],
      [
        "german-c2-cultural-symposium",
        "Public funding for experimental arts",
        "Articulate a nuanced defense of non-commercial cultural institutions.",
        "Culture",
        8,
        [
          ["Sollte sich Kulturförderung stärker an Besucherzahlen orientieren?", "Distinguish artistic experimentation from short-term market metrics.", ["Reine Besucherzahlen griffen zu kurz, da experimentelle Kunst langfristig gesellschaftliche Debatten anstößt.", "Kulturelle Vielfalt lässt sich nicht ausschließlich an kurzfristigen Marktkennzahlen bemessen."]],
          ["Wie lässt sich dennoch Transparenz sichern?", "Suggest peer juries with rotating mandates.", ["Durch unabhängige Fachjurys mit rotierenden Mandaten und nachvollziehbaren Kriterien.", "Unabhängige Gremien mit klaren Bewertungskriterien schaffen Vertrauen."]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("Spanish", "es-ES", "🇪🇸", {
    A1: [
      [
        "spanish-a1-directions",
        "Finding the metro",
        "Ask politely how to get to the nearest metro station.",
        "Travel",
        4,
        [
          ["¡Hola! ¿Necesitas ayuda?", "Ask where the metro station is.", ["Perdón, ¿dónde está la estación de metro?", "Disculpa, ¿dónde está el metro?"]],
          ["Sigue todo recto y gira a la derecha.", "Thank the person warmly.", ["Muchas gracias, ¡hasta luego!", "¡Gracias! Muy amable."]],
        ],
      ],
      [
        "spanish-a1-fruit-market",
        "Buying fruit at the market",
        "Ask for a kilo of oranges and ask the price.",
        "Shopping",
        4,
        [
          ["¡Buenos días! ¿Qué desea?", "Order one kilo of oranges politely.", ["Buenos días, quiero un kilo de naranjas, por favor.", "Un kilo de naranjas, por favor."]],
          ["Aquí tiene. ¿Algo más?", "Ask how much it is and say that's all.", ["No, gracias. ¿Cuánto cuesta?", "Nada más, ¿cuánto es?"]],
        ],
      ],
    ],
    A2: [
      [
        "spanish-a2-doctor",
        "At the clinic",
        "Explain a mild fever and ask what you should take.",
        "Health",
        5,
        [
          ["Buenas tardes, ¿qué le ocurre?", "Say you have a sore throat and feel tired.", ["Me duele la garganta y estoy muy cansado.", "Tengo dolor de garganta y un poco de fiebre."]],
          ["Descanse dos días y beba mucha agua.", "Thank the doctor and ask if you need a prescription.", ["Gracias, doctora. ¿Necesito una receta?", "Entendido, ¿debo tomar alguna medicina?"]],
        ],
      ],
      [
        "spanish-a2-train-ticket",
        "Buying a round-trip ticket",
        "Request a return ticket to Seville and ask the departure platform.",
        "Travel",
        5,
        [
          ["¿Adónde viaja hoy?", "Ask for a round-trip ticket to Seville.", ["Un billete de ida y vuelta a Sevilla, por favor.", "Quiero un billete de ida y vuelta a Sevilla."]],
          ["Sale a las diez y cuarto.", "Ask which platform it leaves from.", ["¿De qué andén sale el tren?", "¿Cuál es el andén, por favor?"]],
        ],
      ],
    ],
    B1: [
      [
        "spanish-b1-apartment-rent",
        "Viewing a flat",
        "Ask whether utilities are included and how quiet the street is.",
        "Housing",
        6,
        [
          ["Este es el salón. ¿Qué le parece?", "Say it is bright and ask if bills are included.", ["Es muy luminoso. ¿Los gastos están incluidos en el alquiler?", "Me gusta mucho. ¿El agua y la luz están incluidos?"]],
          ["El agua sí, la electricidad va aparte.", "Ask if the neighborhood is quiet at night.", ["¿El barrio es tranquilo por la noche?", "¿Hay mucho ruido por la noche?"]],
        ],
      ],
      [
        "spanish-b1-returning-item",
        "Exchanging a defective item",
        "Explain politely that a charger doesn't work and ask for an exchange.",
        "Shopping",
        6,
        [
          ["¿En qué puedo ayudarle?", "Explain you bought this yesterday and it doesn't work.", ["Compré este cargador ayer, pero no funciona. ¿Puedo cambiarlo?", "Este producto no funciona y tengo el recibo."]],
          ["Sin problema, ¿prefiere otro igual o el reembolso?", "Ask for a replacement.", ["Prefiero cambiarlo por otro igual, por favor.", "Otro igual, gracias."]],
        ],
      ],
    ],
    B2: [
      [
        "spanish-b2-team-retro",
        "Project retrospective",
        "Give constructive feedback using subjunctive recommendations.",
        "Work",
        7,
        [
          ["¿Qué mejorarías para la próxima entrega?", "Recommend clearer milestones earlier in the sprint.", ["Es importante que definamos los plazos con más claridad desde el principio.", "Recomiendo que revisemos los objetivos al inicio de cada semana."]],
          ["¿Crees que necesitamos más reuniones?", "Suggest shorter check-ins instead of longer meetings.", ["No creo que necesitemos más reuniones, sino encuentros más breves y concretos.", "Prefiero reuniones cortas con puntos claros."]],
        ],
      ],
      [
        "spanish-b2-cultural-debate",
        "Tourism in historic neighborhoods",
        "Balance economic benefits with affordable housing for locals.",
        "Society",
        7,
        [
          ["¿Cómo valoras el aumento del turismo en el centro?", "Acknowledge jobs while calling for housing regulation.", ["Aunque aporta ingresos, es fundamental que se proteja la vivienda para los vecinos.", "Genera empleo, pero conviene regular los alquileres turísticos."]],
          ["¿Qué medida priorizarías?", "Suggest transparent licensing and local transit investment.", ["Priorizaría licencias claras y más inversión en transporte público.", "Regularía las licencias y apoyaría el comercio local."]],
        ],
      ],
    ],
    C1: [
      [
        "spanish-c1-conference-qa",
        "Conference Q&A",
        "Address a skeptical question with hypothetical 'si' clauses.",
        "Academic",
        8,
        [
          ["¿No resulta demasiado costosa esta transición energética?", "Compare upfront investment against long-term savings.", ["Si no invirtiéramos ahora, los costes futuros serían mucho más elevados.", "Aunque la inversión inicial es alta, se amortiza a medio plazo."]],
          ["¿Qué papel desempeñan los municipios?", "Highlight local grids and citizen cooperatives.", ["Los municipios pueden liderar comunidades energéticas locales muy eficientes.", "Su papel es clave para adaptar las soluciones a cada territorio."]],
        ],
      ],
      [
        "spanish-c1-partnership-terms",
        "Partnership terms",
        "Propose a phased collaboration with clear milestones.",
        "Business",
        8,
        [
          ["Nos preocupa asumir todo el alcance en la primera fase.", "Propose a two-stage pilot with review gates.", ["Podríamos empezar con un piloto acotado y evaluar los resultados antes de ampliar el acuerdo.", "Propongo dividir el proyecto en dos fases con criterios claros."]],
          ["¿Cuándo revisaríamos los indicadores?", "Suggest a joint review after ninety days.", ["A los noventa días realizaríamos una evaluación conjunta.", "Dentro de tres meses revisaríamos todos los indicadores."]],
        ],
      ],
    ],
    C2: [
      [
        "spanish-c2-literary-panel",
        "Translation & cultural nuance",
        "Discuss balancing fidelity to tone with naturalness in the target language.",
        "Culture",
        8,
        [
          ["¿Hasta qué punto debe adaptarse el humor de una obra extranjera?", "Argue for recreating the comic effect rather than literal phrasing.", ["No se trata de traducir palabra por palabra, sino de recrear el efecto irónico con naturalidad.", "Conviene preservar la intención estética aunque cambie la referencia literal."]],
          ["¿Y cuando el texto original juega con registros regionales?", "Suggest subtle lexical choices over heavy stereotypes.", ["Es preferible sugerir el registro mediante el léxico sin caer en caricaturas.", "Basta con matices de ritmo y vocabulario para evocar el registro."]],
        ],
      ],
      [
        "spanish-c2-policy-forum",
        "Open data & civic trust",
        "Evaluate how institutions communicate complex public statistics.",
        "Policy",
        8,
        [
          ["¿Basta con publicar los datos en abierto para generar confianza?", "Argue that interpretability and context are indispensable.", ["No basta con publicar cifras; hace falta ofrecer contexto riguroso para que se interpreten bien.", "La transparencia exige también claridad metodológica y rendición de cuentas."]],
          ["¿Cómo evitar lecturas sesgadas?", "Propose plain-language briefs alongside raw datasets.", ["Acompañando cada base de datos de informes accesibles y metodologías auditables.", "Publicando resúmenes claros junto con los datos originales."]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("French", "fr-FR", "🇫🇷", {
    A1: [
      [
        "french-a1-directions",
        "Asking for the museum",
        "Ask politely where the museum is and thank the local.",
        "Travel",
        4,
        [
          ["Bonjour ! Vous cherchez quelque chose ?", "Ask where the museum is politely.", ["Excusez-moi, où est le musée, s'il vous plaît ?", "Bonjour, où se trouve le musée ?"]],
          ["C'est tout droit, à cinq minutes à pied.", "Thank them warmly.", ["Merci beaucoup ! Bonne journée.", "Merci bien, au revoir !"]],
        ],
      ],
      [
        "french-a1-bookshop",
        "Buying a notebook",
        "Ask for a notebook and ask how much it costs.",
        "Shopping",
        4,
        [
          ["Bonjour ! Je peux vous aider ?", "Say you are looking for a small notebook.", ["Bonjour, je cherche un petit cahier, s'il vous plaît.", "Je voudrais un cahier, s'il vous plaît."]],
          ["Voici plusieurs couleurs.", "Choose the blue one and ask the price.", ["Je prends le bleu. C'est combien ?", "Le bleu est parfait. Combien coûte-t-il ?"]],
        ],
      ],
    ],
    A2: [
      [
        "french-a2-restaurant-booking",
        "Booking a table",
        "Reserve a table for two for tonight.",
        "Dining",
        5,
        [
          ["Bistrot du Parc, bonjour !", "Ask to book a table for two at 8 p.m.", ["Bonjour, je voudrais réserver une table pour deux personnes à vingt heures.", "Est-ce possible de réserver pour deux ce soir à 20h ?"]],
          ["C'est noté ! À quel nom ?", "Give your name and thank them.", ["Au nom de {name}, merci beaucoup.", "C'est au nom de {name}."]],
        ],
      ],
      [
        "french-a2-pharmacy",
        "At the pharmacy",
        "Describe a cold and ask for advice.",
        "Health",
        5,
        [
          ["Bonjour, que puis-je faire pour vous ?", "Say you have a cold and a sore throat.", ["Bonjour, j'ai un rhume et mal à la gorge.", "J'ai mal à la gorge depuis hier."]],
          ["Je vous conseille ces pastilles et beaucoup d'eau chaude.", "Thank the pharmacist.", ["Merci pour vos conseils !", "Très bien, merci beaucoup."]],
        ],
      ],
    ],
    B1: [
      [
        "french-b1-train-exchange",
        "Changing a train ticket",
        "Ask to switch to an earlier train and check for fees.",
        "Travel",
        6,
        [
          ["Bonjour, comment puis-je vous aider ?", "Ask if you can change your ticket to an earlier train.", ["Bonjour, est-ce que je peux échanger mon billet pour un train plus tôt ?", "Je voudrais changer mon billet pour le train de midi."]],
          ["Oui, il reste des places à midi sans frais supplémentaires.", "Accept and thank the agent.", ["Parfait, je prends celui de midi. Merci beaucoup !", "Super, merci pour votre aide."]],
        ],
      ],
      [
        "french-b1-colleague-help",
        "Asking a colleague for feedback",
        "Ask a teammate to review a presentation draft.",
        "Work",
        6,
        [
          ["Tu as une minute ?", "Ask if they can look over your slides before tomorrow.", ["Est-ce que tu pourrais relire ma présentation avant demain ?", "Tu aurais le temps de jeter un œil à mes diapositives ?"]],
          ["Bien sûr, envoie-la-moi cet après-midi.", "Thank them and offer to return the favor.", ["Merci beaucoup, je te l'envoie tout de suite !", "C'est très gentil, merci !"]],
        ],
      ],
    ],
    B2: [
      [
        "french-b2-meeting-proposal",
        "Proposing a workflow change",
        "Use the subjunctive to suggest clearer documentation.",
        "Work",
        7,
        [
          ["Comment réduire les malentendus entre les équipes ?", "Suggest writing a shared summary after each call.", ["Il faudrait que nous rédigions un bref compte rendu partagé après chaque réunion.", "Je propose que chaque équipe mette à jour un document commun."]],
          ["Cela ne risque-t-il pas de prendre trop de temps ?", "Reassure that five bullet points are enough.", ["Pas du tout, cinq points essentiels suffisent largement.", "Bien au contraire, cela nous fera gagner du temps ensuite."]],
        ],
      ],
      [
        "french-b2-culture-podcast",
        "Debating streaming vs. cinemas",
        "Express a nuanced opinion with 'bien que'.",
        "Culture",
        7,
        [
          ["Les salles de cinéma sont-elles menacées par le streaming ?", "Contrast home convenience with collective cinema experience.", ["Bien que le streaming soit pratique, l'expérience collective en salle reste irremplaçable.", "Les deux sont complémentaires, même si la salle garde une magie unique."]],
          ["Qu'est-ce qui attire encore le public en salle ?", "Mention sound quality and festivals.", ["La qualité de l'image, les avant-premières et les débats avec les réalisateurs.", "Les festivals et la qualité sonore font toute la différence."]],
        ],
      ],
    ],
    C1: [
      [
        "french-c1-urban-brief",
        "Discussing urban cooling",
        "Use complex relative pronouns ('dont', 'auquel') to explain a city plan.",
        "Policy",
        8,
        [
          ["Quel est l'axe central du projet dont vous avez la charge ?", "Explain greening schoolyards and transit corridors.", ["Le projet dont je m'occupe vise à végétaliser les cours d'école et les grands axes.", "Nous privilégions la végétalisation afin de réduire les îlots de chaleur."]],
          ["Quel obstacle principal rencontrez-vous ?", "Mention long-term maintenance budgets.", ["Le défi auquel nous faisons face concerne surtout l'entretien durable des espaces créés.", "L'enjeu majeur reste le financement de l'entretien à long terme."]],
        ],
      ],
      [
        "french-c1-academic-defense",
        "Clarifying research scope",
        "Respond precisely to a methodological critique.",
        "Academic",
        8,
        [
          ["Votre échantillon couvre-t-il suffisamment les petites communes ?", "Acknowledge the limitation and explain the next phase.", ["Cette première enquête porte sur les métropoles ; une seconde phase intégrera les communes rurales.", "C'est une limite assumée que nous comblerons dans la prochaine étude."]],
          ["Qu'est-ce qui ressort le plus nettement ?", "Highlight trust in local services.", ["Ce qui ressort nettement, c'est l'attachement des habitants aux services de proximité.", "La qualité des services de proximité demeure déterminante."]],
        ],
      ],
    ],
    C2: [
      [
        "french-c2-diplomatic-roundtable",
        "Multilingualism in institutions",
        "Argue eloquently for linguistic diversity using elevated syntax.",
        "Society",
        8,
        [
          ["Une langue unique ne simplifierait-elle pas les échanges internationaux ?", "Defend multilingualism for nuance and inclusivity.", ["Aussi commode qu'elle paraisse, une langue unique appauvrirait la nuance diplomatique.", "La diversité linguistique enrichit la pensée autant qu'elle renforce la légitimité."]],
          ["Comment concilier efficacité et pluralisme ?", "Advocate high-quality translation and active language learning.", ["En combinant une traduction exigeante et un réel apprentissage des langues partenaires.", "L'efficacité naît d'outils de traduction fiables alliés au plurilinguisme."]],
        ],
      ],
      [
        "french-c2-literary-critique",
        "Reviewing a contemporary novel",
        "Offer balanced literary praise and critique.",
        "Culture",
        8,
        [
          ["Qu'avez-vous pensé du style de ce dernier roman ?", "Praise the precision while noting uneven pacing.", ["Si l'écriture brille par sa sobriété, le rythme s'essouffle légèrement dans le dernier tiers.", "La langue est remarquablement ciselée, bien que la fin paraisse un peu précipitée."]],
          ["Le recommanderiez-vous néanmoins ?", "Recommend it for its vivid portraits.", ["Sans hésiter, ne serait-ce que pour la justesse psychologique des portraits.", "Tout à fait, il reste une lecture marquante."]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("Italian", "it-IT", "🇮🇹", {
    A1: [
      [
        "italian-a1-espresso",
        "At the coffee bar",
        "Order a cappuccino and a cornetto politely.",
        "Everyday",
        4,
        [
          ["Buongiorno! Cosa prende?", "Order a cappuccino and a pastry.", ["Buongiorno! Un cappuccino e un cornetto, per favore.", "Vorrei un cappuccino e un cornetto, grazie."]],
          ["Subito! Ecco a lei.", "Thank the barista.", ["Grazie mille! Buona giornata.", "Grazie, arrivederci!"]],
        ],
      ],
      [
        "italian-a1-directions",
        "Finding the piazza",
        "Ask where the main square is.",
        "Travel",
        4,
        [
          ["Mi dica, posso aiutarla?", "Ask politely where Piazza Maggiore is.", ["Scusi, dov'è Piazza Maggiore?", "Mi scusi, dov'è la piazza principale?"]],
          ["Sempre dritto, poi a sinistra.", "Confirm and thank them.", ["Sempre dritto e poi a sinistra. Grazie mille!", "Perfetto, grazie!"]],
        ],
      ],
    ],
    A2: [
      [
        "italian-a2-train-station",
        "Buying a train ticket",
        "Ask for a ticket to Florence and check if you need to validate it.",
        "Travel",
        5,
        [
          ["Buongiorno, dove va?", "Ask for a ticket to Florence.", ["Un biglietto per Firenze, per favore.", "Vorrei un biglietto di andata per Firenze."]],
          ["Ecco il biglietto regionale.", "Ask if you need to validate it.", ["Devo convalidare il biglietto prima di salire?", "Va timbrato prima di partire?"]],
        ],
      ],
      [
        "italian-a2-weekend-chat",
        "Talking about yesterday",
        "Share what you did yesterday using Passato Prossimo.",
        "Everyday",
        5,
        [
          ["Cosa hai fatto ieri?", "Say you visited a museum and had dinner with friends.", ["Ieri ho visitato un museo e ho cenato con gli amici.", "Sono andato al museo e poi a cena fuori."]],
          ["Ti sei divertito?", "Say yes, it was a great evening.", ["Sì, molto! È stata una bella serata.", "Sì, mi sono divertito tantissimo!"]],
        ],
      ],
    ],
    B1: [
      [
        "italian-b1-apartment-call",
        "Inquiring about a flat",
        "Ask about public transport nearby and monthly expenses.",
        "Housing",
        6,
        [
          ["Pronto, chiami per l'annuncio dell'appartamento?", "Confirm and ask if it is near the metro.", ["Sì, esatto. L'appartamento è vicino alla metro?", "Sì, vorrei sapere se è ben collegato con i mezzi."]],
          ["Sì, la fermata è a tre minuti a piedi.", "Ask if you can visit on Thursday.", ["Posso venire a vederlo giovedì pomeriggio?", "Sarebbe possibile visitarlo giovedì?"]],
        ],
      ],
      [
        "italian-b1-restaurant-allergy",
        "Dietary preference at dinner",
        "Ask politely about vegetarian dishes on the menu.",
        "Dining",
        6,
        [
          ["Avete già scelto?", "Explain you are vegetarian and ask for a recommendation.", ["Sono vegetariano, cosa mi consiglia tra i primi piatti?", "Quali piatti vegetariani consigliate oggi?"]],
          ["I tagliolini al tartufo sono ottimi oggi.", "Order that dish and sparkling water.", ["Perfetto, prendo quelli e dell'acqua frizzante, grazie.", "Ottimo, li provo volentieri!"]],
        ],
      ],
    ],
    B2: [
      [
        "italian-b2-work-feedback",
        "Team review with Congiuntivo",
        "Share constructive feedback using 'penso che' + subjunctive.",
        "Work",
        7,
        [
          ["Come valuti la nuova proposta grafica?", "Praise clarity while suggesting a minor adjustment.", ["Penso che sia molto chiara, anche se migliorerei il contrasto dei titoli.", "Credo che funzioni bene, ma renderebbe meglio con testi più brevi."]],
          ["Riusciamo a consegnarla entro venerdì?", "Confirm if the team reviews it by Wednesday.", ["Sì, purché riceviamo tutti i commenti entro mercoledì.", "Certamente, se chiudiamo la revisione mercoledì."]],
        ],
      ],
      [
        "italian-b2-sustainability",
        "Local food & sustainability",
        "Discuss seasonal produce and neighborhood markets.",
        "Society",
        7,
        [
          ["Perché secondo te tornano di moda i mercati rionali?", "Highlight freshness and supporting local growers.", ["Credo che le persone cerchino prodotti di stagione e un rapporto diretto con i produttori.", "Offrono qualità fresca e rafforzano la comunità del quartiere."]],
          ["E il prezzo non è un ostacolo?", "Note that seasonal produce is often affordable.", ["Comprando di stagione, spesso si spende persino meno.", "In realtà i prodotti di stagione sono molto convenienti."]],
        ],
      ],
    ],
    C1: [
      [
        "italian-c1-heritage-debate",
        "Living historic centers",
        "Use Periodo Ipotetico to propose balanced urban policies.",
        "Policy",
        8,
        [
          ["Come evitare lo spopolamento dei centri storici?", "Propose residential incentives and better local services.", ["Se si incentivassero gli affitti a lungo termine, molte giovani famiglie tornerebbero a viverci.", "Occorrerebbe rafforzare scuole, trasporti e botteghe di quartiere."]],
          ["E il turismo culturale?", "Advocate spreading visits across the whole year.", ["Andrebbe distribuito nell'arco dell'anno valorizzando anche i borghi vicini.", "Una gestione stagionale più equilibrata gioverebbe a tutti."]],
        ],
      ],
      [
        "italian-c1-design-interview",
        "Craftsmanship and technology",
        "Explain how traditional skills combine with digital tools.",
        "Culture",
        8,
        [
          ["La tecnologia sostituirà l'artigianato tradizionale?", "Argue that digital tools enhance rather than replace craft.", ["Al contrario, se integrata con criterio, la tecnologia valorizza la precisione artigianale.", "Non lo sostituisce, bensì apre nuove possibilità creative."]],
          ["Qual è la sfida principale per le botteghe?", "Mention passing skills to younger generations.", ["Trasmettere il mestiere alle nuove generazioni con percorsi formativi moderni.", "Formare giovani artigiani capaci di unire tradizione e innovazione."]],
        ],
      ],
    ],
    C2: [
      [
        "italian-c2-symposium",
        "Public infrastructure planning",
        "Use formal register ('qualora', 'pertanto') to argue for long-term planning.",
        "Policy",
        8,
        [
          ["Quali rischi comporta una gestione basata solo sull'emergenza?", "Explain that reactive spending is far costlier than prevention.", ["Qualora manchi una visione pluriennale, i costi d'emergenza finiscono per superare quelli della prevenzione.", "La prevenzione programmata garantisce stabilità e risparmio strutturale."]],
          ["Come assicurare continuità tra diverse amministrazioni?", "Propose independent technical agencies and public milestones.", ["Attraverso piani vincolanti monitorati da organismi tecnici indipendenti.", "Con traguardi pubblici e verificabili nel tempo."]],
        ],
      ],
      [
        "italian-c2-editorial-talk",
        "Language change in media",
        "Reflect on loanwords and stylistic clarity in journalism.",
        "Media",
        8,
        [
          ["L'uso frequente di prestiti stranieri impoverisce l'italiano?", "Take a balanced stance focusing on clarity over purism.", ["Più che il prestito in sé, conta che il termine scelto garantisca chiarezza al lettore.", "La lingua evolve da sempre; tuttavia conviene evitare tecnicismi superflui."]],
          ["Qual è dunque la responsabilità di chi scrive?", "Emphasize precision and accessibility.", ["Coltivare precisione lessicale e trasparenza espositiva.", "Scrivere in modo rigoroso ma accessibile a tutti."]],
        ],
      ],
    ],
  }),

  ...buildConversationScenarios("English", "en-GB", "🇬🇧", {
    A1: [
      [
        "english-a1-coffee-shop",
        "At a London café",
        "Order a tea and a scone politely.",
        "Everyday",
        4,
        [
          ["Morning! What can I get for you?", "Order a cup of tea and a scone.", ["Good morning! Could I have a cup of tea and a scone, please?", "A tea and a scone, please."]],
          ["Would you like milk with your tea?", "Answer politely and thank the barista.", ["Yes, just a splash of milk, please. Thank you!", "No milk for me, thanks."]],
        ],
      ],
      [
        "english-a1-directions",
        "Asking for the Underground",
        "Ask how to reach the nearest Tube station.",
        "Travel",
        4,
        [
          ["Hi there, are you looking for somewhere?", "Ask for the nearest Underground station.", ["Excuse me, where is the nearest Underground station?", "Could you tell me the way to the Tube station?"]],
          ["Turn right at the corner and it's two minutes ahead.", "Thank them politely.", ["Turn right at the corner. Thanks very much!", "Lovely, thank you so much!"]],
        ],
      ],
    ],
    A2: [
      [
        "english-a2-hotel-desk",
        "Checking in early",
        "Ask if you can leave your luggage before check-in time.",
        "Travel",
        5,
        [
          ["Welcome! Your room will be ready at two o'clock.", "Ask if you can store your bag until then.", ["Could I leave my suitcase here until two?", "Is it alright if I leave my bag at reception?"]],
          ["Of course, I'll give you a luggage tag.", "Thank them and ask for a nearby café.", ["Thank you! Could you recommend a café nearby?", "Thanks! Is there a good coffee shop close by?"]],
        ],
      ],
      [
        "english-a2-weekend-plans",
        "Catching up with a friend",
        "Talk about what you did last weekend and make a plan.",
        "Everyday",
        5,
        [
          ["How was your weekend?", "Say you visited a market and went for a walk.", ["It was lovely! I visited a street market and went for a long walk.", "Really nice, I met friends and walked in the park."]],
          ["Shall we grab lunch this Saturday?", "Accept and suggest a time.", ["Yes, I'd love to! How about half past twelve?", "Sounds great! Shall we meet at one?"]],
        ],
      ],
    ],
    B1: [
      [
        "english-b1-work-schedule",
        "Coordinating a deadline",
        "Clarify what is optional vs. required for a team presentation.",
        "Work",
        6,
        [
          ["Do I need to print copies of the slides for everyone?", "Say they don't have to print copies, just share the link.", ["You don't have to print them; sharing the link before the meeting is plenty.", "No need to print—just upload the deck beforehand."]],
          ["And what about the budget table?", "Say we should double-check the final figures.", ["We should double-check the final numbers before noon.", "It's worth checking those figures once more."]],
        ],
      ],
      [
        "english-b1-customer-support",
        "Resolving a delivery issue",
        "Explain a missing parcel politely and request a replacement.",
        "Everyday",
        6,
        [
          ["Customer care, how can I help today?", "Explain your order hasn't arrived and give the order date.", ["Hello, my order from last Monday still hasn't arrived. Could you check its status?", "Hi, I'm calling about a missing parcel from Monday."]],
          ["I'm sorry about that—we can dispatch a replacement today.", "Thank them and confirm your address.", ["That would be great, thank you for sorting it out so quickly.", "Wonderful, thanks for your help!"]],
        ],
      ],
    ],
    B2: [
      [
        "english-b2-hybrid-policy",
        "Discussing flexible work",
        "Weigh collaboration benefits against commute savings.",
        "Work",
        7,
        [
          ["How has the hybrid schedule worked for your team?", "Highlight focused deep work at home and collaborative days in office.", ["It's worked well overall: quiet days at home boost focus, while office days keep collaboration strong.", "Having two shared office days gives us the best of both worlds."]],
          ["What would you refine next quarter?", "Suggest aligning core hours across time zones.", ["If we aligned core meeting hours, cross-office handovers would be even smoother.", "Clearer core hours would cut down on late calls."]],
        ],
      ],
      [
        "english-b2-green-spaces",
        "Community garden initiative",
        "Explain why shared urban plots strengthen neighborhoods.",
        "Society",
        7,
        [
          ["What made the neighborhood garden take off so quickly?", "Credit volunteer ownership and welcoming workshops.", ["Neighbors felt genuine ownership once we started weekend workshops for beginners.", "Making it welcoming for first-time growers brought everyone together."]],
          ["How do you handle maintenance in winter?", "Describe a simple monthly rota.", ["We run a light monthly rota so no single person is overloaded.", "A shared rota keeps upkeep manageable year-round."]],
        ],
      ],
    ],
    C1: [
      [
        "english-c1-research-brief",
        "Presenting study findings",
        "Use hedging and negative inversion to summarize nuanced evidence.",
        "Academic",
        8,
        [
          ["Can we claim the new curriculum caused the entire score gain?", "Hedge carefully and point to contributing factors.", ["The data appear to suggest a strong link, though teacher coaching likely played an equally vital role.", "We should hedge that claim; multiple factors contributed alongside the curriculum."]],
          ["What surprised your team most?", "Use negative inversion for emphasis.", ["Rarely have we seen student engagement rise so consistently across every age group.", "Not only did test scores improve, but attendance also rose sharply."]],
        ],
      ],
      [
        "english-c1-stakeholder-alignment",
        "Aligning competing priorities",
        "Bridge speed-to-market and long-term reliability diplomatically.",
        "Business",
        8,
        [
          ["Should we launch next month with a reduced feature set?", "Propose a staged launch that protects reliability.", ["A staged release makes sense, provided core reliability benchmarks are non-negotiable.", "Launching a focused core first lets us gather feedback without compromising quality."]],
          ["How do we communicate the roadmap externally?", "Advocate transparent milestones without overpromising.", ["By publishing clear quarterly priorities while being candid about dependencies.", "Honest, milestone-based updates build far more trust than rigid dates."]],
        ],
      ],
    ],
    C2: [
      [
        "english-c2-policy-panel",
        "Public trust & open data",
        "Use cleft sentences to sharpen a policy argument.",
        "Policy",
        8,
        [
          ["Why hasn't publishing raw datasets ended public skepticism?", "Use a wh-cleft to pinpoint the missing ingredient.", ["What citizens actually need is not merely raw spreadsheets, but transparent methodology and plain-language context.", "It is interpretability, rather than sheer volume of data, that builds lasting trust."]],
          ["Who should curate that context?", "Propose independent statistical bodies.", ["Independent statistical offices are best placed to provide non-partisan interpretation.", "Arms-length institutions with open peer review offer the strongest credibility."]],
        ],
      ],
      [
        "english-c2-arts-interview",
        "Curating public exhibitions",
        "Articulate a refined perspective on accessibility and depth.",
        "Culture",
        8,
        [
          ["Does making an exhibition accessible mean simplifying the scholarship?", "Reject the false dichotomy elegantly.", ["Not at all; what distinguishes great curation is making rigorous ideas legible without diluting their complexity.", "Clarity and intellectual depth reinforce one another when the storytelling is disciplined."]],
          ["How do you measure an exhibition's lasting impact?", "Look beyond ticket counts to sustained dialogue.", ["Beyond attendance figures, we look at whether the exhibition sparks enduring public conversation.", "Lasting impact shows up in the questions visitors carry home with them."]],
        ],
      ],
    ],
  }),
];
