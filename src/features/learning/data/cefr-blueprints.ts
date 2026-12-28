import type { CefrLevel } from "@/features/learning/types/course";

export type LessonBlueprint = [title: string, description: string, focus: string];

export interface UnitBlueprint {
  title: string;
  description: string;
  canDo: string;
  lessons: [LessonBlueprint, LessonBlueprint, LessonBlueprint, LessonBlueprint, LessonBlueprint];
}

export const cefrBlueprints: Record<CefrLevel, UnitBlueprint[]> = {
  A1: [
    {
      title: "First steps",
      description: "Greetings, introductions and basic expressions.",
      canDo: "Greet people, introduce yourself and exchange simple personal details.",
      lessons: [
        ["Hallo! Greetings and introductions", "Say hello, goodbye and introduce yourself.", "Formal and informal greetings"],
        ["Asking for names", "Ask someone's name and introduce yourself.", "Question forms with to be / equivalent"],
        ["The alphabet and spelling", "Recognise letters and spell simple words.", "Letter names and special characters"],
        ["Numbers from 0 to 20", "Count, give your age and recognize prices.", "Cardinal numbers"],
        ["First steps review", "Practice greetings, names, spelling and numbers.", "Review of A1 basics"],
      ],
    },
    {
      title: "About yourself",
      description: "Talk about your identity, nationality and languages.",
      canDo: "Describe where you are from, your nationality and the languages you speak.",
      lessons: [
        ["Introducing yourself", "Use simple sentences to describe yourself.", "Subject pronouns and to be"],
        ["Countries and nationalities", "Talk about where you come from.", "Origin and nationality words"],
        ["Languages you speak", "Say which languages you speak and understand.", "Speak / understand with language names"],
        ["Personal pronouns", "Use I, you, he, she, it, we and they.", "Personal pronoun forms"],
        ["About yourself review", "Put your personal details into practice.", "Review of personal information"],
      ],
    },
    {
      title: "Everyday life",
      description: "Talk about your routine, family and daily activities.",
      canDo: "Describe your family, the time and simple daily routines.",
      lessons: [
        ["Family and friends", "Learn vocabulary for people close to you.", "Possessive forms for family"],
        ["Days and time", "Talk about weekdays and simple times.", "Days of the week and telling the time"],
        ["Daily routines", "Describe what you do every day.", "Present tense of common verbs"],
        ["Common verbs", "Discover important everyday verbs.", "High-frequency verbs in context"],
        ["Everyday life review", "Review vocabulary and sentence structures.", "Review of everyday expressions"],
      ],
    },
    {
      title: "Around town",
      description: "Navigate places, shops and simple interactions.",
      canDo: "Ask for directions, order food and handle simple shopping situations.",
      lessons: [
        ["Places in town", "Learn the names of common places.", "There is / there are and locations"],
        ["Asking for directions", "Ask where something is and understand simple answers.", "Where questions and prepositions"],
        ["Food and drinks", "Learn essential food and drink vocabulary.", "Ordering and quantities"],
        ["At a café", "Order something using simple phrases.", "Polite requests"],
        ["A1 first conversations", "Bring your first conversations together.", "A1 integrated review"],
      ],
    },
  ],
  A2: [
    {
      title: "Daily routines & habits",
      description: "Describe your day, habits and how often things happen.",
      canDo: "Describe routines, frequencies and times in simple connected sentences.",
      lessons: [
        ["A typical day", "Talk through your morning, afternoon and evening.", "Present tense with time expressions"],
        ["How often?", "Say how frequently you do things.", "Adverbs and expressions of frequency"],
        ["Time, days and dates", "Arrange a time and talk about dates.", "Clock times, days and months"],
        ["Habits and preferences", "Compare what you like and usually do.", "Like / prefer + infinitive or noun"],
        ["Routines review", "Describe your routine with accurate frequency and time.", "A2 routines review"],
      ],
    },
    {
      title: "Travel & getting around",
      description: "Buy tickets, find your way and check in.",
      canDo: "Handle transport, directions and hotel check-in independently.",
      lessons: [
        ["Transport options", "Name forms of transport and compare them.", "By / on / with transport prepositions"],
        ["Buying tickets", "Ask for a ticket, price and departure time.", "Numbers, prices and polite requests"],
        ["Directions and landmarks", "Understand and give simple directions.", "Imperatives and location phrases"],
        ["At the hotel", "Check in, ask about the room and facilities.", "There is / there are with hotel nouns"],
        ["Travel review", "Plan a trip and ask practical questions.", "A2 travel review"],
      ],
    },
    {
      title: "Shopping & food",
      description: "Choose clothes, order meals and describe quantities.",
      canDo: "Shop for clothes and food, ask sizes and order a full meal.",
      lessons: [
        ["Clothes and sizes", "Ask for another size or colour.", "Demonstratives and adjectives"],
        ["At the restaurant", "Order a starter, main course and drink.", "Polite conditional requests"],
        ["Prices and quantities", "Ask how much and how many.", "Countable and uncountable quantities"],
        ["Simple recipes", "Describe ingredients and steps.", "Sequence words and imperatives"],
        ["Shopping review", "Complete a shopping and dining exchange.", "A2 shopping review"],
      ],
    },
    {
      title: "Past events & future plans",
      description: "Talk about what happened and what you plan to do.",
      canDo: "Describe recent past events and simple future arrangements.",
      lessons: [
        ["Talking about yesterday", "Describe what you did yesterday.", "Past tense / perfect of common verbs"],
        ["Weekend stories", "Tell someone about a short trip or outing.", "Past time expressions"],
        ["The weather", "Describe the weather and decide what to wear.", "Weather expressions"],
        ["Making plans", "Arrange to meet someone.", "Going to / present future arrangements"],
        ["Past & plans review", "Tell a short story and arrange what comes next.", "A2 integrated review"],
      ],
    },
  ],
  B1: [
    {
      title: "Experiences & stories",
      description: " talk about journeys, memories and personal history.",
      canDo: "Narrate experiences and describe events with a clear sequence.",
      lessons: [
        ["Have you ever...?", "Ask and answer about life experiences.", "Present perfect vs simple past"],
        ["A journey to remember", "Recount a trip with details and reactions.", "Sequencing and past tenses"],
        ["Describing a place", "Give a vivid description of a city or landscape.", "Adjectives and prepositions of place"],
        ["Life milestones", "Talk about school, work and important moments.", "Time clauses with when / after"],
        ["Experiences review", "Tell a coherent story about an experience.", "B1 narrative review"],
      ],
    },
    {
      title: "Opinions & reasons",
      description: "Express views, compare options and justify a choice.",
      canDo: "Give opinions, agree or disagree politely and support a point.",
      lessons: [
        ["In my opinion", "Introduce an opinion and give a reason.", "Opinion phrases with because / since"],
        ["Agree or disagree", "Respond to someone's view respectfully.", "So do I / neither do I / I see your point"],
        ["Comparing choices", "Weigh two options and explain a preference.", "Comparatives, as...as, rather than"],
        ["Although and however", "Connect contrasting ideas smoothly.", "Concessive clauses and connectors"],
        ["Opinions review", "Debate a familiar topic with reasons.", "B1 argument review"],
      ],
    },
    {
      title: "Work & studies",
      description: "Discuss jobs, skills, applications and goals.",
      canDo: "Describe work experience, apply for a position and discuss plans.",
      lessons: [
        ["Jobs and responsibilities", "Describe what a role involves.", "Present simple for duties"],
        ["Applying for a position", "Talk about experience and motivation.", "Application vocabulary and formal register"],
        ["Skills and strengths", "Describe abilities with concrete examples.", "Can / be good at / managed to"],
        ["Future goals", "Discuss study and career ambitions.", "Will, going to and future time clauses"],
        ["Work review", "Take part in a short job-interview exchange.", "B1 workplace review"],
      ],
    },
    {
      title: "Everyday communication",
      description: "Invite, advise, leave messages and talk about health.",
      canDo: "Manage phone calls, invitations, advice and appointments.",
      lessons: [
        ["Invitations", "Invite someone and accept or decline politely.", "Would you like to... / I'd love to"],
        ["Leaving a message", "Pass on information and arrange a callback.", "Reported requests and message phrases"],
        ["Giving advice", "Suggest what someone should do.", "Should / ought to / if I were you"],
        ["Health and appointments", "Describe symptoms and book a visit.", "Have + noun and appointment phrases"],
        ["Communication review", "Handle a practical phone or appointment dialogue.", "B1 integrated review"],
      ],
    },
  ],
  B2: [
    {
      title: "Complex ideas",
      description: "Link arguments, express cause and summarise clearly.",
      canDo: "Follow and produce structured argument on familiar and abstract topics.",
      lessons: [
        ["Cause and consequence", "Explain why something happened and what followed.", "Because of / therefore / as a result"],
        ["Contrast and concession", "Acknowledge a point before making yours.", "Nevertheless / whereas / despite"],
        ["Abstract vocabulary", "Use precise nouns for trends and concepts.", "Nominalisation and collocations"],
        ["Summarising a text", "Report the main points of an article briefly.", "Reporting verbs and paraphrase"],
        ["Complex ideas review", "Build a tightly reasoned short argument.", "B2 reasoning review"],
      ],
    },
    {
      title: "Society & environment",
      description: "Discuss public issues, sustainability and media.",
      canDo: "Explain consequences of policies and discuss solutions.",
      lessons: [
        ["Sustainability", "Discuss energy, waste and responsible choices.", "Environmental collocations"],
        ["Cities and transport", "Evaluate urban planning and mobility.", "Problem-solution language"],
        ["Media and information", "Talk about news, sources and reliability.", "Reporting and evaluating sources"],
        ["Community and policy", "Discuss rules and their impact on people.", "Passive structures in formal contexts"],
        ["Society review", "Present a balanced view on a public issue.", "B2 society review"],
      ],
    },
    {
      title: "Professional communication",
      description: "Present, negotiate and write with clarity.",
      canDo: "Give a short presentation, contribute to negotiations and write formal messages.",
      lessons: [
        ["Presenting an idea", "Structure a short update for colleagues.", "Signposting and topic sentences"],
        ["Meetings and negotiation", "Propose, clarify and respond to counter-offers.", "Conditional and hedging language"],
        ["Formal emails", "Write a clear, polite request or complaint.", "Register, openings and closings"],
        ["Project updates", "Report progress, risks and next steps.", "Passive voice and status verbs"],
        ["Professional review", "Run a meeting and follow up in writing.", "B2 professional review"],
      ],
    },
    {
      title: "Nuance & argument",
      description: "Qualify claims, weigh evidence and respond to criticism.",
      canDo: "Defend a position while acknowledging complexity.",
      lessons: [
        ["Hedging claims", "Avoid overstating an argument.", "May / tend to / to some extent"],
        ["Pros and cons", "Weigh benefits against drawbacks.", "Balancing connectors"],
        ["Responding to criticism", "Address an objection constructively.", "So far as / provided that / while"],
        ["Hypotheticals", "Discuss unreal situations and their outcomes.", "Second and third conditionals"],
        ["Nuance review", "Deliver a balanced, persuasive argument.", "B2 integrated review"],
      ],
    },
  ],
  C1: [
    {
      title: "Precision & register",
      description: "Choose wording that fits context and audience.",
      canDo: "Adapt tone and vocabulary across formal, neutral and informal settings.",
      lessons: [
        ["Register shifting", "Rewrite a message for a formal audience.", "Formal vs informal lexical choice"],
        ["Collocation and nuance", "Distinguish near-synonyms in context.", "Precision and idiomatic combinations"],
        ["Academic phrasing", "Frame a claim with appropriate caution.", "Hedging and evidential verbs"],
        ["Concise expression", "Condense a long passage without losing meaning.", "Nominalisation and subordination"],
        ["Precision review", "Edit a text for register and precision.", "C1 style review"],
      ],
    },
    {
      title: "Critical reading",
      description: "Infer stance, tone and implied meaning.",
      canDo: "Analyse an author's position and synthesise complex texts.",
      lessons: [
        ["Reading between the lines", "Identify implied meaning and attitude.", "Inference and modality"],
        ["Stance and tone", "Recognise irony, scepticism and emphasis.", "Evaluative language"],
        ["Synthesising sources", "Combine two viewpoints into one account.", "Contrastive reporting structures"],
        ["Counterarguments", "Anticipate and rebut an objection.", "Concessive and rebuttal phrasing"],
        ["Critical reading review", "Write a concise critical response to a text.", "C1 analysis review"],
      ],
    },
    {
      title: "Institutional contexts",
      description: "Engage with law, research and administration.",
      canDo: "Understand and discuss specialised institutional discourse.",
      lessons: [
        ["Rules and regulations", "Interpret formal provisions and obligations.", "Modal verbs of obligation in legal style"],
        ["Research and data", "Describe methodology, findings and limits.", "Academic reporting and cautions"],
        ["Official correspondence", "Draft a formal objection or appeal.", "Formal register and fixed phrases"],
        ["Public debate", "Represent competing institutional interests.", "Diplomatic and measured phrasing"],
        ["Institutional review", "Summarise a formal document for a stakeholder.", "C1 institutional review"],
      ],
    },
    {
      title: "Spontaneous fluency",
      description: "Speak at length, clarify subtleties and react naturally.",
      canDo: "Participate fluently in extended discussion on complex topics.",
      lessons: [
        ["Extended narration", "Tell a detailed story with pacing and reflection.", "Discourse markers and tense control"],
        ["Clarifying subtleties", "Rephrase a delicate point accurately.", "Reformulation and qualification"],
        ["Debating", "Challenge a premise without alienating others.", "Diplomatic disagreement"],
        ["Register in conversation", "Shift tone naturally between speakers.", "Pragmatic appropriacy"],
        ["Fluency review", "Lead an extended discussion on a complex issue.", "C1 integrated review"],
      ],
    },
  ],
  C2: [
    {
      title: "Near-native expression",
      description: "Command idioms, style and cultural resonance.",
      canDo: "Express nuanced ideas with idiomatic and stylistic precision.",
      lessons: [
        ["Idioms and proverbs", "Use fixed expressions naturally and appropriately.", "Idiomatic meaning and register"],
        ["Stylistic variation", "Choose between plain, elevated and literary phrasing.", "Lexical and syntactic style"],
        ["Irony and humour", "Interpret and produce subtle humour.", "Pragmatics and understatement"],
        ["Collocation mastery", "Combine words with effortless naturalness.", "Advanced collocations"],
        ["Expression review", "Rewrite a passage in three distinct registers.", "C2 style review"],
      ],
    },
    {
      title: "Academic & literary depth",
      description: "Engage with theory, analysis and dense exposition.",
      canDo: "Synthesise abstract, technically dense material with precision.",
      lessons: [
        ["Theoretical frames", "Explain a conceptual model and its assumptions.", "Abstract nominalisation"],
        ["Literary analysis", "Discuss tone, symbolism and narrative voice.", "Analytical vocabulary"],
        ["Dense expository prose", "Unpack long, subordinate sentences.", "Complex subordination"],
        ["Critical synthesis", "Integrate multiple sources into an original position.", "Synthesis and attribution"],
        ["Academic review", "Produce a rigorous analytical paragraph.", "C2 academic review"],
      ],
    },
    {
      title: "High-stakes discourse",
      description: "Persuade, critique and negotiate at an advanced level.",
      canDo: "Handle delicate, high-stakes communication with rhetorical control.",
      lessons: [
        ["Policy critique", "Evaluate a proposal with evidence and nuance.", "Rhetorical framing"],
        ["Executive negotiation", "Find common ground while protecting interests.", "Strategic hedging and leverage"],
        ["Persuasion and rhetoric", "Structure a compelling, credible case.", "Appeal, concession and emphasis"],
        ["Formal adjudication", "Weigh competing claims and justify a ruling.", "Precision and impartiality"],
        ["High-stakes review", "Deliver a reasoned critique and counter-proposal.", "C2 negotiation review"],
      ],
    },
    {
      title: "Absolute command",
      description: "Navigate ambiguity, allusion and register with ease.",
      canDo: "Handle virtually any spoken or written situation with precision.",
      lessons: [
        ["Ambiguity and precision", "Disentangle an intentionally vague statement.", "Semantic precision"],
        ["Cross-register adaptation", "Translate a message across widely different contexts.", "Register and audience"],
        ["Cultural allusion", "Interpret references and explain them clearly.", "Cultural literacy and glossing"],
        ["Editing for elegance", "Refine a text for rhythm, clarity and force.", "Stylistic revision"],
        ["C2 mastery review", "Bring every register and skill together.", "C2 capstone review"],
      ],
    },
  ],
};
