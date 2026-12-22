import type { LessonDictionary } from './types';

export const LESSONS_EN: LessonDictionary = {
  'sat.rw.info.central-ideas': {
    idea: 'The main idea is the one point that every sentence helps to make. A detail can be true and still not be the main idea.',
    steps: [
      'Read the whole text and look for a turn such as “yet” or “however”. The point usually comes after it.',
      'Say the point in your own words in one short sentence before you look at the choices.',
      'Pick the choice that covers the whole text, not only one sentence.',
    ],
    trap: 'A choice that repeats a true detail from the text word for word.',
    walk: '“Yet” marks the turn. Everything after it says that city gardens feed bees for longer. Main idea: cities can support bees better than single-crop farmland.',
  },
  'sat.rw.info.evidence-textual': {
    idea: 'You must find the evidence that makes the claim more likely to be true. Being about the same topic is not enough.',
    steps: [
      'Underline the exact claim: who or what, and what effect.',
      'For each choice ask: if this is true, is the claim more likely?',
      'Check that the choice covers every part of the claim.',
    ],
    trap: 'A choice on the same topic that says nothing about the effect in the claim.',
    walk: 'The claim is about remembering. (A) is about enjoyment, so it does not help. (B) compares how much was remembered, so (B) supports the claim.',
  },
  'sat.rw.info.evidence-quantitative': {
    idea: 'The right answer must be true in the table or graph and must also prove the claim. Check both.',
    steps: [
      'Read the claim first and decide which groups must be compared.',
      'Read the title, the labels and the units, then find only those numbers.',
      'Remove choices with wrong numbers, then choices that are true but do not address the claim.',
    ],
    trap: 'A choice with correct numbers that compares the wrong groups.',
    walk: '“Even a little light” means comparing no light with low light: 3 cm and 9 cm. The numbers for low and full light (9 and 10) are true but do not prove this claim.',
  },
  'sat.rw.info.inferences': {
    idea: 'You complete the logic of the text. The answer is what must follow from the facts given, and nothing more.',
    steps: [
      'List the facts in the text one by one.',
      'Ask what must be true if all of the facts are true.',
      'Choose the most careful choice that uses every fact.',
    ],
    trap: 'A choice that is stronger than the facts, with words such as “always”, “only” or “proves”.',
    walk: 'The river was gone by 1400, but the paper is from after 1600. So the map was made after the river dried up, probably copied from an older source.',
  },
  'sat.rw.craft.words-in-context': {
    idea: 'The sentence decides the meaning of the word, not the dictionary. The usual meaning is often the trap.',
    steps: [
      'Cover the word and read the sentence with a blank.',
      'Use the clues around it to put your own simple word in the blank.',
      'Pick the choice closest to your word, then read the sentence again with it.',
    ],
    trap: 'The most common meaning of the word when the context needs a different one.',
    walk: 'She liked the film but listed weak scenes, so her praise was careful and limited. That is “restrained”, choice (B). “Calculated in size” is the common meaning, but it does not fit.',
  },
  'sat.rw.craft.structure-purpose': {
    idea: 'The question asks what a sentence does, not what it says. Think of verbs: introduces, contrasts, gives an example, explains.',
    steps: [
      'Read the whole text and find its main point.',
      'Ask how the sentence helps that point: does it set up, support, limit or oppose it?',
      'Check every word of the choice. If one half is wrong, the choice is wrong.',
    ],
    trap: 'A choice that correctly repeats the content but gives the wrong function.',
    walk: '“In fact” corrects the first sentence. So the first sentence presents a common belief that the text then shows to be wrong.',
  },
  'sat.rw.craft.cross-text': {
    idea: 'First pin down what each author claims. Then decide where they agree and where they differ. Often they agree in part.',
    steps: [
      'After Text 1, write its claim in five words or so.',
      'After Text 2, mark it: agree, disagree, or agree with a limit.',
      'Choose the answer that matches both claims, including words such as “but” or “only”.',
    ],
    trap: 'Assuming that the two authors must disagree completely.',
    walk: 'Text 2 accepts the gain in productivity but limits it to experienced staff. So the author would say that the claim in Text 1 is partly right but too general.',
  },
  'sat.rw.expression.synthesis': {
    idea: 'All the choices are usually true. Only one does what the goal asks for.',
    steps: [
      'Read the goal first and underline its key word, such as “difference”, “introduce” or “emphasize”.',
      'Look for a choice that does exactly that.',
      'Check that nothing required by the goal is missing. You do not need to use every note.',
    ],
    trap: 'A choice with correct facts from the notes that ignores the goal.',
    walk: 'The goal is a difference, so the sentence must mention both instruments: “While a guitar usually has 6 strings, the kora has 21.”',
  },
  'sat.rw.expression.transitions': {
    idea: 'A transition names the relationship between two ideas: contrast, result, addition, example or emphasis.',
    steps: [
      'Read the sentence before the blank and the sentence after it, without the choices.',
      'Name the relationship in one word.',
      'Pick the transition that has that relationship.',
    ],
    trap: 'Choosing a word that sounds academic after reading only one side.',
    walk: 'Designed for fifty years, but still used after ninety: the result goes against the expectation. That is contrast, so (B) “Nevertheless”.',
  },
  'sat.rw.conventions.boundaries': {
    idea: 'Two complete sentences cannot be joined with only a comma. Use a period, a semicolon, or a comma with a word such as “and” or “but”.',
    steps: [
      'Check the part before the blank: can it stand alone as a sentence?',
      'Check the part after the blank in the same way.',
      'If both are complete, reject a comma alone. If one is not complete, reject the semicolon.',
    ],
    trap: 'Putting a comma where you would pause when speaking. Use grammar, not your ear.',
    walk: 'Both sides are complete sentences. (A) joins them with only a comma, which is an error. (B) uses a semicolon, so it is correct.',
  },
  'sat.rw.conventions.form-structure-sense': {
    idea: 'Words must match: a verb with its subject, a pronoun with its noun, a tense with the time in the text.',
    steps: [
      'Look at how the choices differ: verb form, pronoun or apostrophe?',
      'Find the word it must match. Cross out phrases such as “of old letters” in between.',
      'Match the number (singular or plural) and the time.',
    ],
    trap: 'Matching the verb to the nearest noun instead of the real subject.',
    walk: 'Cross out “of old letters”. The subject is “box”, which is singular, so (B) “sits”.',
  },
  'sat.math.algebra.linear-one-var': {
    idea: 'Do the same operation to both sides until the quantity you want is alone. First check what the question asks for.',
    steps: [
      'Underline what the question asks for. It may be an expression, not x.',
      'Simplify each side, multiplying everything inside the parentheses.',
      'Move terms to the other side with the opposite sign, then divide.',
    ],
    trap: 'Finding x when the question asks for another expression.',
    walk: 'The question asks for x − 2, not x. Divide both sides by 3: x − 2 = 5. There is no need to find x.',
  },
  'sat.math.algebra.linear-functions': {
    idea: 'A linear function changes by the same amount each step: value = start + rate × time.',
    steps: [
      'Find the starting value (when the input is 0).',
      'Find the rate: change in output ÷ change in input. Going down means negative.',
      'Write f(x) = rate · x + start and test it with a given point.',
    ],
    trap: 'Mixing up the starting value and the rate, or losing the minus sign.',
    walk: 'The start is 40. The rate is (30 − 40) ÷ 5 = −2 liters per minute. So V(t) = 40 − 2t. Check: V(5) = 30.',
  },
  'sat.math.algebra.linear-two-var': {
    idea: 'In ax + by = c, each term is a part of the total. The number in front is a rate, and the letter is how many.',
    steps: [
      'Write the units next to each part: dollars per ticket × tickets = dollars.',
      'Say what each term means in words.',
      'To find an intercept, set the other variable to 0.',
    ],
    trap: 'Saying that a coefficient is the total when it is the amount for one item.',
    walk: '8 is dollars per child ticket and c is the number of child tickets. So 8c is the total amount paid for child tickets.',
  },
  'sat.math.algebra.systems': {
    idea: 'The solution is the point that makes both equations true. Remove one letter by adding or substituting.',
    steps: [
      'If a letter has opposite signs, add the equations. If a letter is alone, substitute.',
      'Solve for the letter that is left.',
      'Put it back in to find the other letter, and answer what was asked.',
    ],
    trap: 'Stopping after the first letter when the question asks for the other one.',
    walk: 'Add the equations: 3x = 12, so x = 4. Then 4 − y = 1, so y = 3. The question asks for y, so the answer is 3, not 4.',
  },
  'sat.math.algebra.inequalities': {
    idea: 'Solve it like an equation, with one extra rule: multiplying or dividing by a negative number flips the sign.',
    steps: [
      'Translate the words: “at least” is ≥, “at most” is ≤.',
      'Solve as if it were an equation. Flip the sign when you divide by a negative.',
      'Test one easy number in the original inequality.',
    ],
    trap: 'Forgetting to flip the sign.',
    walk: '−2x ≥ 8. Divide by −2 and flip the sign: x ≤ −4. Test x = −5: 10 + 3 = 13 ≥ 11, which is true.',
  },
  'sat.math.advanced.nonlinear-functions': {
    idea: 'Exponential functions multiply by the same factor each step: start × factor^time. In a parabola a(x − h)² + k, the vertex is (h, k).',
    steps: [
      'Decide the type: same amount added is linear, same percent is exponential.',
      'Turn the percent into a factor: up 4% is 1.04, down 4% is 0.96.',
      'Check with t = 0: you should get the starting value.',
    ],
    trap: 'Using 0.04 or 1.4 as the factor for 4% growth.',
    walk: 'The start is 5,000 and the factor is 1 + 0.04 = 1.04. So P(t) = 5,000(1.04)^t. At t = 0 this gives 5,000.',
  },
  'sat.math.advanced.nonlinear-equations': {
    idea: 'A quadratic can have two solutions. Move everything to one side, make it equal 0, and factor.',
    steps: [
      'Move all terms to one side so that the other side is 0.',
      'Factor, or use the quadratic formula.',
      'Put each solution back into the original equation, especially with square roots or fractions.',
    ],
    trap: 'Dividing both sides by x, which loses the solution x = 0.',
    walk: 'x² − 5x = 0, so x(x − 5) = 0. The solutions are x = 0 and x = 5. Dividing by x would lose x = 0.',
  },
  'sat.math.advanced.equivalent-expressions': {
    idea: 'Equivalent expressions have the same value for every x. You expand, factor or combine without changing the value.',
    steps: [
      'Look at the form of the choices: expanded or factored?',
      'Expand carefully: (a + b)² = a² + 2ab + b².',
      'Check by putting a small number such as x = 1 into both expressions.',
    ],
    trap: 'Writing (x + 3)² as x² + 9 and losing the middle term.',
    walk: '(x + 3)² − 9 = x² + 6x + 9 − 9 = x² + 6x = x(x + 6). Check x = 1: 16 − 9 = 7 and 1 · 7 = 7.',
  },
  'sat.math.psda.ratios-rates': {
    idea: 'Write the units as fractions and cancel them. If the units come out right, the calculation is right.',
    steps: [
      'Write the starting value with its units.',
      'Multiply by conversion fractions so that the units you do not want cancel.',
      'Check whether the size of the answer makes sense.',
    ],
    trap: 'Multiplying when you should divide. The units will show you.',
    walk: '90 km/h = 90 × 1,000 m ÷ 3,600 s = 25 meters per second.',
  },
  'sat.math.psda.percentages': {
    idea: 'A percent is always a percent of something. Find that base first, then multiply by a factor.',
    steps: [
      'Ask “percent of what?” and mark the base.',
      'Change to a factor: 20% off is × 0.8, 20% more is × 1.2.',
      'For several changes, multiply the factors one after another.',
    ],
    trap: 'Adding the percents: 20% and then 10% is not 30%.',
    walk: '50 × 0.8 = 40, and 40 × 0.9 = 36. The answer is $36. With 30% off you would get $35, which is wrong.',
  },
  'sat.math.psda.one-var-data': {
    idea: 'The mean uses every value, so an extreme value pulls it. The median is only the middle position.',
    steps: [
      'Put the values in order.',
      'Median: find the middle position. Mean: total ÷ number of values.',
      'For a change, ask: does the total change? Does the middle value change?',
    ],
    trap: 'In a frequency table, forgetting to count each value as many times as it appears.',
    walk: 'The total goes up by 20, so the mean goes up by 20 ÷ 5 = 4. The middle value is still 75, so the median does not change.',
  },
  'sat.math.psda.two-var-data': {
    idea: 'A line of best fit gives predictions. The slope is the predicted change in y when x goes up by 1.',
    steps: [
      'Read the axis labels and units.',
      'Put x into the line to get the predicted y.',
      'Residual = actual − predicted. A point above the line has a positive residual.',
    ],
    trap: 'Saying that x causes y only because the points form a line.',
    walk: 'Predicted: 2 × 10 + 5 = 25. Residual: 22 − 25 = −3. The point is 3 below the line.',
  },
  'sat.math.psda.probability': {
    idea: 'Probability = the cases you want ÷ the group you choose from. Words such as “if” or “given” make the group smaller.',
    steps: [
      'Find the group you choose from. That number is the denominator.',
      'Inside that group, count the cases you want.',
      'Divide and simplify.',
    ],
    trap: 'Using the total of the whole table instead of the group in the condition.',
    walk: 'We choose from tennis players: 10 + 30 = 40. Of these, 10 are in Grade 11. So 10/40 = 1/4. The total of 100 students is not the denominator.',
  },
  'sat.math.psda.inference': {
    idea: 'A random sample lets you estimate the group it was taken from. The margin of error gives a likely range, not a certain one.',
    steps: [
      'Ask who the sample was taken from. You can only speak about that group.',
      'Make the range: estimate − margin to estimate + margin.',
      'Choose careful wording such as “likely” or “plausible”. A larger sample gives a smaller margin.',
    ],
    trap: 'Extending the result to all students in the country.',
    walk: 'It is likely that between 55% and 65% of the students at that school prefer online homework. We cannot speak about other schools.',
  },
  'sat.math.psda.statistical-claims': {
    idea: 'Two separate questions: was the sample random (can we generalize)? Were the groups assigned at random (can we claim a cause)?',
    steps: [
      'Look for random selection. Yes: you can generalize to that population.',
      'Look for random assignment to groups. Yes: you can claim cause and effect.',
      'If one is missing, reject the choices that need it.',
    ],
    trap: 'Mixing up random selection and random assignment.',
    walk: 'People chose for themselves, so there was no random assignment. We cannot say that the tea caused better sleep. They were also volunteers at one gym, so we cannot generalize.',
  },
  'sat.math.geometry.area-volume': {
    idea: 'If lengths are multiplied by k, area is multiplied by k² and volume by k³.',
    steps: [
      'Choose the formula. The common ones are on the reference sheet.',
      'Check whether you were given the radius or the diameter.',
      'For a change in size, use k for length, k² for area and k³ for volume.',
    ],
    trap: 'Using the diameter in a formula that needs the radius.',
    walk: 'Length is multiplied by 2, so volume is multiplied by 2³ = 8.',
  },
  'sat.math.geometry.lines-angles-triangles': {
    idea: 'Angles in a triangle add up to 180°. In similar triangles, matching sides have the same ratio.',
    steps: [
      'Draw the figure and write in every number you know.',
      'Fill in angles: a straight line is 180°, and parallel lines make equal corresponding angles.',
      'For similar triangles, match the letters in order and set up a proportion.',
    ],
    trap: 'Matching the wrong sides. Use the order of the letters, not the picture.',
    walk: 'AB matches DE, so the scale factor is 9 ÷ 6 = 1.5. AC matches DF, so DF = 8 × 1.5 = 12.',
  },
  'sat.math.geometry.right-triangles-trig': {
    idea: 'sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent. The two acute angles add up to 90°.',
    steps: [
      'Mark the right angle. The side across from it is the hypotenuse.',
      'From the angle in the question, label the opposite and adjacent sides.',
      'Choose sin, cos or tan. If two sides are known, use a² + b² = c².',
    ],
    trap: 'Forgetting that opposite and adjacent switch when you change the angle.',
    walk: 'A and B add up to 90°, and the side opposite A is adjacent to B. So cos B = sin A = 3/5.',
  },
  'sat.math.geometry.circles': {
    idea: 'In (x − h)² + (y − k)² = r², the center is (h, k) and the number on the right is the radius squared.',
    steps: [
      'Read the center with the opposite signs from the equation.',
      'Take the square root of the right side to get the radius.',
      'For an arc or a sector, use the fraction angle ÷ 360 of the circumference or the area.',
    ],
    trap: 'Giving 49 as the radius, or keeping the signs from the equation.',
    walk: 'y + 3 is y − (−3), so the center is (2, −3). The radius is √49 = 7.',
  },
};
