import { buildConversationScenarios } from "./types.ts";

export const italianConversationSeeds = buildConversationScenarios(
  "Italian",
  "it-IT",
  "🇮🇹",
  {
    A1: [
      [
        "italian-a1-market",
        "At the market",
        "Buy fruit and ask about the price.",
        "Everyday",
        5,
        [
          [
            "Buongiorno! Desidera?",
            "Greet the vendor and ask for a kilo of apples.",
            [
              "Buongiorno, vorrei un chilo di mele, per favore.",
              "Un chilo di mele, per favore.",
              "Vorrei un chilo di mele.",
            ],
          ],
          [
            "Altro?",
            "Finish politely or add one more item.",
            [
              "No, grazie. Quanto costa?",
              "Sì, un pane, per favore.",
              "Basta così, grazie.",
            ],
          ],
        ],
      ],
      [
        "italian-a1-family",
        "Talking about family",
        "Say how you are and whether you have siblings.",
        "Introductions",
        5,
        [
          [
            "Ciao, come stai?",
            "Say you are fine and return the question.",
            [
              "Ciao, sto bene, grazie. E tu?",
              "Benissimo, grazie!",
              "Sto bene, grazie.",
            ],
          ],
          [
            "Hai fratelli o sorelle?",
            "Say whether you have brothers or sisters.",
            [
              "Sì, ho una sorella.",
              "No, sono figlio unico.",
              "Sì, ho due fratelli.",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "italian-a2-weekend",
        "Weekend plans",
        "Describe your plans and respond to an invitation.",
        "Everyday",
        6,
        [
          [
            "Cosa fai questo fine settimana?",
            "Describe one plan using andare + infinitive.",
            [
              "Sabato vado al cinema con gli amici.",
              "Vado a trovare i nonni.",
              "Resto a casa e riposo.",
            ],
          ],
          [
            "Vuoi venire con noi?",
            "Accept with a logistics question or decline politely.",
            [
              "Sì, volentieri! A che ora ci vediamo?",
              "Sì, perché no! Dove ci incontriamo?",
              "Grazie, ma non posso, ho già un impegno.",
            ],
          ],
        ],
      ],
      [
        "italian-a2-ticket",
        "Buying a train ticket",
        "Ask for a ticket to Florence and choose the journey type.",
        "Travel",
        6,
        [
          [
            "Buongiorno, dove vuole andare?",
            "Ask for a ticket to Florence.",
            [
              "Vorrei un biglietto per Firenze, per favore.",
              "Un biglietto per Firenze, per favore.",
              "Prendo il treno per Firenze.",
            ],
          ],
          [
            "Solo andata o andata e ritorno?",
            "Choose one-way or return.",
            [
              "Andata e ritorno, per favore.",
              "Solo andata, per favore.",
              "Andata e ritorno per domenica, per favore.",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "italian-b1-trip",
        "Talking about a trip",
        "Recount a visit to Florence and highlight your favourite part.",
        "Travel",
        8,
        [
          [
            "Raccontami del tuo viaggio a Firenze!",
            "Summarise what you did in the past tense.",
            [
              "Ho passato tre giorni a Firenze e ho visitato gli Uffizi.",
              "Sono andato a Firenze con degli amici e abbiamo passeggiato molto.",
              "Ho scoperto i musei e la cucina toscana.",
            ],
          ],
          [
            "Qual è stato il momento che ti è piaciuto di più?",
            "Name one highlight and give a reason.",
            [
              "Mi è piaciuta di più la passeggiata sul Ponte Vecchio al tramonto.",
              "Ho amato la cucina toscana e l'atmosfera delle stradine.",
              "La cosa più bella è stata la gentilezza della gente.",
            ],
          ],
        ],
      ],
      [
        "italian-b1-doctor",
        "At the doctor's",
        "Describe symptoms and answer a question about medication.",
        "Health",
        8,
        [
          [
            "Buongiorno, cosa non va?",
            "Explain what hurts and since when.",
            [
              "Ho mal di gola da due giorni e un po' di febbre.",
              "Non mi sento bene, ho mal di testa.",
              "Ho preso un raffreddore e tossisco molto.",
            ],
          ],
          [
            "Ha già preso qualche medicina?",
            "Say what you took, or that you took nothing.",
            [
              "Sì, ho preso una pastiglia ieri.",
              "No, non ho preso ancora niente.",
              "Ho solo bevuto una tisana, senza medicine.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "italian-b2-workplace",
        "Solving a problem at work",
        "Respond to a delayed delivery and prevent future issues.",
        "Work",
        11,
        [
          [
            "Il cliente ha appena spostato la consegna. Che cosa propone?",
            "Suggest a concrete, professional response.",
            [
              "Proporrei di avvisare subito il team e di riorganizzare il calendario.",
              "Sarebbe meglio contattare il cliente e concordare una nuova data realistica.",
              "Rivedrei le priorità e informerei tutti i colleghi coinvolti.",
            ],
          ],
          [
            "Come possiamo evitare che si ripeta?",
            "Suggest a process improvement.",
            [
              "Potremmo confermare ogni tappa per iscritto e fare un punto settimanale.",
              "Un margine nel calendario e un referente chiaro ridurrebbero il rischio.",
              "Consiglierei un piano di controllo con scadenze condivise.",
            ],
          ],
        ],
      ],
      [
        "italian-b2-opinion",
        "Discussing remote work",
        "Give a balanced opinion and recommend a company policy.",
        "Society",
        11,
        [
          [
            "Qual è la sua opinione sul lavoro da remoto?",
            "Give an opinion with a reason.",
            [
              "Secondo me funziona bene se la comunicazione resta chiara e continua.",
              "Credo che un modello ibrido unisca flessibilità e senso di squadra.",
              "Offre vantaggi per l'equilibrio di vita, ma può indebolire il confronto in ufficio.",
            ],
          ],
          [
            "Che politica consiglierebbe a un'azienda?",
            "Propose a workable compromise.",
            [
              "Regole chiare e flessibilità in base alle mansioni mi sembrano il miglior compromesso.",
              "Un minimo di giorni in sede insieme al lavoro a casa appare equilibrato.",
              "Sarebbe più efficace valutare i risultati invece delle ore di presenza.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "italian-c1-negotiation",
        "Negotiating a deadline",
        "Explain a delay to management and propose ways to restore trust.",
        "Work",
        13,
        [
          [
            "Non riusciremo a rispettare la scadenza concordata. Come lo presenterebbe alla direzione?",
            "Give a transparent diagnosis and a revised plan.",
            [
              "Esporrei con trasparenza le cause del blocco e un nuovo piano con tappe verificabili.",
              "Illustrerei le ragioni, l'impatto stimato e le alternative percorribili.",
              "Una comunicazione tempestiva accompagnata da una proposta concreta sarebbe la più credibile.",
            ],
          ],
          [
            "Quali misure ripristinerebbero la fiducia del cliente?",
            "Offer a concrete follow-up commitment.",
            [
              "Offrirei consegne parziali e un aggiornamento settimanale documentato.",
              "Proporrei un unico referente e incontri periodici di verifica.",
              "Un piano di recupero con responsabili e date precise dimostrerebbe serietà.",
            ],
          ],
        ],
      ],
      [
        "italian-c1-culture",
        "Debating a cultural trend",
        "Discuss decreasing long-form reading and how to encourage it.",
        "Culture",
        13,
        [
          [
            "Si leggono sempre meno testi lunghi. È un problema culturale?",
            "Give a nuanced position.",
            [
              "È soprattutto un cambiamento nelle abitudini di attenzione, non un declino intellettuale.",
              "Indebolisce senza dubbio il dibattito articolato, ma amplia l'accesso alle informazioni.",
              "I formati brevi aiutano a iniziare, ma non sostituiscono l'approfondimento.",
            ],
          ],
          [
            "Come si potrebbe rilanciare la lettura estesa?",
            "Suggest a thoughtful initiative.",
            [
              "Collegando i libri a incontri di discussione su temi attuali.",
              "Creando circoli di lettura in biblioteche e scuole con proposte vicine ai giovani.",
              "Ripresentando la lettura come piacere condiviso e non come obbligo.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "italian-c2-policy",
        "Debating urban policy",
        "Weigh environmental goals against social and commercial impact.",
        "Society",
        15,
        [
          [
            "La città vuole chiudere il centro a tutte le auto private. Qual è il suo giudizio?",
            "Take a nuanced stance and name a condition or trade-off.",
            [
              "Una misura di tale portata richiede dati solidi e una transizione graduale per i residenti.",
              "Condivido l'obiettivo, ma senza un trasporto pubblico adeguato il costo sociale sarebbe elevato.",
              "La chiusura sarà legittima solo se accompagnata da alternative accessibili per chi dipende dall'auto.",
            ],
          ],
          [
            "Come conciliare esigenze ambientali e interessi commerciali?",
            "Propose a balanced, implementable compromise.",
            [
              "Con un sistema a fasi, deroghe motivate e una valutazione indipendente degli effetti.",
              "Coinvolgendo in anticipo commercianti e residenti e incentivando la mobilità sostenibile.",
              "Definendo indicatori pubblici di impatto e rivedendo il provvedimento dopo un periodo di prova.",
            ],
          ],
        ],
      ],
      [
        "italian-c2-ethics",
        "A formal panel discussion",
        "Argue about accountability and ethical limits of algorithmic decisions.",
        "Ethics",
        15,
        [
          [
            "I sistemi algoritmici dovrebbero contribuire a decisioni che incidono sulla vita delle persone?",
            "State a principled position with conditions.",
            [
              "Solo se sono auditabili, spiegabili e soggetti a un controllo umano effettivo.",
              "Delegare scelte delicate senza una chiara attribuzione di responsabilità è inaccettabile.",
              "L'efficienza non può prevalere sul diritto di comprendere e impugnare una decisione.",
            ],
          ],
          [
            "Dove collocerebbe il limite etico?",
            "Define a clear ethical boundary.",
            [
              "Nel punto in cui l'interessato non può più capire né contestare il risultato.",
              "Nella tutela dei gruppi vulnerabili da bias sistematici documentati.",
              "Laddove dignità e rendiconto venissero subordinati all'automatizzazione.",
            ],
          ],
        ],
      ],
    ],
  },
);
