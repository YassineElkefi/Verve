import { buildConversationScenarios } from "./types.ts";

export const englishConversationSeeds = buildConversationScenarios(
  "English",
  "en-GB",
  "🇬🇧",
  {
    A1: [
      [
        "english-a1-market",
        "At the market",
        "Buy fruit and ask about the price.",
        "Everyday",
        5,
        [
          [
            "Good morning! What can I get for you?",
            "Greet the seller and ask for a kilo of apples.",
            [
              "Good morning, I'd like a kilo of apples, please.",
              "A kilo of apples, please.",
              "Can I have a kilo of apples, please?",
            ],
          ],
          [
            "Anything else?",
            "Finish politely or add one more item.",
            [
              "No, thank you. How much is it?",
              "Yes, a loaf of bread, please.",
              "That's all, thank you.",
            ],
          ],
        ],
      ],
      [
        "english-a1-family",
        "Talking about family",
        "Say how you are and whether you have siblings.",
        "Introductions",
        5,
        [
          [
            "Hi, how are you?",
            "Say you are fine and return the question.",
            [
              "Hi, I'm fine, thank you. And you?",
              "I'm very well, thanks.",
              "Good, thanks.",
            ],
          ],
          [
            "Do you have any brothers or sisters?",
            "Say whether you have brothers or sisters.",
            [
              "Yes, I have one sister.",
              "No, I'm an only child.",
              "Yes, I have two brothers.",
            ],
          ],
        ],
      ],
    ],
    A2: [
      [
        "english-a2-weekend",
        "Weekend plans",
        "Describe your plans and respond to an invitation.",
        "Everyday",
        6,
        [
          [
            "What are you doing this weekend?",
            "Describe one plan using going to or the present continuous.",
            [
              "On Saturday I'm going to the cinema with friends.",
              "I'm visiting my grandparents.",
              "I'm going to stay at home and relax.",
            ],
          ],
          [
            "Would you like to come with us?",
            "Accept with a logistics question or decline politely.",
            [
              "Yes, I'd love to! What time shall we meet?",
              "Yes, sounds good! Where shall we meet?",
              "Thanks, but I can't. I've already got plans.",
            ],
          ],
        ],
      ],
      [
        "english-a2-ticket",
        "Buying a train ticket",
        "Ask for a ticket to Manchester and choose the journey type.",
        "Travel",
        6,
        [
          [
            "Hello, where would you like to go?",
            "Ask for a ticket to Manchester.",
            [
              "I'd like a ticket to Manchester, please.",
              "A ticket to Manchester, please.",
              "I'm travelling to Manchester.",
            ],
          ],
          [
            "Would you like a single or a return?",
            "Choose a single or return ticket.",
            [
              "A return, please.",
              "A single, please.",
              "A return for Sunday, please.",
            ],
          ],
        ],
      ],
    ],
    B1: [
      [
        "english-b1-trip",
        "Talking about a trip",
        "Recount a visit to Edinburgh and highlight your favourite part.",
        "Travel",
        8,
        [
          [
            "Tell me about your trip to Edinburgh!",
            "Summarise what you did in the past tense.",
            [
              "I spent three days in Edinburgh and visited the castle.",
              "I went to Edinburgh with some friends and walked around the Old Town.",
              "I explored the museums and tried some Scottish food.",
            ],
          ],
          [
            "What did you enjoy most?",
            "Name one highlight and give a reason.",
            [
              "I enjoyed walking along the Royal Mile the most.",
              "The view from Arthur's Seat was the highlight for me.",
              "I loved the atmosphere in the little pubs and streets.",
            ],
          ],
        ],
      ],
      [
        "english-b1-doctor",
        "At the doctor's",
        "Describe symptoms and answer a question about medication.",
        "Health",
        8,
        [
          [
            "Hello, what seems to be the problem?",
            "Explain what hurts and since when.",
            [
              "I've had a sore throat for two days and a slight fever.",
              "I don't feel well and I've got a headache.",
              "I've caught a cold and I can't stop coughing.",
            ],
          ],
          [
            "Have you taken any medicine yet?",
            "Say what you took, or that you took nothing.",
            [
              "Yes, I took a painkiller yesterday.",
              "No, not yet.",
              "I've only had hot tea, no medicine.",
            ],
          ],
        ],
      ],
    ],
    B2: [
      [
        "english-b2-workplace",
        "Solving a problem at work",
        "Respond to a changed delivery date and prevent future issues.",
        "Work",
        11,
        [
          [
            "The client has just moved the delivery date. What do you suggest?",
            "Suggest a concrete, professional response.",
            [
              "I'd suggest letting the team know straight away and reshuffling the schedule.",
              "It would be best to call the client and agree on a realistic new date.",
              "I'd review our priorities and update everyone involved.",
            ],
          ],
          [
            "How can we stop this from happening again?",
            "Suggest a process improvement.",
            [
              "We could confirm every milestone in writing and hold a short weekly check-in.",
              "Building a buffer into the timeline and assigning a clear owner would help.",
              "I'd recommend a shared calendar and a checklist before each handover.",
            ],
          ],
        ],
      ],
      [
        "english-b2-opinion",
        "Discussing remote work",
        "Give a balanced opinion and recommend a company policy.",
        "Society",
        11,
        [
          [
            "What's your view on working from home?",
            "Give an opinion with a reason.",
            [
              "In my view, it works well as long as communication stays clear.",
              "I think a hybrid approach balances flexibility with team spirit.",
              "It's great for work-life balance, though it can make informal collaboration harder.",
            ],
          ],
          [
            "What policy would you recommend to a company?",
            "Propose a workable compromise.",
            [
              "Clear guidelines with flexibility depending on the role seem the best compromise.",
              "A minimum number of office days combined with home working feels balanced.",
              "Measuring outcomes rather than hours in the office would be most effective.",
            ],
          ],
        ],
      ],
    ],
    C1: [
      [
        "english-c1-negotiation",
        "Negotiating a deadline",
        "Explain a delay to management and propose ways to restore trust.",
        "Work",
        13,
        [
          [
            "We won't be able to meet the agreed deadline. How would you present this to senior management?",
            "Give a transparent account and a revised plan.",
            [
              "I'd give a transparent account of the bottlenecks alongside a revised, realistic timetable.",
              "I'd set out the causes, quantify the impact and put forward viable alternatives.",
              "Early communication backed by a concrete scope adjustment would be the most credible approach.",
            ],
          ],
          [
            "What measures would rebuild the client's confidence?",
            "Offer a concrete follow-up commitment.",
            [
              "I'd offer staged deliveries and a verifiable weekly progress report.",
              "Appointing a single point of contact with regular review points would help.",
              "A recovery plan with named owners and clear dates would demonstrate commitment.",
            ],
          ],
        ],
      ],
      [
        "english-c1-culture",
        "Debating a cultural trend",
        "Discuss decreasing long-form reading and how to encourage it.",
        "Culture",
        13,
        [
          [
            "Fewer people are reading long texts these days. Is that a cultural problem?",
            "Give a nuanced position.",
            [
              "It's more a shift in attention habits than an intellectual decline.",
              "It undoubtedly weakens nuanced debate, while widening access to information.",
              "Short formats make topics accessible, but they cannot replace sustained reflection.",
            ],
          ],
          [
            "How could we encourage long-form reading again?",
            "Suggest a thoughtful initiative.",
            [
              "By linking books to discussions about current questions and ideas.",
              "By creating reading circles in libraries and schools with themes that appeal to young people.",
              "By framing reading as a shared pleasure rather than a school obligation.",
            ],
          ],
        ],
      ],
    ],
    C2: [
      [
        "english-c2-policy",
        "Debating urban policy",
        "Weigh environmental goals against social and commercial impact.",
        "Society",
        15,
        [
          [
            "The council is considering closing the town centre to all private cars. How do you assess the proposal?",
            "Take a nuanced stance and name a condition or trade-off.",
            [
              "A measure of this magnitude requires robust evidence and a phased transition for residents.",
              "I support the aim, but without an equivalent public transport network the social cost would be steep.",
              "The closure is only defensible if accessible alternatives are provided for people who rely on driving.",
            ],
          ],
          [
            "How would you balance environmental and commercial interests?",
            "Propose a balanced, implementable compromise.",
            [
              "Through a phased scheme, justified exemptions and an independent evaluation of the effects.",
              "By involving traders and residents early and investing in sustainable transport options.",
              "By publishing clear impact indicators and reviewing the policy after a trial period.",
            ],
          ],
        ],
      ],
      [
        "english-c2-ethics",
        "A formal panel discussion",
        "Argue about accountability and ethical limits of algorithmic decisions.",
        "Ethics",
        15,
        [
          [
            "Should algorithmic systems help make decisions that shape people's lives?",
            "State a principled position with conditions.",
            [
              "Only if they are auditable, explainable and subject to meaningful human oversight.",
              "Delegating consequential judgements without clear accountability is unacceptable.",
              "Efficiency must never outweigh a person's right to understand and challenge a decision.",
            ],
          ],
          [
            "Where would you draw the ethical line?",
            "Define a clear ethical boundary.",
            [
              "At the point where those affected can no longer understand or contest the outcome.",
              "At the protection of vulnerable groups against documented systemic bias.",
              "Wherever dignity and accountability are subordinated to automation.",
            ],
          ],
        ],
      ],
    ],
  },
);
