import type { LessonDictionary } from '../types';

/** ACT·TOEIC·영검에만 있는 유형의 레슨. 키는 스킬이 아니라 레슨 id (../index.ts의 LESSON_OF) */
export const MORE_LESSONS_EN: LessonDictionary = {
  'listening.detail': {
    idea: 'The question asks for one fact: a time, a place, a price or an action. Speakers often change their plan, so the first fact you hear may not be the answer.',
    steps: [
      'Before you listen, read the question and decide what to listen for: when, where, who or how much.',
      'Listen for signals of change such as “but”, “actually” and “instead”.',
      'Choose the fact that is still true at the end.',
    ],
    trap: 'A choice that repeats a word you heard, although the plan changed later.',
    walk: '“It was, but …” cancels ten o’clock. The new plan is “at eleven in my office”, so the answer is (B).',
  },
  'listening.inference': {
    idea: 'The answer is not said directly. Ask why the speaker said it, not what the words mean one by one.',
    steps: [
      'Read the question and find out whether it asks about the purpose, the speaker or a hidden meaning.',
      'Listen to the sentence just before the remark. It usually gives the reason.',
      'Choose the smallest step from what was said. Do not add your own story.',
    ],
    trap: 'A choice that takes the words literally or goes much further than the speakers do.',
    walk: 'She asks for the report by noon, and he says that he does not have the numbers yet. He means that the report may be late: (A). He is waiting for sales, so he does not work there.',
  },
  'listening.reason': {
    idea: 'These questions ask why something happened or what someone will do next. The reason and the event are often in different sentences.',
    steps: [
      'Read the question and note the event it asks about.',
      'Listen for reasons: “because”, “so”, “I need to”, or an answer to “Why?”',
      'Check that your choice explains the event. A true detail is not always a reason.',
    ],
    trap: 'A true detail that does not answer the question “Why?”',
    walk: 'She guesses that the bike is broken, but he says no. The reason is that his sister needed it, so the answer is (B).',
  },
  'toeic.responses.wh': {
    idea: 'The first word decides the answer. “When” needs a time, “where” a place and “who” a person.',
    steps: [
      'Catch the first word and repeat it in your head until you have heard all of the choices.',
      'Remove answers that begin with “yes” or “no”. They cannot answer a wh- question.',
      'Accept an indirect answer if it helps the person who asked.',
    ],
    trap: 'A choice that answers a different question word, or that sounds like a word in the question.',
    walk: '“When” asks for a time. (A) is a place and (C) is yes or no. “Not until ten” means that it opens at ten, so the answer is (B).',
  },
  'toeic.responses.yes-no': {
    idea: 'A good reply often leaves out “yes” or “no”. It answers the question in another way.',
    steps: [
      'Decide what the speaker really wants to know.',
      'Do not choose a reply only because it starts with “yes” or “no”. Check the words after it.',
      'For “A or B?” questions, look for A, B, both, neither or “either is fine”.',
    ],
    trap: '“Yes” or “no” followed by a detail that has nothing to do with the question.',
    walk: '“She starts on Monday” tells you that the manager is not there yet, so the real answer is no. (B) starts with “yes” but talks about lunch. The answer is (A).',
  },
  'toeic.responses.statements': {
    idea: 'The speaker does not ask a question but still wants something: help, agreement, advice or information.',
    steps: [
      'Ask yourself what the speaker is doing: asking for help, inviting, complaining or giving news.',
      'Imagine one natural reply before you hear the choices.',
      'Choose the reply that a helpful person would give.',
    ],
    trap: 'A reply on the same topic that ignores what the speaker needs.',
    walk: 'The speaker needs help with a heavy box. “Let me take one side” offers help, so the answer is (B). (A) and (C) only repeat “box”.',
  },
  'toeic.sentences.word-form': {
    idea: 'The choices are one word in different forms. The place in the sentence decides the form, so you often do not need the full meaning.',
    steps: [
      'Look at the words right before and after the blank.',
      'Decide the job of the blank: naming a thing (noun), describing a noun (adjective) or describing an action (adverb).',
      'If two nouns fit, check whether the sentence needs a person or a thing.',
    ],
    trap: 'Choosing an adjective where the blank describes a verb.',
    walk: 'The blank tells how the staff “answered”. A word that describes a verb is an adverb, so the answer is “politely”, (B).',
  },
  'toeic.sentences.verbs': {
    idea: 'Check three things in order: the subject, active or passive, and the time.',
    steps: [
      'Find the real subject and skip phrases such as “of the products”.',
      'Ask whether the subject does the action or receives it.',
      'Look for a time word such as “yesterday”, “since” or “by next month”.',
    ],
    trap: 'Matching the verb to the nearest noun instead of the subject.',
    walk: 'Invoices do not send anything; someone sends them, so we need the passive. “Yesterday” makes it past: “were sent”, (B).',
  },
  'toeic.sentences.connectors': {
    idea: 'Two checks solve these questions: what comes after the blank, and what the two parts mean together.',
    steps: [
      'See whether a noun phrase or a clause (subject + verb) follows the blank.',
      'Keep prepositions before nouns and conjunctions before clauses.',
      'Then choose the right logic: reason, contrast, time or condition.',
    ],
    trap: '“Although” and “despite” mean almost the same, but only one of them fits the grammar.',
    walk: '“The rain” is a noun phrase, so “Although” is out. Starting on time in the rain is a contrast, so the answer is “Despite”, (B).',
  },
  'toeic.sentences.vocabulary': {
    idea: 'All of the choices fit the grammar. The right word is the one that goes naturally with its neighbors.',
    steps: [
      'Find the word that the blank works with, often the noun after it.',
      'Think of fixed pairs you know, such as “meet a deadline” or “place an order”.',
      'Check the meaning of the whole sentence.',
    ],
    trap: 'A word with a similar meaning or spelling that is not used with that noun.',
    walk: 'The neighbor is “a survey”. English says “conduct a survey”, so the answer is (A). “Conclude” only looks similar.',
  },
  'text.flow': {
    idea: 'The blank depends on the sentences around it. Read at least one sentence before and one after.',
    steps: [
      'Read the sentence before the blank and say the link in your own words: but, so, for example, then.',
      'Read the sentence after the blank. Look for words such as “this”, “they” or “one” that point back.',
      'Put your choice in the blank and read the whole part again.',
    ],
    trap: 'A choice that sounds fine in its own sentence but breaks the story.',
    walk: 'The elevator is under repair, so the stairs are for this period only. “Until it is fixed” gives that time, so the answer is (C).',
  },
  'toeic.passages.purpose': {
    idea: 'The purpose is why the text was written: what the writer wants the reader to know or do.',
    steps: [
      'Check who wrote it and who will read it.',
      'Look at the first two sentences and at any request such as “please” or “could you”.',
      'Choose the answer that covers the whole text, not one line.',
    ],
    trap: 'A true detail that is only one small part of the text.',
    walk: 'The mugs are sold out, and the writer asks the customer to choose between green mugs and a refund. The answer is (B). The green mugs are only one of the options.',
  },
  'reading.detail': {
    idea: 'The answer is written in the text, but often in different words. Conditions and exceptions matter most.',
    steps: [
      'Mark the key words in the question: a name, a date or a number.',
      'Find that place in the text and read the whole sentence.',
      'Look for “except”, “only”, “unless” and “but” near it.',
    ],
    trap: 'A choice that repeats words from the text but misses an exception.',
    walk: 'Children under six are free, “except on holidays”. The question is about a holiday, so the exception applies and the child pays $12.',
  },
  'toeic.passages.inference': {
    idea: 'Some answers need two facts, sometimes from two texts. Put them together and take one small step.',
    steps: [
      'Read the question and decide which facts you need.',
      'If one text gives a rule, look in the other text for the case.',
      'Choose only what the two facts prove together.',
    ],
    trap: 'An answer that uses one text and forgets the condition in the other.',
    walk: 'The order is over $50, but most of it is a chair, and furniture is not included. Without the chair, only $20 is left, so the customer will probably pay for shipping.',
  },
  'eiken2.words': {
    idea: 'The other part of the sentence tells you the meaning you need. Decide the meaning first and then look for the word.',
    steps: [
      'Read to the end and find the clue: a reason, a result or an example.',
      'Say the missing word in your own language.',
      'Choose the word with that meaning and check that it fits the sentence.',
    ],
    trap: 'A word on the same topic that does not fit the clue.',
    walk: 'No rain for weeks means that the ground had no water. The answer is “dry”, (A). “Weather” is on the topic but does not describe the ground.',
  },
  'eiken2.phrases': {
    idea: 'A phrase has its own meaning. You cannot always get it from the single words.',
    steps: [
      'Find the clue in the other half or in the next sentence.',
      'Decide what action is needed there.',
      'Learn the phrase together with one example, not word by word.',
    ],
    trap: 'Phrases that share a verb, such as “put off”, “put on” and “put out”.',
    walk: 'He was tired and did the homework “the next day”, so he delayed it. “Put off” means to delay, so the answer is (A).',
  },
  'act.topic-development': {
    idea: 'Every sentence must help the main point of the paragraph. An interesting fact is not a good enough reason to keep it.',
    steps: [
      'Say the focus of the paragraph in a few words.',
      'Ask what the sentence adds to that focus. If a goal is given, check only that goal.',
      'Choose the yes or no first, and then the reason that is true.',
    ],
    trap: 'The right “keep” or “delete” with a reason that is false.',
    walk: 'The focus is the grandmother’s cooking. Where cardamom grows does not help that focus, so the sentence should be deleted.',
  },
  'act.concision': {
    idea: 'The best choice says everything that is needed once, in exact words that match the tone.',
    steps: [
      'Look for the same idea said twice.',
      'Try the shortest choice first. Keep it if no meaning is lost.',
      'If the lengths are similar, choose the most exact word for the context.',
    ],
    trap: 'A long, formal phrase that adds no new meaning.',
    walk: '“Twins” already means two, and “returned” already means back. “The twins returned to the house where they had been born” says it all.',
  },
  'act.number': {
    idea: 'Exponents, complex numbers and matrices each follow a few fixed rules. Write the rule before you use it.',
    steps: [
      'Decide which rule you need: multiplying powers adds exponents, and a power of a power multiplies them.',
      'For a fractional exponent, the bottom number is the root and the top number is the power. For i, replace i² with −1.',
      'Work one step at a time and check the sign at the end.',
    ],
    trap: 'Treating a fractional exponent as multiplication by the fraction.',
    walk: 'The bottom number 3 means the cube root: the cube root of 8 is 2. The top number 2 means the square: 2² = 4.',
  },
  'act.area-volume': {
    idea: 'Write the formula first and then put in the numbers. The ACT gives no formula sheet, so learn the common formulas by heart.',
    steps: [
      'Write the formula, for example V = πr²h for a cylinder.',
      'Check whether you were given the radius or the diameter.',
      'If a figure grows by a factor of k, area grows by k² and volume by k³.',
    ],
    trap: 'Using the diameter in a formula that needs the radius.',
    walk: 'The diameter is 6, so the radius is 3. V = π × 3² × 5 = 45π cubic inches.',
  },
};
