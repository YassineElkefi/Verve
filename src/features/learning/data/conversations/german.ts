import { buildConversationScenarios } from "./types.ts";

export const germanConversationSeeds = buildConversationScenarios(
  "German",
  "de-DE",
  "🇩🇪",
  {
    A1: [
      [
        "german-a1-meeting",
        "Meeting someone",
        "Say your name and where you are from.",
        "Introductions",
        4,
        [
          [
            "Hallo! Wie heißt du?",
            "Say your name using a simple sentence.",
            ["Ich heiße {name}.", "Mein Name ist {name}.", "Ich bin {name}."],
          ],
          [
            "Woher kommst du?",
            "Say that you come from Canada.",
            ["Ich komme aus Kanada.", "Ich bin aus Kanada."],
          ],
        ],
      ],
      [
        "german-a1-bakery",
        "At the bakery",
        "Order a bread roll and a drink politely.",
        "Everyday",
        5,
        [
          [
            "Guten Morgen! Was möchten Sie?",
            "Greet the baker and order a bread roll.",
            [
              "Guten Morgen! Ein Brötchen, bitte.",
              "Ich hätte gern ein Brötchen, bitte.",
              "Ein Brötchen, bitte.",
            ],
          ],
          [
            "Möchten Sie noch etwas trinken?",
            "Order a coffee or politely decline.",
            [
              "Ja, einen Kaffee, bitte.",
              "Nein, danke. Das war alles.",
              "Nein, danke.",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "german-a2-weekend",
        "Weekend plans",
        "Talk about your plans and respond to an invitation.",
        "Everyday",
        6,
        [
          [
            "Was machst du am Wochenende?",
            "Describe one simple weekend plan.",
            [
              "Am Samstag gehe ich ins Kino.",
              "Ich treffe am Sonntag Freunde.",
              "Am Wochenende besuche ich meine Familie.",
            ],
          ],
          [
            "Möchtest du am Samstag mitkommen?",
            "Accept with a time question or politely decline.",
            [
              "Ja, gern! Um wie viel Uhr treffen wir uns?",
              "Ja, das klingt gut. Wann treffen wir uns?",
              "Nein, danke, ich habe schon etwas vor.",
            ],
          ],
        ],
      ],
      [
        "german-a2-ticket",
        "Buying a train ticket",
        "Ask for a ticket and choose the journey type.",
        "Travel",
        6,
        [
          [
            "Guten Tag, wohin möchten Sie fahren?",
            "Ask for a ticket to Munich.",
            [
              "Ich möchte eine Fahrkarte nach München, bitte.",
              "Eine Fahrkarte nach München, bitte.",
              "Ich fahre nach München.",
            ],
          ],
          [
            "Einfache Fahrt oder hin und zurück?",
            "Choose a single or return ticket.",
            [
              "Hin und zurück, bitte.",
              "Eine einfache Fahrt, bitte.",
              "Ich brauche eine Hin- und Rückfahrt.",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "german-b1-trip",
        "Talking about a trip",
        "Describe a journey and say what you enjoyed most.",
        "Travel",
        8,
        [
          [
            "Erzähl mir von deiner Reise nach Berlin!",
            "Summarise what you did during a few days there.",
            [
              "Ich habe drei Tage in Berlin verbracht und viele Museen besucht.",
              "Es war eine schöne Reise: Ich habe die Stadt zu Fuß erkundet.",
              "Ich war mit Freunden in Berlin und wir haben viel gesehen.",
            ],
          ],
          [
            "Was hat dir am besten gefallen?",
            "Name one highlight and say why.",
            [
              "Am besten hat mir der Spaziergang am Fluss gefallen.",
              "Mir hat die Altstadt am besten gefallen, weil sie so lebendig war.",
              "Die Menschen waren sehr freundlich, das hat mir besonders gefallen.",
            ],
          ],
        ],
      ],
      [
        "german-b1-doctor",
        "At the doctor's",
        "Describe symptoms and answer a question about medication.",
        "Health",
        8,
        [
          [
            "Guten Tag, was führt Sie zu mir?",
            "Describe your symptoms and how long they have lasted.",
            [
              "Ich habe seit zwei Tagen Halsschmerzen und ein bisschen Fieber.",
              "Ich fühle mich nicht gut und habe Kopfschmerzen.",
              "Seit gestern habe ich starke Halsschmerzen.",
            ],
          ],
          [
            "Haben Sie schon Medikamente genommen?",
            "Say what you took, or that you took nothing.",
            [
              "Ja, ich habe gestern eine Tablette genommen.",
              "Nein, bisher noch nicht.",
              "Ich habe nur Tee getrunken, aber keine Tabletten genommen.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "german-b2-workplace",
        "Solving a problem at work",
        "Propose a response to a scheduling conflict and a prevention measure.",
        "Work",
        11,
        [
          [
            "Der Termin mit dem Kunden muss verschoben werden. Was schlägst du vor?",
            "Suggest a concrete, professional way to handle the client.",
            [
              "Ich würde zuerst den Kunden anrufen und einen neuen Termin abstimmen.",
              "Am sinnvollsten ist es, den Kunden rechtzeitig zu informieren und einen Alternativtermin vorzuschlagen.",
              "Ich schlage vor, dass wir die Präsentation eine Woche später halten.",
            ],
          ],
          [
            "Wie können wir verhindern, dass so etwas wieder passiert?",
            "Suggest a practical process improvement.",
            [
              "Wir sollten die Termine gemeinsam im Kalender prüfen und eine Erinnerung einrichten.",
              "Eine klare Aufgabenverteilung und ein gemeinsamer Kalender würden helfen.",
              "Ich würde einen kurzen Ablaufplan für alle Beteiligten erstellen.",
            ],
          ],
        ],
      ],
      [
        "german-b2-opinion",
        "Discussing a news story",
        "Give a balanced opinion on remote work and suggest a compromise.",
        "Society",
        11,
        [
          [
            "Wie siehst du die Diskussion über Homeoffice?",
            "Give an opinion with a reason.",
            [
              "Ich finde, Homeoffice kann produktiv sein, wenn die Kommunikation gut funktioniert.",
              "Aus meiner Sicht ist eine Mischung aus Büro und Homeoffice am sinnvollsten.",
              "Es hat Vorteile für die Work-Life-Balance, aber teamübergreifende Projekte leiden manchmal darunter.",
            ],
          ],
          [
            "Welche Lösung wäre für Unternehmen am praktischsten?",
            "Propose a workable policy.",
            [
              "Flexible Regelungen pro Team scheinen mir am praktischsten zu sein.",
              "Unternehmen sollten klare Richtlinien festlegen und den Teams Vertrauen schenken.",
              "Ein verbindliches Mindestmaß an Präsenztagen könnte ein guter Kompromiss sein.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "german-c1-negotiation",
        "Negotiating a deadline",
        "Explain a delay convincingly and propose measures to rebuild trust.",
        "Work",
        13,
        [
          [
            "Wir können den Liefertermin nicht halten. Wie begründen Sie das gegenüber der Geschäftsführung?",
            "Be transparent about the cause and offer a realistic new plan.",
            [
              "Ich würde transparent auf die Engpässe bei den Zulieferern hinweisen und einen realistischen neuen Zeitplan vorlegen.",
              "Wir sollten die Ursachen benennen, die Auswirkungen abschätzen und eine tragfähige Alternative anbieten.",
              "Eine offene Kommunikation mit einem konkreten Kompromissvorschlag ist hier am überzeugendsten.",
            ],
          ],
          [
            "Welche Maßnahmen schlagen Sie vor, um Vertrauen zurückzugewinnen?",
            "Offer a concrete follow-up commitment.",
            [
              "Wir könnten eine Zwischenlieferung anbieten und wöchentlich über den Fortschritt berichten.",
              "Ein verbindlicher Meilensteinplan mit klaren Verantwortlichkeiten würde für Transparenz sorgen.",
              "Ich schlage vor, die Prioritäten gemeinsam neu zu bewerten und die Kommunikation zu intensivieren.",
            ],
          ],
        ],
      ],
      [
        "german-c1-culture",
        "Debating a cultural trend",
        "Discuss how reading habits are changing and how to encourage long-form reading.",
        "Culture",
        13,
        [
          [
            "Viele Menschen lesen heute kaum noch längere Texte. Ist das ein Problem?",
            "Give a nuanced position on the trend.",
            [
              "Das verändert zweifellos unsere Fähigkeit, komplexe Argumente zu durchdringen.",
              "Ich sehe eher eine Verschiebung der Lesegewohnheiten als einen Verlust an Bildung.",
              "Kurze Formate erleichtern den Zugang, ersetzen aber keine gründliche Auseinandersetzung.",
            ],
          ],
          [
            "Wie könnte man die Lust am ausführlichen Lesen wieder wecken?",
            "Suggest a thoughtful, concrete initiative.",
            [
              "Bibliotheken und Schulen könnten Lesekreise anbieten, die an aktuellen Themen anknüpfen.",
              "Wichtig wäre, anspruchsvolle Texte mit diskussionsanregenden Formaten zu verbinden.",
              "Man sollte Lesen nicht als Pflicht, sondern als gemeinsamen Austausch erlebbar machen.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "german-c2-policy",
        "Debating urban policy",
        "Weigh environmental goals against economic concerns in a formal debate.",
        "Society",
        15,
        [
          [
            "Die Stadt plant, die Innenstadt vollständig für Autos zu sperren. Nehmen Sie Stellung.",
            "Take a nuanced stance and name a condition or trade-off.",
            [
              "So weitreichende Eingriffe erfordern eine belastbare Verkehrsanalyse und eine saubere Übergangsregelung.",
              "Grundsätzlich begrüße ich die Entlastung, doch die Anbindung für Pendler und Lieferverkehr muss mitgedacht werden.",
              "Ohne eine gleichzeitig ausgebaute ÖPNV-Infrastruktur droht die Maßnahme soziale Schieflagen zu verstärken.",
            ],
          ],
          [
            "Wie würde man einen solchen Konflikt zwischen Umwelt- und Wirtschaftsinteressen ausgleichen?",
            "Propose a balanced, implementable compromise.",
            [
              "Ein gestaffeltes Modell mit Ausnahmegenehmigungen und begleitenden Investitionen wäre ein gangbarer Kompromiss.",
              "Man sollte die Betroffenen früh einbinden und die Wirkung anhand klarer Indikatoren evaluieren.",
              "Eine unabhängige Prüfung der Folgen für Handel und Anwohner könnte die Akzeptanz erhöhen.",
            ],
          ],
        ],
      ],
      [
        "german-c2-ethics",
        "A formal panel discussion",
        "Argue about accountability and ethical limits of algorithmic decisions.",
        "Ethics",
        15,
        [
          [
            "Sollten algorithmische Systeme über entscheidende Fragen im Alltag mitentscheiden?",
            "State a principled position with conditions.",
            [
              "Automatisierte Entscheidungen bedürfen einer nachvollziehbaren Begründung und einer menschlichen Anfechtbarkeit.",
              "Ich wäre für einen streng begrenzten Einsatz mit transparenter Prüfung und klarer Haftung.",
              "Solange Verantwortung nicht eindeutig zugeordnet ist, sollte man sensible Bereiche nicht delegieren.",
            ],
          ],
          [
            "Welche ethische Grenze sehen Sie bei der Nutzung solcher Systeme?",
            "Define a clear ethical boundary.",
            [
              "Die Grenze liegt dort, wo Betroffene die Entscheidung nicht mehr verstehen oder widersprechen können.",
              "Es darf keine Intransparenz bei ungleichen Folgen für schutzbedürftige Gruppen geben.",
              "Menschenwürde und Rechenschaftspflicht müssen stets Vorrang vor Effizienzgewinnen haben.",
            ],
          ],
        ],
      ],
    ],
  },
);
