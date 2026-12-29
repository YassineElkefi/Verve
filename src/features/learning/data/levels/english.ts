import type { CefrLevel } from "@/features/learning/types/course";
import type { LevelContentSeed } from "./level-course-builder.ts";

export const englishLevelContent: Record<Exclude<CefrLevel, "A1">, LevelContentSeed> = {
  A2: [
    {
      phrases: [
        ["get up", "to get up", "daily-life"],
        ["have breakfast", "to have breakfast", "food"],
        ["go to work", "to go to work", "work"],
        ["always", "always", "daily-life"],
        ["sometimes", "sometimes", "daily-life"],
        ["never", "never", "daily-life"],
        ["at seven o'clock", "at seven o'clock", "daily-life"],
        ["a routine", "a routine", "daily-life"],
      ],
      examples: [
        ["I get up at seven o'clock in the morning.", "I leave bed at 7 a.m."],
        ["Sometimes I have breakfast at the café.", "Now and then I eat my first meal out."],
        ["I never work on Sundays.", "I do not work at all on Sundays."],
      ],
      grammarChecks: [
        ["Which sentence uses the frequency adverb correctly?", ["Always I get up at seven.", "I always get up at seven.", "I get always up at seven.", "I get up always at seven."], 1, "Frequency adverbs normally go before the main verb: I always get up."],
        ["Choose the correct time preposition: “I get up ___ seven.”", ["on", "in", "at", "for"], 2, "Use “at” with clock times: at seven."],
      ],
    },
    {
      phrases: [
        ["the station", "the station", "travel"],
        ["a ticket", "a ticket", "travel"],
        ["the train", "the train", "travel"],
        ["to depart", "to depart / leave", "travel"],
        ["to arrive", "to arrive", "travel"],
        ["the platform", "the platform", "travel"],
        ["the hotel", "the hotel", "travel"],
        ["a reservation", "a reservation", "travel"],
      ],
      examples: [
        ["The train to Manchester departs at half past two.", "The Manchester train leaves at 2:30."],
        ["I have a reservation for two nights.", "A room is booked for me for two nights."],
        ["Which platform does the train leave from?", "Where does the train depart from?"],
      ],
      grammarChecks: [
        ["Complete: “The train ___ at eight o'clock.”", ["depart", "departs", "departing", "departed"], 1, "Third-person singular present: departs."],
        ["How do you ask for a ticket politely?", ["Give me a ticket to York.", "A ticket to York, please.", "Where ticket York?", "I want ticket York."], 1, "“A ticket to ..., please” is polite and standard."],
      ],
    },
    {
      phrases: [
        ["the size", "the size", "food"],
        ["to try on", "to try on", "food"],
        ["too expensive", "too expensive", "food"],
        ["the bill", "the bill", "food"],
        ["to order", "to order", "food"],
        ["the dish", "the dish", "food"],
        ["the price", "the price", "food"],
        ["a little", "a little / some", "food"],
      ],
      examples: [
        ["Do you have this shirt in a larger size?", "Is there a bigger version of this shirt?"],
        ["I'd like to order the soup and a little bread.", "Please bring me soup and some bread."],
        ["The bill, please.", "Could I have the cheque now?"],
      ],
      grammarChecks: [
        ["Polite order: “___ a coffee, please.”", ["I'd like", "I want to be", "I am wanting", "Give"], 0, "“I'd like ...” is the standard polite order."],
        ["Which question asks about size?", ["How much is this?", "Do you have this in a bigger size?", "What time is it?", "Where is the station?"], 1, "“in a bigger size” asks for another size."],
        ["Choose the right quantifiers: “How ___ bread and how ___ apples do we need?”", ["many / much", "much / many", "few / little", "any / much"], 1, "Use “much” with uncountable nouns (bread) and “many” with countable plurals (apples)."],
      ],
    },
    {
      phrases: [
        ["yesterday", "yesterday", "daily-life"],
        ["the weekend", "the weekend", "daily-life"],
        ["to visit", "to visit", "daily-life"],
        ["went", "went (past of go)", "travel"],
        ["did", "did (past of do)", "daily-life"],
        ["the weather", "the weather", "daily-life"],
        ["tomorrow", "tomorrow", "daily-life"],
        ["to meet up", "to meet up", "daily-life"],
      ],
      examples: [
        ["Yesterday I visited my friend in the city centre.", "I went to see a friend downtown the day before."],
        ["Tomorrow the weather will be sunny.", "It is forecast to be bright and clear next day."],
        ["Shall we meet on Saturday at five?", "Would 5 p.m. on Saturday suit you?"],
      ],
      grammarChecks: [
        ["Choose the correct past simple.", ["Yesterday I visit my friend.", "Yesterday I visited my friend.", "Yesterday I visiting my friend.", "Yesterday I have visit my friend."], 1, "“yesterday” signals a finished action: visited."],
        ["Which sentence arranges a future meeting?", ["Shall we meet on Saturday?", "We met on Saturday.", "Meeting on Saturday yesterday.", "We have met on Saturday."], 0, "“Shall we ...?” makes a suggestion about the future."],
      ],
    },
  ],
  B1: [
    {
      phrases: [
        ["ever", "ever", "travel"],
        ["never been", "never been", "travel"],
        ["a journey", "a journey", "travel"],
        ["to recount", "to tell / recount", "culture"],
        ["a memory", "a memory", "culture"],
        ["on the way", "on the way", "travel"],
        ["accommodation", "accommodation", "travel"],
        ["impressive", "impressive", "culture"],
      ],
      examples: [
        ["I have already been to Edinburgh once.", "I visited Edinburgh at some earlier point."],
        ["She told me stories about her journey through the Highlands.", "She recounted her trip in the northern mountains."],
        ["The city was more impressive than I had expected.", "It struck me more strongly than I thought it would."],
      ],
      grammarChecks: [
        ["Choose the correct present perfect.", ["I have already been to London once.", "I have already go to London once.", "I already went to London once yesterday.", "I am already been to London once."], 0, "Present perfect of be: have been."],
        ["Complete: “It was ___ than I expected.”", ["interesting", "more interesting", "most interesting", "very interesting"], 1, "Comparative with “than”: more interesting."],
        ["Complete with for or since: “I've lived in Bristol ___ 2021, ___ five years.”", ["for / since", "since / for", "from / during", "since / since"], 1, "Use “since” with a starting point (2021) and “for” with a duration (five years)."],
      ],
    },
    {
      phrases: [
        ["in my opinion", "in my opinion", "opinions"],
        ["to believe", "to think / believe", "opinions"],
        ["to agree", "to agree", "opinions"],
        ["to disagree", "to disagree", "opinions"],
        ["therefore", "therefore", "opinions"],
        ["although", "although", "grammar"],
        ["a reason", "a reason", "opinions"],
        ["worthwhile", "worthwhile", "opinions"],
      ],
      examples: [
        ["I think it matters because it improves safety.", "It seems important to me since it makes people safer."],
        ["Although it was raining, the concert took place outdoors.", "Despite the rain, the open-air performance went ahead."],
        ["In my opinion, the effort is worthwhile.", "To my mind, the work repays the trouble."],
      ],
      grammarChecks: [
        ["Complete: “This is the colleague ___ explained the project to me.”", ["who", "which", "whose", "where"], 0, "“who” refers to a person as the subject."],
        ["Which connector introduces a contrast?", ["therefore", "although", "furthermore", "so"], 1, "“although” introduces a contrasting idea."],
        ["Complete: “___ the heavy rain, the match went ahead.”", ["Although", "Despite", "However", "Whereas"], 1, "“Despite” is followed by a noun phrase (“the heavy rain”), whereas “although” takes a full clause."],
      ],
    },
    {
      phrases: [
        ["to apply for", "to apply for", "work"],
        ["a position", "a position", "work"],
        ["a CV", "a CV", "work"],
        ["experience", "experience", "work"],
        ["a job interview", "a job interview", "work"],
        ["a skill", "a skill", "work"],
        ["a salary", "a salary", "work"],
        ["training", "training / education", "work"],
      ],
      examples: [
        ["I have applied for a position as a translator.", "I sent in my candidacy for a translator role."],
        ["My CV lists my previous experience.", "The document summarises the roles I held before."],
        ["The job interview is on Thursday.", "The selection meeting takes place on the fourth weekday."],
      ],
      grammarChecks: [
        ["What does “apply for a position” mean?", ["To resign", "To ask to be hired for a role", "To change departments", "To found a company"], 1, "“apply for” means to request a job or place."],
        ["Complete: “I ___ for the position last week.”", ["applied", "apply", "am applying", "have apply"], 0, "“last week” requires past simple: applied."],
      ],
    },
    {
      phrases: [
        ["to invite", "to invite", "greetings"],
        ["to cancel", "to cancel", "greetings"],
        ["to leave a message", "to leave a message", "daily-life"],
        ["to enquire", "to enquire", "daily-life"],
        ["advice", "advice", "opinions"],
        ["a doctor's appointment", "a doctor's appointment", "daily-life"],
        ["to feel", "to feel", "daily-life"],
        ["to pass on", "to pass on", "daily-life"],
      ],
      examples: [
        ["I'd love to invite you to dinner.", "Would you like to join me for the evening meal?"],
        ["If I were you, I would see a doctor.", "My advice would be to make a medical appointment."],
        ["Could you please pass on the message?", "Would you mind relaying what I said?"],
      ],
      grammarChecks: [
        ["Which sentence gives polite advice?", ["You must go to the doctor now.", "If I were you, I'd see a doctor.", "Go to the doctor!", "To the doctor you should go."], 1, "“If I were you, I'd ...” is a polite way to advise."],
        ["Complete: “I'd like to invite you ___ dinner.”", ["for", "to", "with", "at"], 1, "“invite someone to” an event: invite you to dinner."],
      ],
    },
  ],
  B2: [
    {
      phrases: [
        ["the cause", "the cause", "academic"],
        ["the consequence", "the consequence", "academic"],
        ["nevertheless", "nevertheless", "grammar"],
        ["whereas", "whereas", "grammar"],
        ["in view of", "in view of", "academic"],
        ["the impact", "the impact", "academic"],
        ["consequently", "consequently", "grammar"],
        ["the assumption", "the assumption", "academic"],
      ],
      examples: [
        ["The deadline was tight; nevertheless, we submitted everything on time.", "Despite the short schedule, all work arrived punctually."],
        ["The measure was revised in view of the criticism.", "The policy was changed because of the objections raised."],
        ["Whereas some agreed, others raised concerns.", "While a few gave support, the rest voiced worries."],
      ],
      grammarChecks: [
        ["Which connector means “nevertheless”?", ["therefore", "nevertheless", "as soon as", "whereas"], 1, "“nevertheless” signals a contrast with what came before."],
        ["What happened? “The measure was not abolished, but revised.”", ["It was abolished.", "It was revised.", "It was ignored.", "It was left unchanged."], 1, "“not ... but ...” contrasts abolished with revised."],
      ],
    },
    {
      phrases: [
        ["sustainability", "sustainability", "society"],
        ["environmental protection", "environmental protection", "society"],
        ["emissions", "emissions", "society"],
        ["renewable", "renewable", "society"],
        ["a measure", "a measure", "society"],
        ["the population", "the population", "society"],
        ["infrastructure", "infrastructure", "society"],
        ["to affect", "to affect", "society"],
      ],
      examples: [
        ["Renewable energy affects emissions over the long term.", "Clean power shapes pollution levels in the years ahead."],
        ["The city is investing in public infrastructure.", "Municipal funds are going towards shared facilities."],
        ["The new measures were scrutinised by the public.", "Citizens examined the changes carefully."],
      ],
      grammarChecks: [
        ["Complete: “The decision ___ by the committee.”", ["was made", "made", "has make", "is make"], 0, "Past simple passive: was made."],
        ["Which phrase means “to have an effect on”?", ["apply for", "have an effect on", "look forward to", "give up"], 1, "“have an effect on” means to affect."],
      ],
    },
    {
      phrases: [
        ["a proposal", "a proposal", "work"],
        ["a meeting", "a meeting", "work"],
        ["a contract", "a contract", "work"],
        ["responsibility", "responsibility", "work"],
        ["a deadline", "a deadline", "work"],
        ["to clarify", "to clarify", "work"],
        ["progress", "progress", "work"],
        ["an agreement", "an agreement", "work"],
      ],
      examples: [
        ["I'd like to briefly outline the proposal.", "Let me summarise the plan in a few words."],
        ["The deadline for the report is next Friday.", "The written account is due on the eighth weekday."],
        ["We reached an agreement on responsibilities.", "We settled who is accountable for each task."],
      ],
      grammarChecks: [
        ["Which response supports a proposal while acknowledging a concern?", ["I don't care.", "The proposal is sensible provided the costs stay transparent.", "I have no time.", "Maybe tomorrow."], 1, "“provided” introduces a constructive condition."],
        ["Complete: “The report ___ be submitted by Friday.”", ["must", "has", "is", "will have"], 0, "“must be submitted” expresses obligation in the passive."],
      ],
    },
    {
      phrases: [
        ["concerns", "concerns / doubts", "opinions"],
        ["presumably", "presumably", "opinions"],
        ["if in doubt", "if in doubt", "opinions"],
        ["the opposing view", "the opposing view", "opinions"],
        ["as far as", "as far as", "grammar"],
        ["to presuppose", "to presuppose", "academic"],
        ["a limitation", "a limitation", "academic"],
        ["to outweigh", "to outweigh", "opinions"],
      ],
      examples: [
        ["The benefits outweigh the concerns provided the risks remain limited.", "The advantages are greater than the worries as long as danger stays contained."],
        ["As far as we know, there was no delay.", "According to available information, everything ran on schedule."],
        ["If we had more time, we could examine both options.", "With extra hours available, we would assess each alternative."],
      ],
      grammarChecks: [
        ["Complete: “I'd like to know whether you ___ help me.”", ["could", "can", "will could", "to could"], 0, "“could” is polite in indirect questions."],
        ["Which is an unreal conditional?", ["If it rains, we stay in.", "If we had more time, we would come.", "When I arrived, it was dark.", "Because it rained, we stayed in."], 1, "“had ... would come” is a second conditional."],
      ],
    },
  ],
  C1: [
    {
      phrases: [
        ["objections", "objections", "opinions"],
        ["notwithstanding", "notwithstanding", "academic"],
        ["wording", "the wording", "academic"],
        ["register", "the register", "academic"],
        ["to comment on", "to comment on", "academic"],
        ["precision", "precision", "academic"],
        ["in substance", "in substance", "academic"],
        ["binding force", "the binding nature", "academic"],
      ],
      examples: [
        ["Notwithstanding the objections, the committee upheld the decision.", "Despite the protests, the panel kept its ruling."],
        ["I hereby wish to lodge an objection to the decision.", "I formally record my protest against this ruling."],
        ["The wording allows for greater precision.", "The phrasing makes the statement more exact."],
      ],
      grammarChecks: [
        ["Which expression means “notwithstanding the objections”?", ["notwithstanding the objections", "because of the objections", "instead of the objections", "in the absence of objections"], 0, "“notwithstanding” means despite or in spite of."],
        ["Which opening fits a formal written objection?", ["Hey, this is unacceptable!", "I hereby wish to lodge an objection.", "Well, I'm against it.", "This is terrible."], 1, "“I hereby ...” is formal written register."],
      ],
    },
    {
      phrases: [
        ["a thesis", "a thesis", "academic"],
        ["to refute", "to refute", "academic"],
        ["a conclusion", "a conclusion", "academic"],
        ["the state of the art", "the state of the art", "academic"],
        ["to suggest", "to suggest / imply", "academic"],
        ["a stance", "a stance", "academic"],
        ["a presupposition", "an implicit assumption", "academic"],
        ["groundless", "groundless", "academic"],
      ],
      examples: [
        ["The objections are by no means groundless, yet they only partly weaken the thesis.", "The criticism has some merit but does not fully overturn the claim."],
        ["The study suggests that regularity matters more than duration.", "The research indicates consistency counts for more than length."],
        ["The author acknowledges the opposing position without adopting it.", "The writer recognises the rival view but does not endorse it."],
      ],
      grammarChecks: [
        ["“The study suggests that ...” means:", ["The study proves definitively.", "The study indicates but does not prove.", "The study denies.", "The study commissions."], 1, "In academic writing, “suggest” signals cautious implication."],
        ["Choose the correct reported speech.", ["She stated that the results were still provisional.", "She stated that the results be still provisional.", "She stated that the results are being still provisional.", "She stated that the results had be still provisional."], 0, "Backshifting keeps the indicative in reported assertions: were."],
      ],
    },
    {
      phrases: [
        ["a provision", "a provision / rule", "academic"],
        ["an application", "an application / motion", "academic"],
        ["a requirement", "a requirement", "academic"],
        ["a procedure", "a procedure", "academic"],
        ["jurisdiction", "jurisdiction", "academic"],
        ["reasoning", "the reasoning", "academic"],
        ["to adopt", "to pass / adopt", "academic"],
        ["lawfulness", "lawfulness", "academic"],
      ],
      examples: [
        ["The application was rejected for lack of reasoning.", "The request was turned down because no justification was given."],
        ["Under section 4, the provision also applies to online contracts.", "Clause four extends the rule to agreements made on the internet."],
        ["The lawfulness of the procedure was examined.", "Officials checked whether the process complied with the law."],
      ],
      grammarChecks: [
        ["Which modal expresses a binding rule?", ["Could", "Might", "Must", "Would"], 2, "“must” states a binding obligation."],
        ["“For lack of reasoning” means:", ["Because of the reasoning", "For want of justification", "Despite the reasoning", "With regard to reasoning"], 1, "“for lack of” means because something is missing."],
      ],
    },
    {
      phrases: [
        ["a nuance", "a nuance", "opinions"],
        ["to reach an understanding", "to reach an understanding", "culture"],
        ["to concede", "to concede", "opinions"],
        ["to choose one's words", "to choose one's words", "academic"],
        ["fundamentally", "fundamentally", "opinions"],
        ["subject to", "subject to", "academic"],
        ["reactions", "reactions", "culture"],
        ["to distance oneself from", "to distance oneself from", "opinions"],
      ],
      examples: [
        ["Fundamentally we agree, even though the nuances differ.", "At bottom we share a view despite small differences of detail."],
        ["I concede that the objection is justified.", "I accept that the criticism has a valid basis."],
        ["The decision applies subject to final review.", "The ruling stands only if a last check confirms it."],
      ],
      grammarChecks: [
        ["Which phrase politely concedes a point?", ["That is false.", "I concede that ...", "That doesn't interest me.", "I insist that ..."], 1, "“I concede that ...” acknowledges a point in measured register."],
        ["“Subject to final review” means:", ["In addition to final review", "Conditional on final review", "Instead of final review", "Regardless of final review"], 1, "“subject to” introduces a condition or reservation."],
      ],
    },
  ],
  C2: [
    {
      phrases: [
        ["a drop in the ocean", "a drop in the ocean", "culture"],
        ["to hit the nail on the head", "to hit the nail on the head", "culture"],
        ["out of the woods", "out of immediate danger", "culture"],
        ["to jump in at the deep end", "to jump in at the deep end", "culture"],
        ["pointed phrasing", "pointed phrasing", "culture"],
        ["an undertone", "an undertone", "culture"],
        ["to put in perspective", "to put in perspective", "culture"],
        ["word choice", "word choice", "culture"],
      ],
      examples: [
        ["The measure was merely a drop in the ocean.", "The step was tiny compared with the scale of the problem."],
        ["With that remark he hit the nail on the head.", "His comment identified the core issue exactly."],
        ["The undertone of her reply was hard to miss.", "The hidden implication in her answer was obvious."],
      ],
      grammarChecks: [
        ["Which expression describes a grossly inadequate remedy?", ["a drop in the ocean", "to jump in at the deep end", "to hit the nail on the head", "out of the woods"], 0, "“a drop in the ocean” means a tiny contribution to a huge problem."],
        ["What does “hit the nail on the head” mean?", ["To miss the point", "To identify the essential point precisely", "To change the subject", "To postpone a decision"], 1, "It means to get to the heart of the matter."],
      ],
    },
    {
      phrases: [
        ["a frame of reference", "a frame of reference", "academic"],
        ["a problem statement", "a problem statement", "academic"],
        ["a finding", "a finding", "academic"],
        ["a mode of representation", "a mode of representation", "academic"],
        ["the narrator", "the narrator", "culture"],
        ["ambivalence", "ambivalence", "academic"],
        ["to emerge", "to emerge / become apparent", "academic"],
        ["far-reaching significance", "far-reaching significance", "academic"],
      ],
      examples: [
        ["Only within the frame of later research does the work's significance become apparent.", "The full weight of the study becomes clear only in the light of subsequent work."],
        ["The narrator remains deliberately ambivalent towards the character.", "The voice telling the story keeps an intentionally mixed attitude."],
        ["The problem statement already emerges in the first paragraph.", "The central question becomes visible right at the opening."],
      ],
      grammarChecks: [
        ["“The far-reaching significance of a decision” refers to:", ["Its immediate cost", "Its lasting and wide impact", "Its exact wording", "Its popularity"], 1, "“far-reaching” denotes wide and lasting consequences."],
        ["Which sentence uses inversion correctly after an initial adverbial?", ["Only then did we understand the scale.", "Only then we understood the scale.", "Only then understanding we the scale.", "Only then we did understand the scale."], 0, "Negative/restrictive initial adverbials trigger auxiliary inversion: did we understand."],
      ],
    },
    {
      phrases: [
        ["a configuration of interests", "a configuration of interests", "academic"],
        ["a negotiating basis", "a negotiating basis", "work"],
        ["a concession", "a concession", "work"],
        ["credibility", "credibility", "opinions"],
        ["a counter-proposal", "a counter-performance", "work"],
        ["unfazed", "unmoved / unfazed", "opinions"],
        ["arbitration", "arbitration", "academic"],
        ["a settlement", "a settlement / agreement", "work"],
      ],
      examples: [
        ["A settlement presupposes a concession on both sides.", "An accord requires each party to give ground."],
        ["The negotiating partners remained unfazed by the accusations.", "The two sides were unmoved by the charges."],
        ["Only after several rounds did a negotiating basis emerge.", "Common ground appeared only following multiple sessions."],
      ],
      grammarChecks: [
        ["Which sentence uses the most precise formal register?", ["The whole thing went completely wrong.", "The venture foundered on a series of structural obstacles.", "It was quite difficult.", "It didn't go very well."], 1, "Nominal style and precise lexis suit high-register discourse."],
        ["“A settlement presupposes ...” means:", ["It rules out ...", "It requires as a prior condition ...", "It replaces ...", "It postpones ..."], 1, "“presuppose” means to require as a precondition."],
      ],
    },
    {
      phrases: [
        ["ambiguity", "ambiguity", "academic"],
        ["differentiation", "differentiation / nuancing", "academic"],
        ["an angle", "an angle / consideration", "academic"],
        ["appropriacy", "appropriacy", "academic"],
        ["under certain circumstances", "under certain circumstances", "academic"],
        ["an allusion", "an allusion", "culture"],
        ["even-handedness", "balance / even-handedness", "academic"],
        ["the focus", "the focus / attention", "academic"],
      ],
      examples: [
        ["The ambiguity of the wording permits several interpretations.", "Because the phrasing is unclear, more than one reading is possible."],
        ["Under certain circumstances a different formulation may be more appropriate.", "In some situations another way of putting it fits better."],
        ["The focus is on the even-handedness of the account.", "Attention centres on the fairness and balance of the description."],
      ],
      grammarChecks: [
        ["Which sentence contains a concessive clause with correct word order?", ["Although the data were incomplete, a clear pattern emerged.", "Although were the data incomplete, a clear pattern emerged.", "Although the data incomplete were, a clear pattern emerged.", "Although the data were incomplete, emerged a clear pattern did."], 0, "“although” takes normal subject–verb order in the subordinate clause."],
        ["“Appropriacy” means:", ["Ambiguity", "Suitability to context", "Delay", "Opposition"], 1, "“appropriacy” denotes fit with register, audience and situation."],
      ],
    },
  ],
};
