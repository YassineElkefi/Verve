import { buildConversationScenarios } from "./types.ts";

export const spanishConversationSeeds = buildConversationScenarios(
  "Spanish",
  "es-ES",
  "🇪🇸",
  {
    A1: [
      [
        "spanish-a1-market",
        "At the market",
        "Buy fruit and ask about the price.",
        "Everyday",
        5,
        [
          [
            "¡Buenos días! ¿Qué desea?",
            "Greet the vendor and ask for a kilo of apples.",
            [
              "Buenos días, quiero un kilo de manzanas, por favor.",
              "Un kilo de manzanas, por favor.",
              "Quisiera un kilo de manzanas, por favor.",
            ],
          ],
          [
            "¿Algo más?",
            "Finish politely or add one more item.",
            [
              "No, gracias. ¿Cuánto cuesta?",
              "Sí, un litro de leche, por favor.",
              "Nada más, gracias.",
            ],
          ],
        ],
      ],
      [
        "spanish-a1-family",
        "Talking about family",
        "Say how you are and whether you have siblings.",
        "Introductions",
        5,
        [
          [
            "Hola, ¿cómo estás?",
            "Say you are fine and return the question.",
            [
              "Hola, estoy bien, gracias. ¿Y tú?",
              "Muy bien, gracias.",
              "Bien, gracias.",
            ],
          ],
          [
            "¿Tienes hermanos?",
            "Say whether you have brothers or sisters.",
            [
              "Sí, tengo una hermana.",
              "No, soy hijo único.",
              "Sí, tengo dos hermanos.",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "spanish-a2-weekend",
        "Weekend plans",
        "Describe your plans and respond to an invitation.",
        "Everyday",
        6,
        [
          [
            "¿Qué vas a hacer el fin de semana?",
            "Describe one plan using ir a + infinitive.",
            [
              "Voy a ir a la playa con mis amigos.",
              "El sábado voy a visitar a mis abuelos.",
              "Voy a descansar en casa.",
            ],
          ],
          [
            "¿Te apetece venir con nosotros?",
            "Accept with a logistics question or decline politely.",
            [
              "¡Sí, me encanta! ¿A qué hora quedamos?",
              "Sí, claro, ¿dónde nos vemos?",
              "Gracias, pero no puedo, tengo que estudiar.",
            ],
          ],
        ],
      ],
      [
        "spanish-a2-ticket",
        "Buying a train ticket",
        "Ask for a ticket to Valencia and choose the journey type.",
        "Travel",
        6,
        [
          [
            "Buenos días, ¿a dónde quiere ir?",
            "Ask for a ticket to Valencia.",
            [
              "Quiero un billete a Valencia, por favor.",
              "Un billete de ida a Valencia, por favor.",
              "Necesito un billete para Valencia.",
            ],
          ],
          [
            "¿De ida o de ida y vuelta?",
            "Choose one-way or return.",
            [
              "De ida y vuelta, por favor.",
              "Solo de ida, por favor.",
              "De ida y vuelta, para el domingo.",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "spanish-b1-trip",
        "Talking about a trip",
        "Recount a visit to Seville and highlight your favourite part.",
        "Travel",
        8,
        [
          [
            "Cuéntame algo de tu viaje a Sevilla.",
            "Summarise what you did in the past tense.",
            [
              "Pasé tres días en Sevilla y visité el Alcázar y el centro histórico.",
              "Fui con unos amigos y paseé mucho por la ciudad.",
              "Estuve en Sevilla el mes pasado y probé la comida local.",
            ],
          ],
          [
            "¿Qué fue lo que más te gustó?",
            "Name one highlight and give a reason.",
            [
              "Lo que más me gustó fue pasear por el barrio de Triana.",
              "Me encantó la arquitectura y la comida andaluza.",
              "Lo mejor fue la gente, muy amable y acogedora.",
            ],
          ],
        ],
      ],
      [
        "spanish-b1-doctor",
        "At the doctor's",
        "Describe symptoms and answer a question about medication.",
        "Health",
        8,
        [
          [
            "Buenos días, ¿qué le pasa?",
            "Explain what hurts and since when.",
            [
              "Me duele la garganta desde hace dos días y tengo fiebre.",
              "Tengo un resfriado y me duele la cabeza.",
              "No me siento bien, tengo tos y cansancio.",
            ],
          ],
          [
            "¿Ha tomado algún medicamento?",
            "Say what you took, or that you took nothing.",
            [
              "Sí, tomé un analgésico ayer.",
              "No, todavía no he tomado nada.",
              "Solo he bebido té caliente, sin medicamentos.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "spanish-b2-workplace",
        "Solving a problem at work",
        "Respond to a changed delivery date and prevent future issues.",
        "Work",
        11,
        [
          [
            "El cliente acaba de cambiar la fecha de entrega. ¿Qué propones?",
            "Suggest a concrete, professional response.",
            [
              "Lo primero sería hablar con el equipo y reajustar el calendario.",
              "Propongo informar al cliente de los plazos realistas y acordar una nueva fecha.",
              "Revisaría las prioridades y comunicaría el cambio a todos los implicados.",
            ],
          ],
          [
            "¿Cómo evitamos que vuelva a ocurrir?",
            "Suggest a process improvement.",
            [
              "Deberíamos confirmar cada hito por escrito y revisar los plazos cada semana.",
              "Un plan de contingencia y reuniones breves de seguimiento ayudarían.",
              "Es recomendable dejar margen en el calendario y documentar los acuerdos.",
            ],
          ],
        ],
      ],
      [
        "spanish-b2-opinion",
        "Discussing remote work",
        "Give a balanced opinion and recommend a company policy.",
        "Society",
        11,
        [
          [
            "¿Qué opina sobre el trabajo en remoto?",
            "Give an opinion with a reason.",
            [
              "En mi opinión, funciona bien si hay confianza y comunicación clara.",
              "Considero que un modelo híbrido ofrece lo mejor de ambos mundos.",
              "Tiene ventajas de flexibilidad, aunque puede debilitar el sentido de equipo.",
            ],
          ],
          [
            "¿Qué política recomendaría a una empresa?",
            "Propose a workable compromise.",
            [
              "Recomendaría reglas claras y flexibilidad según el tipo de tarea.",
              "Un mínimo de días en la oficina combinado con trabajo en casa me parece equilibrado.",
              "Lo más eficaz sería evaluar resultados en lugar de contar horas presenciales.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "spanish-c1-negotiation",
        "Negotiating a deadline",
        "Explain a delay to management and propose ways to restore trust.",
        "Work",
        13,
        [
          [
            "No podremos cumplir con el plazo acordado. ¿Cómo lo plantearía a la dirección?",
            "Give a transparent diagnosis and a revised plan.",
            [
              "Presentaría un diagnóstico honesto de los bloqueos y un cronograma revisado con hitos concretos.",
              "Expondría las causas, cuantificaría el impacto y propondría alternativas viables.",
              "Defendería una comunicación temprana acompañada de una propuesta de alcance ajustado.",
            ],
          ],
          [
            "¿Qué medidas restaurarían la confianza del cliente?",
            "Offer a concrete follow-up commitment.",
            [
              "Ofrecería entregas parciales y un informe semanal de avance verificable.",
              "Propongo designar un interlocutor único y establecer puntos de control periódicos.",
              "Un plan de mitigación con responsables y fechas claras demostraría compromiso.",
            ],
          ],
        ],
      ],
      [
        "spanish-c1-culture",
        "Debating a cultural trend",
        "Discuss decreasing long-form reading and how to encourage it.",
        "Culture",
        13,
        [
          [
            "Cada vez se leen menos textos largos. ¿Es un problema cultural?",
            "Give a nuanced position.",
            [
              "Es un cambio en los hábitos de atención más que una pérdida de capacidad intelectual.",
              "Sin duda debilita el debate matizado, aunque amplía el acceso a la información.",
              "Los formatos breves no sustituyen la reflexión que exige una lectura profunda.",
            ],
          ],
          [
            "¿Cómo fomentaríamos la lectura extensa?",
            "Suggest a thoughtful initiative.",
            [
              "Vinculando los libros a espacios de conversación y preguntas actuales.",
              "Creando clubes de lectura en bibliotecas y centros educativos con temas cercanos a los jóvenes.",
              "Reivindicando la lectura como placer compartido y no como obligación escolar.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "spanish-c2-policy",
        "Debating urban policy",
        "Weigh environmental goals against social and commercial impact.",
        "Society",
        15,
        [
          [
            "El ayuntamiento quiere cerrar el centro a todo el tráfico privado. Valore la medida.",
            "Take a nuanced stance and name a condition or trade-off.",
            [
              "Una restricción de este calado exige datos sólidos y una transición gradual para los residentes.",
              "Aplaudo el objetivo, pero sin una red de transporte público equiparada el coste social sería elevado.",
              "La medida solo será legítima si se acompaña de alternativas accesibles para quienes dependen del coche.",
            ],
          ],
          [
            "¿Cómo se conciliarían los intereses ambientales y comerciales?",
            "Propose a balanced, implementable compromise.",
            [
              "Mediante un sistema escalonado de accesos, excepciones justificadas y evaluación independiente.",
              "Con un diálogo temprano con comerciantes y vecinos, más incentivos al transporte sostenible.",
              "Estableciendo indicadores públicos de impacto y revisando la norma a los seis meses.",
            ],
          ],
        ],
      ],
      [
        "spanish-c2-ethics",
        "A formal panel discussion",
        "Argue about accountability and ethical limits of algorithmic decisions.",
        "Ethics",
        15,
        [
          [
            "¿Deben los sistemas algorítmicos participar en decisiones trascendentes?",
            "State a principled position with conditions.",
            [
              "Solo si son auditables, explicables y siempre sujetos a revisión humana.",
              "Delegar juicios sensibles sin una adjudicación clara de responsabilidad resulta inaceptable.",
              "La eficiencia no puede primar sobre el derecho de las personas a comprender y recurrir una decisión.",
            ],
          ],
          [
            "¿Dónde situaría el límite ético?",
            "Define a clear ethical boundary.",
            [
              "En el momento en que el afectado no pueda entender ni impugnar el resultado.",
              "En la protección de los colectivos vulnerables frente a sesgos sistemáticos.",
              "Allí donde la dignidad y la rendición de cuentas queden subordinadas a la automatización.",
            ],
          ],
        ],
      ],
    ],
  },
);
